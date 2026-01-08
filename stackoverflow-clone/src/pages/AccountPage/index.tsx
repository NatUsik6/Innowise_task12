import { useEffect, useState } from "react";
import { useAuth } from "../../modules/auth/hooks/useAuth";
import type { ChangePasswordDto, UserStatisticDto } from "../../modules/users/users.types";
import { usersApi } from "../../modules/users/users.api";
import { Button } from "../../ui/Button/Button";
import { Input } from "../../ui/Input/Input";
import { LogOut, Trash2, UserIcon } from "lucide-react";
import { formatRating } from "../../utils/format";

export const AccountPage = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState<UserStatisticDto | null>(null);
  const [newUsername, setNewUsername] = useState('');
  const [passwordData, setPasswordData] = useState<ChangePasswordDto>({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  useEffect(() => {
    if (user?.id) {
      const userId = Number(user.id);
      
      usersApi.getStats(userId)
        .then((res) => {
          if (res.data && res.data.statistic) {
            setStats(res.data.statistic);
          }
        })
        .catch((err) => {
          console.error("Ошибка при получении статистики:", err);
        });
    }
  }, [user?.id]);

  const [updateError, setUpdateError] = useState("");

  const handleUpdateUsername = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUsername) return;
    setUpdateError("");
    try {
      await usersApi.updateMeProfile(newUsername);
    } catch (err) {
      if (err instanceof Error) {
        setUpdateError(err.message);
      } else {
        setUpdateError('An unknown error occurred');
      }
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      return;
    }
    try {
      await usersApi.changePassword(passwordData);
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) return <div className="p-10 font-mono">Loading user data...</div>;

  return (
    <div className="max-w-6xl mx-auto p-8 font-mono">
      <h1 className="text-4xl text-center mb-10">
        Welcome, <span className="text-blue-500 italic">{user.username}</span>
      </h1>
      <div className="border border-gray-200 rounded-sm p-12 bg-white flex flex-col md:flex-row items-start justify-center gap-16 shadow-sm">
        <div className="flex flex-col items-start">
          <div className="w-48 h-48 bg-gray-100 rounded-full flex items-center justify-center border border-gray-200 mb-6">
            <UserIcon size={120} className="text-gray-300" />
          </div>
          <div className="text-sm space-y-1 text-gray-800 uppercase tracking-tight">
            <p>Rating: {formatRating(stats?.rating)}</p>
            <p>Snippets: {stats?.snippetsCount ?? 0}</p>
            <p>Comments: {stats?.commentsCount ?? 0}</p>
            <p>Likes: {stats?.likesCount ?? 0}</p>
            <p>Dislikes: {stats?.dislikesCount ?? 0}</p>
            <p>Questions: {stats?.questionsCount ?? 0}</p>
            <p>Correct Answers: {stats?.correctAnswersCount ?? 0}</p>
            <p>Regular Answers: {stats?.regularAnswersCount ?? 0}</p>
          </div>
        </div>
        <div className="pt-10">
          <h2 className="text-3xl font-bold mb-2">{user.username}</h2>
          <div className="text-gray-400 italic mb-6">
            <p>Id: {user.id}</p>
            <p>Role: {user.role || 'user'}</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={logout} className="!bg-[#f07d00] hover:bg-[#d06d00] w-12 h-10 flex items-center justify-center rounded-sm">
              <LogOut size={20} className="text-white" />
            </Button>
            <Button className="!bg-[#a30000] hover:bg-[#830000] w-12 h-10 flex items-center justify-center rounded-sm">
              <Trash2 size={20} className="text-white" />
            </Button>
          </div>
        </div>
      </div>
      <div className="bg-white border border-gray-200 rounded-sm p-12 shadow-sm">
        <h3 className="underline italic mb-10 text-lg">Edit your profile:</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
          <form onSubmit={handleUpdateUsername} className="space-y-6">
            <label className="font-bold block text-sm">Change your username:</label>
            <Input 
              placeholder="New username" 
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              className="h-12 border-gray-300 rounded-sm"
            />
            {updateError && <p className="text-xs text-red-500 mt-1">{updateError}</p>}
            <Button type="submit" className="w-full bg-[#2e9d46] hover:bg-green-700 text-white h-12 font-bold uppercase tracking-widest rounded-sm">
              Save
            </Button>
          </form>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <label className="font-bold block text-sm">Change your password:</label>
            <Input 
              type="password" 
              placeholder="Old password" 
              autoComplete="current-password"
              className="h-12 border-gray-300 rounded-sm"
              value={passwordData.oldPassword}
              onChange={(e) => setPasswordData({...passwordData, oldPassword: e.target.value})}
            />
            <Input 
              type="password" 
              placeholder="New password"
              autoComplete="new-password" 
              className="h-12 border-gray-300 rounded-sm"
              value={passwordData.newPassword}
              onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
            />
            <Input 
              type="password" 
              placeholder="Confirm password"
              autoComplete="confirm-password" 
              className="h-12 border-gray-300 rounded-sm"
              value={passwordData.confirmPassword}
              onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
            />
            <Button type="submit" className="w-full bg-[#2e9d46] hover:bg-green-700 text-white h-12 font-bold uppercase text-xs tracking-widest rounded-sm">
              Change password
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};
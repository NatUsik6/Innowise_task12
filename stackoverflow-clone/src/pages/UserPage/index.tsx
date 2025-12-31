import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { UserDto } from "../../modules/auth/auth.types";
import type { UserStatisticDto } from "../../modules/users/users.types";
import { usersApi } from "../../modules/users/users.api";
import { ArrowLeft, Loader2, UserIcon } from "lucide-react";
import { Button } from "../../ui/Button/Button";
import { formatRating } from "../../utils/format";

export const UserPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [userData, setUserData] = useState<UserDto | null>(null);
  const [stats, setStats] = useState<UserStatisticDto | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const [userRes, statsRes] = await Promise.all([
          usersApi.getById(id),
          usersApi.getStats(Number(id))
        ]);
        
        setUserData(userRes.data);
        if (statsRes.data && statsRes.data.statistic) {
          setStats(statsRes.data.statistic);
        }
      } catch (err) {
        console.error('Failed to load user profile:', err);
        navigate('/users');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [id, navigate]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-blue-500 mb-4" size={48} />
        <p className="font-mono text-gray-500">Loading profile...</p>
      </div>
    );
  }

  if (!userData) return null;

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-10 font-mono">
      <Button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors mb-8"
      >
        <ArrowLeft size={20} /> Back to list
      </Button>

      <div className="border border-gray-300 rounded-lg p-8 flex flex-col md:flex-row gap-12 bg-white shadow-sm">
        <div className="w-48 h-48 bg-gray-100 rounded-full flex items-center justify-center border shrink-0">
          <UserIcon size={80} className="text-gray-300" />
        </div>
        <div className="flex-1 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{userData.username}</h1>
            <p className="text-gray-500 italic">User ID: {userData.id}</p>
            <p className="text-gray-500 italic">Role: {userData.role || 'Member'}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-lg border-t pt-6">
            <p><span className="font-bold">Rating:</span> {formatRating(stats?.rating)}</p>
            <p><span className="font-bold">Snippets:</span> {stats?.snippetsCount ?? 0}</p>
            <p><span className="font-bold">Comments:</span> {stats?.commentsCount ?? 0}</p>
            <p><span className="font-bold">Likes:</span> {stats?.likesCount ?? 0}</p>
            <p><span className="font-bold">Dislikes:</span> {stats?.dislikesCount ?? 0}</p>
            <p><span className="font-bold">Questions:</span> {stats?.questionsCount ?? 0}</p>
            <p><span className="font-bold">Correct Answers:</span> {stats?.correctAnswersCount ?? 0}</p>
            <p><span className="font-bold">Regular Answers:</span> {stats?.regularAnswersCount ?? 0}</p>
          </div>
        </div>
      </div>
      <div className="mt-12 text-center py-10 border-2 border-dashed border-gray-200 rounded-xl text-gray-400">
        <p>User's recent activity and snippets will appear here.</p>
      </div>
    </div>
  );
};
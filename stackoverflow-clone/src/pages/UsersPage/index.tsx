import { useCallback, useEffect, useState } from "react";
import type { UserDto } from "../../modules/auth/auth.types";
import { usersApi } from "../../modules/users/users.api";
import { Loader2, Search, UserIcon } from "lucide-react";
import { Input } from "../../ui/Input/Input";
import { Link } from "react-router-dom";
import type { PaginationMeta } from "../../types/post.types";
import { Button } from "../../ui/Button/Button";

export const UsersPage = () => {
  const [users, setUsers] = useState<UserDto[]>([]);
  const [meta, setMeta] = useState<PaginationMeta | null>(null);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');

  const loadUsers = useCallback(async (pageToLoad: number, search: string) => {
    setLoading(true);
    try {
      const response = await usersApi.getAllUsers(pageToLoad, search);
      if (response && response.data && Array.isArray(response.data.data)) {
        const newUsers = response.data.data;
        const paginationMeta = response.data.meta;
        setUsers(prev => 
          pageToLoad === 1 ? newUsers : [...prev, ...newUsers]
        );
        setMeta(paginationMeta);
      }
    } catch (err) {
      if (err instanceof Error) {
        console.error('Error loading users:', err.message);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      loadUsers(1, searchTerm);
      setPage(1);
    }, 500);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, loadUsers]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadUsers(nextPage, searchTerm);
  };

  const hasMore = meta ? page < meta.totalPages : false;

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-10 font-mono min-h-screen">
      <h1 className="text-4xl mb-10 font-bold flex items-center gap-3">
        <UserIcon size={36} /> Users
      </h1>
      <div className="relative mb-12">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <Input 
          className="pl-12 h-14 text-lg border-gray-300 focus:border-blue-500 shadow-sm"
          placeholder="Search for developers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {users.map((u) => (
          <Link 
            to={`/user/${u.id}`} 
            key={u.id}
            className="group p-6 border border-gray-200 rounded-2xl bg-white hover:border-blue-500 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                <UserIcon size={40} className="text-gray-300 group-hover:text-blue-500" />
              </div>
              <div className="w-full">
                <h3 className="text-lg font-bold truncate text-gray-800">{u.username}</h3>
                <p className="text-xs text-gray-400 uppercase tracking-widest mt-1">{u.role || 'Member'}</p>
              </div>
              <div className="pt-4 border-t w-full text-blue-600 font-medium text-sm group-hover:translate-x-1 transition-transform">
                View Profile →
              </div>
            </div>
          </Link>
        ))}
      </div>
      {loading && (
        <div className="flex justify-center py-12">
          <Loader2 className="animate-spin text-blue-500" size={32} />
        </div>
      )}

      {hasMore && !loading && (
        <div className="flex justify-center mt-16">
          <Button 
            onClick={handleLoadMore}
            className="px-8 py-3 border-2 border-blue-500 text-blue-500 rounded-full font-bold hover:bg-blue-500 hover:text-white transition-all active:scale-95"
          >
            Show more users...
          </Button>
        </div>
      )}

      {!loading && users.length === 0 && (
        <div className="text-center py-20 border-2 border-dashed rounded-3xl text-gray-400">
          No users found matching "{searchTerm}"
        </div>
      )}
    </div>
  );
};
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../modules/auth/hooks/useAuth";
import { useCallback, useEffect, useState } from "react";
import type { MarkType, SnippetDto } from "../../types/post.types";
import { getMySnippets, markSnippet } from "../../modules/posts/post.api";
import { PostCard } from "../../components/PostCard";

export const MyPostsPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [posts, setPosts] = useState<SnippetDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const loadPosts = useCallback(async (pageToLoad: number) => {
    if (!user?.id) return;
    setLoading(true);
    try {
      const response = await getMySnippets(user.id, pageToLoad);
      setPosts(prev => pageToLoad === 1 ? response.data : [...prev, ...response.data]);
      setHasMore(pageToLoad < response.meta.totalPages);
    } catch (error) {
      console.error('Error loading my posts', error);
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  useEffect(() => {
    loadPosts(1);
  }, [loadPosts]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadPosts(nextPage);
  };

  const handleMark = async (id: string, type: MarkType) => {
    try {
      await markSnippet(id, type);
      loadPosts(1);
    } catch (e) { console.error(e); }
  };

  return (
    <div className="flex flex-col items-center py-10 px-4 bg-white min-h-screen">
      <div className="w-full max-w-4xl">
        <h1 className="text-2xl font-bold mb-8 text-gray-800">My Snippets</h1>
        
        {posts.length === 0 && !loading ? (
          <div className="text-center py-20 text-gray-500">
            You haven't created any snippets yet.
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map(post => (
              <PostCard 
                key={post.id} 
                snippet={post} 
                isLoggedIn={isAuthenticated}
                onMark={handleMark}
                onCommentsClick={(id) => navigate(`/post/${id}`)}
              />
            ))}
          </div>
        )}

        {loading && <div className="text-center py-10">Loading...</div>}

        {hasMore && !loading && posts.length > 0 && (
          <button onClick={handleLoadMore} className="mt-8 text-blue-500 mx-auto block">
            Show more...
          </button>
        )}
      </div>
    </div>
  );
};
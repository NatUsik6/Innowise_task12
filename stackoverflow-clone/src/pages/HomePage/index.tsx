import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { PostCard } from '../../components/PostCard';
import { getSnippets, markSnippet } from '../../modules/posts/post.api';
import type { MarkType, SnippetDto } from '../../types/post.types';
import { useAuth } from '../../modules/auth/hooks/useAuth';
import { Button } from '../../ui/Button/Button';

export const HomePage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const [posts, setPosts] = useState<SnippetDto[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const LIMIT = 10;

  const loadPosts = useCallback(async (pageToLoad: number) => {
    setLoading(true);
    try {
      const response = await getSnippets(pageToLoad, LIMIT);

      if (response && Array.isArray(response.data)) {
        setPosts(prev => 
          pageToLoad === 1 ? response.data : [...prev, ...response.data]
        );
        setHasMore(pageToLoad < response.meta.totalPages);
      }

    } catch (error) {
      console.error('Error receiving posts', error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts(1);
  }, [loadPosts]);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    loadPosts(nextPage);
  };

  const handleMark = async (id: string, type: MarkType) => {
    if (!isAuthenticated || !user) return;
    const post = posts.find(p => p.id === id);
    if (!post) return;

    const lowercaseType = type.toLowerCase() as 'like' | 'dislike';
    const existingMark = post.marks.find(m => String(m.user.id) === String(user.id));
    if (existingMark?.type === lowercaseType) {
      return; 
    }

    setPosts(prev => prev.map(post => {
      if (post.id === id) {
        const otherMarks = post.marks.filter(m => String(m.user.id) !== String(user.id));
        const newMark = { id: Date.now().toString(), type: lowercaseType, user };
        return { ...post, marks: [...otherMarks, newMark] };
      }
      return post;
    }));

    try {
      await markSnippet(id, type); 
    } catch (error) {
      console.error('Marking failed:', error);
      loadPosts(page); 
    }
  };

  const handleCommentsClick = (id: string) => {
    navigate(`/post/${id}`);
  };

  return (
    <div className="flex flex-col items-center py-10 px-4 bg-white min-h-screen">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-medium text-gray-800 mb-2 font-sans">Welcome to Codelang!</h1>
          <div className="text-5xl font-light text-gray-900">{"</>"}</div>
          {!isAuthenticated && (
            <div className="bg-blue-50 border border-blue-100 rounded-lg p-6 mb-10 transition-all shadow-sm">
              <p className="text-blue-800 mb-4 font-medium">
                Sign in to share your snippets, leave comments and give marks!
              </p>
              <div className="flex justify-center gap-4">
                <Button 
                  variant="primary" 
                  onClick={() => navigate('/login')}
                  className="px-8"
                >
                  Join Community
                </Button>
                <Button 
                  variant="secondary" 
                  onClick={() => navigate('/register')}
                  className="px-8 border border-blue-200"
                >
                  Create Account
                </Button>
              </div>
            </div>
          )}
        </div>
        <div className="space-y-6">
          {posts.map(post => (
            <PostCard 
              key={post.id} 
              snippet={post} 
              isLoggedIn={isAuthenticated}
              onMark={handleMark}
              onCommentsClick={handleCommentsClick}
            />
          ))}
        </div>

        {loading && (
          <div className="text-center py-10 text-gray-400 animate-pulse">Loading posts...</div>
        )}

        {hasMore && !loading && (
          <div className="flex justify-center mt-12">
            <button 
              onClick={handleLoadMore}
              className="text-sm text-blue-500 hover:text-blue-700 font-medium transition-colors"
            >
              Show more...
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
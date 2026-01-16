import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vs } from 'react-syntax-highlighter/dist/esm/styles/prism';
import type { MarkType, SnippetDto } from '../../types/post.types';
import { MessageSquare, ThumbsDown, ThumbsUp } from 'lucide-react';
import { useAuth } from '../../modules/auth/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useCallback } from 'react';

interface PostCardProps {
  snippet: SnippetDto;
  onMark: (id: string, type: MarkType) => void;
  onCommentsClick: (id: string) => void;
  isLoggedIn: boolean;
}

export const PostCard: React.FC<PostCardProps> = ({ snippet, onMark, onCommentsClick, isLoggedIn }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const likesCount = snippet.marks.filter(m => m.type === 'like').length;
  const dislikesCount = snippet.marks.filter(m => m.type === 'dislike').length;
  const myMark = snippet.marks.find(m => m.user?.id === user?.id);
  const hasLiked = myMark?.type === 'like';
  const hasDisliked = myMark?.type === 'dislike';
  const isOwner = user && String(user.id) === String(snippet.user.id);

  const handleEditClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/post/${snippet.id}/edit`);
  }, [navigate, snippet.id]);

  const handleLikeClick = useCallback(() => {
    onMark(snippet.id, 'LIKE');
  }, [onMark, snippet.id]);

  const handleDislikeClick = useCallback(() => {
    onMark(snippet.id, 'DISLIKE');
  }, [onMark, snippet.id]);

  const handleCommentsClick = useCallback(() => {
    onCommentsClick(snippet.id);
  }, [onCommentsClick, snippet.id]);

  return (
    <div className="bg-white border border-gray-200 rounded-sm overflow-hidden shadow-sm">
      <div className="flex justify-between items-center px-4 py-2 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" /></svg>
          </div>
          <span className="text-xs font-medium text-gray-600">{snippet.user.username}</span>
          {isOwner && (
            <button 
              onClick={handleEditClick}
              className="ml-2 text-[10px] text-blue-500 hover:underline uppercase font-bold"
            >
              Edit
            </button>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-gray-400 italic">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 9l3 3-3 3m5 0h3" /></svg>
          <span className="text-xs">{snippet.language}</span>
        </div>
      </div>
      <div className="text-[13px]">
        <SyntaxHighlighter 
          language={snippet.language.toLowerCase()} 
          style={vs}
          showLineNumbers={true}
          lineNumberStyle={{ color: '#cfcfcf', minWidth: '2.5em' }}
          customStyle={{ margin: 0, padding: '15px 10px', backgroundColor: '#fdfdfd' }}
        >
          {snippet.code}
        </SyntaxHighlighter>
      </div>
      <div className="flex justify-between items-center px-4 py-2 border-t border-gray-100 text-gray-400">
        <div className="flex items-center gap-5">
          <button 
            disabled={!isLoggedIn}
            onClick={handleLikeClick}
            className={`flex items-center gap-1.5 transition-colors ${
              hasLiked ? 'text-blue-600' : 'text-gray-500 hover:text-blue-500'
            }`}
          >
            <ThumbsUp size={16} fill={hasLiked ? "currentColor" : "none"} />
            <span className="text-xs font-bold">{likesCount}</span>
          </button>
          <button 
            disabled={!isLoggedIn}
            onClick={handleDislikeClick}
            className={`flex items-center gap-1.5 transition-colors ${
              hasDisliked ? 'text-red-600' : 'text-gray-500 hover:text-red-500'
            }`}
          >
            <ThumbsDown size={16} fill={hasDisliked ? "currentColor" : "none"}/>
            <span className="text-xs font-bold">{dislikesCount}</span>
          </button>
        </div>

        <button onClick={handleCommentsClick} className="flex items-center gap-1.5 text-gray-400 hover:text-blue-500">
          <span className="text-xs font-bold">{snippet.comments.length}</span>
          <MessageSquare size={16} />
        </button>
      </div>
    </div>
  );
};
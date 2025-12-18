import React from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vs } from 'react-syntax-highlighter/dist/esm/styles/prism';
import type { MarkType, SnippetDto } from '../../types/post.types';

interface PostCardProps {
  snippet: SnippetDto;
  onMark: (id: string, type: MarkType) => void;
  onCommentsClick: (id: string) => void;
  isLoggedIn: boolean;
}

export const PostCard: React.FC<PostCardProps> = ({ snippet, onMark, onCommentsClick, isLoggedIn }) => {
  const likesCount = snippet.marks.filter(m => m.type === 'like').length;
  const dislikesCount = snippet.marks.filter(m => m.type === 'dislike').length;
  const commentsCount = snippet.comments.length;
  return (
    <div className="bg-white border border-gray-200 rounded-sm overflow-hidden shadow-sm">
      <div className="flex justify-between items-center px-4 py-2 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" /></svg>
          </div>
          <span className="text-xs font-medium text-gray-600">{snippet.user.username}</span>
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
            onClick={() => onMark(snippet.id, 'LIKE')}
            className="flex items-center gap-1 hover:text-blue-500 transition-colors disabled:opacity-50"
          >
            <span className="text-xs font-bold">{likesCount}</span>
            <span className="text-base">👍</span>
          </button>
          <button 
            disabled={!isLoggedIn}
            onClick={() => onMark(snippet.id, 'DISLIKE')}
            className="flex items-center gap-1 hover:text-red-400 transition-colors disabled:opacity-50"
          >
            <span className="text-xs font-bold">{dislikesCount}</span>
            <span className="text-base">👎</span>
          </button>
        </div>
        
        <button 
          onClick={() => onCommentsClick(snippet.id)}
          className="flex items-center gap-1 hover:text-blue-500 transition-colors"
        >
          <span className="text-xs font-bold">{commentsCount}</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
        </button>
      </div>
    </div>
  );
};
import { useParams } from "react-router-dom";
import { useAuth } from "../../modules/auth/hooks/useAuth";
import { useEffect, useRef, useState } from "react";
import type { CommentDto, MarkType, SnippetDto } from "../../types/post.types";
import { getOneSnippet, markSnippet } from "../../modules/posts/post.api";
import { PostCard } from "../../components/PostCard";
import { MessageSquare, Send } from "lucide-react";
import { Socket } from "socket.io-client";
import { fetchClientApi } from "../../api/fetchClient";

export const PostPage = () => {
  const { id } = useParams<{ id: string }>();
  const { isAuthenticated } = useAuth();
  const [snippet, setSnippet] = useState<SnippetDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState("");
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!id) return;

    getOneSnippet(id)
      .then(setSnippet)
      .catch(console.error)
      .finally(() => setLoading(false));

    // const socket = io("https://codelang.vercel.app", {
    //   transports: ["websocket"],
    //   withCredentials: false,
    //   forceNew: true,
    // });
    // socketRef.current = socket;

    // socket.on("connect", () => {
    //   console.log("Socket connected:", socket.id);
    //   socket.emit("subscribe", { snippetId: Number(id) });
    // });

    // socket.on("connect_error", (err) => {
    //   console.error("Socket connection error:", err.message);
    // });

    // socket.on("comment:create", (newComment: CommentDto) => {
    //   setSnippet((prev) => {
    //     if (!prev) return prev;
    //     if (prev.comments.some(c => c.id === newComment.id)) return prev;
    //     return { ...prev, comments: [...prev.comments, newComment] };
    //   });
    // });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [id]);

  const handleSendComment = async () => {
    if (!commentText.trim() || !id) return;

    try {
      const response = await fetchClientApi.post<{ data: CommentDto }>("/comments", {
        snippetId: Number(id),
        content: commentText
      });
      const newComment = response.data; 
      setSnippet((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          comments: [...prev.comments, newComment]
        };
      });
      setCommentText("");
    } catch (error) { 
      console.error("Failed to send comment", error); 
    }
  };

  const handleMark = async (targetId: string, type: MarkType) => {
    try {
      await markSnippet(targetId, type);
      const updated = await getOneSnippet(targetId);
      setSnippet(updated);
    } catch (error) { console.error(error); }
  };

  if (loading) return <div className="p-10 text-center">Loading snippet...</div>;
  if (!snippet) return <div className="p-10 text-center text-red-500">Post not found</div>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <PostCard 
        snippet={snippet} 
        onMark={handleMark} 
        onCommentsClick={() => {}} 
        isLoggedIn={isAuthenticated}
      />
      <div className="mt-6 bg-white border border-gray-200 rounded-sm shadow-sm">
        <div className="p-4 border-b border-gray-100 flex items-center gap-2 font-bold text-gray-700">
          <MessageSquare size={18} />
          <span>Comments ({snippet.comments.length})</span>
        </div>
        <div className="p-4 space-y-4 max-h-[400px] overflow-y-auto bg-gray-50/50">
          {snippet.comments.map((comment) => (
            <div key={comment.id} className="bg-white p-3 rounded border border-gray-100 shadow-sm">
              <p className="text-[10px] font-bold text-blue-600 uppercase mb-1">{comment.user?.username || "Guest"}</p>
              <p className="text-sm text-gray-800 leading-relaxed">{comment.content}</p>
            </div>
          ))}
        </div>
        {isAuthenticated ? (
          <div className="p-4 border-t border-gray-100 flex gap-2">
            <input 
              type="text" 
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendComment()}
              placeholder="Write your comment..." 
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button onClick={handleSendComment} className="bg-blue-600 text-white p-2 px-4 rounded hover:bg-blue-700 transition-colors">
              <Send size={18} />
            </button>
          </div>
        ) : (
          <div className="p-4 text-center text-sm text-gray-500 italic bg-gray-50">
            Please login to participate in discussion.
          </div>
        )}
      </div>
    </div>
  );
};
import { Eye } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import type { QuestionDto } from "../../modules/questions/questions.types";
import { useAuth } from "../../modules/auth/hooks/useAuth";

interface QuestionCardProps {
  question: QuestionDto;
}

export const QuestionCard = ({ question }: QuestionCardProps) => {
  const {user} = useAuth();
  const navigate = useNavigate();

  const isOwner = user && String(user.id) === String(question.userId);
  return (
    <div className="bg-white border border-gray-200 p-6 md:p-8 shadow-sm relative group hover:border-blue-300 transition-all font-mono">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center border border-gray-100 shrink-0">
          <div className="bg-red-100 w-8 h-8 rounded-full flex items-center justify-center text-xs">
            🎯
          </div>
        </div>
        <div className="flex-1">
          <Link 
            to={`/questions/${question.id}`} 
            className="text-xl text-gray-800 font-medium hover:text-blue-600 transition-colors block mb-1"
          >
            {question.title}
          </Link>
          {isOwner && (
            <button 
              onClick={() => navigate(`/questions/${question.id}/edit`)}
              className="text-[10px] text-blue-500 hover:underline uppercase font-bold"
            >
              Edit
            </button>
          )}
          <div className="text-[10px] text-gray-400 uppercase tracking-wider">
            Аsked by user:
            <Link 
              to={`/user/${question.userId}`} 
              className="text-blue-500 ml-1 hover:underline cursor-pointer font-bold"
            >
              {question.user?.username || 'anonymous'}
            </Link>
          </div>
        </div>
      </div>

      <p className="text-gray-500 text-sm mb-6 leading-relaxed line-clamp-3">
        {question.description}
      </p>

      <div className="flex items-center justify-between">
        <Link 
          to={`/questions/${question.id}`}
          className="text-blue-900 hover:text-blue-600 transition-colors"
        >
          <Eye size={20} />
        </Link>
        <div className="text-[10px] text-gray-300 uppercase">
          id: {question.id}
        </div>
      </div>
    </div>
  );
};
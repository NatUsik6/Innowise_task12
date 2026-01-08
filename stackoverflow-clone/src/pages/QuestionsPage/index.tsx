import { useEffect, useState } from 'react';
import { questionsApi } from '../../modules/questions/questions.api';
import { ChevronLeft, ChevronRight} from 'lucide-react';
import type { QuestionDto } from '../../modules/questions/questions.types';
import { QuestionCard } from '../../components/QuestionCard';

export const QuestionsPage = () => {
  const [questions, setQuestions] = useState<QuestionDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const response = await questionsApi.getQuestions(page, 15, "");
        setQuestions(response.data.data);
        setTotalPages(response.data.meta.totalPages);
      } catch (error) {
        console.error("Failed to fetch questions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [page]);

  if (loading) return <div className="p-10 font-mono text-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-white font-mono">
      <div className="max-w-[1200px] mx-auto px-4 py-8">
        <div className="flex justify-center items-center gap-6 mb-12">
          <button 
            onClick={() => setPage(p => Math.max(p - 1, 1))}
            disabled={page === 1}
            className="text-gray-300 disabled:opacity-20 hover:text-blue-500 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="w-10 h-10 flex items-center justify-center bg-gray-50 border border-gray-100 text-blue-500 font-bold text-sm">
            {page}
          </div>
          <button 
            onClick={() => setPage(p => Math.min(p + 1, totalPages))}
            disabled={page === totalPages}
            className="text-gray-300 disabled:opacity-20 hover:text-blue-500 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        <div className="flex flex-col gap-6">
          {questions.map((q) => (
            <QuestionCard key={q.id} question={q} />
          ))}
        </div>
      </div>
    </div>
  );
};
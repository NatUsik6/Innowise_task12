import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { questionsApi } from "../../modules/questions/questions.api";
import { Button } from "../../ui/Button/Button";
import { Input } from "../../ui/Input/Input";
import { X } from "lucide-react";

export const CreateQuestionPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    attachedCode: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) {
      return;
    }
    setLoading(true);
    try {
      await questionsApi.createQuestion(formData);
      navigate("/questions");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-mono">
      <div className="max-w-5xl mx-auto border-b border-gray-100 py-4 px-6 flex justify-between items-center">
        <h1 className="text-xl text-gray-500 lowercase tracking-tight">Ask a question</h1>
        <button onClick={() => navigate("/questions")} className="text-gray-300 hover:text-gray-600 transition-colors">
          <X size={24} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="max-w-5xl mx-auto p-6 space-y-6">
        <div className="border border-gray-200 rounded-sm overflow-hidden">
          <Input
            placeholder="Question title"
            className="w-full border-none italic text-sm placeholder:text-gray-300"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>
        <div className="border border-gray-200 rounded-sm overflow-hidden">
          <Input
            placeholder="Question description"
            className="w-full border-none italic text-sm placeholder:text-gray-300"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label className="text-[12px] text-gray-400 uppercase tracking-widest">Attached Code:</label>
          <div className="flex border border-gray-100 min-h-[300px] rounded-sm overflow-hidden shadow-inner">
            <div className="w-10 bg-gray-50 border-r border-gray-100 flex flex-col items-center pt-3 text-gray-300 text-[11px] select-none">
              1
            </div>
            <textarea
              className="flex-1 p-3 outline-none font-mono text-sm bg-blue-50/5 text-gray-700 resize-none"
              placeholder="// Paste your code here..."
              spellCheck={false}
              value={formData.attachedCode}
              onChange={(e) => setFormData({ ...formData, attachedCode: e.target.value })}
            />
          </div>
        </div>
        <div className="flex justify-end pt-4">
          <Button 
            type="submit" 
            disabled={loading || !formData.title.trim()}
            className="bg-[#005fb8] text-white px-10 py-2 rounded-sm uppercase text-xs tracking-widest hover:bg-blue-700"
          >
            {loading ? "Posting..." : "Post"}
          </Button>
        </div>
      </form>
    </div>
  );
};
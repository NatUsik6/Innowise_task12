import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { questionsApi } from "../../modules/questions/questions.api";
import { Button } from "../../ui/Button/Button";
import { Input } from "../../ui/Input/Input";
import { Save, X } from "lucide-react";

export const EditQuestionPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    attachedCode: ""
  });

  useEffect(() => {
    if (!id) return;

    const loadQuestionData = async () => {
      try {
        const response = await questionsApi.getOneQuestion(id);
        const q = response.data;
        setFormData({
          title: q.title,
          description: q.description,
          attachedCode: q.attachedCode || ""
        });
      } catch (error) {
        console.error("Failed to load question:", error);
        navigate("/questions");
      } finally {
        setLoading(false);
      }
    };

    loadQuestionData();
  }, [id, navigate]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !formData.title.trim() || !formData.description.trim()) return;
    setIsSaving(true);
    try {
      await questionsApi.updateQuestion(id, formData);
      navigate("/questions");
    } catch (error) {
      console.error("Failed to update question:", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return <div className="p-10 font-mono text-center animate-pulse text-gray-400">Loading question data...</div>;
  }

return (
    <div className="min-h-screen bg-white font-mono">
      <div className="max-w-5xl mx-auto border-b border-gray-100 py-4 px-6 flex justify-between items-center">
        <h1 className="text-xl text-gray-500 lowercase tracking-tight">
          Edit question <span className="text-blue-400">#{id}</span>
        </h1>
        <button onClick={() => navigate("/questions")} className="text-gray-300 hover:text-gray-600 transition-colors">
          <X size={24} />
        </button>
      </div>
      <form onSubmit={handleUpdate} className="max-w-5xl mx-auto p-6 space-y-6">
        <div className="border border-gray-200 rounded-sm overflow-hidden">
          <Input
            placeholder="Question title"
            className="w-full border-none italic text-sm"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
        </div>
        <div className="border border-gray-200 rounded-sm overflow-hidden">
          <Input
            placeholder="Question description"
            className="w-full border-none italic text-sm"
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
              placeholder="// Edit your code..."
              spellCheck={false}
              value={formData.attachedCode}
              onChange={(e) => setFormData({ ...formData, attachedCode: e.target.value })}
            />
          </div>
        </div>
        <div className="flex justify-end pt-4">
          <Button 
            type="submit" 
            disabled={isSaving || !formData.title.trim()}
            className="bg-[#005fb8] text-white px-10 py-2 rounded-sm uppercase text-xs tracking-widest hover:bg-blue-700 flex items-center gap-2"
          >
            {isSaving ? "Saving..." : "Save Changes"}
            <Save size={16} />
          </Button>
        </div>
      </form>
    </div>
  );
};
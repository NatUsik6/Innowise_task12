import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getOneSnippet, getLanguages, updateSnippet } from "../../modules/posts/post.api";
import { Save, ArrowLeft } from "lucide-react";
import { Button } from "../../ui/Button/Button";

export const EditPostPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("");
  const [languages, setLanguages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    const loadData = async () => {
      try {
        const [langs, snippet] = await Promise.all([
          getLanguages(),
          getOneSnippet(id)
        ]);
        setLanguages(langs);
        setCode(snippet.code);
        setLanguage(snippet.language);
      } catch (err) {
        console.error("Failed to load snippet data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !code.trim()) return;
    setIsSaving(true);
    setStatusMessage("");
    try {
      const result = await updateSnippet(id, { code, language });
      if (result.affected > 0) {
        navigate(`/post/${id}`);
      } else {
        setStatusMessage("No changes were made.");
      }
    } catch (error) {
      console.error("Failed to update snippet", error);
    } finally {
      setIsSaving(false);
    }
  };

  if (loading) {
    return <div className="p-10 font-mono text-center">Loading snippet data...</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-8 font-mono">
      <div className="flex items-center gap-4 mb-8">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          title="Go back"
        >
          <ArrowLeft size={24} className="text-gray-600" />
        </button>
        <h1 className="text-3xl text-gray-800 uppercase italic font-bold tracking-tighter">
          Edit snippet <span className="text-blue-500">#{id}</span>
        </h1>
      </div>
      <form onSubmit={handleSubmit} className="space-y-8 bg-white border border-gray-200 p-8 shadow-sm">
        <div className="space-y-2">
          <label className="block text-sm font-bold text-gray-400 uppercase tracking-widest">
            Select Language:
          </label>
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full border-b-2 border-gray-100 bg-gray-50/50 p-4 outline-none focus:border-blue-500 transition-all text-gray-700 font-bold"
          >
            {languages.map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>
        <div className="border border-gray-200">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Edit your code here..."
            className="w-full h-80 p-4 font-mono text-sm bg-gray-900 text-gray-100 outline-none resize-none"
            spellCheck={false}
          />
        </div>
        <div className="flex justify-end gap-4">
          {statusMessage && (
            <p className="text-sm text-orange-500 font-mono italic mb-4">
              {statusMessage}
            </p>
          )}
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate(`/post/${id}`)}
            className="px-6 border border-gray-300"
          >
            Discard
          </Button>
          <Button
            type="submit"
            disabled={isSaving || !code.trim()}
            className="bg-[#2e9d46] hover:bg-green-700 text-white px-8 flex items-center gap-2"
          >
            {isSaving ? "Saving..." : "Update Post"}
            <Save size={18} />
          </Button>
        </div>
      </form>
    </div>
  );
};
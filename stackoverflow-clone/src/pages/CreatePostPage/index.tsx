import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { createSnippet, getLanguages } from "../../modules/posts/post.api";
import { Save } from "lucide-react";

export const CreatePostPage = () => {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("JavaScript");
  const [languages, setLanguages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getLanguages()
      .then(data => {
        setLanguages(data);
        if (data.length > 0) setLanguage(data[0]);
      })
      .catch(console.error);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setLoading(true);
    try {
      const newSnippet = await createSnippet({ code, language });
      navigate(`/post/${newSnippet.id}`);
    } catch (error) {
      console.error("Failed to create snippet", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-mono text-center mb-12 text-gray-800">
        Create new snippet
      </h1>
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-2">
          <label className="block text-sm font-bold text-gray-700 uppercase tracking-wide">Language:</label>
          <select 
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full border-b-2 border-gray-200 bg-gray-50/50 p-3 outline-none focus:border-blue-500 transition-colors text-gray-700"
          >
            {languages.length === 0 ? (
              <option disabled>Loading languages...</option>
            ) : (
              languages.map(lang => (
                <option key={lang} value={lang}>{lang}</option>
              ))
            )}
          </select>
        </div>
        <div className="p-0">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="// Paste your code here..."
            className="w-full h-80 p-4 font-mono text-sm bg-gray-900 text-gray-100 outline-none resize-none"
            spellCheck={false}
          />
        </div>
        <button
          type="submit"
          disabled={loading || !code.trim()}
          className="bg-blue-600 text-white px-6 py-2 rounded font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center gap-2"
        >
          {loading ? "Posting..." : "Create Post"}
          <Save size={18} />
        </button>
      </form>
    </div>
  );
};
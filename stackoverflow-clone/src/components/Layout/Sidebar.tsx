import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../modules/auth/hooks/useAuth";
import { ChevronLeft, FileCode, FolderOpen, HelpCircle, Home, User, Users } from "lucide-react";

export const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const menuItems = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'My Account', path: '/account', icon: <User size={18} /> },
    { name: 'Post snippet', path: '/create', icon: <FileCode size={18} /> },
    { name: 'My snippets', path: '/my-posts', icon: <FolderOpen size={18} /> },
    { name: 'Questions', path: '/questions', icon: <HelpCircle size={18} /> },
    { name: 'Users', path: '/users', icon: <Users size={18} /> },
  ];
  console.log("Current user in Sidebar:", user)
  return (
    <aside className="w-64 bg-[#005fb8] text-white flex flex-col h-screen sticky top-0">
      <div className="p-4 flex items-center gap-3 border-b border-blue-400/30">
        <div className="w-10 h-10 bg-blue-800 rounded-full flex-shrink-0 border-2 border-white/20 flex items-center justify-center shadow-inner">
          <span className="text-white font-bold text-lg uppercase">
            {user?.username?.[0] || 'G'}
          </span>
        </div>
        
        <div className="overflow-hidden flex-1">
          <p className="text-sm font-semibold truncate">
            {user?.username || 'Guest'}
          </p>
        </div>
        
        <button className="ml-auto opacity-70 hover:opacity-100 transition-opacity">
          <ChevronLeft size={16} />
        </button>
      </div>
      <nav className="flex-1 py-4">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-4 px-6 py-3 text-sm transition-colors ${
              location.pathname === item.path 
                ? 'bg-white/10 border-l-4 border-white' 
                : 'hover:bg-white/5'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};
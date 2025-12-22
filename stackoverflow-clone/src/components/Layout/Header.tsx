import { Earth } from "lucide-react";
import { useAuth } from "../../modules/auth/hooks/useAuth";

export const Header = () => {
  const { logout, isAuthenticated } = useAuth();

  return (
    <header className="bg-[#005fb8] text-white h-14 flex items-center justify-between px-6 shadow-md z-10">
      <div className="flex items-center gap-2 font-bold tracking-wider">
        <span className="text-xl">{"</>"}</span>
        <span>CODELANG</span>
      </div>

      <div className="flex items-center gap-4">
        {isAuthenticated && (
          <button 
            onClick={logout}
            className="text-xs border border-white/50 px-3 py-1 rounded hover:bg-white hover:text-blue-600 transition-all uppercase font-medium"
          >
            Sign Out
          </button>
        )}
        <div className="flex items-center gap-1 text-xs opacity-80 cursor-pointer hover:opacity-100">
         <Earth size={18} /> EN
        </div>
      </div>
    </header>
  );
};
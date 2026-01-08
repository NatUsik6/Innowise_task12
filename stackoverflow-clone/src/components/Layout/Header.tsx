import { Earth } from "lucide-react";
import { useAuth } from "../../modules/auth/hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../../ui/Button/Button";

export const Header = () => {
  const { logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="bg-[#005fb8] text-white h-14 flex items-center justify-between px-6 shadow-md z-10">
      <Link to="/" className="flex items-center gap-2 font-bold tracking-wider">
        <span className="text-xl">{"</>"}</span>
        <span>CODELANG</span>
      </Link>
      <div className="flex items-center gap-4">
        {isAuthenticated ? (
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              onClick={() => navigate('/questions/create')}
              className="text-xs h-8 px-4 uppercase bg-transparent border border-white hover:bg-white hover:text-[#005fb8] transition-colors"
            >
              Ask question
            </Button>
            <Button
              variant="secondary" 
              onClick={logout}
              className="text-xs h-8 px-4 uppercase border border-transparent "
            >
              Sign Out
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Button 
              variant="secondary"
              onClick={() => navigate('/login')}
              className="text-xs h-8 px-3 uppercase bg-white text-[#005fb8] hover:bg-blue-50"
            >
              Sign In
            </Button>
          </div>
        )}
        <div className="flex items-center gap-1 text-xs opacity-80 cursor-pointer hover:opacity-100">
         <Earth size={18} /> EN
        </div>
      </div>
    </header>
  );
};
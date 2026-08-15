import { Bell, LogOut, RotateCcw } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useStore } from "@/store/useStore";
import { useNavigate } from "react-router-dom";

export function Topbar() {
  const { user, setUser } = useStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-[50] w-full h-16 bg-[#0F172A] border-b border-white/5 px-6 md:px-10 flex items-center justify-between shadow-sm backdrop-blur-md transition-all duration-300">
      {/* Tricolor Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] flex">
        <div className="flex-1 bg-[#FF9933]"></div>
        <div className="flex-1 bg-[#FFFFFF]"></div>
        <div className="flex-1 bg-[#138808]"></div>
      </div>

      {/* Brand Section */}
      <div className="flex items-center">
        <div className="relative flex-shrink-0">
          <div className="absolute inset-0 bg-[#6C5CE7] blur-[8px] opacity-30 rounded-full" />
          <div className="relative w-8 h-8 rounded-lg bg-gradient-to-tr from-[#6C5CE7] to-[#00D1B2] shadow-lg flex items-center justify-center border border-white/10">
             <div className="w-3 h-3 bg-white rounded-full opacity-20" />
          </div>
        </div>
        <span className="ml-3 font-black text-xl text-white tracking-tighter">
          SMART<span className="text-[#00D1B2]">HUB</span>
        </span>
      </div>

      <div className="flex items-center space-x-3 md:space-x-6">
        <button className="relative p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-white/10">
          <Bell size={20} className="md:w-5 md:h-5" />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-[#00D1B2] rounded-full shadow-[0_0_8px_#00D1B2]"></span>
        </button>

        <div className="h-6 md:h-8 w-[1px] bg-white/10" />

        <div className="flex items-center gap-2 md:gap-4">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-xs md:text-sm font-medium text-white">{user?.name || "Citizen"}</p>
              <p className="text-[8px] md:text-[10px] uppercase tracking-wider text-slate-500 font-bold">{user?.role || "USER"}</p>
            </div>
            <Avatar className="h-8 w-8 md:h-10 md:w-10 border-2 border-[#6C5CE7]/50">
              <AvatarImage src={`https://i.pravatar.cc/150?u=${user?.email}`} />
              <AvatarFallback className="bg-slate-800 text-white">{user?.name?.charAt(0) || "U"}</AvatarFallback>
            </Avatar>
          </div>

          <button 
            onClick={() => {
              localStorage.removeItem("recent_complaints");
              window.location.reload();
            }}
            className="flex items-center gap-1.5 md:gap-2 p-2 px-2 md:px-3 text-slate-400 hover:bg-white/10 rounded-lg transition-all"
            title="Clear Local Complaints"
          >
            <RotateCcw className="w-4 h-4 md:w-[18px] md:h-[18px]" />
            <span className="text-[10px] font-bold uppercase tracking-wider hidden lg:block">Reset Data</span>
          </button>

          <button 
            onClick={handleLogout}
            className="flex items-center gap-1.5 md:gap-2 p-2 px-2 md:px-3 text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
            title="Log Out"
          >
            <LogOut className="w-4 h-4 md:w-[18px] md:h-[18px]" />
            <span className="text-[10px] font-bold uppercase tracking-wider hidden lg:block">Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}

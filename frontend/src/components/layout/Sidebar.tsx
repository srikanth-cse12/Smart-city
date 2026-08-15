import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, FileText, List, BarChart2 } from "lucide-react";
import { clsx } from "clsx";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
  { icon: FileText, label: "Report Issue", path: "/raise-complaint" },
  { icon: List, label: "Complaints", path: "/complaints" },
  { icon: BarChart2, label: "Analytics", path: "/admin" },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <aside
      className="fixed left-0 top-16 z-40 h-[calc(100vh-64px)] w-20 hover:w-60 bg-[#0F172A]/80 backdrop-blur-xl border-r border-white/10 transition-all duration-300 overflow-hidden flex flex-col shadow-[0_4px_16px_rgba(0,0,0,0.5)] group"
    >
      <nav className="flex-1 px-4 py-8 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <Link key={item.path} to={item.path}>
              <div
                className={clsx(
                  "flex items-center px-4 py-3 rounded-xl transition-all duration-300 relative group overflow-hidden cursor-pointer",
                  isActive
                    ? "text-white bg-white/10"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#6C5CE7] rounded-r-full shadow-[0_0_10px_#6C5CE7]" />
                )}
                <item.icon
                  size={22}
                  className={clsx(
                    "flex-shrink-0 transition-colors",
                    isActive && "text-[#00D1B2]"
                  )}
                />
                <span className="ml-4 font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Made in India Footer */}
      <div className="p-6 border-t border-white/5 whitespace-nowrap overflow-hidden">
        <div className="flex items-center group/mii">
          <div className="flex flex-col space-y-[2px] mr-3 opacity-60 group-hover/mii:opacity-100 transition-opacity">
            <div className="w-6 h-[2px] bg-[#FF9933]"></div>
            <div className="w-6 h-[2px] bg-[#FFFFFF]"></div>
            <div className="w-6 h-[2px] bg-[#138808]"></div>
          </div>
          <div className="flex flex-col opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Digital India</span>
            <span className="text-[10px] font-medium text-slate-400">Made with ❤️ in India</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

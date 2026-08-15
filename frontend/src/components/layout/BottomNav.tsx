import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, FileText, List, BarChart2 } from "lucide-react";
import { motion } from "framer-motion";
import { clsx } from "clsx";

const navItems = [
  { icon: LayoutDashboard, label: "Home", path: "/dashboard" },
  { icon: FileText, label: "Report", path: "/raise-complaint" },
  { icon: List, label: "Feed", path: "/complaints" },
  { icon: BarChart2, label: "Admin", path: "/admin" },
];

const BottomNav = () => {
  const location = useLocation();

  return (
    <nav className="fixed bottom-6 left-6 right-6 z-50 h-16 bg-[#0F172A]/80 backdrop-blur-2xl border border-white/10 rounded-2xl flex items-center justify-around px-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
      {navItems.map((item) => {
        const isActive = location.pathname.startsWith(item.path);
        return (
          <Link key={item.path} to={item.path} className="relative flex flex-col items-center justify-center w-12 h-12">
            {isActive && (
              <motion.div
                layoutId="mobileActiveTab"
                className="absolute inset-0 bg-[#6C5CE7]/20 rounded-xl"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
            <item.icon
              size={20}
              className={clsx(
                "transition-all duration-300 relative z-10",
                isActive ? "text-[#6C5CE7] scale-110" : "text-slate-400"
              )}
            />
            <span className={clsx(
              "text-[9px] font-bold mt-1 uppercase tracking-tighter relative z-10",
              isActive ? "text-white" : "text-slate-500"
            )}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
};

export default BottomNav;

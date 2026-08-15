import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export default function BaseLayout() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-200">
      <Sidebar />
      <div className="pl-20 transition-all duration-300 min-h-screen flex flex-col">
        <Topbar />
        <main className="flex-1 p-8 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

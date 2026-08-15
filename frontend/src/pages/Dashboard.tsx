import { Link } from "react-router-dom";
import { AlertTriangle, Clock, Activity, CheckCircle, ChevronRight, Zap } from "lucide-react";
import { ComplaintMap } from "../components/dashboard/ComplaintMap";
import { Progress } from "@/components/ui/progress";

const stats = [
  { label: "Total Complaints", value: "2,543", icon: Activity, color: "text-blue-400", bg: "bg-blue-400/10" },
  { label: "Resolved", value: "89%", icon: CheckCircle, color: "text-[#00D1B2]", bg: "bg-[#00D1B2]/10" },
  { label: "Active Issues", value: "342", icon: Clock, color: "text-yellow-400", bg: "bg-yellow-400/10" },
  { label: "Critical", value: "18", icon: AlertTriangle, color: "text-red-400", bg: "bg-red-400/10" },
];

const liveFeed = [
  { id: 1, title: "Massive Pothole", location: "Downtown Ave", status: "PENDING", priority: "HIGH" },
  { id: 2, title: "Water Leakage", location: "Sector 4", status: "IN_PROGRESS", priority: "MEDIUM" },
  { id: 3, title: "Streetlight Broken", location: "West End", status: "RESOLVED", priority: "LOW" },
];

export default function Dashboard() {
  return (
    <div className="space-y-4 pb-4">
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3 relative p-6 rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#0F172A] border border-white/10 shadow-lg overflow-hidden h-[180px]">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Activity size={100} />
          </div>
          <h1 className="text-2xl font-bold text-white mb-1">Bharat Smart City <span className="text-[#FF9933]">Hub</span></h1>
          <p className="text-xs text-slate-400 mb-4 max-w-sm">Empowering citizens with world-class infrastructure and AI insights.</p>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className="text-3xl font-extrabold text-[#00D1B2]">85<span className="text-lg text-slate-500">/100</span></div>
            <div className="flex-1 max-w-[200px]">
              <Progress value={85} className="h-2 bg-white/10" />
            </div>
          </div>

          <Link to="/raise-complaint" className="inline-flex items-center px-4 py-2 rounded-full bg-[#6C5CE7] hover:bg-[#5a4cd1] text-xs text-white font-semibold transition-all">
            Report Issue <ChevronRight className="ml-1 w-4 h-4" />
          </Link>
        </div>

        {/* AI Insights Panel - Compact */}
        <div className="p-4 rounded-2xl bg-[#1E293B]/80 backdrop-blur-md border border-white/10 shadow-lg flex flex-col h-[180px]">
          <div className="flex items-center mb-3">
            <Zap size={18} className="text-[#6C5CE7] mr-2" />
            <h2 className="text-sm font-bold uppercase tracking-wider">AI Insights</h2>
          </div>
          <div className="space-y-2 flex-1 overflow-hidden">
            <div className="p-2 rounded-lg bg-red-400/5 border border-red-400/10">
              <p className="text-[10px] text-slate-300">Sector 4: Water leakages detected.</p>
            </div>
            <div className="p-2 rounded-lg bg-yellow-400/5 border border-yellow-400/10">
              <p className="text-[10px] text-slate-300">Pothole reports up by 40%.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid - Smaller */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="p-4 rounded-xl bg-[#1E293B] border border-white/5 flex items-center justify-between"
          >
            <div>
              <p className="text-[10px] font-medium text-slate-500 mb-0.5">{stat.label}</p>
              <p className="text-xl font-bold text-white">{stat.value}</p>
            </div>
            <div className={`p-2 rounded-lg ${stat.bg} ${stat.color}`}>
              <stat.icon size={18} />
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area - Side by Side */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[calc(100vh-420px)] min-h-[300px]">
        {/* Map Section */}
        <div className="lg:col-span-2 flex flex-col space-y-2 h-full">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">Operations Map</h2>
          <div className="flex-1 rounded-2xl overflow-hidden border border-white/10 relative">
            <ComplaintMap />
          </div>
        </div>

        {/* Live Feed - Compact List */}
        <div className="flex flex-col space-y-2 h-full">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 px-1">Recent Activity</h2>
          <div className="flex-1 space-y-2 overflow-hidden">
            {liveFeed.map((item) => (
              <div 
                key={item.id}
                className="p-3 rounded-xl bg-[#1E293B]/40 border border-white/5 flex flex-col"
              >
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-xs font-bold text-slate-300">{item.title}</h3>
                  <span className={`text-[8px] px-1.5 py-0.5 rounded-md font-bold ${
                    item.priority === 'HIGH' ? 'bg-red-500/10 text-red-400' :
                    item.priority === 'MEDIUM' ? 'bg-yellow-500/10 text-yellow-400' :
                    'bg-green-500/10 text-green-400'
                  }`}>
                    {item.priority}
                  </span>
                </div>
                <div className="flex items-center justify-between text-[9px] text-slate-500">
                  <span>📍 {item.location}</span>
                  <span className="opacity-60">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

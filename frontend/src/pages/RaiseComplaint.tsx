import { useState, useRef } from "react";
import { Upload, MapPin, Send, Loader2, CheckCircle, X, FileText, LocateFixed } from "lucide-react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../config/constants";

const categories = [
  { id: "waste", name: "Waste Management", icon: "🗑️" },
  { id: "water", name: "Water Supply", icon: "🚰" },
  { id: "electricity", name: "Electricity/Grid", icon: "⚡" },
  { id: "roads", name: "Roads & Traffic", icon: "🛣️" },
  { id: "safety", name: "Public Safety", icon: "🛡️" },
  { id: "other", name: "Other", icon: "📍" },
];

export default function RaiseComplaint() {
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [category, setCategory] = useState("waste");
  const [priority, setPriority] = useState("MEDIUM");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleDetectLocation = () => {
    if (!navigator.geolocation) return;
    
    setIsDetecting(true);
    navigator.geolocation.getCurrentPosition(async (position) => {
      const { latitude, longitude } = position.coords;
      setCoords({ lat: latitude, lng: longitude });
      
      try {
        const response = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
        if (response.data && response.data.display_name) {
          setLocation(response.data.display_name);
        }
      } catch (err) {
        console.error("Geocoding error", err);
        setLocation(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
      } finally {
        setIsDetecting(false);
      }
    }, (err) => {
      console.error(err);
      setIsDetecting(false);
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
      } else {
        setPreviewUrl(null);
      }
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !location) return;

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("title", categories.find(c => c.id === category)?.name + " Issue");
      formData.append("description", description);
      formData.append("location", location);
      formData.append("category", category);
      formData.append("priority", priority);
      if (selectedFile) {
        formData.append("file", selectedFile);
      }

      // Always sync to local storage for offline support
      const newComplaint = {
        id: `CITY-${Math.floor(1000 + Math.random() * 9000)}`,
        lat: coords?.lat || 28.6139 + (Math.random() - 0.5) * 0.1,
        lng: coords?.lng || 77.2090 + (Math.random() - 0.5) * 0.1,
        priority: priority === 'HIGH' ? 'Critical' : priority === 'MEDIUM' ? 'Warning' : 'Nominal',
        category: categories.find(c => c.id === category)?.name,
        description,
        date: new Date().toISOString().split('T')[0],
        status: 'Active',
        isNew: true
      };
      
      const cached = JSON.parse(localStorage.getItem("recent_complaints") || "[]");
      localStorage.setItem("recent_complaints", JSON.stringify([newComplaint, ...cached]));

      try {
        const token = localStorage.getItem("token");
        await axios.post(`${API_BASE_URL}/complaints`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
            "Authorization": token ? `Bearer ${token}` : ""
          }
        });
      } catch (error) {
        console.warn("Backend offline, complaint saved locally only:", error);
      }

      setSuccess(true);
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (error) {
      console.error("Critical error in submission flow:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-24 h-24 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
          <CheckCircle size={48} />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Complaint Registered!</h2>
        <p className="text-slate-400">Your report has been successfully filed under <span className="text-white font-semibold">{priority}</span> priority.</p>
        <p className="text-slate-400">Updating live operations map...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Report an Issue</h1>
        <p className="text-slate-400">Quickly report infrastructure problems in your area. Our team will look into it promptly.</p>
      </div>

      <div className="bg-[#1E293B]/80 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#6C5CE7]/20 blur-[100px] rounded-full pointer-events-none" />
        
        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {categories.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={`cursor-pointer p-3 rounded-xl border transition-all flex flex-col items-center justify-center text-center space-y-1 ${
                    category === c.id 
                      ? "bg-[#6C5CE7]/20 border-[#6C5CE7] text-white" 
                      : "bg-[#0F172A]/50 border-white/5 text-slate-400 hover:border-white/20"
                  }`}
                >
                  <span className="text-xl">{c.icon}</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{c.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Describe the issue</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-[#0F172A]/50 border border-white/10 rounded-xl p-4 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-[#6C5CE7] focus:border-transparent transition-all outline-none resize-none min-h-[100px]"
              placeholder="Provide a clear description of the problem..."
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Location</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-slate-500">
                  <MapPin size={18} />
                </div>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#0F172A]/50 border border-white/10 rounded-xl py-2.5 px-4 pl-12 pr-12 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-[#6C5CE7] focus:border-transparent transition-all outline-none"
                  placeholder="Street, area or landmark"
                  required
                />
                <button
                  type="button"
                  onClick={handleDetectLocation}
                  disabled={isDetecting}
                  className="absolute inset-y-0 right-2 flex items-center px-2 text-slate-400 hover:text-[#00D1B2] transition-colors"
                  title="Detect Live Location"
                >
                  {isDetecting ? <Loader2 size={18} className="animate-spin" /> : <LocateFixed size={18} />}
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Priority Level</label>
              <div className="flex bg-[#0F172A]/50 border border-white/10 rounded-xl p-1">
                {["LOW", "MEDIUM", "HIGH"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPriority(p)}
                    className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                      priority === p 
                        ? p === "HIGH" ? "bg-red-500 text-white" : p === "MEDIUM" ? "bg-yellow-500 text-white" : "bg-green-500 text-white"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Attach Photo or Document</label>
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*,.pdf,.doc,.docx"
            />
            
              {!selectedFile ? (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-white/10 hover:border-[#6C5CE7]/50 transition-colors rounded-xl p-6 text-center bg-[#0F172A]/30 cursor-pointer group"
                >
                  <Upload size={24} className="mx-auto text-slate-500 group-hover:text-[#6C5CE7] mb-2 transition-colors" />
                  <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors font-medium">Click to upload or drag and drop</p>
                </div>
              ) : (
                <div className="relative border border-[#6C5CE7]/30 rounded-xl p-3 bg-[#6C5CE7]/10 flex items-center group">
                  {previewUrl ? (
                    <img src={previewUrl} alt="Preview" className="w-12 h-12 rounded-lg object-cover mr-3 border border-white/10" />
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center mr-3 border border-white/10">
                      <FileText size={20} className="text-slate-400" />
                    </div>
                  )}
                  <div className="flex-1 overflow-hidden">
                    <p className="text-xs font-bold text-white truncate">{selectedFile.name}</p>
                    <p className="text-[10px] text-slate-400">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  <button 
                    type="button"
                    onClick={removeFile}
                    className="p-1.5 hover:bg-red-500/20 text-slate-400 hover:text-red-400 rounded-full transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>
              )}
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting || !description || !location}
              className="w-full bg-[#6C5CE7] hover:bg-[#5a4cd1] text-white py-3.5 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(108,92,231,0.4)] hover:shadow-[0_0_30px_rgba(108,92,231,0.6)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={20} className="animate-spin mr-2" />
                  Processing Report...
                </>
              ) : (
                <>
                  Submit Formal Report
                  <Send size={18} className="ml-2" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

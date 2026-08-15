import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { MapPin, ShieldCheck } from 'lucide-react';

// Custom Marker Creator
const createCustomIcon = (color: string, isNew?: boolean) => {
  const iconMarkup = renderToStaticMarkup(
    <div className={`relative flex items-center justify-center transform transition-all duration-300 hover:scale-125 ${isNew ? 'animate-bounce' : ''}`}>
      <div className={`absolute w-8 h-8 rounded-full ${isNew ? 'bg-blue-400/40 animate-ping' : 'bg-white/20 animate-ping'}`} />
      <MapPin size={32} color={color} fill={color} className="drop-shadow-[0_0_10px_rgba(0,0,0,0.5)]" />
      <div className={`absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full border-2 ${isNew ? 'border-blue-500' : 'border-slate-900'}`} />
    </div>
  );
  
  return L.divIcon({
    html: iconMarkup,
    className: 'custom-leaflet-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });
};

const initialComplaints = [
  { id: 1, lat: 28.6139, lng: 77.2090, priority: 'HIGH', title: 'Power Outage - New Delhi', description: 'Transformer failure in Connaught Place.' },
  { id: 2, lat: 19.0760, lng: 72.8777, priority: 'MEDIUM', title: 'Water Supply - Mumbai', description: 'Pipeline maintenance in Bandra.' },
  { id: 3, lat: 12.9716, lng: 77.5946, priority: 'LOW', title: 'Smart Lighting - Bengaluru', description: 'Upgrading to IoT sensors in Indiranagar.' },
  { id: 4, lat: 22.5726, lng: 88.3639, priority: 'HIGH', title: 'Traffic Congestion - Kolkata', description: 'Emergency road repairs near Howrah Bridge.' },
  { id: 5, lat: 13.0827, lng: 80.2707, priority: 'MEDIUM', title: 'Sanitation - Chennai', description: 'Scheduled waste collection delayed.' },
];

const getColor = (priority: string) => {
  if (priority === 'HIGH' || priority === 'Critical') return '#ff4757';
  if (priority === 'MEDIUM' || priority === 'Warning') return '#ffa502';
  return '#2ed573';
};

export function ComplaintMap() {
  const [allComplaints, setAllComplaints] = useState(initialComplaints);
  const center: [number, number] = [20.5937, 78.9629]; // India Center

  useEffect(() => {
    const cached = JSON.parse(localStorage.getItem("recent_complaints") || "[]");
    setAllComplaints([...cached, ...initialComplaints]);
  }, []);

  return (
    <div className="w-full h-[450px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-white/10 relative group">
      {/* ... */}
      <MapContainer 
        center={center} 
        zoom={5} 
        scrollWheelZoom={false}
        className="w-full h-full grayscale-[0.2] contrast-[1.1]"
        style={{ background: '#0f172a' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        
        {allComplaints.map((c: any) => (
          <Marker 
            key={c.id} 
            position={[c.lat, c.lng]} 
            icon={createCustomIcon(getColor(c.priority), c.isNew)}
          >
            <Popup className="custom-popup">
              <div className="p-1 min-w-[150px]">
                <div className="flex items-center justify-between border-b pb-1 mb-1">
                   <h3 className="font-bold text-slate-900">{c.title || c.category}</h3>
                   {c.isNew && <span className="text-[8px] bg-blue-500 text-white px-1 rounded animate-pulse">NEW</span>}
                </div>
                <p className="text-xs text-slate-600">{c.description}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    (c.priority === 'HIGH' || c.priority === 'Critical') ? 'bg-red-100 text-red-600' :
                    (c.priority === 'MEDIUM' || c.priority === 'Warning') ? 'bg-orange-100 text-orange-600' :
                    'bg-green-100 text-green-600'
                  }`}>
                    {c.priority}
                  </span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Made in India Badge */}
      <div className="absolute bottom-4 left-4 z-[1000] opacity-60 group-hover:opacity-100 transition-opacity">
        <div className="flex flex-col items-start bg-slate-900/60 backdrop-blur-sm p-3 rounded-lg border border-white/10">
          <div className="flex space-x-1 mb-1">
            <div className="w-6 h-1 bg-[#FF9933]"></div>
            <div className="w-6 h-1 bg-[#FFFFFF]"></div>
            <div className="w-6 h-1 bg-[#138808]"></div>
          </div>
          <span className="text-[10px] text-slate-300 font-medium">Proudly Made in India</span>
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import api from '../services/api';
import { MapPin, Camera, Eye } from 'lucide-react';

// Fix Leaflet's default icon path issues in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const PublicPortal = () => {
  const navigate = useNavigate();
  const [tenders, setTenders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTenders = async () => {
      try {
        const res = await api.getTenders();
        if (res.success) {
          setTenders(res.data);
        }
      } catch (err) {
        console.error('Failed to fetch public tenders', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTenders();
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-2">Public Dashboard & Infrastructure Map</h1>
      <p className="text-center text-gray-400 mb-8 max-w-2xl mx-auto">
        Full transparency on allocated budgets, contractors, and project progress.
      </p>

      {/* Map Container */}
      <div className="card mb-12 p-0 overflow-hidden h-[400px] sm:h-[500px] shadow-lg rounded-2xl relative z-0 border-4 border-gray-800">
        <MapContainer 
          center={[20.5937, 78.9629]} 
          zoom={5} 
          scrollWheelZoom={false} 
          className="w-full h-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {tenders.map((tender) => {
            if (tender.location && tender.location.lat && tender.location.lng) {
              return (
                <Marker key={tender._id} position={[tender.location.lat, tender.location.lng]}>
                  <Popup className="rounded-lg shadow-md">
                    <div className="p-1">
                      <strong className="block text-base mb-1 text-slate-900">{tender.title}</strong>
                      <span className="block text-sm text-slate-700">Budget: ₹{tender.budget.toLocaleString()}</span>
                      <span className="inline-block mt-1 text-xs px-2 py-1 bg-slate-900 rounded text-white font-semibold uppercase">
                        Status: {tender.status === 'awarded' ? 'ASSIGNED' : tender.status}
                      </span>
                    </div>
                  </Popup>
                </Marker>
              );
            }
            return null;
          })}
        </MapContainer>
      </div>

      <div className="flex items-center gap-2 mb-6">
        <MapPin className="w-6 h-6 text-primary" />
        <h2 className="text-2xl font-bold text-white">Live Tracked Projects</h2>
      </div>

      {loading ? (
        <p className="text-gray-400 text-center py-8">Loading projects...</p>
      ) : tenders.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No public projects available at the moment.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tenders.map(tender => {
            const isAssigned = tender.status === 'awarded';
            const statusColor = isAssigned ? 'text-green-400 bg-green-900/30 border-green-700' : 
                              tender.status === 'open' ? 'text-amber-400 bg-amber-900/30 border-amber-700' : 
                              'text-slate-300 bg-slate-700 border-slate-600';
            
            const utilPercent = tender.budget > 0 ? Math.round((tender.fundUtilization / tender.budget) * 100) : 0;

            return (
              <div key={tender._id} className="card flex flex-col hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col mb-4 gap-2">
                  <h4 className="font-bold text-white text-lg leading-tight">{tender.title}</h4>
                  <span className={`self-start text-xs font-bold uppercase px-3 py-1 rounded-full border ${statusColor}`}>
                    {isAssigned ? 'ASSIGNED' : tender.status}
                  </span>
                </div>

                <div className="mb-6 bg-slate-700 p-4 rounded-xl border border-slate-600">
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="text-slate-400">Total Budget:</span>
                    <strong className="text-white">₹{tender.budget.toLocaleString()}</strong>
                  </div>
                  <div className="flex justify-between mb-2 text-sm">
                    <span className="text-slate-400">Fund Utilized:</span>
                    <span className="font-medium text-slate-200">₹{tender.fundUtilization.toLocaleString()} ({utilPercent}%)</span>
                  </div>
                  <div className="w-full bg-slate-600 rounded-full h-2 mt-3 overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${utilPercent > 80 ? 'bg-red-500' : 'bg-primary'}`} 
                      style={{ width: `${utilPercent}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mt-auto pt-2">
                  <button 
                    onClick={() => navigate(`/tender/${tender._id}`)}
                    className="btn btn-primary w-full flex items-center justify-center gap-2 mb-2"
                  >
                    <Eye className="w-5 h-5" />
                    View Details
                  </button>
                  <button className="btn btn-outline w-full flex items-center justify-center gap-2">
                    <Camera className="w-5 h-5" />
                    Report Issue / Photo
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PublicPortal;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, DollarSign, Search } from 'lucide-react';
import api from '../../services/api';

const ContractorTenders = () => {
  const navigate = useNavigate();
  const [tenders, setTenders] = useState([]);
  const [filteredTenders, setFilteredTenders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('open');

  useEffect(() => {
    const fetchTenders = async () => {
      try {
        const res = await api.getTenders();
        if (res.success) {
          setTenders(res.data);
          filterTenders(res.data, filterStatus, searchTerm);
        }
      } catch (err) {
        console.error('Failed to fetch tenders', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTenders();
  }, []);

  useEffect(() => {
    filterTenders(tenders, filterStatus, searchTerm);
  }, [searchTerm, filterStatus]);

  const filterTenders = (data, status, search) => {
    let filtered = data;

    if (status === 'open') {
      filtered = filtered.filter(t => t.status === 'open');
    } else if (status === 'awarded') {
      filtered = filtered.filter(t => t.status === 'awarded');
    }

    if (search) {
      filtered = filtered.filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredTenders(filtered);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-2">Available Tenders</h1>
      <p className="text-slate-400 mb-8">Browse and submit bids for open tenders</p>

      {/* Filters */}
      <div className="card mb-8 p-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-slate-500" />
              <input
                type="text"
                placeholder="Search tenders..."
                className="input pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
            <select
              className="input"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="open">Open Tenders</option>
              <option value="awarded">Awarded Tenders</option>
              <option value="all">All Tenders</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tenders Grid */}
      {loading ? (
        <p className="text-gray-400 text-center py-8">Loading tenders...</p>
      ) : filteredTenders.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-400">No tenders found. Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTenders.map(tender => {
            const isAssigned = tender.status === 'awarded';
            const statusColor = isAssigned ? 'text-green-400 bg-green-900/30 border-green-700' :
              tender.status === 'open' ? 'text-amber-400 bg-amber-900/30 border-amber-700' :
              'text-slate-300 bg-slate-700 border-slate-600';

            return (
              <div key={tender._id} className="card flex flex-col hover:shadow-lg transition-all duration-300 group">
                <div className="mb-4">
                  <h3 className="font-bold text-lg text-white group-hover:text-primary transition-colors mb-2 line-clamp-2">
                    {tender.title}
                  </h3>
                  <span className={`inline-block text-xs font-bold uppercase px-3 py-1 rounded-full border ${statusColor}`}>
                    {isAssigned ? 'ASSIGNED' : 'OPEN'}
                  </span>
                </div>

                <p className="text-sm text-slate-400 mb-4 line-clamp-2 flex-1">
                  {tender.description}
                </p>

                <div className="space-y-3 py-4 border-y border-slate-700">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-slate-400">Budget:</span>
                    <span className="font-bold text-white">₹{tender.budget.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-slate-400">Deadline:</span>
                    <span className="font-semibold text-white">
                      {new Date(tender.deadline).toLocaleDateString('en-IN', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>

                  {tender.location?.radius && (
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm text-slate-400">Radius:</span>
                      <span className="font-semibold text-white">{tender.location.radius}km</span>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 mt-4 pt-4">
                  <button
                    onClick={() => navigate(`/tender/${tender._id}`)}
                    className="btn btn-outline flex-1"
                  >
                    View Details
                  </button>
                  {tender.status === 'open' && (
                    <button
                      onClick={() => navigate(`/contractor/bid?id=${tender._id}`)}
                      className="btn btn-primary flex-1"
                    >
                      Submit Bid
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ContractorTenders;

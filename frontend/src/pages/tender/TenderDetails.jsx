import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, DollarSign, FileText } from 'lucide-react';
import api from '../../services/api';

const TenderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tender, setTender] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTender = async () => {
      try {
        if (!id) {
          setError('No tender ID provided');
          setLoading(false);
          return;
        }

        const res = await api.getTenders();
        if (res.success) {
          const foundTender = res.data.find(t => t._id === id);
          if (foundTender) {
            setTender(foundTender);
          } else {
            setError('Tender not found');
          }
        } else {
          setError('Failed to load tender');
        }
      } catch (err) {
        setError(err.message || 'Error loading tender');
      } finally {
        setLoading(false);
      }
    };

    fetchTender();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-400">Loading tender details...</p>
      </div>
    );
  }

  if (error || !tender) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-red-400 mb-4">{error || 'Tender not found'}</p>
          <button
            onClick={() => navigate(-1)}
            className="btn btn-primary"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const isAssigned = tender.status === 'awarded';
  const statusColor = isAssigned ? 'text-green-400 bg-green-900/30 border-green-700' : 
                      tender.status === 'open' ? 'text-amber-400 bg-amber-900/30 border-amber-700' : 
                      'text-slate-300 bg-slate-700 border-slate-600';

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-primary hover:text-secondary mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      <div className="card p-8">
        <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
          <div className="flex-1 min-w-[200px]">
            <h1 className="text-4xl font-bold text-white mb-2">{tender.title}</h1>
            <span className={`inline-block text-sm font-bold uppercase px-4 py-2 rounded-full border ${statusColor}`}>
              {isAssigned ? 'ASSIGNED' : tender.status.toUpperCase()}
            </span>
          </div>
          <div className="text-right">
            <div className="text-slate-400 text-sm mb-1">Total Budget</div>
            <div className="text-3xl font-bold text-green-400">₹{tender.budget.toLocaleString()}</div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8 p-6 bg-gray-900 rounded-lg border border-gray-800">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <div>
              <div className="text-slate-400 text-sm">Location</div>
              <div className="text-white font-semibold">
                {tender.location?.radius ? `${tender.location.radius}km radius` : 'Regional'}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <div>
              <div className="text-slate-400 text-sm">Deadline</div>
              <div className="text-white font-semibold">
                {new Date(tender.deadline).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <DollarSign className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
            <div>
              <div className="text-slate-400 text-sm">Fund Utilized</div>
              <div className="text-white font-semibold">
                ₹{tender.fundUtilization?.toLocaleString() || '0'} / ₹{tender.budget.toLocaleString()}
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            Description
          </h2>
          <div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
            <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">
              {tender.description}
            </p>
          </div>
        </div>

        {tender.status === 'open' && (
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => navigate(`/contractor/bid?id=${id}`)}
              className="btn btn-primary flex-1"
            >
              Submit a Bid
            </button>
          </div>
        )}

        {isAssigned && (
          <div className="bg-green-900/20 border border-green-700 rounded-lg p-4 text-green-400 text-sm">
            This tender has been assigned to a contractor.
          </div>
        )}
      </div>
    </div>
  );
};

export default TenderDetails;

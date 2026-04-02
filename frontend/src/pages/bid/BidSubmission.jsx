import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, AlertCircle } from 'lucide-react';
import api from '../../services/api';

const BidSubmission = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const tenderId = searchParams.get('id');
  
  const [tender, setTender] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  
  const [bidData, setBidData] = useState({
    bidAmount: '',
    timeline: '',
    proposalSummary: '',
    resources: ''
  });

  useEffect(() => {
    const fetchTender = async () => {
      try {
        if (!tenderId) {
          setError('No tender ID provided');
          setLoading(false);
          return;
        }

        const res = await api.getTenders();
        if (res.success) {
          const foundTender = res.data.find(t => t._id === tenderId);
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
  }, [tenderId]);

  const validateForm = () => {
    const errors = {};
    
    if (!bidData.bidAmount) {
      errors.bidAmount = 'Bid amount is required';
    } else if (isNaN(bidData.bidAmount) || bidData.bidAmount <= 0) {
      errors.bidAmount = 'Please enter a valid bid amount';
    } else if (bidData.bidAmount > tender.budget) {
      errors.bidAmount = `Bid amount cannot exceed budget of ₹${tender.budget.toLocaleString()}`;
    }
    
    if (!bidData.timeline) {
      errors.timeline = 'Timeline is required';
    } else if (isNaN(bidData.timeline) || bidData.timeline <= 0) {
      errors.timeline = 'Please enter valid number of days';
    }
    
    if (!bidData.proposalSummary.trim()) {
      errors.proposalSummary = 'Proposal summary is required';
    } else if (bidData.proposalSummary.trim().length < 20) {
      errors.proposalSummary = 'Proposal must be at least 20 characters';
    }
    
    if (!bidData.resources.trim()) {
      errors.resources = 'Resources description is required';
    } else if (bidData.resources.trim().length < 20) {
      errors.resources = 'Resources description must be at least 20 characters';
    }
    
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBidData({ ...bidData, [name]: value });
    
    if (validationErrors[name]) {
      setValidationErrors({ ...validationErrors, [name]: '' });
    }
  };

  const handleSubmitBid = async (e) => {
    e.preventDefault();
    setError('');
    setValidationErrors({});

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const bidPayload = {
        tender: tenderId,
        bidAmount: parseFloat(bidData.bidAmount),
        timeline: parseInt(bidData.timeline),
        proposalSummary: bidData.proposalSummary,
        resources: bidData.resources
      };

      const res = await api.submitBid(bidPayload);
      if (res.success) {
        navigate('/contractor/dashboard');
      } else {
        setError(res.error || 'Failed to submit bid');
      }
    } catch (err) {
      setError(err.message || 'Error submitting bid');
    } finally {
      setSubmitting(false);
    }
  };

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

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-primary hover:text-blue-300 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Tender Info Sidebar */}
        <div className="md:col-span-1">
          <div className="card sticky top-24">
            <h3 className="text-lg font-bold text-white mb-4">Tender Info</h3>
            
            <div className="mb-4">
              <div className="text-slate-400 text-sm mb-1">Title</div>
              <p className="text-white font-semibold text-sm">{tender.title}</p>
            </div>

            <div className="mb-4">
              <div className="text-slate-400 text-sm mb-1">Budget</div>
              <p className="text-green-400 font-bold text-lg">₹{tender.budget.toLocaleString()}</p>
            </div>

            <div className="mb-4">
              <div className="text-slate-400 text-sm mb-1">Status</div>
              <span className="inline-block text-xs font-bold px-3 py-1 rounded-full bg-amber-900/30 text-amber-400 border border-amber-700">
                {tender.status.toUpperCase()}
              </span>
            </div>

            <div>
              <div className="text-slate-400 text-sm mb-1">Deadline</div>
              <p className="text-white font-semibold">
                {new Date(tender.deadline).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Bid Form */}
        <div className="md:col-span-2">
          <div className="card p-8">
            <h1 className="text-3xl font-bold text-white mb-6">Submit Your Bid</h1>

            {error && (
              <div className="bg-red-900/20 text-red-400 p-4 rounded-lg mb-6 border border-red-700 flex items-start gap-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmitBid} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Bid Amount (₹)
                </label>
                <input
                  type="number"
                  name="bidAmount"
                  step="0.01"
                  placeholder={`Max: ₹${tender.budget.toLocaleString()}`}
                  className={`input ${validationErrors.bidAmount ? 'border-red-500' : ''}`}
                  value={bidData.bidAmount}
                  onChange={handleChange}
                />
                {validationErrors.bidAmount && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {validationErrors.bidAmount}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Timeline (days)
                </label>
                <input
                  type="number"
                  name="timeline"
                  placeholder="E.g., 30"
                  className={`input ${validationErrors.timeline ? 'border-red-500' : ''}`}
                  value={bidData.timeline}
                  onChange={handleChange}
                />
                {validationErrors.timeline && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {validationErrors.timeline}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Proposal Summary
                </label>
                <textarea
                  name="proposalSummary"
                  rows="4"
                  placeholder="Describe your approach and methodology..."
                  className={`input resize-none ${validationErrors.proposalSummary ? 'border-red-500' : ''}`}
                  value={bidData.proposalSummary}
                  onChange={handleChange}
                />
                {validationErrors.proposalSummary && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {validationErrors.proposalSummary}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Resources & Team
                </label>
                <textarea
                  name="resources"
                  rows="4"
                  placeholder="Describe your team, equipment, and resources..."
                  className={`input resize-none ${validationErrors.resources ? 'border-red-500' : ''}`}
                  value={bidData.resources}
                  onChange={handleChange}
                />
                {validationErrors.resources && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {validationErrors.resources}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary w-full py-3 flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                {submitting ? 'Submitting...' : 'Submit Bid'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BidSubmission;

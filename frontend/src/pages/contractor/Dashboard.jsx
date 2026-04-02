import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { Search, Info } from 'lucide-react';

const ContractorDashboard = () => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState({ experience: 0, pastPerformance: 0, delayHistory: 0 });
  const [tenders, setTenders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      setUser(JSON.parse(userStr));
    }

    const fetchData = async () => {
      try {
        const fetchMe = fetch('/api/auth/me', { headers: api.getAuthHeaders() }).then(res => res.json());
        const tenderRes = api.getTenders();

        const [profileRes, tendersData] = await Promise.all([fetchMe, tenderRes]);
        if (profileRes.success) setProfile(profileRes.data);
        if (tendersData.success) {
          setTenders(tendersData.data.filter(t => t.status === 'open').slice(0, 4));
        }
      } catch (err) {
        console.error('Error fetching dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold text-white">Welcome, {user ? user.name.split(' ')[0] : 'Contractor'}</h2>
        <Link to="/contractor/tenders" className="btn btn-primary inline-flex gap-2 text-sm whitespace-nowrap">
          <Search className="w-4 h-4" /> Find Open Tenders
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-400">Loading your profile...</p>
      ) : (
        <>
          {/* Profile Summary */}
          <div className="card mb-8">
            <h3 className="text-xl font-bold text-white mb-4">Contractor Profile & Trust Score</h3>
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 text-center">
                <div className="text-gray-400 text-sm mb-1">Experience Level</div>
                <div className="font-bold text-lg text-white">{profile.experience} Years</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 text-center">
                <div className="text-gray-400 text-sm mb-1">Past Performance</div>
                <div className="font-bold text-lg text-white">{profile.pastPerformance} / 100</div>
              </div>
              <div className="bg-red-900/30 p-4 rounded-lg border border-red-700 text-center">
                <div className="text-gray-400 text-sm mb-1">Delay History</div>
                <div className="font-bold text-lg text-red-400">{profile.delayHistory} Incidents</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 flex items-center gap-1 mt-4">
              <Info className="w-4 h-4 text-primary" /> Your profile metrics are factored into the final AI ranking of your bids.
            </p>
          </div>

          {/* Active Tenders */}
          <h3 className="text-xl font-bold text-white mb-4">Tenders Recently Added</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {tenders.length === 0 ? (
              <p className="text-gray-400 col-span-2">No open tenders available right now.</p>
            ) : (
              tenders.map((tender, i) => (
                <div key={i} className="card flex flex-col justify-between hover:-translate-y-1 transition-transform group">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-white text-lg group-hover:text-primary transition-colors">{tender.title}</h4>
                      <span className="text-xs px-2 py-1 rounded-full bg-green-900/30 text-green-400 font-medium whitespace-nowrap">Open</span>
                    </div>
                    <p className="text-sm text-gray-400 mb-4 line-clamp-2">{tender.description}</p>
                    <div className="flex justify-between text-sm py-3 border-t border-gray-800 mb-4">
                      <div>
                        <div className="text-gray-400 text-xs">Budget</div>
                        <div className="font-bold text-white">₹{tender.budget.toLocaleString()}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-gray-400 text-xs">Deadline</div>
                        <div className="font-bold text-white">{new Date(tender.deadline).toLocaleDateString()}</div>
                      </div>
                    </div>
                  </div>
                  <Link to={`/contractor/bid?id=${tender._id}`} className="btn btn-outline w-full pb-0 mt-auto">
                    Submit Bid
                  </Link>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </>
  );
};

export default ContractorDashboard;

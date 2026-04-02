import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import api from '../../services/api';
import { FolderOpen, Gavel, AlertTriangle, Users } from 'lucide-react';

ChartJS.register(ArcElement, Tooltip, Legend);

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalTenders: 0,
    totalBids: 0,
    highRiskBids: 0,
    cartelBids: 0,
    utilizedBudget: 0,
    totalBudget: 1000000,
    recentBids: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.getStats();
        if (res.success) {
          setStats(res.data);
        }
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const chartData = {
    labels: ['Utilized Budget', 'Available Budget'],
    datasets: [
      {
        data: [stats.utilizedBudget, stats.totalBudget - stats.utilizedBudget],
        backgroundColor: ['#ec4899', '#e5e7eb'],
        borderWidth: 0,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    cutout: '75%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#d1d5db' }
      }
    }
  };

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">System Overview</h2>
        <Link to="/admin/tenders" className="btn btn-primary">
          + Create Tender
        </Link>
      </div>

      {loading ? (
        <p className="text-gray-400">Loading statistics...</p>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="card flex items-center p-6 border-l-4 border-l-primary">
              <div className="p-3 rounded-full bg-gray-800 text-primary mr-4">
                <FolderOpen className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium">Total Tenders</p>
                <p className="text-2xl font-bold text-white">{stats.totalTenders}</p>
              </div>
            </div>
            <div className="card flex items-center p-6 border-l-4 border-l-highlight">
              <div className="p-3 rounded-full bg-gray-800 text-highlight mr-4">
                <Gavel className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium">Active Bids</p>
                <p className="text-2xl font-bold text-white">{stats.totalBids}</p>
              </div>
            </div>
            <div className="card flex items-center p-6 border-l-4 border-l-red-500">
              <div className="p-3 rounded-full bg-gray-800 text-red-400 mr-4">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium">High-Risk Alerts</p>
                <p className="text-2xl font-bold text-white">{stats.highRiskBids}</p>
              </div>
            </div>
            <div className="card flex items-center p-6 border-l-4 border-l-amber-500">
              <div className="p-3 rounded-full bg-slate-700 text-amber-400 mr-4">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium">Cartel Flags</p>
                <p className="text-2xl font-bold text-white">{stats.cartelBids}</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* Chart */}
            <div className="card flex flex-col justify-center items-center">
              <h3 className="text-xl font-bold text-white mb-4 w-full">Budget Utilization</h3>
              <div className="w-2/3 max-w-[250px] aspect-square">
                <Doughnut data={chartData} options={chartOptions} />
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card">
              <h3 className="text-xl font-bold text-white mb-4">Recent Bids (AI Monitored)</h3>
              <div className="flex flex-col gap-3">
                {stats.recentBids.length === 0 ? (
                  <p className="text-slate-400 text-sm">No recent bids.</p>
                ) : (
                  stats.recentBids.map((bid, idx) => (
                    <div key={idx} className="flex justify-between items-center p-3 sm:p-4 bg-slate-700 border border-slate-600 rounded-lg">
                      <div className="truncate pr-2">
                        <div className="font-medium text-slate-200 text-sm">{bid.contractor?.name || 'Unknown Contractor'}</div>
                        <div className="text-slate-400 text-xs truncate">₹{bid.quotedPrice?.toLocaleString() || 'N/A'} for {bid.tender?.title || 'Tender'}</div>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap font-medium border ${
                        bid.riskLevel === 'High' ? 'bg-red-900/30 text-red-400 border-red-700' :
                        bid.riskLevel === 'Medium' ? 'bg-amber-900/30 text-amber-400 border-amber-700' :
                        'bg-green-900/30 text-green-400 border-green-700'
                      }`}>
                        {bid.riskLevel || 'Low'} Risk
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default AdminDashboard;

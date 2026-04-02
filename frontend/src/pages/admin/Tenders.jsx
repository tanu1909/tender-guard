import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';

const AdminTenders = () => {
  const [tenders, setTenders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    location: {
      name: '',
      lat: '',
      lng: '',
      radius: 150
    },
    deadline: '',
    requiredDocuments: ['GST', 'PAN', 'Experience']
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchTenders();
  }, []);

  const fetchTenders = async () => {
    try {
      const res = await api.getTenders();
      if (res.success) {
        setTenders(res.data);
      }
    } catch (error) {
      console.error('Error fetching tenders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        budget: Number(formData.budget),
        location: {
          ...formData.location,
          lat: Number(formData.location.lat),
          lng: Number(formData.location.lng),
          radius: Number(formData.location.radius)
        }
      };
      const res = await api.createTender(payload);
      if (res.success) {
        setTenders(prev => [res.data, ...prev]);
        setFormData({
          title: '',
          description: '',
          budget: '',
          location: { name: '', lat: '', lng: '', radius: 150 },
          deadline: '',
          requiredDocuments: ['GST', 'PAN', 'Experience']
        });
        setShowForm(false);
        alert('Tender created successfully!');
      } else {
        alert('Error: ' + res.error);
      }
    } catch (error) {
      console.error('Error creating tender:', error);
      alert('Failed to create tender');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this tender?')) {
      try {
        const res = await fetch(`/api/tenders/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        const data = await res.json();
        if (data.success) {
          setTenders(prev => prev.filter(t => t._id !== id));
          alert('Tender deleted successfully!');
        }
      } catch (error) {
        console.error('Error deleting tender:', error);
        alert('Failed to delete tender');
      }
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-white">Manage Tenders</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Create Tender
        </button>
      </div>

      {showForm && (
        <div className="card mb-6 p-6">
          <h3 className="text-xl font-bold text-white mb-4">Create New Tender</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                name="title"
                placeholder="Tender Title"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="input input-bordered"
              />
              <input
                type="number"
                name="budget"
                placeholder="Budget (₹)"
                value={formData.budget}
                onChange={handleInputChange}
                required
                className="input input-bordered"
              />
            </div>

            <textarea
              name="description"
              placeholder="Tender Description"
              value={formData.description}
              onChange={handleInputChange}
              required
              className="input input-bordered w-full"
              rows="3"
            />

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                name="location.name"
                placeholder="Location Name"
                value={formData.location.name}
                onChange={handleInputChange}
                required
                className="input input-bordered"
              />
              <input
                type="datetime-local"
                name="deadline"
                value={formData.deadline}
                onChange={handleInputChange}
                required
                className="input input-bordered"
              />
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <input
                type="number"
                name="location.lat"
                placeholder="Latitude"
                value={formData.location.lat}
                onChange={handleInputChange}
                required
                className="input input-bordered"
                step="0.0001"
              />
              <input
                type="number"
                name="location.lng"
                placeholder="Longitude"
                value={formData.location.lng}
                onChange={handleInputChange}
                required
                className="input input-bordered"
                step="0.0001"
              />
              <input
                type="number"
                name="location.radius"
                placeholder="Radius (m)"
                value={formData.location.radius}
                onChange={handleInputChange}
                className="input input-bordered"
              />
            </div>

            <div className="flex gap-2">
              <button type="submit" className="btn btn-success">
                Create Tender
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn btn-outline"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p className="text-slate-400">Loading tenders...</p>
      ) : (
        <div className="grid gap-4">
          {tenders.length === 0 ? (
            <p className="text-slate-400">No tenders yet. Create one to get started!</p>
          ) : (
            tenders.map(tender => (
              <div key={tender._id} className="card p-6 border-l-4 border-l-blue-500">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white">{tender.title}</h3>
                    <p className="text-slate-300 text-sm mt-1">{tender.description}</p>
                    <div className="flex flex-wrap gap-4 mt-3 text-sm">
                      <span className="text-slate-400">
                        <strong className="text-slate-300">Budget:</strong> ₹{tender.budget.toLocaleString()}
                      </span>
                      <span className="text-slate-400">
                        <strong className="text-slate-300">Location:</strong> {tender.location?.name}
                      </span>
                      <span className={`px-2 py-1 rounded-full font-medium ${
                        tender.status === 'open' ? 'bg-green-900/30 text-green-400' :
                        tender.status === 'awarded' ? 'bg-blue-900/30 text-blue-400' :
                        'bg-slate-700 text-slate-300'
                      }`}>
                        {tender.status}
                      </span>
                      <span className="text-slate-400">
                        <strong className="text-slate-300">Deadline:</strong> {new Date(tender.deadline).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/tender/${tender._id}`)}
                      className="btn btn-sm btn-outline"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => navigate(`/admin/tenders/${tender._id}/edit`)}
                      className="btn btn-sm btn-outline"
                      title="Edit"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(tender._id)}
                      className="btn btn-sm btn-outline btn-error"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AdminTenders;

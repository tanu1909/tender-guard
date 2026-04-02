import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldHalf } from 'lucide-react';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    if (token && userStr) {
      setUser(JSON.parse(userStr));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="bg-gray-900 shadow-sm sticky top-0 z-50 border-b border-gray-800">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-white">
          <ShieldHalf className="w-6 h-6 text-primary" />
          <span>TenderGuard</span>
        </Link>
        <div className="flex items-center gap-4">
          {!user ? (
            <>
              <a href="/#features" className="text-gray-300 hover:text-primary font-medium transition-colors">Features</a>
              <Link to="/public-portal" className="text-gray-300 hover:text-primary font-medium transition-colors">Public Portal</Link>
              <Link to="/login" className="btn btn-outline py-1.5 px-4 text-sm">Log In</Link>
              <Link to="/register" className="btn btn-primary py-1.5 px-4 text-sm">Sign Up</Link>
            </>
          ) : (
            <>
              <Link 
                to={user.role === 'admin' ? '/admin/dashboard' : user.role === 'contractor' ? '/contractor/dashboard' : '/public-portal'} 
                className="text-gray-300 hover:text-primary font-medium transition-colors"
              >
                Dashboard
              </Link>
              <button onClick={handleLogout} className="btn btn-outline py-1.5 px-4 text-sm">Log Out</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import { Outlet, Navigate, Link, useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, ShieldHalf } from 'lucide-react';

const DashboardLayout = () => {
  const userStr = localStorage.getItem('user');
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  if (!token || !userStr) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const user = JSON.parse(userStr);

  return (
    <div className="flex h-screen bg-black">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-950 text-white flex flex-col hidden md:flex">
        <div className="p-4 flex items-center gap-2 border-b border-gray-800">
          <ShieldHalf className="w-8 h-8 text-primary" />
          <span className="text-xl font-bold">TenderGuard</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link to={`/${user.role}/dashboard`} className="flex items-center gap-3 px-3 py-2 bg-primary/20 text-primary rounded-lg font-medium transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-800">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 w-full text-left text-gray-300 hover:text-white hover:bg-gray-900 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header */}
        <header className="bg-gray-900 shadow-sm md:hidden p-4 flex justify-between items-center border-b border-gray-800">
          <div className="flex items-center gap-2 text-white">
            <ShieldHalf className="w-6 h-6 text-primary" />
            <span className="font-bold">TenderGuard</span>
          </div>
          <button onClick={handleLogout} className="text-gray-300 hover:text-white">
            <LogOut className="w-5 h-5" />
          </button>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-black p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

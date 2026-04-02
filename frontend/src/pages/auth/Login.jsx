import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldHalf, AlertCircle, Loader } from 'lucide-react';
import api from '../../services/api';

const Login = () => {
  const [email, setEmail] = useState('admin@test.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});
  const navigate = useNavigate();

  // Frontend validation
  const validateForm = () => {
    const errors = {};
    
    if (!email.trim()) {
      errors.email = 'Email is required';
    } else if (!email.includes('@')) {
      errors.email = 'Please enter a valid email';
    }
    
    if (!password) {
      errors.password = 'Password is required';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }
    
    return errors;
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setValidationErrors({});

    // Validate form
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setLoading(true);

    try {
      const res = await api.login(email.trim(), password);
      
      if (res.success && res.token) {
        localStorage.setItem('token', res.token);
        localStorage.setItem('user', JSON.stringify(res.user));

        // Navigate based on role
        if (res.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else if (res.user.role === 'contractor') {
          navigate('/contractor/dashboard');
        } else {
          navigate('/public-portal');
        }
      } else {
        setError(res.error || 'Login failed. Please try again.');
      }
    } catch (err) {
      console.error('Login error:', err);
      
      // Handle different error types
      if (err.message.includes('fetch') || err.message.includes('Failed')) {
        setError('Unable to connect to server. Please check your connection.');
      } else if (err.message.includes('Invalid')) {
        setError('Invalid email or password. Please try again.');
      } else if (err.message.includes('Network')) {
        setError('Network error. Please check your internet connection.');
      } else {
        setError(err.message || 'An error occurred during login. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="card w-full max-w-md animate-fade-in p-8">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold text-white">
            <ShieldHalf className="w-8 h-8 text-primary" /> TenderGuard
          </Link>
        </div>
        
        <h2 className="text-2xl font-bold text-center mb-6 text-white">Welcome Back</h2>

        {error && (
          <div className="bg-red-900/20 text-red-400 p-3 rounded-lg mb-6 border border-red-700 text-sm flex items-start gap-2">
            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Email Address
              {validationErrors.email && <span className="text-red-400 ml-1">*</span>}
            </label>
            <input 
              type="email" 
              className={`input ${validationErrors.email ? 'border-red-600 focus:ring-red-500' : ''}`}
              required 
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (validationErrors.email) setValidationErrors({...validationErrors, email: ''});
              }}
              placeholder="Enter your email"
              disabled={loading}
            />
            {validationErrors.email && (
              <p className="text-red-400 text-xs mt-1">{validationErrors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Password
              {validationErrors.password && <span className="text-red-400 ml-1">*</span>}
            </label>
            <input 
              type="password" 
              className={`input ${validationErrors.password ? 'border-red-600 focus:ring-red-500' : ''}`}
              required 
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                if (validationErrors.password) setValidationErrors({...validationErrors, password: ''});
              }}
              placeholder="Enter your password"
              disabled={loading}
            />
            {validationErrors.password && (
              <p className="text-red-400 text-xs mt-1">{validationErrors.password}</p>
            )}
          </div>

          <div className="bg-slate-800 p-3 rounded-lg border border-slate-700 text-xs text-slate-300">
            <p className="font-semibold text-slate-200 mb-2">Test Credentials:</p>
            <p>Admin: <span className="text-primary">admin@test.com</span></p>
            <p>Contractor: <span className="text-primary">c1@test.com</span></p>
            <p>Password: <span className="text-primary">password</span></p>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-full py-3 mt-2 flex items-center justify-center gap-2"
            disabled={loading}
          >
            {loading && <Loader className="w-4 h-4 animate-spin" />}
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        <p className="text-center mt-6 text-slate-400 text-sm">
          Don't have an account? <Link to="/register" className="text-primary hover:underline font-medium">Sign Up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;

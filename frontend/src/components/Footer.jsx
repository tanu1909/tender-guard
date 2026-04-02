import { Link } from 'react-router-dom';
import { ShieldHalf } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-gray-800 bg-gray-900 text-gray-400 py-6 mt-12 text-center">
      <div className="container mx-auto px-4">
        <div className="flex justify-center items-center gap-2 mb-6 text-xl text-white font-bold">
          <ShieldHalf className="w-6 h-6 text-primary" /> TenderGuard AI
        </div>
        <div className="flex justify-center gap-6 mb-8 text-sm">
          <a href="/#features" className="text-gray-300 underline font-medium hover:text-primary transition-colors">Features</a>
          <Link to="/public-portal" className="text-gray-300 underline font-medium hover:text-primary transition-colors">Public Portal</Link>
          <Link to="/login" className="text-gray-300 underline font-medium hover:text-primary transition-colors">Log In</Link>
        </div>
        <div className="h-[0.5px] w-full max-w-[400px] mx-auto bg-gray-800 mb-8"></div>
        <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} TenderGuard AI. Building a transparent future.</p>
      </div>
    </footer>
  );
};

export default Footer;

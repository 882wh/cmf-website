import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Box, User } from 'lucide-react';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const isStudio = location.pathname === '/studio';

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6 pointer-events-none">
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center gap-8 px-6 py-3 bg-white/70 backdrop-blur-xl border border-white/20 rounded-full shadow-lg pointer-events-auto"
      >
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
            <Box size={18} />
          </div>
          <span className="font-bold text-slate-900 tracking-tight">ChromaForm</span>
        </Link>

        <div className="h-4 w-[1px] bg-slate-200" />

        <div className="flex items-center gap-6">
          <Link to="/" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">Home</Link>
          <Link to="/studio" className={`text-sm font-medium transition-colors ${isStudio ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}>Studio</Link>
        </div>

        <div className="h-4 w-[1px] bg-slate-200" />

        <Link to="/auth" className="flex items-center gap-2 px-4 py-1.5 bg-slate-900 text-white rounded-full text-sm font-semibold hover:bg-indigo-600 transition-all">
          <User size={14} />
          Sign In
        </Link>
      </motion.div>
    </nav>
  );
};

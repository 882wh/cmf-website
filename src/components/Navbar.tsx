import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Box } from 'lucide-react';
import PillNav from './PillNav';

export const Navbar: React.FC = () => {
  const location = useLocation();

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

        <PillNav
          items={[
            { label: 'Home', href: '/' },
            { label: 'Studio', href: '/studio' },
            { label: 'Sign In', href: '/auth' },
          ]}
          activeHref={location.pathname}
          baseColor="#111827"
          pillColor="rgba(255, 255, 255, 0.62)"
          pillTextColor="#475569"
          hoveredPillTextColor="#ffffff"
        />
      </motion.div>
    </nav>
  );
};

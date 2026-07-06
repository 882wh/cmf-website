import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, Shield, Layers, MousePointer2 } from 'lucide-react';
import Cubes from '../components/Cubes';

const FeatureCard = ({ icon: Icon, title, desc, delay }: any) => (
  <motion.div 
    initial={{ y: 20, opacity: 0 }}
    whileInView={{ y: 0, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
  >
    <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3">{title}</h3>
    <p className="text-slate-500 leading-relaxed">{desc}</p>
  </motion.div>
);

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[760px] pt-32 pb-24 px-6 flex items-center overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-auto opacity-35 md:opacity-45">
          <Cubes
            gridSize={10}
            gridRows={4}
            maxAngle={35}
            radius={4}
            borderStyle="2px solid rgba(255,255,255,0.8)"
            faceColor="#141827"
            rippleColor="#4ECDC4"
            rippleSpeed={1.6}
            cellGap={10}
            cubeEdgeSize={75}
            faceRadius="17px"
            shadow="0 22px 40px rgba(15, 23, 42, 0.18)"
            autoAnimate
            rippleOnClick
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50/90 via-slate-50/75 to-slate-50 pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative z-10 pointer-events-none">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black text-slate-900 tracking-tight mb-8"
          >
            Visualize <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">CMF</span> <br />
            in Real-Time.
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            The ultimate playground for industrial designers. Prototype colors, 
            textures, and finishes with physically accurate PBR rendering.
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pointer-events-auto"
          >
            <Link to="/studio" className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-indigo-600 hover:scale-105 transition-all shadow-xl shadow-indigo-200">
              Open Studio <ArrowRight size={20} />
            </Link>
            <Link to="/auth" className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all">
              Create Account
            </Link>
          </motion.div>
        </div>

      </section>

      {/* Features Grid */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Layers}
            title="PBR Materials"
            desc="Simulate real-world light interaction with roughness, metalness, and clearcoat properties."
            delay={0.1}
          />
          <FeatureCard 
            icon={MousePointer2}
            title="Interactive Studio"
            desc="Intuitive controls designed for designers. Adjust properties and see instant results."
            delay={0.2}
          />
          <FeatureCard 
            icon={Shield}
            title="Design Specs"
            desc="Export your material configurations as production-ready specifications for manufacturers."
            delay={0.3}
          />
        </div>
      </section>

      <footer className="py-12 border-t border-slate-200 text-center text-slate-500 text-sm">
        <p>© 2025 ChromaForm Engine. Built for the future of design.</p>
      </footer>
    </div>
  );
};

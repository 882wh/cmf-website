import React, { useState } from 'react';
import { Scene } from '../components/Scene';
import { ControlPanel } from '../components/ControlPanel';
import { CMFState } from '../types/cmf';
import { motion } from 'framer-motion';
import { Maximize2, Info } from 'lucide-react';

export const Studio: React.FC = () => {
  const [cmfState, setCmfState] = useState<CMFState>({
    color: '#4ECDC4',
    material: 'glossy',
    finish: 'smooth',
    roughness: 0.1,
    metalness: 0.1,
    transmission: 0,
    clearcoat: 1
  });

  return (
    <div className="relative w-full h-screen overflow-hidden font-sans text-slate-900 bg-slate-50">
      <div className="absolute inset-0 z-0">
        <Scene state={cmfState} />
      </div>

      <div className="relative z-10 pointer-events-none h-full w-full">
        <motion.header 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="p-8 pt-24 flex justify-between items-start"
        >
          <div className="pointer-events-auto">
            <div className="flex items-center gap-3 bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-sm">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-bold tracking-tight">STUDIO MODE</span>
            </div>
          </div>
          
          <div className="flex gap-4 pointer-events-auto">
            <button className="p-3 bg-white/50 backdrop-blur-md rounded-full border border-white/20 hover:bg-white transition-all">
              <Info size={20} className="text-slate-600" />
            </button>
            <button className="p-3 bg-white/50 backdrop-blur-md rounded-full border border-white/20 hover:bg-white transition-all">
              <Maximize2 size={20} className="text-slate-600" />
            </button>
          </div>
        </motion.header>

        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-8 left-8 pointer-events-auto"
        >
          <div className="bg-white/50 backdrop-blur-md p-6 rounded-3xl border border-white/20 shadow-xl max-w-xs">
            <h3 className="font-bold text-lg mb-1">Material Insight</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Currently viewing <span className="font-semibold text-indigo-600">{cmfState.material}</span> finish. 
              The light interaction simulates physical PBR properties.
            </p>
          </div>
        </motion.div>

        <div className="pointer-events-auto">
          <ControlPanel state={cmfState} setState={setCmfState} />
        </div>
      </div>
    </div>
  );
};

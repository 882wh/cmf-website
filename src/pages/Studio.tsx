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

  const exportPreview = () => {
    const canvas = document.querySelector<HTMLCanvasElement>('canvas');
    if (!canvas) return;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const output = document.createElement('canvas');
        output.width = canvas.width;
        output.height = canvas.height;

        const context = output.getContext('2d');
        if (!context) return;

        const gradient = context.createLinearGradient(0, 0, output.width, output.height);
        gradient.addColorStop(0, '#f8fafc');
        gradient.addColorStop(1, '#e2e8f0');
        context.fillStyle = gradient;
        context.fillRect(0, 0, output.width, output.height);
        context.drawImage(canvas, 0, 0);

        const scale = Math.max(1, output.width / 1280);
        const panelX = 36 * scale;
        const panelY = 36 * scale;
        const panelWidth = 330 * scale;
        const panelHeight = 142 * scale;

        context.fillStyle = 'rgba(255, 255, 255, 0.78)';
        context.strokeStyle = 'rgba(148, 163, 184, 0.38)';
        context.lineWidth = 1.5 * scale;
        context.beginPath();
        context.roundRect(panelX, panelY, panelWidth, panelHeight, 18 * scale);
        context.fill();
        context.stroke();

        context.fillStyle = '#0f172a';
        context.font = `${16 * scale}px Inter, system-ui, sans-serif`;
        context.fillText('CMF Parameters', panelX + 18 * scale, panelY + 30 * scale);

        context.fillStyle = '#475569';
        context.font = `${12 * scale}px Inter, system-ui, sans-serif`;
        const lines = [
          `Color: ${cmfState.color}`,
          `Material: ${cmfState.material}`,
          `Finish: ${cmfState.finish}`,
          `Roughness: ${(cmfState.roughness * 100).toFixed(0)}%  Metalness: ${(cmfState.metalness * 100).toFixed(0)}%`,
        ];
        lines.forEach((line, index) => {
          context.fillText(line, panelX + 18 * scale, panelY + (56 + index * 20) * scale);
        });

        const link = document.createElement('a');
        link.download = `chromaform-preview-${Date.now()}.png`;
        link.href = output.toDataURL('image/png');
        link.click();
      });
    });
  };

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
              <span className="text-sm font-bold tracking-tight">PREVIEW</span>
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

        <div className="pointer-events-auto">
          <ControlPanel state={cmfState} setState={setCmfState} onExport={exportPreview} />
        </div>
      </div>
    </div>
  );
};

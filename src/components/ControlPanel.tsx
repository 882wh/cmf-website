import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Palette, Box, Layers, Settings2 } from 'lucide-react';
import { CMFState, MaterialType, MATERIAL_PRESETS } from '../types/cmf';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ControlPanelProps {
  state: CMFState;
  setState: React.Dispatch<React.SetStateAction<CMFState>>;
  onExport?: () => void;
}

const COLORS = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEEAD', 
  '#D4A5A5', '#355C7D', '#C06C84', '#F67280', '#2A363B'
];

const MATERIALS: { id: MaterialType; label: string }[] = [
  { id: 'matte', label: 'Matte' },
  { id: 'glossy', label: 'Glossy' },
  { id: 'metallic', label: 'Metallic' },
  { id: 'glass', label: 'Glass' },
  { id: 'velvet', label: 'Velvet' },
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const hexToHsl = (hex: string) => {
  const normalized = hex.replace('#', '');
  const r = parseInt(normalized.slice(0, 2), 16) / 255;
  const g = parseInt(normalized.slice(2, 4), 16) / 255;
  const b = parseInt(normalized.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      default:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
};

const hslToHex = (h: number, s: number, l: number) => {
  const hue = h / 360;
  const sat = s / 100;
  const light = l / 100;

  const hueToRgb = (p: number, q: number, t: number) => {
    let next = t;
    if (next < 0) next += 1;
    if (next > 1) next -= 1;
    if (next < 1 / 6) return p + (q - p) * 6 * next;
    if (next < 1 / 2) return q;
    if (next < 2 / 3) return p + (q - p) * (2 / 3 - next) * 6;
    return p;
  };

  let r: number;
  let g: number;
  let b: number;

  if (sat === 0) {
    r = light;
    g = light;
    b = light;
  } else {
    const q = light < 0.5 ? light * (1 + sat) : light + sat - light * sat;
    const p = 2 * light - q;
    r = hueToRgb(p, q, hue + 1 / 3);
    g = hueToRgb(p, q, hue);
    b = hueToRgb(p, q, hue - 1 / 3);
  }

  return `#${[r, g, b]
    .map((channel) => Math.round(channel * 255).toString(16).padStart(2, '0'))
    .join('')}`;
};

export const ControlPanel: React.FC<ControlPanelProps> = ({ state, setState, onExport }) => {
  const hsl = useMemo(() => hexToHsl(state.color), [state.color]);

  const updateMaterial = (type: MaterialType) => {
    setState(prev => ({
      ...prev,
      material: type,
      ...MATERIAL_PRESETS[type]
    }));
  };

  const updateHue = (hue: number) => {
    setState(prev => ({ ...prev, color: hslToHex(hue, hsl.s || 72, hsl.l) }));
  };

  const updateLightness = (lightness: number) => {
    setState(prev => ({ ...prev, color: hslToHex(hsl.h, hsl.s || 72, clamp(lightness, 8, 92)) }));
  };

  return (
    <motion.div 
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed right-6 top-6 bottom-6 w-80 bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col z-10"
    >
      <div className="p-6 border-b border-black/5">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Modify Your CMF
        </h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
        {/* Color Section */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-slate-800">
            <Palette size={18} />
            <h2 className="font-semibold">Color Palette</h2>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {COLORS.map((color) => (
              <button
                key={color}
                onClick={() => setState(prev => ({ ...prev, color }))}
                className={cn(
                  "w-full aspect-square rounded-full transition-all duration-300 hover:scale-110 active:scale-95 shadow-sm",
                  state.color === color ? "ring-2 ring-indigo-500 ring-offset-2" : "hover:ring-2 hover:ring-slate-300 hover:ring-offset-1"
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div className="mt-5 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-500">
                <span>Color Spectrum</span>
                <span>{hsl.h}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={hsl.h}
                onChange={(e) => updateHue(parseInt(e.target.value, 10))}
                className="w-full appearance-none rounded-full accent-indigo-600"
                style={{
                  background:
                    'linear-gradient(90deg, #ff3b30, #ffcc00, #34c759, #00c7be, #007aff, #af52de, #ff3b30)',
                }}
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-500">
                <span>Depth</span>
                <span>{hsl.l}%</span>
              </div>
              <input
                type="range"
                min="8"
                max="92"
                value={hsl.l}
                onChange={(e) => updateLightness(parseInt(e.target.value, 10))}
                className="w-full appearance-none rounded-full accent-indigo-600"
                style={{
                  background: `linear-gradient(90deg, #050505, ${hslToHex(hsl.h, hsl.s || 72, 50)}, #ffffff)`,
                }}
              />
            </div>
          </div>
        </section>

        {/* Material Section */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-slate-800">
            <Box size={18} />
            <h2 className="font-semibold">Material Base</h2>
          </div>
          <div className="grid grid-cols-1 gap-2">
            {MATERIALS.map((m) => (
              <button
                key={m.id}
                onClick={() => updateMaterial(m.id)}
                className={cn(
                  "w-full px-4 py-3 rounded-xl text-left transition-all duration-200 flex items-center justify-between group",
                  state.material === m.id 
                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200" 
                    : "bg-white/50 text-slate-600 hover:bg-white"
                )}
              >
                <span className="font-medium">{m.label}</span>
                <div className={cn(
                  "w-2 h-2 rounded-full transition-transform group-hover:scale-150",
                  state.material === m.id ? "bg-white" : "bg-slate-300"
                )} />
              </button>
            ))}
          </div>
        </section>

        {/* Fine Tuning Section */}
        <section>
          <div className="flex items-center gap-2 mb-4 text-slate-800">
            <Settings2 size={18} />
            <h2 className="font-semibold">Fine Tuning</h2>
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-500">
                <span>Roughness</span>
                <span>{(state.roughness * 100).toFixed(0)}%</span>
              </div>
              <input 
                type="range" min="0" max="1" step="0.01"
                value={state.roughness}
                onChange={(e) => setState(prev => ({ ...prev, roughness: parseFloat(e.target.value) }))}
                className="w-full accent-indigo-600"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-medium text-slate-500">
                <span>Metalness</span>
                <span>{(state.metalness * 100).toFixed(0)}%</span>
              </div>
              <input 
                type="range" min="0" max="1" step="0.01"
                value={state.metalness}
                onChange={(e) => setState(prev => ({ ...prev, metalness: parseFloat(e.target.value) }))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>
        </section>
      </div>

      <div className="p-6 bg-slate-50/50 border-t border-black/5">
        <button
          onClick={onExport}
          className="w-full py-3 bg-slate-900 text-white rounded-xl font-semibold hover:bg-black transition-colors flex items-center justify-center gap-2"
        >
          <Layers size={18} />
          Export
        </button>
      </div>
    </motion.div>
  );
};

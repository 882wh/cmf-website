export type MaterialType = 'matte' | 'glossy' | 'metallic' | 'glass' | 'velvet';

export interface CMFState {
  color: string;
  material: MaterialType;
  finish: 'smooth' | 'brushed' | 'grainy';
  roughness: number;
  metalness: number;
  transmission: number;
  clearcoat: number;
}

export const MATERIAL_PRESETS: Record<MaterialType, Partial<CMFState>> = {
  matte: { roughness: 0.9, metalness: 0, transmission: 0, clearcoat: 0 },
  glossy: { roughness: 0.1, metalness: 0.1, transmission: 0, clearcoat: 1 },
  metallic: { roughness: 0.2, metalness: 1, transmission: 0, clearcoat: 0.5 },
  glass: { roughness: 0.05, metalness: 0, transmission: 1, clearcoat: 1 },
  velvet: { roughness: 0.8, metalness: 0.2, transmission: 0, clearcoat: 0 },
};

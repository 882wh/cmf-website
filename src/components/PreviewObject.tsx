import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { CMFState } from '../types/cmf';

interface PreviewObjectProps {
  state: CMFState;
}

export const PreviewObject: React.FC<PreviewObjectProps> = ({ state }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <RoundedBox
        ref={meshRef}
        args={[1.8, 1.8, 1.8]}
        radius={0.36}
        smoothness={10}
        castShadow
      >
        {state.material === 'glass' ? (
          <MeshTransmissionMaterial
            backside
            samples={16}
            thickness={1}
            chromaticAberration={0.05}
            anisotropy={0.1}
            distortion={0.1}
            distortionScale={0.1}
            temporalDistortion={0.1}
            color={state.color}
            roughness={state.roughness}
            metalness={state.metalness}
          />
        ) : (
          <meshPhysicalMaterial
            color={state.color}
            roughness={state.roughness}
            metalness={state.metalness}
            clearcoat={state.clearcoat}
            clearcoatRoughness={0.1}
            reflectivity={1}
          />
        )}
      </RoundedBox>
    </Float>
  );
};

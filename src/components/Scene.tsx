import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Environment, ContactShadows, PerspectiveCamera } from '@react-three/drei';
import { PreviewObject } from './PreviewObject';
import { CMFState } from '../types/cmf';
import * as THREE from 'three';

interface SceneProps {
  state: CMFState;
}

export const Scene: React.FC<SceneProps> = ({ state }) => {
  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-200">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{ preserveDrawingBuffer: true, alpha: false }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor('#f1f5f9', 1);
          scene.background = new THREE.Color('#f1f5f9');
        }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={45} />
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.5} contactShadow={false}>
            <PreviewObject state={state} />
          </Stage>
          <Environment preset="city" />
          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={4.5}
          />
        </Suspense>
        <OrbitControls 
          enablePan={false} 
          minDistance={4} 
          maxDistance={10}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};

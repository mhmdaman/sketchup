import { useEffect, useMemo, useRef, useState } from 'react';
import { useGLTF, Bounds, OrbitControls, Grid } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface SceneProps {
  glbUrl: string;
  onLoaded: () => void;
  onError: (error: string) => void;
}

function Model({ glbUrl, onLoaded, onDoubleClick }: { glbUrl: string; onLoaded: () => void; onDoubleClick: (e: any) => void }) {
  const { scene } = useGLTF(glbUrl);

  // Traverse the original scene directly instead of deep cloning.
  // Deep cloning a 100MB+ model blocks the CPU heavily and increases load time.
  useMemo(() => {
    scene.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.frustumCulled = true;
      }
    });
  }, [scene]);

  useEffect(() => {
    onLoaded();
  }, [scene, onLoaded]);

  return <primitive object={scene} onDoubleClick={onDoubleClick} />;
}

export function Scene({ glbUrl, onLoaded, onError }: SceneProps) {
  const { gl, invalidate } = useThree();
  const controlsRef = useRef<any>(null);
  const [pivot, setPivot] = useState<THREE.Vector3 | null>(null);

  useEffect(() => {
    // Ensure we're not wasting GPU cycles — the Canvas frameloop is set to "demand"
    gl.info.autoReset = false;
  }, [gl]);

  // Reset pivot when a new model is loaded
  useEffect(() => {
    setPivot(null);
  }, [glbUrl]);

  const handleDoubleClick = (e: any) => {
    e.stopPropagation();
    const point = e.point.clone();
    setPivot(point);
    
    if (controlsRef.current) {
      // Update the orbit controls target to the double-clicked point
      controlsRef.current.target.copy(point);
      controlsRef.current.update();
      invalidate(); // Re-render the scene
    }
  };

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <directionalLight position={[-10, -10, -5]} intensity={0.3} />

      {/* Grid */}
      <Grid
        infiniteGrid
        fadeDistance={100}
        cellColor="#27272a"
        sectionColor="#3f3f46"
      />

      {/* Model with auto-fit */}
      <Bounds fit clip observe margin={1.2}>
        <Model glbUrl={glbUrl} onLoaded={onLoaded} onDoubleClick={handleDoubleClick} />
      </Bounds>

      {/* Controls */}
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.05}
        minDistance={1}
        maxDistance={10000}
      />
    </>
  );
}

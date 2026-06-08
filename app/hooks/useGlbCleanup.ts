import { useEffect, useRef } from 'react';
import { useGLTF } from '@react-three/drei';

/**
 * Clears the useGLTF cache for the previous URL whenever glbUrl changes,
 * and on unmount. Prevents VRAM leaks when switching between large models.
 */
export function useGlbCleanup(glbUrl: string | null): void {
  const prevUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const prev = prevUrlRef.current;

    // Clear the old model from cache before loading the new one
    if (prev && prev !== glbUrl) {
      useGLTF.clear(prev);
    }

    prevUrlRef.current = glbUrl;

    return () => {
      // On unmount, also clear the current URL
      if (glbUrl) {
        useGLTF.clear(glbUrl);
      }
    };
  }, [glbUrl]);
}

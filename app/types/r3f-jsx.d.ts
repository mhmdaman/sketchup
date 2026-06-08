import type { ThreeElements } from '@react-three/fiber';
import type { Object3D } from 'three';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {
      primitive: { object: Object3D; [key: string]: unknown };
    }
  }
}

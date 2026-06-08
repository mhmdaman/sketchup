import { Suspense, Component, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import type { ViewerState } from '~/types/model';
import { Scene } from './Scene';
import { LoadingOverlay } from './LoadingOverlay';
import { ErrorDisplay } from './ErrorDisplay';

// ---------- Error Boundary ----------

interface ErrorBoundaryProps {
  children: ReactNode;
  onError: (error: string) => void;
  resetKey: string | null;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    this.props.onError(error.message || 'An unknown rendering error occurred.');
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps): void {
    if (prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

// ---------- Model Viewer ----------

interface ModelViewerProps {
  viewerState: ViewerState;
  onLoaded: () => void;
  onError: (error: string) => void;
  onDismissError: () => void;
}

export function ModelViewer({
  viewerState,
  onLoaded,
  onError,
  onDismissError,
}: ModelViewerProps) {
  const { status, glbUrl, currentFile, error } = viewerState;
  
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div className="relative flex-1 bg-zinc-950 overflow-hidden">
      {/* Empty state */}
      {status === 'idle' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-xs tracking-widest text-zinc-700 uppercase">
            Select A Model
          </span>
        </div>
      )}

      {/* Three.js canvas — always mounted to avoid re-init cost, but only on client */}
      {isMounted && (
        <Canvas
          shadows
          camera={{ fov: 45, near: 0.1, far: 100000 }}
          gl={{ antialias: true, preserveDrawingBuffer: true }}
          frameloop="demand"
          className="w-full h-full"
          style={{ position: 'absolute', inset: 0 }}
        >
          <SceneErrorBoundary onError={onError} resetKey={glbUrl}>
            <Suspense fallback={null}>
              {glbUrl && (
                <Scene glbUrl={glbUrl} onLoaded={onLoaded} onError={onError} />
              )}
            </Suspense>
          </SceneErrorBoundary>
        </Canvas>
      )}

      {/* Loading overlay */}
      <LoadingOverlay
        filename={currentFile ?? ''}
        status={status}
      />

      {/* Error overlay */}
      {status === 'error' && error && (
        <ErrorDisplay error={error} onDismiss={onDismissError} />
      )}
    </div>
  );
}

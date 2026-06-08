import type { ViewerState } from '~/types/model';

interface LoadingOverlayProps {
  filename: string;
  status: ViewerState['status'];
}

export function LoadingOverlay({ filename, status }: LoadingOverlayProps) {
  if (status !== 'loading') return null;

  return (
    <div className="absolute inset-0 z-10 flex items-center justify-center bg-zinc-950/80 backdrop-blur-sm">
      <div className="flex flex-col items-center">
        <span className="font-mono text-sm text-zinc-100">{filename}</span>
        <span className="font-mono text-xs text-zinc-500 mt-2 uppercase tracking-widest">
          Loading Model...
        </span>
        <div className="w-48 h-px bg-zinc-800 mt-4 overflow-hidden">
          <div className="h-full bg-white animate-loading-bar" />
        </div>
      </div>
    </div>
  );
}

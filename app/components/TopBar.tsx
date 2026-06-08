import type { ViewerState } from '~/types/model';

interface TopBarProps {
  currentFile: string | null;
  status: ViewerState['status'];
}

export function TopBar({ currentFile, status }: TopBarProps) {
  return (
    <header className="h-12 bg-zinc-900 border-b border-zinc-800 flex items-center px-6 flex-shrink-0">
      {/* Left: App name */}
      <div className="w-48 flex-shrink-0">
        <span className="font-mono text-xs tracking-widest text-zinc-500 uppercase">
          SKP Viewer
        </span>
      </div>

      {/* Center: current filename */}
      <div className="flex-1 flex justify-center">
        <span className="font-mono text-sm text-zinc-100 truncate max-w-lg">
          {currentFile ?? (
            <span className="text-zinc-600">No Model Selected</span>
          )}
        </span>
      </div>

      {/* Right: status badge */}
      <div className="w-48 flex justify-end flex-shrink-0">
        {status === 'loading' && (
          <span
            id="status-loading"
            className="font-mono text-xs text-yellow-400 animate-pulse uppercase tracking-widest"
          >
            Loading
          </span>
        )}
        {status === 'error' && (
          <span
            id="status-error"
            className="font-mono text-xs text-red-400 uppercase tracking-widest"
          >
            Error
          </span>
        )}
      </div>
    </header>
  );
}

interface ErrorDisplayProps {
  error: string;
  onDismiss: () => void;
}

export function ErrorDisplay({ error, onDismiss }: ErrorDisplayProps) {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center">
      <div className="bg-zinc-900 border border-zinc-800 p-6">
        <div className="font-mono text-xs text-red-400 uppercase tracking-widest mb-2">
          Error
        </div>
        <div className="font-mono text-sm text-zinc-300 max-w-md break-words">
          {error}
        </div>
        <button
          id="dismiss-error-btn"
          onClick={onDismiss}
          className="mt-4 px-4 py-2 border border-zinc-700 text-zinc-400 font-mono text-xs hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}

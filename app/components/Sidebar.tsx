import type { ModelFile, ViewerState } from '~/types/model';

interface SidebarProps {
  models: ModelFile[];
  selectedModel: ModelFile | null;
  onSelect: (model: ModelFile) => void;
  isLoading: boolean;
}

export function Sidebar({ models, selectedModel, onSelect, isLoading }: SidebarProps) {
  return (
    <aside className="w-64 h-full bg-zinc-900 border-r border-zinc-800 flex flex-col flex-shrink-0 overflow-hidden">
      <div className="px-4 pt-4 pb-2">
        <span className="font-mono text-xs uppercase tracking-widest text-zinc-500">
          Models
        </span>
      </div>

      <div className="flex-1 overflow-y-auto">
        {models.length === 0 ? (
          <div className="px-4 py-6 flex flex-col gap-1">
            <span className="font-mono text-xs text-zinc-600 uppercase tracking-widest">
              No Models Found
            </span>
            <span className="font-mono text-xs text-zinc-700">
              Add .glb files to public/models/
            </span>
          </div>
        ) : (
          models.map((model) => {
            const isSelected = selectedModel?.url === model.url;
            const isThisLoading = isLoading && isSelected;

            return (
              <button
                key={model.url}
                id={`model-item-${model.name.replace(/\s+/g, '-')}`}
                onClick={() => onSelect(model)}
                className={[
                  'w-full text-left px-4 py-3 cursor-pointer border-b border-zinc-800/50',
                  'transition-colors duration-100',
                  isSelected
                    ? 'bg-zinc-800 border-l-2 border-l-white'
                    : 'hover:bg-zinc-800 border-l-2 border-l-transparent',
                ].join(' ')}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm text-zinc-100 truncate flex-1 min-w-0">
                    {model.name}
                  </span>
                  {isThisLoading && (
                    <span className="flex-shrink-0">
                      <svg
                        className="animate-spin h-3 w-3 text-zinc-400"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v8H4z"
                        />
                      </svg>
                    </span>
                  )}
                </div>
                <div className="font-mono text-xs text-zinc-500 mt-1">
                  {model.formattedSize}
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}

import fs from 'node:fs';
import path from 'node:path';
import { useLoaderData } from 'react-router';
import type { ModelFile } from '~/types/model';
import { useModelLoader } from '~/hooks/useModelLoader';
import { useGlbCleanup } from '~/hooks/useGlbCleanup';
import { Sidebar } from '~/components/Sidebar';
import { TopBar } from '~/components/TopBar';
import { ModelViewer } from '~/components/ModelViewer';

// ---------- Server-side loader ----------

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = bytes / Math.pow(k, i);
  return `${value.toFixed(i >= 2 ? 1 : 0)} ${units[i]}`;
}

export async function loader() {
  const modelsDir = path.join(process.cwd(), 'public', 'models');

  let files: string[] = [];
  try {
    files = fs.readdirSync(modelsDir);
  } catch {
    // Directory doesn't exist yet — return empty list
    return { models: [] as ModelFile[] };
  }

  const models: ModelFile[] = files
    .filter((f) => f.toLowerCase().endsWith('.glb'))
    .map((filename) => {
      const filePath = path.join(modelsDir, filename);
      const stat = fs.statSync(filePath);
      const name = path.basename(filename, path.extname(filename));
      return {
        name,
        url: `/models/${encodeURI(filename)}`,
        size: stat.size,
        formattedSize: formatBytes(stat.size),
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return { models };
}

// ---------- Client-side component ----------

export default function Index() {
  const { models } = useLoaderData<typeof loader>();
  const {
    status,
    currentFile,
    glbUrl,
    error,
    selectModel,
    onLoaded,
    onError,
    reset,
  } = useModelLoader();

  // Cleanup VRAM when switching models
  useGlbCleanup(glbUrl);

  // Find the currently selected model object
  const selectedModel = models.find((m) => m.url === glbUrl) ?? null;

  return (
    <div className="flex flex-row h-screen bg-zinc-950 overflow-hidden">
      {/* Left: Sidebar */}
      <Sidebar
        models={models}
        selectedModel={selectedModel}
        onSelect={selectModel}
        isLoading={status === 'loading'}
      />

      {/* Right: TopBar + Viewer */}
      <div className="flex flex-col flex-1 min-w-0">
        <TopBar currentFile={currentFile} status={status} />
        <ModelViewer
          viewerState={{ status, currentFile, glbUrl, error }}
          onLoaded={onLoaded}
          onError={onError}
          onDismissError={reset}
        />
      </div>
    </div>
  );
}

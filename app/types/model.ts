export interface ModelFile {
  name: string;        // filename without extension
  url: string;         // /models/filename.glb
  size: number;        // bytes
  formattedSize: string; // e.g. "24.3 MB"
}

export interface ViewerState {
  status: 'idle' | 'loading' | 'ready' | 'error';
  currentFile: string | null;
  glbUrl: string | null;
  error: string | null;
}

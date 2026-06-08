import { useState, useCallback } from 'react';
import type { ModelFile, ViewerState } from '~/types/model';

interface UseModelLoaderReturn extends ViewerState {
  selectModel: (model: ModelFile) => void;
  onLoaded: () => void;
  onError: (error: string) => void;
  reset: () => void;
}

export function useModelLoader(): UseModelLoaderReturn {
  const [state, setState] = useState<ViewerState>({
    status: 'idle',
    currentFile: null,
    glbUrl: null,
    error: null,
  });

  const selectModel = useCallback((model: ModelFile) => {
    setState({
      status: 'loading',
      currentFile: model.name,
      glbUrl: model.url,
      error: null,
    });
  }, []);

  const onLoaded = useCallback(() => {
    setState((prev) => ({ ...prev, status: 'ready' }));
  }, []);

  const onError = useCallback((error: string) => {
    setState((prev) => ({ ...prev, status: 'error', error }));
  }, []);

  const reset = useCallback(() => {
    setState({
      status: 'idle',
      currentFile: null,
      glbUrl: null,
      error: null,
    });
  }, []);

  return { ...state, selectModel, onLoaded, onError, reset };
}

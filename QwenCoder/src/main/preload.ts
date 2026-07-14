import { contextBridge, ipcRenderer } from 'electron';

// Types for the exposed API
export interface EncodeConfig {
  inputPath: string;
  outputPath: string;
  codec: 'vp8' | 'vp9';
  crf: number;
  startTime: number;
  endTime: number;
}

export interface VideoMetadata {
  duration: number;
  width: number;
  height: number;
  fps: number;
  codec: string;
}

contextBridge.exposeInMainWorld('electronAPI', {
  // File dialogs
  selectVideoFile: () => ipcRenderer.invoke('select-video-file'),
  selectOutputPath: (defaultPath: string) => ipcRenderer.invoke('select-output-path', defaultPath),
  
  // Video processing
  encodeVideo: (config: EncodeConfig) => ipcRenderer.invoke('encode-video', config),
  getVideoMetadata: (filePath: string) => ipcRenderer.invoke('get-video-metadata', filePath),
  cancelEncoding: () => ipcRenderer.invoke('cancel-encoding'),
  
  // Zoom control
  setZoomLevel: (level: number) => ipcRenderer.invoke('set-zoom-level', level),
  getZoomLevel: () => ipcRenderer.invoke('get-zoom-level'),
});

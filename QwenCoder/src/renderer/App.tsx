import React, { useState, useEffect } from 'react';
import { FiPlus, FiMonitor } from 'react-icons/fi';
import { useShortcuts } from './hooks/useShortcuts';
import { useVideoStore } from './store/videoStore';
import VideoPlayer from './components/VideoPlayer';
import Timeline from './components/Timeline';
import Controls from './components/Controls';
import ExportPanel from './components/ExportPanel';
import QueuePanel from './components/QueuePanel';

// Declare electron API types
declare global {
  interface Window {
    electronAPI?: {
      selectVideoFile: () => Promise<string | null>;
      selectOutputPath: (defaultPath: string) => Promise<string | null>;
      encodeVideo: (config: any) => Promise<any>;
      getVideoMetadata: (filePath: string) => Promise<any>;
      cancelEncoding: () => Promise<any>;
      setZoomLevel: (level: number) => Promise<void>;
      getZoomLevel: () => Promise<number>;
    };
  }
}

const App: React.FC = () => {
  const { addClip, clips } = useVideoStore();
  const [showWelcome, setShowWelcome] = useState(true);

  // Enable keyboard shortcuts
  useShortcuts();

  // Handle adding new video via keyboard shortcut
  useEffect(() => {
    const handleAddVideo = async () => {
      if (window.electronAPI) {
        try {
          const filePath = await window.electronAPI.selectVideoFile();
          if (filePath) {
            const metadata = await window.electronAPI.getVideoMetadata(filePath);
            
            const clip = {
              id: `clip-${Date.now()}`,
              path: filePath,
              name: filePath.split(/[\\/]/).pop() || 'Vídeo',
              duration: metadata?.duration || 0,
              startTime: 0,
              endTime: metadata?.duration || 0,
            };
            
            addClip(clip);
            setShowWelcome(false);
          }
        } catch (error) {
          console.error('Failed to load video:', error);
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        handleAddVideo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [addClip]);

  return (
    <div className="h-screen flex flex-col bg-dark-900 text-gray-100 overflow-hidden">
      {/* Top bar */}
      <header className="h-14 bg-dark-800 border-b border-dark-700 flex items-center justify-between px-6 flex-shrink-0">
        <div className="flex items-center gap-3">
          <FiMonitor size={24} className="text-accent-500" />
          <h1 className="text-lg font-semibold text-white">
            Qwen Video Compressor
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <button
            id="add-video-btn"
            onClick={async () => {
              if (window.electronAPI) {
                const filePath = await window.electronAPI.selectVideoFile();
                if (filePath) {
                  const metadata = await window.electronAPI.getVideoMetadata(filePath);
                  const clip = {
                    id: `clip-${Date.now()}`,
                    path: filePath,
                    name: filePath.split(/[\\/]/).pop() || 'Vídeo',
                    duration: metadata?.duration || 0,
                    startTime: 0,
                    endTime: metadata?.duration || 0,
                  };
                  addClip(clip);
                  setShowWelcome(false);
                }
              }
            }}
            className="btn-primary flex items-center gap-2"
          >
            <FiPlus size={18} />
            <span>Adicionar Vídeo</span>
          </button>
          
          <div className="text-xs text-gray-500 hidden xl:block">
            Ultra-wide Optimized • Zoom: Ctrl + / -
          </div>
        </div>
      </header>

      {/* Main content area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Center area - Video player and timeline */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Video player */}
          <VideoPlayer />
          
          {/* Controls */}
          <Controls />
          
          {/* Timeline */}
          <Timeline />
        </div>

        {/* Right sidebar - Export settings and queue */}
        <ExportPanel />
        <QueuePanel />
      </div>

      {/* Status bar */}
      <footer className="h-8 bg-dark-800 border-t border-dark-700 flex items-center justify-between px-6 text-xs text-gray-500 flex-shrink-0">
        <div>
          {clips.length > 0 
            ? `${clips.length} vídeo(s) carregado(s)` 
            : 'Nenhum vídeo carregado'}
        </div>
        <div className="flex items-center gap-4">
          <span>WebM Encoder</span>
          <span>•</span>
          <span>Zig Backend</span>
        </div>
      </footer>
    </div>
  );
};

export default App;

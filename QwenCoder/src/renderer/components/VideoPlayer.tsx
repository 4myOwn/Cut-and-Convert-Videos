import React, { useRef } from 'react';
import { FiFilm } from 'react-icons/fi';
import { useVideoPlayer } from '../hooks/useVideoPlayer';
import { useVideoStore } from '../store/videoStore';

export const VideoPlayer: React.FC = () => {
  const { videoRef } = useVideoPlayer();
  const { clips, activeClipId } = useVideoStore();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // In a real app, this would use the Electron API to get the full path
    const url = URL.createObjectURL(file);
    
    // Create a new clip
    const clip = {
      id: `clip-${Date.now()}`,
      path: url,
      name: file.name,
      duration: 0, // Will be set when video loads
      startTime: 0,
      endTime: 0,
    };

    // Store would be updated here via a prop callback or context
    console.log('New clip:', clip);
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8 bg-dark-900">
      <div className="w-full max-w-5xl">
        {clips.length === 0 ? (
          // Empty state - prompt to add video
          <div 
            onClick={triggerFileSelect}
            className="video-container flex flex-col items-center justify-center cursor-pointer hover:bg-dark-800 transition-colors border-2 border-dashed border-dark-600 hover:border-accent-500"
          >
            <FiFilm size={64} className="text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              Nenhum vídeo carregado
            </h3>
            <p className="text-gray-500 mb-4">
              Clique aqui ou pressione Ctrl+N para adicionar um vídeo
            </p>
            <button className="btn-primary">
              Selecionar Vídeo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*"
              onChange={handleFileSelect}
              className="hidden"
              id="add-video-btn"
            />
          </div>
        ) : (
          // Video player
          <div className="video-container">
            <video
              ref={videoRef}
              className="w-full h-full object-contain"
              src={clips.find(c => c.id === activeClipId)?.path || ''}
              playsInline
            />
            
            {/* Overlay with current clip info */}
            <div className="absolute top-4 left-4 bg-black/70 px-3 py-2 rounded-lg backdrop-blur-sm">
              <p className="text-sm text-white font-medium">
                {clips.find(c => c.id === activeClipId)?.name || 'Vídeo'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

import React from 'react';
import { FiPlay, FiPause, FiSkipBack, FiSkipForward } from 'react-icons/fi';
import { useVideoPlayer } from '../hooks/useVideoPlayer';
import { useVideoStore } from '../store/videoStore';

export const Controls: React.FC = () => {
  const { togglePlay, skipForward, skipBackward } = useVideoPlayer();
  const { isPlaying, currentTime, duration, cutStart, cutEnd } = useVideoStore();

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center justify-center gap-4 py-4 px-6 bg-dark-800 border-t border-dark-700">
      {/* Time display */}
      <div className="text-sm font-mono text-gray-400 min-w-[120px] text-center">
        {formatTime(currentTime)} / {formatTime(duration)}
      </div>

      {/* Skip back button */}
      <button
        onClick={() => skipBackward(5)}
        className="btn-secondary p-3 rounded-full"
        title="Voltar 5 segundos (Seta Esquerda)"
      >
        <FiSkipBack size={20} />
      </button>

      {/* Play/Pause button */}
      <button
        onClick={togglePlay}
        className="btn-primary p-4 rounded-full"
        title="Play/Pause (Espaço)"
      >
        {isPlaying ? <FiPause size={24} /> : <FiPlay size={24} />}
      </button>

      {/* Skip forward button */}
      <button
        onClick={() => skipForward(5)}
        className="btn-secondary p-3 rounded-full"
        title="Avançar 5 segundos (Seta Direita)"
      >
        <FiSkipForward size={20} />
      </button>

      {/* Cut points indicator */}
      <div className="ml-8 flex items-center gap-3 text-xs text-gray-400">
        <div className="flex items-center gap-1">
          <span className="bg-accent-500 text-white px-2 py-1 rounded font-mono">[</span>
          <span>{cutStart !== null ? formatTime(cutStart) : '--:--'}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="bg-accent-500 text-white px-2 py-1 rounded font-mono">]</span>
          <span>{cutEnd !== null ? formatTime(cutEnd) : '--:--'}</span>
        </div>
      </div>

      {/* Keyboard shortcuts hint */}
      <div className="ml-auto text-xs text-gray-500 hidden lg:block">
        <span className="mr-4">Espaço: Play/Pause</span>
        <span className="mr-4">[: Início corte</span>
        <span>]: Fim corte</span>
      </div>
    </div>
  );
};

import React from 'react';
import { FiScissors } from 'react-icons/fi';
import { useTimeline } from '../hooks/useTimeline';
import { useVideoStore } from '../store/videoStore';

export const Timeline: React.FC = () => {
  const { timelineRef, formatTime, handleTimelineClick, handleMarkerDrag } = useTimeline();
  const {
    duration,
    currentTime,
    cutStart,
    cutEnd,
    clips,
    activeClipId,
    setCutStart,
    setCutEnd,
  } = useVideoStore();

  // Calculate positions as percentages
  const currentPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const startPercent = duration > 0 && cutStart !== null ? (cutStart / duration) * 100 : 0;
  const endPercent = duration > 0 && cutEnd !== null ? (cutEnd / duration) * 100 : 100;

  return (
    <div className="h-48 bg-dark-800 border-t border-dark-700 flex flex-col">
      {/* Timeline header */}
      <div className="flex items-center justify-between px-6 py-2 border-b border-dark-700">
        <div className="flex items-center gap-2 text-gray-400">
          <FiScissors size={16} />
          <span className="text-sm font-medium">Linha do Tempo</span>
        </div>
        <div className="text-xs text-gray-500">
          {clips.length} clip(s) • Duração: {formatTime(duration)}
        </div>
      </div>

      {/* Timeline track */}
      <div className="flex-1 p-6">
        <div
          ref={timelineRef}
          onClick={handleTimelineClick}
          className="timeline-track relative cursor-pointer group"
        >
          {/* Time markers */}
          <div className="absolute top-0 left-0 right-0 h-6 flex justify-between px-2 text-[10px] text-gray-500">
            <span>0:00</span>
            <span>{formatTime(duration / 4)}</span>
            <span>{formatTime(duration / 2)}</span>
            <span>{formatTime((duration * 3) / 4)}</span>
            <span>{formatTime(duration)}</span>
          </div>

          {/* Clip visualization */}
          {clips.map((clip) => (
            <div
              key={clip.id}
              className={`absolute top-6 bottom-0 rounded-md overflow-hidden ${
                clip.id === activeClipId
                  ? 'bg-accent-500/30 border-2 border-accent-500'
                  : 'bg-dark-600 border border-dark-500'
              }`}
              style={{
                left: '0%',
                right: '0%',
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-400 truncate px-2">
                {clip.name}
              </div>
            </div>
          ))}

          {/* Selected region (between cut points) */}
          {cutStart !== null && cutEnd !== null && (
            <div
              className="absolute top-0 bottom-0 bg-accent-500/20 border-l-2 border-r-2 border-accent-500"
              style={{
                left: `${startPercent}%`,
                width: `${endPercent - startPercent}%`,
              }}
            />
          )}

          {/* Playhead */}
          <div
            className="timeline-marker absolute top-0 bottom-0 w-0.5 bg-red-500 z-20 pointer-events-none"
            style={{ left: `${currentPercent}%` }}
          >
            <div className="absolute -top-1 -translate-x-1/2 w-3 h-3 bg-red-500 rotate-45" />
          </div>

          {/* Start marker */}
          {cutStart !== null && (
            <div
              onMouseDown={(e) => handleMarkerDrag('start', e)}
              className="absolute top-0 bottom-0 w-1 bg-green-500 cursor-ew-resize z-10 hover:bg-green-400"
              style={{ left: `${startPercent}%` }}
              title={`Início: ${formatTime(cutStart)}`}
            >
              <div className="absolute -top-1 -translate-x-1/2 w-4 h-4 bg-green-500 rotate-45 rounded-sm" />
            </div>
          )}

          {/* End marker */}
          {cutEnd !== null && (
            <div
              onMouseDown={(e) => handleMarkerDrag('end', e)}
              className="absolute top-0 bottom-0 w-1 bg-orange-500 cursor-ew-resize z-10 hover:bg-orange-400"
              style={{ left: `${endPercent}%` }}
              title={`Fim: ${formatTime(cutEnd)}`}
            >
              <div className="absolute -top-1 -translate-x-1/2 w-4 h-4 bg-orange-500 rotate-45 rounded-sm" />
            </div>
          )}
        </div>

        {/* Cut point controls */}
        <div className="flex items-center justify-center gap-4 mt-4">
          <button
            onClick={() => setCutStart(currentTime)}
            className="btn-secondary text-sm px-4 py-2"
            title="Definir início do corte no frame atual [ "
          >
            Definir Início [
          </button>
          <button
            onClick={() => setCutEnd(currentTime)}
            className="btn-secondary text-sm px-4 py-2"
            title="Definir fim do corte no frame atual ]"
          >
            Definir Fim ]
          </button>
          <button
            onClick={() => {
              setCutStart(null);
              setCutEnd(null);
            }}
            className="btn-secondary text-sm px-4 py-2 text-red-400 hover:text-red-300"
            title="Limpar pontos de corte"
          >
            Limpar Corte
          </button>
        </div>
      </div>
    </div>
  );
};

import { useEffect, useRef } from 'react';
import { useVideoStore } from '../store/videoStore';

export const useTimeline = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const {
    duration,
    currentTime,
    setCurrentTime,
    cutStart,
    cutEnd,
    setCutStart,
    setCutEnd,
    clips,
    activeClipId,
    setActiveClip,
  } = useVideoStore();

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current || duration === 0) return;

    const rect = timelineRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const newTime = percentage * duration;
    
    setCurrentTime(Math.max(0, Math.min(newTime, duration)));
  };

  const handleMarkerDrag = (type: 'start' | 'end', e: React.MouseEvent) => {
    e.stopPropagation();
    if (!timelineRef.current || duration === 0) return;

    const rect = timelineRef.current.getBoundingClientRect();
    
    const handleMouseMove = (moveEvent: MouseEvent) => {
      const clickX = moveEvent.clientX - rect.left;
      const percentage = Math.max(0, Math.min(clickX / rect.width, 1));
      const newTime = percentage * duration;

      if (type === 'start') {
        // Don't allow start to go past end
        if (cutEnd === null || newTime < cutEnd) {
          setCutStart(newTime);
        }
      } else {
        // Don't allow end to go before start
        if (cutStart === null || newTime > cutStart) {
          setCutEnd(newTime);
        }
      }
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  // Convert time to pixel position
  const timeToPosition = (time: number, width: number): number => {
    if (duration === 0) return 0;
    return (time / duration) * width;
  };

  // Convert pixel position to time
  const positionToTime = (position: number, width: number): number => {
    if (width === 0) return 0;
    return (position / width) * duration;
  };

  return {
    timelineRef,
    formatTime,
    handleTimelineClick,
    handleMarkerDrag,
    timeToPosition,
    positionToTime,
  };
};

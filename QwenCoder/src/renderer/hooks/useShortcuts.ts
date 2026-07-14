import { useEffect, useCallback } from 'react';
import { useVideoStore } from '../store/videoStore';

export const useShortcuts = () => {
  const {
    isPlaying,
    setIsPlaying,
    currentTime,
    setCurrentTime,
    duration,
    cutStart,
    cutEnd,
    setCutStart,
    setCutEnd,
    selectedCodec,
    crfValue,
    addToQueue,
    clips,
    activeClipId,
  } = useVideoStore();

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // Don't trigger shortcuts when typing in input fields
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      return;
    }

    const video = document.querySelector('video') as HTMLVideoElement | null;

    switch (event.key) {
      case ' ':
        // Space: Play/Pause
        event.preventDefault();
        if (video) {
          if (isPlaying) {
            video.pause();
          } else {
            video.play();
          }
          setIsPlaying(!isPlaying);
        }
        break;

      case 'ArrowLeft':
        // Left Arrow: Back 1 second
        event.preventDefault();
        if (video) {
          const newTime = Math.max(0, currentTime - 1);
          video.currentTime = newTime;
          setCurrentTime(newTime);
        }
        break;

      case 'ArrowRight':
        // Right Arrow: Forward 1 second
        event.preventDefault();
        if (video) {
          const newTime = Math.min(duration, currentTime + 1);
          video.currentTime = newTime;
          setCurrentTime(newTime);
        }
        break;

      case '[':
        // [: Set start cut point
        event.preventDefault();
        if (video) {
          setCutStart(video.currentTime);
        }
        break;

      case ']':
        // ]: Set end cut point
        event.preventDefault();
        if (video) {
          setCutEnd(video.currentTime);
        }
        break;

      case 'n':
        // Ctrl+N: Add new video
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          const addBtn = document.getElementById('add-video-btn');
          if (addBtn) {
            addBtn.click();
          }
        }
        break;

      case 'q':
        // Ctrl+Q: Add to queue
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          if (activeClipId && clips.length > 0) {
            const clip = clips.find(c => c.id === activeClipId);
            if (clip) {
              const job = {
                id: `job-${Date.now()}`,
                clip,
                codec: selectedCodec,
                crf: crfValue,
                outputPath: '',
                status: 'pending' as const,
                progress: 0,
              };
              addToQueue(job);
            }
          }
        }
        break;

      case 'e':
        // Ctrl+E: Start encoding
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          const encodeBtn = document.getElementById('start-encode-btn');
          if (encodeBtn && !encodeBtn.hasAttribute('disabled')) {
            encodeBtn.click();
          }
        }
        break;

      case '+':
      case '=':
        // Ctrl++: Zoom in
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          // Electron handles this natively, but we can also do it manually
          if ((window as any).electronAPI) {
            (window as any).electronAPI.getZoomLevel().then((level: number) => {
              (window as any).electronAPI.setZoomLevel(level + 0.5);
            });
          }
        }
        break;

      case '-':
      case '_':
        // Ctrl+-: Zoom out
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          if ((window as any).electronAPI) {
            (window as any).electronAPI.getZoomLevel().then((level: number) => {
              (window as any).electronAPI.setZoomLevel(level - 0.5);
            });
          }
        }
        break;

      case '0':
        // Ctrl+0: Reset zoom
        if (event.ctrlKey || event.metaKey) {
          event.preventDefault();
          if ((window as any).electronAPI) {
            (window as any).electronAPI.setZoomLevel(0);
          }
        }
        break;
    }
  }, [
    isPlaying,
    setIsPlaying,
    currentTime,
    setCurrentTime,
    duration,
    setCutStart,
    setCutEnd,
    selectedCodec,
    crfValue,
    addToQueue,
    clips,
    activeClipId,
  ]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);
};

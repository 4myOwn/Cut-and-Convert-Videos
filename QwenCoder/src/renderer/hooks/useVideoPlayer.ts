import { useRef, useEffect } from 'react';
import { useVideoStore } from '../store/videoStore';

export const useVideoPlayer = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const {
    isPlaying,
    setIsPlaying,
    currentTime,
    setCurrentTime,
    setDuration,
    cutStart,
    cutEnd,
  } = useVideoStore();

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      
      // Auto-stop at cut end point
      if (cutEnd !== null && video.currentTime >= cutEnd) {
        video.pause();
        setIsPlaying(false);
      }
      
      // Auto-start from cut start point
      if (cutStart !== null && video.currentTime < cutStart && isPlaying) {
        video.currentTime = cutStart;
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(video.duration);
    };

    const handlePlay = () => {
      setIsPlaying(true);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    const handleEnded = () => {
      setIsPlaying(false);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.removeEventListener('ended', handleEnded);
    };
  }, [setIsPlaying, setCurrentTime, setDuration, cutStart, cutEnd, isPlaying]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
    } else {
      video.play();
    }
  };

  const seekTo = (time: number) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.max(0, Math.min(time, video.duration));
  };

  const skipForward = (seconds: number = 1) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.min(video.currentTime + seconds, video.duration);
  };

  const skipBackward = (seconds: number = 1) => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = Math.max(0, video.currentTime - seconds);
  };

  return {
    videoRef,
    togglePlay,
    seekTo,
    skipForward,
    skipBackward,
  };
};

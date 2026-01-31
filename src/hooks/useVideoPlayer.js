import { useEffect, useRef, useCallback } from 'react';
import { usePlayerStore } from '../store/courseStore';
import { saveProgress } from '../utils/localStorage';

export const useVideoPlayer = (videoRef, courseId, lessonId, initialTime = 0) => {
  const { isPlaying, isMuted, setIsPlaying, setIsMuted, togglePlay, toggleMute } = usePlayerStore();
  const progressSaveIntervalRef = useRef(null);

  // Save progress every 5 seconds
  useEffect(() => {
    if (progressSaveIntervalRef.current) {
      clearInterval(progressSaveIntervalRef.current);
    }

    progressSaveIntervalRef.current = setInterval(() => {
      if (videoRef.current && videoRef.current.currentTime > 0) {
        saveProgress(courseId, lessonId, videoRef.current.currentTime);
      }
    }, 5000);

    return () => {
      if (progressSaveIntervalRef.current) {
        clearInterval(progressSaveIntervalRef.current);
      }
    };
  }, [courseId, lessonId]);

  // Set initial playback time
  useEffect(() => {
    if (videoRef.current && initialTime > 0) {
      videoRef.current.currentTime = initialTime;
    }
  }, [initialTime]);

  // Handle keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!videoRef.current) return;

      if (e.code === 'Space') {
        e.preventDefault();
        if (videoRef.current.paused) {
          videoRef.current.play();
          setIsPlaying(true);
        } else {
          videoRef.current.pause();
          setIsPlaying(false);
        }
      } else if (e.key === 'm' || e.key === 'M') {
        videoRef.current.muted = !videoRef.current.muted;
        setIsMuted(videoRef.current.muted);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsPlaying, setIsMuted]);

  // Expose window functions for testing
  useEffect(() => {
    window.videoPlayer = {
      togglePlay: () => {
        if (videoRef.current) {
          if (videoRef.current.paused) {
            videoRef.current.play();
            setIsPlaying(true);
          } else {
            videoRef.current.pause();
            setIsPlaying(false);
          }
        }
      },
      toggleMute: () => {
        if (videoRef.current) {
          videoRef.current.muted = !videoRef.current.muted;
          setIsMuted(videoRef.current.muted);
        }
      },
      isPlaying: () => videoRef.current ? !videoRef.current.paused : false,
      isMuted: () => videoRef.current ? videoRef.current.muted : false,
    };

    return () => {
      delete window.videoPlayer;
    };
  }, [setIsPlaying, setIsMuted]);

  return {
    isPlaying,
    isMuted,
    togglePlay,
    toggleMute,
  };
};

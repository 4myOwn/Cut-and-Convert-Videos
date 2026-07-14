import { create } from 'zustand';

export interface VideoClip {
  id: string;
  path: string;
  name: string;
  duration: number;
  startTime: number;
  endTime: number;
  thumbnail?: string;
}

export interface EncodeJob {
  id: string;
  clip: VideoClip;
  codec: 'vp8' | 'vp9';
  crf: number;
  outputPath: string;
  status: 'pending' | 'encoding' | 'completed' | 'failed';
  progress: number;
  error?: string;
}

interface VideoState {
  // Current video
  currentVideo: HTMLVideoElement | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  
  // Clips and timeline
  clips: VideoClip[];
  activeClipId: string | null;
  
  // Cut points
  cutStart: number | null;
  cutEnd: number | null;
  
  // Export settings
  selectedCodec: 'vp8' | 'vp9';
  crfValue: number;
  
  // Queue
  queue: EncodeJob[];
  isEncoding: boolean;
  currentEncodingJob: string | null;
  
  // Actions
  setCurrentVideo: (video: HTMLVideoElement | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  
  addClip: (clip: VideoClip) => void;
  removeClip: (id: string) => void;
  setActiveClip: (id: string | null) => void;
  updateClipTimes: (id: string, start: number, end: number) => void;
  
  setCutStart: (time: number | null) => void;
  setCutEnd: (time: number | null) => void;
  
  setSelectedCodec: (codec: 'vp8' | 'vp9') => void;
  setCRFValue: (value: number) => void;
  
  addToQueue: (job: EncodeJob) => void;
  removeFromQueue: (id: string) => void;
  updateJobProgress: (id: string, progress: number, status: EncodeJob['status']) => void;
  updateJobStatus: (id: string, status: EncodeJob['status'], error?: string) => void;
  setIsEncoding: (encoding: boolean) => void;
  setCurrentEncodingJob: (jobId: string | null) => void;
  
  clearAll: () => void;
}

export const useVideoStore = create<VideoState>((set) => ({
  // Initial state
  currentVideo: null,
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  
  clips: [],
  activeClipId: null,
  
  cutStart: null,
  cutEnd: null,
  
  selectedCodec: 'vp9',
  crfValue: 35,
  
  queue: [],
  isEncoding: false,
  currentEncodingJob: null,
  
  // Actions
  setCurrentVideo: (video) => set({ currentVideo: video }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setCurrentTime: (time) => set({ currentTime: time }),
  setDuration: (duration) => set({ duration }),
  
  addClip: (clip) => set((state) => ({ 
    clips: [...state.clips, clip],
    activeClipId: clip.id,
  })),
  
  removeClip: (id) => set((state) => ({ 
    clips: state.clips.filter(c => c.id !== id),
    activeClipId: state.activeClipId === id ? null : state.activeClipId,
  })),
  
  setActiveClip: (id) => set({ activeClipId: id }),
  
  updateClipTimes: (id, start, end) => set((state) => ({
    clips: state.clips.map(clip => 
      clip.id === id ? { ...clip, startTime: start, endTime: end } : clip
    ),
  })),
  
  setCutStart: (time) => set({ cutStart: time }),
  setCutEnd: (time) => set({ cutEnd: time }),
  
  setSelectedCodec: (codec) => set({ selectedCodec: codec }),
  setCRFValue: (value) => set({ crfValue: value }),
  
  addToQueue: (job) => set((state) => ({ queue: [...state.queue, job] })),
  
  removeFromQueue: (id) => set((state) => ({ 
    queue: state.queue.filter(j => j.id !== id),
  })),
  
  updateJobProgress: (id, progress, status) => set((state) => ({
    queue: state.queue.map(job =>
      job.id === id ? { ...job, progress, status } : job
    ),
  })),
  
  updateJobStatus: (id, status, error) => set((state) => ({
    queue: state.queue.map(job =>
      job.id === id ? { ...job, status, error } : job
    ),
  })),
  
  setIsEncoding: (encoding) => set({ isEncoding: encoding }),
  setCurrentEncodingJob: (jobId) => set({ currentEncodingJob: jobId }),
  
  clearAll: () => set({
    currentVideo: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    clips: [],
    activeClipId: null,
    cutStart: null,
    cutEnd: null,
    queue: [],
    isEncoding: false,
    currentEncodingJob: null,
  }),
}));

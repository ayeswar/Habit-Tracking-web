import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { api } from '@/lib/api';

interface Task {
  id: string;
  title: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
}

interface WarState {
  isActive: boolean;
  timeLeft: number; // seconds
  currentBlock: number;
  blockId: string | null;
  lastSyncTime: number | null; // Timestamp of last sync
  mission: string;
  tasks: Task[];
  focusScore: number;
  streak: number;
  intensity: 'DRILL' | 'STRATEGIST' | 'ZEN';
  theme: 'WAR' | 'STEALTH';
  
  startWarMode: () => void;
  pauseWarMode: () => void;
  resetTimer: () => void;
  tick: () => void;
  setMission: (mission: string) => void;
  setBlock: (block: number) => void;
  setIntensity: (intensity: 'DRILL' | 'STRATEGIST' | 'ZEN') => void;
  setTheme: (theme: 'WAR' | 'STEALTH') => void;
  addTask: (title: string, priority: 'HIGH' | 'MEDIUM' | 'LOW') => void;
  toggleTask: (id: string) => void;
  startBlockOnServer: (userId: string) => Promise<void>;
  logSession: () => Promise<void>;
  fetchBriefing: (userId: string) => Promise<void>;
}

export const useWarStore = create<WarState>()(
  persist(
    (set) => ({
      isActive: false,
      timeLeft: 6 * 60 * 60, // 6 hours
      currentBlock: 1,
      blockId: null,
      lastSyncTime: null,
      mission: "Build AI Commander Core",
      tasks: [
        { id: '1', title: 'Database Schema Finalization', priority: 'HIGH', status: 'PENDING' },
        { id: '2', title: 'Auth Layer Implementation', priority: 'HIGH', status: 'PENDING' },
      ],
      focusScore: 98,
      streak: 12,
      intensity: 'DRILL',
      theme: 'WAR',

      startWarMode: () => set({ isActive: true, lastSyncTime: Date.now() }),
      pauseWarMode: () => {
        const { isActive } = useWarStore.getState();
        if (isActive) {
          useWarStore.getState().logSession();
          set({ isActive: false });
        }
      },
      resetTimer: () => set({ timeLeft: 6 * 60 * 60, isActive: false, blockId: null }),
      tick: () => set((state) => ({ 
        timeLeft: state.isActive && state.timeLeft > 0 ? state.timeLeft - 1 : state.timeLeft 
      })),
      setMission: (mission) => set({ mission }),
      setBlock: (block) => set({ currentBlock: block, timeLeft: 6 * 60 * 60, isActive: false }),
      setIntensity: (intensity) => set({ intensity }),
      setTheme: (theme) => set({ theme }),
      addTask: (title, priority) => set((state) => ({
        tasks: [...state.tasks, { id: Math.random().toString(), title, priority, status: 'PENDING' }]
      })),
      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map(t => t.id === id ? { ...t, status: t.status === 'COMPLETED' ? 'PENDING' : 'COMPLETED' } : t)
      })),
      startBlockOnServer: async (userId) => {
        const { currentBlock } = useWarStore.getState();
        try {
          const block = await api.post(`/blocks/${currentBlock}/start?user_id=${userId}`, {});
          set({ blockId: block.id, isActive: true });
        } catch (error) {
          console.error("Failed to start block on server:", error);
          // Fallback to local only if server fails
          set({ isActive: true });
        }
      },
      logSession: async () => {
        const { blockId, lastSyncTime } = useWarStore.getState();
        if (!blockId || !lastSyncTime) return;

        const duration = Math.floor((Date.now() - lastSyncTime) / 1000);
        if (duration < 10) return; // Don't log sessions shorter than 10s

        try {
          await api.post(`/blocks/${blockId}/session`, {
            type: "FOCUS",
            duration_seconds: duration
          });
          set({ lastSyncTime: Date.now() });
        } catch (error) {
          console.error("Failed to log session:", error);
        }
      },
      fetchBriefing: async (userId) => {
        try {
          const { briefing } = await api.get(`/ai/briefing?user_id=${userId}`);
          set({ mission: briefing });
        } catch (error) {
          console.error("Failed to fetch briefing:", error);
        }
      },
    }),
    {
      name: 'war-storage',
    }
  )
);

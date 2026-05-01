import { useEffect, useRef } from 'react';
import { useWarStore } from '@/store/useWarStore';

export function useActivityTracker() {
  const { isActive, logSession } = useWarStore();
  const idleTimeout = useRef<any>(null);
  const IDLE_THRESHOLD = 5 * 60 * 1000; // 5 minutes

  useEffect(() => {
    if (!isActive) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        console.warn("SOLDIER DETECTED LEAVING MISSION AREA. Distraction logged.");
        // We could log a 'DISTRACTION' session here
      }
    };

    const resetIdleTimer = () => {
      if (idleTimeout.current) clearTimeout(idleTimeout.current);
      idleTimeout.current = setTimeout(() => {
        console.error("SOLDIER IS IDLE. Discipline penalty imminent.");
      }, IDLE_THRESHOLD);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("mousemove", resetIdleTimer);
    document.addEventListener("keydown", resetIdleTimer);

    resetIdleTimer();

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("mousemove", resetIdleTimer);
      document.removeEventListener("keydown", resetIdleTimer);
      if (idleTimeout.current) clearTimeout(idleTimeout.current);
    };
  }, [isActive]);
}

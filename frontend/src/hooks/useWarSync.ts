import { useEffect, useRef } from 'react';
import { useWarStore } from '@/store/useWarStore';

export function useWarSync(userId: string) {
  const ws = useRef<WebSocket | null>(null);
  const { isActive, timeLeft, currentBlock, mission, tasks } = useWarStore();

  useEffect(() => {
    const wsUrl = `ws://localhost:8000/ws/${userId}`;
    ws.current = new WebSocket(wsUrl);

    ws.current.onmessage = (event) => {
      const data = JSON.parse(event.data);
      // Update store with incoming data if needed
      // (Simplified: we broadcast our state changes)
    };

    return () => {
      ws.current?.close();
    };
  }, [userId]);

  // Broadcast state changes
  useEffect(() => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({
        isActive,
        timeLeft,
        currentBlock,
        mission,
        tasks
      }));
    }
  }, [isActive, timeLeft, currentBlock, mission, tasks]);
}

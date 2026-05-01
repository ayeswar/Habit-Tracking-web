import { useEffect } from 'react';
import { useWarStore } from '@/store/useWarStore';

export function useVoiceCommands() {
  const { startWarMode, pauseWarMode, resetTimer } = useWarStore();

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('speechRecognition' in window)) {
      console.warn("Voice commands not supported in this browser.");
      return;
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).speechRecognition;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event: any) => {
      const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase().trim();
      console.log("Voice Command Detected:", transcript);

      if (transcript.includes("initiate war mode") || transcript.includes("start block")) {
        startWarMode();
      } else if (transcript.includes("tactical pause") || transcript.includes("pause mission")) {
        pauseWarMode();
      } else if (transcript.includes("reset mission")) {
        resetTimer();
      }
    };

    recognition.start();

    return () => recognition.stop();
  }, [startWarMode, pauseWarMode, resetTimer]);
}

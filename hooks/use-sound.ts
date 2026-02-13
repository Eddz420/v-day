import { useRef, useCallback } from "react";

export function useSound(soundUrl: string) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const play = useCallback(() => {
    if (typeof window === "undefined") return;

    if (!audioRef.current) {
      audioRef.current = new Audio(soundUrl);
    }

    audioRef.current.currentTime = 0;
    audioRef.current.play().catch(err => {
      console.error("Error playing sound:", err);
    });
  }, [soundUrl]);

  return play;
}

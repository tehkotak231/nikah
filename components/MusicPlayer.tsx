"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Music } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  // Auto-attempt play on mount
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.35;
    audio.loop = true;
    const tryPlay = () => {
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    };
    tryPlay();
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      {/* Use a freely licensed lofi music track via public URL */}
      <audio
        ref={audioRef}
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        preload="auto"
      />

      <AnimatePresence>
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-40 flex items-center gap-3"
          >
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass px-3 py-1.5 rounded-full text-xs text-[var(--light-text)] tracking-wider flex items-center gap-2"
              style={{ border: "1px solid rgba(212,175,55,0.3)", background: "rgba(255,255,255,0.8)" }}
            >
              <Music size={10} className="text-[var(--gold-primary)]" />
              {playing ? "Background Music" : "Music Off"}
            </motion.div>

            {/* Toggle button */}
            <button
              onClick={toggle}
              className="relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                background: playing
                  ? "rgba(183,110,121,0.1)"
                  : "rgba(255,255,255,0.9)",
                border: `1px solid ${playing ? "var(--rose-gold)" : "rgba(212,175,55,0.3)"}`,
                boxShadow: playing ? "0 0 15px rgba(183,110,121,0.2)" : "0 4px 10px rgba(0,0,0,0.05)",
              }}
              aria-label="Toggle music"
            >
              {/* Pulse ring when playing */}
              {playing && (
                <span
                  className="absolute inset-0 rounded-full animate-ping"
                  style={{ backgroundColor: "rgba(183,110,121,0.15)" }}
                />
              )}
              {playing ? (
                <Volume2 size={16} className="text-[var(--rose-gold)] relative z-10" />
              ) : (
                <VolumeX size={16} className="text-[var(--light-text)] relative z-10" />
              )}
            </button>
          </motion.div>
      </AnimatePresence>
    </>
  );
}

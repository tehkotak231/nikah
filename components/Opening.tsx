"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onOpen: () => void;
}

export default function Opening({ onOpen }: Props) {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingDone, setLoadingDone] = useState(false);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const duration = 2500;
    const interval = 30;
    const steps = duration / interval;
    let current = 0;
    const timer = setInterval(() => {
      current++;
      setLoadingProgress(Math.min(Math.round((current / steps) * 100), 100));
      if (current >= steps) {
        clearInterval(timer);
        setTimeout(() => setLoadingDone(true), 300);
      }
    }, interval);
    return () => clearInterval(timer);
  }, []);

  const handleOpen = () => {
    setClosing(true);
    setTimeout(() => onOpen(), 900);
  };

  return (
    <AnimatePresence>
      {!closing && (
        <motion.div
          key="opening"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-white"
        >
          {/* Elegant Background Patterns */}
          <div className="absolute inset-0 floral-pattern opacity-10" />
          
          {/* Soft Glowing Orbs */}
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--rose-gold)] opacity-10 blur-[100px] animate-pulse-soft" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[var(--gold-primary)] opacity-10 blur-[100px] animate-pulse-soft" style={{ animationDelay: "1s" }} />

          <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-2xl">
            {/* Top label */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mb-8 text-sm tracking-[0.2em] uppercase text-[var(--light-text)]"
            >
              Undangan Pernikahan
            </motion.div>

            {/* Names */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
              className="text-6xl md:text-8xl font-script text-gold mb-2 drop-shadow-sm"
            >
              Reza
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="text-2xl md:text-3xl font-serif italic text-[var(--rose-gold)] my-2"
            >
              &
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
              className="text-6xl md:text-8xl font-script text-gold mb-10 drop-shadow-sm"
            >
              Nadia
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.6 }}
              className="text-[var(--light-text)] text-sm md:text-base tracking-[0.1em] uppercase mb-12 font-serif"
            >
              15 Agustus 2025
            </motion.p>

            {/* Elegant line divider or loading */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.3 }}
              className="w-full max-w-[200px] mb-8"
            >
              <div className="h-[1px] w-full bg-gray-200 overflow-hidden relative">
                <div
                  className="h-full absolute top-0 left-0 transition-all duration-75"
                  style={{
                    width: `${loadingProgress}%`,
                    background: "linear-gradient(90deg, var(--gold-light), var(--gold-primary))",
                  }}
                />
              </div>
            </motion.div>

            {/* Open button */}
            <AnimatePresence>
              {loadingDone && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  onClick={handleOpen}
                  className="btn-elegant px-10 py-3 rounded-full text-sm tracking-[0.2em] uppercase font-semibold shadow-elegant"
                >
                  Buka Undangan
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

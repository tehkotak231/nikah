"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Heart } from "lucide-react";

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

function FlipUnit({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center gap-2"
    >
      {/* Card */}
      <div
        className="relative w-[72px] h-[72px] md:w-[96px] md:h-[96px] rounded-xl overflow-hidden flex items-center justify-center bg-white"
        style={{
          border: `1px solid var(--rose-gold)`,
          boxShadow: `0 10px 25px -5px rgba(183, 110, 121, 0.1)`,
        }}
      >
        <span
          className="relative z-10 font-serif tabular-nums font-semibold"
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
            color: "var(--dark-text)",
          }}
        >
          {display}
        </span>
      </div>

      {/* Label */}
      <span
        className="text-[10px] md:text-xs tracking-[0.2em] uppercase text-[var(--light-text)]"
      >
        {label}
      </span>
    </motion.div>
  );
}

function Separator() {
  return (
    <div className="flex flex-col items-center gap-1 pb-7 md:pb-8">
      <motion.span
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ duration: 1, repeat: Infinity }}
        className="text-xl md:text-2xl font-serif text-[var(--rose-gold)]"
      >
        :
      </motion.span>
    </div>
  );
}

const weddingDate = new Date("2025-08-15T10:00:00");

export default function Hero() {
  const countdown = useCountdown(weddingDate);

  const countdownItems = [
    { value: countdown.days, label: "Hari" },
    { value: countdown.hours, label: "Jam" },
    { value: countdown.minutes, label: "Menit" },
    { value: countdown.seconds, label: "Detik" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[var(--bg-primary)] pt-14"
    >
      {/* Elegant Floral Background */}
      <div className="absolute inset-0 floral-pattern opacity-[0.03] pointer-events-none" />
      <div className="absolute inset-0 paper-texture pointer-events-none" />

      {/* Soft Top Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-64 bg-[var(--rose-gold)] opacity-5 blur-[100px] rounded-full pointer-events-none" />

      {/* Top bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="absolute top-8 left-0 right-0 flex items-center justify-center px-6"
      >
        <span className="text-[var(--light-text)] text-xs tracking-[0.3em] uppercase font-serif">
          The Wedding Celebration Of
        </span>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl w-full">

        {/* Names Container */}
        <div className="flex flex-col items-center justify-center w-full mb-12">
          {/* REZA */}
          <motion.h1
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-script leading-none text-gold drop-shadow-sm"
            style={{
              fontSize: "clamp(5rem, 15vw, 10rem)",
            }}
          >
            Reza
          </motion.h1>

          {/* Divider with ampersand/heart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="flex items-center gap-6 my-2 w-full max-w-md justify-center"
          >
            <div className="flex-1 h-[1px] bg-gradient-to-r from-transparent to-[var(--rose-gold)] opacity-50" />
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="text-2xl md:text-4xl font-serif italic text-[var(--rose-gold)]"
            >
              &
            </motion.div>
            <div className="flex-1 h-[1px] bg-gradient-to-l from-transparent to-[var(--rose-gold)] opacity-50" />
          </motion.div>

          {/* NADIA */}
          <motion.h1
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.55, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-script leading-none text-gold drop-shadow-sm"
            style={{
              fontSize: "clamp(5rem, 15vw, 10rem)",
            }}
          >
            Nadia
          </motion.h1>
        </div>

        {/* Date & venue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mb-14 flex flex-col items-center gap-3"
        >
          <p className="text-[var(--dark-text)] text-sm md:text-base tracking-[0.2em] uppercase font-serif font-medium">
            Jumat, 15 Agustus 2025
          </p>
          <p className="text-[var(--light-text)] text-xs md:text-sm tracking-[0.1em] uppercase">
            Bandung, Indonesia
          </p>
        </motion.div>

        {/* Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="w-full flex flex-col items-center"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-[1px] w-12 bg-[var(--gold-primary)] opacity-50" />
            <Heart size={14} className="text-[var(--rose-gold)] opacity-70" />
            <div className="h-[1px] w-12 bg-[var(--gold-primary)] opacity-50" />
          </div>

          <div className="flex items-end justify-center gap-2 md:gap-6 flex-wrap">
            {countdownItems.map((item, i) => (
              <div key={item.label} className="flex items-end gap-2 md:gap-6">
                <FlipUnit value={item.value} label={item.label} />
                {i < countdownItems.length - 1 && <Separator />}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-8 flex flex-col items-center gap-2"
      >
        <span
          className="text-[var(--light-text)] text-[10px] tracking-[0.3em] uppercase font-serif"
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-[var(--rose-gold)] w-5 h-5 opacity-60" />
        </motion.div>
      </motion.div>
    </section>
  );
}

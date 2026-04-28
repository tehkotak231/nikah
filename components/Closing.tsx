"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart } from "lucide-react";

export default function Closing() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="closing"
      className="relative py-32 md:py-40 overflow-hidden flex flex-col items-center justify-center bg-[var(--bg-primary)]"
    >
      <div className="absolute inset-0 floral-pattern opacity-[0.05]" />
      <div className="absolute inset-0 paper-texture opacity-50" />
      
      {/* Decorative Gradient Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--rose-gold)] opacity-5 blur-[150px] rounded-full pointer-events-none" />

      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 flex justify-center">
        <div className="w-full max-w-lg h-[1px] bg-gradient-to-r from-transparent via-[var(--gold-primary)] to-transparent opacity-30" />
      </div>

      <div ref={ref} className="relative z-10 max-w-2xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Animated heart */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, type: "spring", damping: 12 }}
          className="flex justify-center mb-10"
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center bg-white shadow-sm"
            style={{
              border: "1px solid var(--rose-gold)",
            }}
          >
            <Heart
              className="w-7 h-7 fill-[var(--rose-gold)]"
              style={{ color: "var(--rose-gold)" }}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--gold-primary)] text-[var(--gold-primary)] text-xs tracking-[0.2em] uppercase mb-8 bg-white shadow-sm">
            <span>Terima Kasih</span>
          </div>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-4xl md:text-5xl font-serif text-[var(--dark-text)] mb-6 leading-tight"
        >
          Sampai Jumpa
          <br />
          <span className="text-2xl md:text-3xl text-[var(--light-text)] italic font-medium mt-2 block">
            di Hari Istimewa Kami
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="text-[var(--light-text)] text-sm md:text-base leading-relaxed mb-12 max-w-lg mx-auto"
        >
          Kehadiran dan doa restu Anda adalah yang paling berarti bagi kami.
          Terima kasih telah menjadi bagian dari perjalanan cinta ini.
          <br /><br />
          Dengan penuh cinta dan kebahagiaan,
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mb-14 flex flex-col items-center"
        >
          <div className="flex items-center justify-center gap-4">
            <span
              className="text-5xl md:text-6xl font-script text-[var(--dark-text)] drop-shadow-sm"
            >
              Reza
            </span>
            <span className="text-2xl font-serif text-[var(--rose-gold)] italic">
              &
            </span>
            <span
              className="text-5xl md:text-6xl font-script text-[var(--dark-text)] drop-shadow-sm"
            >
              Nadia
            </span>
          </div>
          <p className="text-[var(--light-text)] text-xs tracking-[0.2em] mt-6 font-serif">15 Agustus 2025</p>
        </motion.div>

        {/* Bottom decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[var(--gold-primary)] opacity-50" />
            <Heart size={14} className="text-[var(--rose-gold)] opacity-70" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[var(--gold-primary)] opacity-50" />
          </div>
          <p className="text-gray-400 text-xs tracking-wider">
            Made with <Heart size={10} className="inline text-[var(--rose-gold)] fill-[var(--rose-gold)] mx-0.5" /> | Elegant Wedding 2025
          </p>
        </motion.div>
      </div>
    </section>
  );
}

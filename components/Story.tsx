"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Heart, Stars, Coffee, Map, Home, Gem } from "lucide-react";

const stories = [
  {
    year: "2019",
    icon: Coffee,
    title: "Pertemuan Pertama",
    desc: "Dua jiwa bertemu secara tak terduga di sebuah kafe kecil. Sebuah percakapan sederhana yang menjadi awal dari kisah panjang kita.",
    color: "var(--gold-primary)",
    side: "left",
  },
  {
    year: "2020",
    icon: Stars,
    title: "Percikan Asmara",
    desc: "Jarak dan waktu tidak memadamkan rasa itu. Bertukar pesan semalaman, berbagi tawa, dan menyadari bahwa kita tak terpisahkan.",
    color: "var(--rose-gold)",
    side: "right",
  },
  {
    year: "2021",
    icon: Heart,
    title: "Jatuh Cinta",
    desc: '"Aku mencintaimu." Tiga kata sederhana yang diucapkan di bawah langit malam, mengubah segalanya dan mengikat dua hati menjadi satu.',
    color: "var(--sage-green)",
    side: "left",
  },
  {
    year: "2022",
    icon: Map,
    title: "Petualangan Bersama",
    desc: "Menjelajahi tempat-tempat baru dan mengukir kenangan manis. Dunia terasa jauh lebih indah saat dijalani berdua.",
    color: "var(--gold-primary)",
    side: "right",
  },
  {
    year: "2023",
    icon: Home,
    title: "Membangun Impian",
    desc: "Bersama merencanakan masa depan. Setiap impian yang kita rajut selalu menempatkan kita berdua di dalamnya.",
    color: "var(--rose-gold)",
    side: "left",
  },
  {
    year: "2025",
    icon: Gem,
    title: "Selamanya",
    desc: "Sebuah cincin, sebuah janji, dan komitmen untuk saling melengkapi sepanjang hidup. Kini kami siap melangkah ke pelaminan.",
    color: "var(--gold-primary)",
    side: "right",
  },
];

function StoryCard({
  story,
  index,
}: {
  story: (typeof stories)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const isLeft = story.side === "left";

  return (
    <div
      ref={ref}
      className="relative flex items-start gap-4 md:gap-0"
    >
      {/* ── Mobile: left-aligned layout ─────────────────────── */}
      <div className="md:hidden flex items-start gap-4 w-full">
        {/* Dot */}
        <div className="relative flex flex-col items-center shrink-0 pt-4">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.4, delay: index * 0.08 + 0.2 }}
            className="w-4 h-4 rounded-full z-10 relative bg-white border-2"
            style={{ borderColor: story.color }}
          />
        </div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 pb-8"
        >
          <StoryCardInner story={story} />
        </motion.div>
      </div>

      {/* ── Desktop: alternating layout ──────────────────────── */}
      <div className="hidden md:flex items-center w-full gap-0">
        {/* Left side */}
        <div className={`flex-1 ${isLeft ? "pr-10" : "pl-10"} ${!isLeft ? "order-3" : ""}`}>
          {isLeft ? (
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <StoryCardInner story={story} />
            </motion.div>
          ) : (
            <div />
          )}
        </div>

        {/* Center dot */}
        <div className="flex flex-col items-center shrink-0 z-10 order-2">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.45, delay: index * 0.08 + 0.15 }}
            className="w-6 h-6 rounded-full relative flex items-center justify-center bg-white border-2"
            style={{ borderColor: story.color }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: story.color }}
            />
          </motion.div>
        </div>

        {/* Right side */}
        <div className={`flex-1 ${!isLeft ? "pl-10" : "pr-10"} order-3`}>
          {!isLeft ? (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <StoryCardInner story={story} />
            </motion.div>
          ) : (
            <div />
          )}
        </div>
      </div>
    </div>
  );
}

function StoryCardInner({ story }: { story: (typeof stories)[0] }) {
  return (
    <div className="relative group rounded-2xl p-6 overflow-hidden transition-all duration-300 glass-card">
      {/* Top accent */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: story.color }}
      />

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-white shadow-sm"
            style={{ border: `1px solid ${story.color}` }}
          >
            <story.icon size={18} style={{ color: story.color }} />
          </div>
          <span className="text-sm font-semibold tracking-widest text-gold font-serif">
            {story.year}
          </span>
        </div>

        <h3 className="text-xl mb-2 font-serif" style={{ color: "var(--dark-text)" }}>
          {story.title}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--light-text)" }}>
          {story.desc}
        </p>
      </div>
    </div>
  );
}

export default function Story() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="story" className="relative py-24 md:py-32 overflow-hidden bg-white">
      {/* BG Pattern */}
      <div className="absolute inset-0 floral-pattern opacity-10" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--gold-primary)] text-gold text-xs tracking-[0.2em] uppercase mb-6 bg-white/50 backdrop-blur-sm">
            <Heart size={12} className="text-rose" />
            <span>Our Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--dark-text)] mb-4">
            Kisah Cinta Kami
          </h2>
          <p className="text-[var(--light-text)] max-w-md mx-auto text-sm leading-relaxed">
            Setiap momen adalah anugerah, setiap langkah adalah kenangan manis yang membawa kami hingga hari bahagia ini.
          </p>
        </motion.div>

        {/* Timeline container */}
        <div className="relative">
          {/* Glowing vertical line */}
          {/* Mobile: far left */}
          <div className="absolute md:hidden left-[7px] top-4 bottom-4 w-0.5 timeline-line-elegant opacity-30" />
          
          {/* Desktop: center */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 timeline-line-elegant opacity-30" />

          {/* Cards */}
          <div className="flex flex-col gap-8 md:gap-12 pl-4 md:pl-0">
            {stories.map((story, i) => (
              <StoryCard key={i} story={story} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

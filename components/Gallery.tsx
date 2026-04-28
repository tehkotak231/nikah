"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ZoomIn, ChevronLeft, ChevronRight, Camera } from "lucide-react";

interface Photo {
  emoji: string;
  label: string;
  gradient: string;
  gridClass: string;
  accentColor: string;
}

const photos: Photo[] = [
  {
    emoji: "💞",
    label: "Pertemuan Pertama",
    gradient: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
    gridClass: "col-span-2 row-span-2",
    accentColor: "var(--rose-gold)",
  },
  {
    emoji: "✨",
    label: "Kenangan Indah",
    gradient: "linear-gradient(135deg, #fff1eb 0%, #ace0f9 100%)",
    gridClass: "",
    accentColor: "var(--gold-primary)",
  },
  {
    emoji: "🌟",
    label: "Momen Spesial",
    gradient: "linear-gradient(135deg, #E8D3D8 0%, #FAFAFA 100%)",
    gridClass: "",
    accentColor: "var(--sage-green)",
  },
  {
    emoji: "💫",
    label: "Jatuh Cinta",
    gradient: "linear-gradient(135deg, #FFFDD0 0%, #FFFFFF 100%)",
    gridClass: "",
    accentColor: "var(--rose-gold)",
  },
  {
    emoji: "🔮",
    label: "Petualangan Kita",
    gradient: "linear-gradient(135deg, #FBFCF8 0%, #E8D3D8 100%)",
    gridClass: "col-span-2",
    accentColor: "var(--gold-primary)",
  },
  {
    emoji: "⚡",
    label: "Menuju Altar",
    gradient: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
    gridClass: "",
    accentColor: "var(--sage-green)",
  },
];

function PhotoCard({
  photo,
  index,
  inView,
  onClick,
}: {
  photo: Photo;
  index: number;
  inView: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 20 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className={`relative overflow-hidden rounded-2xl cursor-pointer photo-card-elegant shadow-sm bg-white ${photo.gridClass}`}
      style={{ minHeight: "140px", border: "1px solid #eee" }}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 opacity-40" style={{ background: photo.gradient }} />

      {/* Decorative frame */}
      <div
        className="absolute inset-2 rounded-xl transition-all duration-300 pointer-events-none"
        style={{
          border: `1px solid ${hovered ? photo.accentColor : 'transparent'}`,
          opacity: 0.3,
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
        <motion.div
          animate={{ y: hovered ? -4 : 0, scale: hovered ? 1.1 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="mb-3"
        >
          <span
            className="text-4xl md:text-5xl drop-shadow-sm"
            style={{
              fontSize: photo.gridClass.includes("row-span-2") ? "clamp(3rem, 6vw, 5rem)" : "clamp(2rem, 4vw, 3rem)",
            }}
          >
            {photo.emoji}
          </span>
        </motion.div>

        <motion.p
          animate={{ opacity: hovered ? 0 : 1 }}
          transition={{ duration: 0.2 }}
          className="text-xs text-center tracking-wider font-serif font-medium"
          style={{ color: "var(--dark-text)" }}
        >
          {photo.label}
        </motion.p>

        {/* Hover overlay */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 flex flex-col items-center justify-center rounded-2xl"
              style={{ background: "rgba(255, 255, 255, 0.8)", backdropFilter: "blur(2px)" }}
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className="w-12 h-12 rounded-full flex items-center justify-center mb-2 bg-white shadow-md"
                style={{ border: `1px solid ${photo.accentColor}` }}
              >
                <ZoomIn size={20} style={{ color: photo.accentColor }} />
              </motion.div>
              <p className="text-xs tracking-widest font-serif" style={{ color: photo.accentColor }}>
                Lihat Foto
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

function Lightbox({
  index,
  onClose,
  onPrev,
  onNext,
}: {
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const photo = photos[index];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      style={{ background: "rgba(255, 255, 255, 0.95)", backdropFilter: "blur(10px)" }}
      onClick={onClose}
    >
      {/* Navigation prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all duration-200 bg-white shadow-md hover:scale-105"
        style={{ border: "1px solid var(--rose-gold)" }}
      >
        <ChevronLeft size={24} className="text-[var(--rose-gold)]" />
      </button>

      {/* Navigation next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center z-10 transition-all duration-200 bg-white shadow-md hover:scale-105"
        style={{ border: "1px solid var(--rose-gold)" }}
      >
        <ChevronRight size={24} className="text-[var(--rose-gold)]" />
      </button>

      <motion.div
        key={index}
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative w-full max-w-lg aspect-square rounded-2xl overflow-hidden bg-white shadow-2xl"
        style={{ border: `1px solid rgba(0,0,0,0.05)` }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ background: photo.gradient }} />
        <div className="absolute inset-0 paper-texture opacity-30 pointer-events-none" />

        <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
          <span className="text-9xl mb-8 drop-shadow-md">
            {photo.emoji}
          </span>
          <p className="text-2xl font-serif mb-2" style={{ color: "var(--dark-text)" }}>
            {photo.label}
          </p>
          <div className="h-px w-20 bg-[var(--gold-primary)] opacity-50 mb-4" />
          <p className="text-[var(--light-text)] text-sm font-serif">
            Momen {index + 1} dari {photos.length}
          </p>
        </div>

        {/* Dot indicators */}
        <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-2">
          {photos.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === index ? "24px" : "8px",
                height: "8px",
                background: i === index ? "var(--rose-gold)" : "rgba(0,0,0,0.1)",
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center bg-white shadow-md hover:scale-105 transition-transform"
        style={{ border: "1px solid #eee" }}
      >
        <X size={24} className="text-[var(--dark-text)]" />
      </button>
    </motion.div>
  );
}

export default function Gallery() {
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-40px" });
  const gridInView = useInView(gridRef, { once: true, margin: "-40px" });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const goPrev = () => setLightboxIndex((i) => (i === null ? 0 : (i - 1 + photos.length) % photos.length));
  const goNext = () => setLightboxIndex((i) => (i === null ? 0 : (i + 1) % photos.length));

  return (
    <section id="gallery" className="relative py-24 md:py-32 overflow-hidden bg-white">
      {/* Background Pattern */}
      <div className="absolute inset-0 floral-pattern opacity-10" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--gold-primary)] text-[var(--gold-primary)] text-xs tracking-[0.2em] uppercase mb-6 bg-white shadow-sm">
            <Camera size={14} className="text-[var(--rose-gold)]" />
            <span>Galeri</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--dark-text)] mb-4">
            Momen Bahagia
          </h2>
          <p className="text-[var(--light-text)] max-w-md mx-auto text-sm leading-relaxed">
            Kumpulan senyum, tawa, dan memori indah yang terbingkai sempurna menuju hari bahagia.
          </p>
        </motion.div>

        {/* CSS Grid — masonry-style */}
        <div
          ref={gridRef}
          className="grid grid-cols-3 gap-4"
          style={{ gridAutoRows: "160px" }}
        >
          {photos.map((photo, i) => (
            <PhotoCard
              key={i}
              photo={photo}
              index={i}
              inView={gridInView}
              onClick={() => openLightbox(i)}
            />
          ))}
        </div>

        {/* Caption */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={gridInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center text-[var(--light-text)] text-xs mt-10 tracking-[0.1em] uppercase font-serif"
        >
          Klik foto untuk memperbesar
        </motion.p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            index={lightboxIndex}
            onClose={closeLightbox}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

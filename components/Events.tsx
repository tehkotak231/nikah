"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, ExternalLink, Moon, Sparkles } from "lucide-react";

const events = [
  {
    id: "akad",
    type: "AKAD NIKAH",
    date: "Jumat, 15 Agustus 2025",
    time: "08.00 – 10.00 WIB",
    venue: "Masjid Al-Falah",
    address: "Jl. Merdeka No. 12, Bandung, Jawa Barat",
    mapsUrl: "https://maps.google.com/?q=Masjid+Al-Falah+Bandung",
    color: "var(--gold-primary)",
    Icon: Moon,
    description: "Prosesi ijab kabul sakral yang menyatukan dua jiwa dalam ikatan suci dan penuh berkah.",
  },
  {
    id: "resepsi",
    type: "RESEPSI",
    date: "Jumat, 15 Agustus 2025",
    time: "11.00 – 15.00 WIB",
    venue: "Grand Ballroom The Hive",
    address: "Jl. Soekarno-Hatta No. 88, Bandung, Jawa Barat",
    mapsUrl: "https://maps.google.com/?q=Grand+Ballroom+The+Hive+Bandung",
    color: "var(--rose-gold)",
    Icon: Sparkles,
    description: "Rayakan kebahagiaan bersama kami dalam perayaan cinta yang penuh cahaya dan suka cita.",
  },
];

function EventCard({ event, index }: { event: (typeof events)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const { Icon } = event;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="relative group"
    >
      <div
        className="relative rounded-2xl overflow-hidden glass-card h-full flex flex-col"
      >
        {/* Top gradient bar */}
        <div
          className="h-1.5 w-full"
          style={{ background: `linear-gradient(90deg, ${event.color}, transparent)` }}
        />

        <div className="relative p-6 md:p-8 flex-1 flex flex-col">
          {/* Badge + icon row */}
          <div className="flex items-start justify-between mb-5">
            <div
              className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase"
              style={{
                color: event.color,
                background: "rgba(255, 255, 255, 0.5)",
                border: `1px solid ${event.color}`,
              }}
            >
              {event.type}
            </div>
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center bg-white"
              style={{
                border: `1px solid ${event.color}`,
                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.05)",
              }}
            >
              <Icon size={18} style={{ color: event.color }} />
            </div>
          </div>

          {/* Description */}
          <p className="text-[var(--light-text)] text-sm leading-relaxed mb-6 italic">{event.description}</p>

          {/* Divider */}
          <div className="h-px w-full mb-6 bg-gray-200" />

          {/* Info rows */}
          <div className="space-y-5 mb-8 flex-1">
            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-white shadow-sm"
                style={{ border: `1px solid ${event.color}` }}
              >
                <Clock size={16} style={{ color: event.color }} />
              </div>
              <div>
                <p className="text-[var(--dark-text)] font-semibold text-sm mb-1">{event.date}</p>
                <p className="text-[var(--light-text)] text-xs">{event.time}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-white shadow-sm"
                style={{ border: `1px solid ${event.color}` }}
              >
                <MapPin size={16} style={{ color: event.color }} />
              </div>
              <div>
                <p className="text-[var(--dark-text)] font-semibold text-sm mb-1">{event.venue}</p>
                <p className="text-[var(--light-text)] text-xs">{event.address}</p>
              </div>
            </div>
          </div>

          {/* Maps CTA */}
          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-full text-xs tracking-[0.1em] uppercase font-semibold transition-all duration-300"
            style={{
              color: "white",
              background: event.color,
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "0.9";
              (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = "1";
              (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
            }}
          >
            <ExternalLink size={14} />
            Lihat Lokasi
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Events() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section id="events" className="relative py-24 md:py-32 overflow-hidden bg-[var(--pearl)]">
      {/* Background Pattern */}
      <div className="absolute inset-0 paper-texture opacity-50" />

      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[var(--rose-gold)] opacity-5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[var(--gold-primary)] opacity-5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--gold-primary)] text-gold text-xs tracking-[0.2em] uppercase mb-6 bg-white shadow-sm">
            <span>Rangkaian Acara</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--dark-text)] mb-4">
            Waktu & Tempat
          </h2>
          <p className="text-[var(--light-text)] max-w-md mx-auto text-sm leading-relaxed">
            Kehadiran Anda adalah hadiah terindah dalam merayakan momen spesial kami.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {events.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

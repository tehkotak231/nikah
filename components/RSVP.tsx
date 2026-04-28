"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, CheckCircle, Heart } from "lucide-react";

type Attendance = "hadir" | "tidak" | "";

interface FormData {
  name: string;
  attendance: Attendance;
  message: string;
}

export default function RSVP() {
  const headerRef = useRef(null);
  const inView = useInView(headerRef, { once: true });
  const [form, setForm] = useState<FormData>({ name: "", attendance: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.attendance) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="rsvp" className="relative py-24 md:py-32 overflow-hidden bg-[var(--bg-primary)]">
      {/* Background elements */}
      <div className="absolute inset-0 floral-pattern opacity-[0.03]" />
      <div className="absolute inset-0 paper-texture opacity-50" />
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-[var(--rose-gold)] opacity-5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-[var(--gold-primary)] opacity-5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--rose-gold)] text-[var(--rose-gold)] text-xs tracking-[0.2em] uppercase mb-6 bg-white shadow-sm">
            <Heart size={14} />
            <span>RSVP</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--dark-text)] mb-4">
            Konfirmasi Kehadiran
          </h2>
          <p className="text-[var(--light-text)] text-sm max-w-sm mx-auto leading-relaxed">
            Bantu kami mempersiapkan yang terbaik. Konfirmasi kehadiran Anda sebelum{" "}
            <span className="font-semibold text-[var(--gold-primary)]">1 Agustus 2025</span>.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-10 text-center shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-[#eee] relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold-primary)] opacity-50" />
            
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 bg-[var(--pearl)]"
              style={{ border: "1px solid var(--rose-gold)" }}
            >
              <CheckCircle className="text-[var(--rose-gold)] w-10 h-10" />
            </div>
            <h3 className="text-[var(--dark-text)] text-2xl font-serif font-bold mb-3">Terima Kasih, {form.name}!</h3>
            <p className="text-[var(--light-text)] text-sm leading-relaxed max-w-md mx-auto">
              {form.attendance === "hadir"
                ? "Kami sangat senang Anda akan hadir. Sampai jumpa di hari spesial kami!"
                : "Kami mengerti. Doa dan restu Anda selalu berarti bagi kami."}
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 md:p-10 space-y-6 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] border border-[#eee] relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[var(--rose-gold)] to-[var(--gold-primary)] opacity-50" />

            {/* Name */}
            <div className="space-y-2">
              <label className="text-[var(--dark-text)] text-xs tracking-widest uppercase font-semibold">
                Nama Lengkap <span className="text-[var(--rose-gold)]">*</span>
              </label>
              <input
                type="text"
                placeholder="Masukkan nama Anda..."
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full bg-[var(--pearl)] border border-gray-200 rounded-xl px-4 py-3.5 text-[var(--dark-text)] text-sm placeholder-gray-400 focus:outline-none focus:border-[var(--rose-gold)] focus:ring-1 focus:ring-[var(--rose-gold)] transition-all duration-300"
              />
            </div>

            {/* Attendance */}
            <div className="space-y-2">
              <label className="text-[var(--dark-text)] text-xs tracking-widest uppercase font-semibold">
                Kehadiran <span className="text-[var(--rose-gold)]">*</span>
              </label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: "hadir", label: "Hadir" },
                  { value: "tidak", label: "Tidak Hadir" },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setForm({ ...form, attendance: opt.value as Attendance })}
                    className="py-3.5 rounded-xl text-sm font-medium tracking-wide transition-all duration-300"
                    style={{
                      border: `1px solid ${form.attendance === opt.value ? 'var(--rose-gold)' : '#e5e7eb'}`,
                      color: form.attendance === opt.value ? 'var(--rose-gold)' : 'var(--light-text)',
                      background: form.attendance === opt.value ? 'rgba(183, 110, 121, 0.05)' : 'var(--pearl)',
                      boxShadow: form.attendance === opt.value ? '0 4px 12px rgba(183, 110, 121, 0.1)' : 'none',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <label className="text-[var(--dark-text)] text-xs tracking-widest uppercase font-semibold">
                Pesan & Doa (opsional)
              </label>
              <textarea
                placeholder="Tulis ucapan atau doa untuk kami..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className="w-full bg-[var(--pearl)] border border-gray-200 rounded-xl px-4 py-3.5 text-[var(--dark-text)] text-sm placeholder-gray-400 focus:outline-none focus:border-[var(--rose-gold)] focus:ring-1 focus:ring-[var(--rose-gold)] transition-all duration-300 resize-none"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !form.name || !form.attendance}
              className="w-full py-4 rounded-xl font-semibold text-sm tracking-widest uppercase flex items-center justify-center gap-2 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              style={{
                background: "var(--rose-gold)",
                color: "white",
                boxShadow: "0 4px 15px rgba(183, 110, 121, 0.3)",
              }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  Mengirim...
                </span>
              ) : (
                <>
                  <Send size={16} />
                  Kirim Konfirmasi
                </>
              )}
            </button>
          </motion.form>
        )}
      </div>
    </section>
  );
}

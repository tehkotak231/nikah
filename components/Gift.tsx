"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Copy, Check, Smartphone, CreditCard, Gift as GiftIcon } from "lucide-react";

const accounts = [
  {
    type: "Bank Transfer",
    icon: CreditCard,
    bank: "BCA",
    number: "1234567890",
    name: "Reza Pratama",
    color: "var(--gold-primary)",
  },
  {
    type: "Bank Transfer",
    icon: CreditCard,
    bank: "Mandiri",
    number: "0987654321",
    name: "Nadia Aulia",
    color: "var(--rose-gold)",
  },
  {
    type: "E-Wallet",
    icon: Smartphone,
    bank: "GoPay / OVO",
    number: "081234567890",
    name: "Reza Pratama",
    color: "var(--sage-green)",
  },
];

function AccountCard({
  account,
  index,
  inView,
}: {
  account: (typeof accounts)[0];
  index: number;
  inView: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const Icon = account.icon;

  const handleCopy = () => {
    navigator.clipboard.writeText(account.number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="bg-white rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-[0_10px_30px_-10px_rgba(0,0,0,0.05)] border border-gray-100 group transition-all duration-300 hover:shadow-[0_15px_40px_-10px_rgba(0,0,0,0.1)] hover:-translate-y-1"
    >
      <div className="absolute top-0 left-0 w-full h-1" style={{ background: account.color, opacity: 0.8 }} />

      <div className="relative">
        <div className="flex items-center gap-4 mb-6">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center bg-[var(--pearl)]"
            style={{ border: `1px solid ${account.color}` }}
          >
            <Icon size={20} style={{ color: account.color }} />
          </div>
          <div>
            <p className="text-[var(--light-text)] text-xs tracking-widest uppercase font-semibold">{account.type}</p>
            <p className="font-serif font-bold text-lg text-[var(--dark-text)]">
              {account.bank}
            </p>
          </div>
        </div>

        {/* Account number */}
        <div className="bg-[var(--pearl)] rounded-2xl p-5 mb-4 border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-[var(--dark-text)] font-medium text-lg tracking-wider mb-1">
              {account.number}
            </p>
            <p className="text-[var(--light-text)] text-sm">{account.name}</p>
          </div>

          <button
            onClick={handleCopy}
            className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 bg-white shadow-sm border border-gray-200 hover:scale-105"
            style={{
              color: copied ? 'var(--sage-green)' : account.color,
            }}
            title="Salin nomor"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
        </div>

        {/* Message area */}
        <div className="h-6 flex items-center justify-center">
          {copied && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs text-[var(--sage-green)] font-medium flex items-center gap-1"
            >
              <Check size={12} /> Berhasil disalin
            </motion.p>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function Gift() {
  const headerRef = useRef(null);
  const gridRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });
  const gridInView = useInView(gridRef, { once: true, margin: "-60px" });

  return (
    <section id="gift" className="relative py-24 md:py-32 overflow-hidden bg-white">
      <div className="absolute inset-0 floral-pattern opacity-[0.05]" />
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[var(--rose-gold)] opacity-5 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--gold-primary)] text-[var(--gold-primary)] text-xs tracking-[0.2em] uppercase mb-6 bg-white shadow-sm">
            <GiftIcon size={14} />
            <span>Wedding Gift</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--dark-text)] mb-4">
            Tanda Kasih
          </h2>
          <p className="text-[var(--light-text)] text-sm max-w-md mx-auto leading-relaxed">
            Kehadiran dan doa restu Anda adalah hadiah terindah bagi kami. Namun, jika Anda ingin memberikan tanda kasih, Anda dapat memberikannya melalui:
          </p>
        </motion.div>

        <div ref={gridRef} className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-3xl mx-auto">
          {accounts.map((acc, i) => (
            <AccountCard key={i} account={acc} index={i} inView={gridInView} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={gridInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center text-[var(--light-text)] text-xs mt-12 tracking-wide font-serif italic"
        >
          Terima kasih atas doa dan bentuk kasih sayang Anda kepada kami.
        </motion.p>
      </div>
    </section>
  );
}

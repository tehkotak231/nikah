"use client";

export default function SectionDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className={`relative w-full h-px my-0 overflow-visible pointer-events-none ${flip ? "rotate-180" : ""}`}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.3) 20%, rgba(183,110,121,0.5) 50%, rgba(212,175,55,0.3) 80%, transparent 100%)",
          boxShadow: "0 0 15px rgba(212,175,55,0.15), 0 0 30px rgba(183,110,121,0.1)",
        }}
      />
    </div>
  );
}

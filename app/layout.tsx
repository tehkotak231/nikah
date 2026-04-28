import type { Metadata } from "next";
import { Montserrat, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Reza & Nadia — Wedding Invitation",
  description:
    "Kami mengundang Anda untuk merayakan momen paling berharga dalam hidup kami. Bergabunglah dalam perayaan penyatuan cinta Reza & Nadia.",
  keywords: ["undangan pernikahan", "wedding invitation", "Reza Nadia", "elegant wedding"],
  openGraph: {
    title: "Reza & Nadia — Wedding Invitation",
    description: "You are cordially invited to witness our love story.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${montserrat.variable} ${cormorant.variable} ${greatVibes.variable}`}>
      <body className="font-sans antialiased text-[#4A4A4A] bg-[#FAFAFA]">
        {children}
      </body>
    </html>
  );
}

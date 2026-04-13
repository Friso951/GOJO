import type { Metadata } from "next";
import { Cormorant_Garamond, Archivo } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "Restaurant Gojo",
  description: "Ethiopisch Restaurant in Leeuwarden",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className={`${cormorant.variable} ${archivo.variable} antialiased font-body bg-background text-foreground`}>
        <nav className="flex justify-between items-center px-8 py-5 bg-[#3B100F] border-b border-[#3B100F] sticky top-0 z-50 shadow-md">
          <Link href="/" className="font-headline text-3xl font-bold text-white flex items-center gap-3 hover:text-gold transition-colors">
            <Image src="/logo-v2.png" alt="Logo" width={40} height={40} className="object-contain" />
            Restaurant Gojo
          </Link>
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/menu" className="text-xs tracking-[3px] uppercase font-body font-medium text-off-white hover:text-gold transition-colors duration-200">Menu</Link>
            <Link href="/vacatures" className="text-xs tracking-[3px] uppercase font-body font-medium text-off-white hover:text-gold transition-colors duration-200">Vacatures</Link>
            <Link href="/reserveren" className="text-xs tracking-[3px] uppercase font-body font-bold text-white bg-gold px-6 py-3 rounded-md hover:bg-[#2A0B0A] transition-colors duration-300 shadow-lg">Reserveren</Link>
          </div>
        </nav>
        {children}
        
        {/* Global Footer */}
        <footer className="bg-black text-white py-12 border-t border-gold/20">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h4 className="font-headline text-2xl text-gold mb-4">Restaurant Gojo</h4>
              <p className="font-body text-off-white/80 text-sm leading-relaxed mb-4">
                Ontdek de authentieke smaken en tradities van de Ethiopische keuken, bereid met liefde en geserveerd met passie.
              </p>
            </div>
            <div>
              <h4 className="font-headline text-2xl text-gold mb-4">Contact Info</h4>
              <p className="font-body text-off-white/80 text-sm mb-2">Weerd 22, 8911 HM Leeuwarden</p>
              <p className="font-body text-off-white/80 text-sm mb-2">06 - 12345678</p>
              <p className="font-body text-off-white/80 text-sm mb-2">info@restaurantgojo.nl</p>
            </div>
            <div>
              <h4 className="font-headline text-2xl text-gold mb-4">Openingstijden</h4>
              <p className="font-body text-off-white/80 text-sm mb-2">Woensdag - Zaterdag: 17:00 - 22:00</p>
              <p className="font-body text-off-white/80 text-sm mb-2">Zondag t/m Dinsdag: Gesloten</p>
              <div className="mt-4">
                <Link href="/reserveren" className="text-gold uppercase tracking-widest text-xs font-semibold hover:text-white transition">Nu Reserveren →</Link>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gold/10 text-center font-body text-xs text-off-white/50">
            &copy; {new Date().getFullYear()} Restaurant Gojo. Alle rechten voorbehouden.
          </div>
        </footer>
      </body>
    </html>
  );
}

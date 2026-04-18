import type { Metadata } from "next";
import { Cormorant_Garamond, Archivo } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";
import DynamicNavbar from "@/components/DynamicNavbar";
import MobileBottomNav from "@/components/MobileBottomNav";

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
        <DynamicNavbar />
        {children}
        
        {/* Sticky Mobile Nav */}
        <MobileBottomNav />

        {/* Global Footer */}
        <footer className="bg-foreground text-white py-12 border-t border-gold/20">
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

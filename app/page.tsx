import Link from "next/link";
import Image from "next/image";
import AnimatedText from "@/components/AnimatedText";
import ImageSlider from "@/components/ImageSlider";
import ReviewsMarquee from "@/components/ReviewsMarquee";
import ExpandVideoScroll from "@/components/ExpandVideoScroll";
import ParallaxImage from "@/components/ParallaxImage";
import FeatureSlider from "@/components/FeatureSlider";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-background">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-[url('/MOBILE.png')] md:bg-[url('/DEKSTOP.png')]"
        >
          <div className="absolute inset-0 bg-black/45 bg-gradient-to-t from-black/70 to-black/20"></div>
        </div>

        {/* Editorial Magazine Layout Container */}
        <div className="relative z-10 w-full flex flex-col items-center justify-center px-4 pt-4 md:pt-0 gap-0 -translate-y-4 md:-translate-y-12">

          <AnimatedText
            text="WELKOM"
            el="h1"
            className="font-headline font-light tracking-[-0.02em] text-[clamp(54px,8vw,120px)] leading-[0.95] text-[#FFF6E5] text-center drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
          />

          {/* Label Container (Between the major headlines) */}
          <div className="w-full max-w-[1200px] flex flex-col md:flex-row justify-between items-center md:my-0 md:-mt-6 md:-mb-4 px-4 md:px-12 z-20 my-2">
            {/* Added mr-[-0.3em] to counteract the tracking for perfect physical centering */}
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] mr-[-0.3em] md:mr-0 font-normal text-[#e3ece4]/90 text-center md:text-left drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              ETHIOPISCH RESTAURANT
            </span>
            <span className="hidden md:block text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-normal text-[#e3ece4]/90 text-center md:text-right drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              OPGERICHT MET LIEFDE
            </span>
          </div>

          <AnimatedText
            text="BIJ GOJO"
            el="h1"
            className="font-headline font-light tracking-[-0.02em] text-[clamp(54px,8vw,120px)] leading-[0.95] text-[#FFF6E5] text-center drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)] md:mt-0"
          />

          {/* Mobile only Label underneath DIE BLIJVEN */}
          <div className="md:hidden w-full flex justify-center mt-2 px-4 z-20">
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.3em] font-normal text-[#e3ece4]/90 text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
              OPGERICHT MET LIEFDE
            </span>
          </div>

        </div>

        {/* Mobile Bottom Body Text (Absolute bottom positioned) */}
        <div className="md:hidden absolute bottom-6 left-0 w-full px-6 text-center flex justify-center z-20">
          <p className="font-body text-[13px] font-light leading-[1.6] text-white/90 max-w-[280px]">
            Bij Gojo is elk gerecht een eerbetoon aan eeuwenoude tradities. We brengen de warmte van Ethiopische gastvrijheid, de rijkdom van authentieke smaken en de ziel van een thuis samen, midden in Leeuwarden.
          </p>
        </div>

        {/* Desktop Bottom-Left Body Text (Absolute position) */}
        <div className="hidden md:block absolute bottom-12 left-12 2xl:left-24 z-20 max-w-[280px]">
          <p className="font-body text-[14px] font-light leading-[1.6] text-white/90">
            Bij Gojo is elk gerecht een eerbetoon aan eeuwenoude tradities. We brengen de warmte van Ethiopische gastvrijheid, de rijkdom van authentieke smaken en de ziel van een thuis samen, midden in Leeuwarden.
          </p>
        </div>

        {/* Floating Google Review Badge (Amrit Palace Style) */}
        <div className="hidden lg:flex absolute bottom-0 right-0 z-20 bg-[#e3dcc8] shadow-2xl flex-col min-w-[340px] transform md:-translate-y-12 md:-translate-x-12 rounded-sm border border-black/5">
          <div className="flex justify-between items-center w-full px-8 py-5">
            <div className="flex gap-1.5 text-[#dca255] text-2xl tracking-tight">
              ★★★★★
            </div>
            <Image src="/google.svg" alt="Google" width={24} height={24} />
          </div>
          <div className="w-full h-[1px] bg-black/10"></div>
          <div className="flex justify-between items-end px-8 py-6 w-full">
            <div className="font-body text-6xl leading-[0.8] text-[#2a2a2a] flex items-start tracking-tighter">
              4.9<span className="text-3xl text-[#2a2a2a] ml-0.5" style={{ marginTop: '0.15em' }}>/5</span>
            </div>
            <div className="text-right font-body leading-tight mb-0.5">
              <div className="font-extrabold text-[15px] tracking-wide text-[#2a2a2a]">Uitstekend</div>
              <div className="text-[14px] text-[#2a2a2a]/75 mt-1">Gebaseerd op 138 reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Framed Video Section */}
      <ExpandVideoScroll id="over-ons">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute top-0 left-0 w-full h-full object-cover z-0 pointer-events-none"
          >
            <source src="/2nd%20HERO.mp4" type="video/mp4" />
          </video>
          
          {/* Subtle base overlay and Left-bias Gradient for Text Readability */}
          <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-10 pointer-events-none"></div>

          {/* Text Content Overlay */}
          <div className="absolute inset-0 z-20 pointer-events-none">
            <div className="sticky top-[12vh] md:top-[16vh] flex flex-col justify-start items-start p-6 md:p-8 lg:p-12">
              <div className="max-w-lg transform transition-transform duration-1000 group-hover:-translate-y-2">
                <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-headline text-[#FFF6E5] mb-4 tracking-[-0.01em] leading-[1.05] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                  DE ZIEL VAN<br/>ETHIOPISCH ETEN
                </h2>
                <p className="font-body text-[#FFF6E5]/90 text-xs md:text-sm leading-relaxed drop-shadow-md max-w-sm mb-6">
                  Van eeuwenoude tradities tot authentieke smaken,<br className="hidden md:block" />
                  elk gerecht vertelt een verhaal.
                </p>
                <Link 
                  href="/over-ons" 
                  className="pointer-events-auto inline-block border-[1px] border-[#FFF6E5]/50 text-[#FFF6E5] hover:bg-[#FFF6E5] hover:text-black hover:border-[#FFF6E5] transition-all duration-500 px-8 py-2.5 font-body text-[10px] uppercase tracking-widest"
                >
                  Over Ons
                </Link>
              </div>
            </div>
          </div>
      </ExpandVideoScroll>

      {/* 3. Menu Section - Editorial Split Layout */}
      <section className="grid lg:grid-cols-2 min-h-screen" id="menu">

        {/* Left Column - Menu Items */}
        <div className="bg-deep-red p-10 md:p-16 lg:p-20 flex flex-col justify-between border-[16px] md:border-[24px] lg:border-[32px] border-foreground relative shadow-2xl">
          <div className="w-full max-w-xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-headline text-off-white mb-12 tracking-[-0.01em]">
              ETHIOPISCHE<br />KLASSIEKERS
            </h2>

            <div className="flex flex-col gap-8 text-off-white">
              {/* Menu Item 1 */}
              <div className="border-b border-off-white/20 pb-5">
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="text-xl font-headline">Doro Wot (1 p.)</h3>
                  <span className="font-body font-medium text-gold">€ 17</span>
                </div>
                <p className="text-sm font-body text-off-white/80 leading-relaxed">
                  Kip met een hardgekookt ei in pittige rode saus. Voor 2 personen (met chekla dest) – € 30.
                </p>
              </div>

              {/* Menu Item 2 */}
              <div className="border-b border-off-white/20 pb-5">
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="text-xl font-headline">Kitfo – Special</h3>
                  <span className="font-body font-medium text-gold">€ 25</span>
                </div>
                <p className="text-sm font-body text-off-white/80 leading-relaxed">
                  Pittig gekruid runder tartaar met gomen (gekruide boerenkool) en ayeb (cottage cheese).
                </p>
              </div>

              {/* Menu Item 3 */}
              <div className="border-b border-off-white/20 pb-5">
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="text-xl font-headline">Atekelt Beyayentu</h3>
                  <span className="font-body font-medium text-gold">€ 23</span>
                </div>
                <p className="text-sm font-body text-off-white/80 leading-relaxed">
                  Aardappel stoofpot, mild of spicy. Mix van verschillende vegetarische gerechten.
                </p>
              </div>

              {/* Menu Item 4 */}
              <div className="border-b border-off-white/20 pb-5">
                <div className="flex justify-between items-baseline mb-3">
                  <h3 className="text-xl font-headline">Tibs (wit/rood)</h3>
                  <span className="font-body font-medium text-gold">€ 17</span>
                </div>
                <p className="text-sm font-body text-off-white/80 leading-relaxed">
                  Gemarineerd rund of lamsvlees in milde of pittige saus, geserveerd op verse injera.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full max-w-xl mx-auto pt-16">
            <Link
              href="/menu"
              className="w-full block text-center bg-off-white text-deep-red hover:bg-gold hover:text-white transition-colors duration-300 py-4 font-body uppercase tracking-[0.2em] text-xs font-semibold"
            >
              Volledige Kaart Zien
            </Link>
          </div>
        </div>

        {/* Right Column */}
        <div className="flex flex-col h-full bg-off-white relative">
          {/* Top Text Block */}
          <div className="relative px-8 py-10 md:px-12 md:py-12 lg:px-16 lg:py-12 w-full max-w-lg mx-auto flex-shrink-0">
            {/* Delicate Inner Decorative Boundary */}
            <div className="absolute inset-4 md:inset-6 border-[1px] border-deep-red/15 pointer-events-none"></div>
            <h2 className="relative z-10 text-4xl md:text-[2.75rem] font-headline text-deep-red mb-4 tracking-[-0.01em] leading-[1.1]">
              KLASSIEKE WORTELS.<br />DIEPE SMAKEN.
            </h2>
            <p className="font-body text-sm text-text/80 leading-relaxed mb-8">
              Elk gerecht op ons menu weerspiegelt generaties van traditie, recepten doorgegeven van moeder op dochter, verfijnd door liefde en trots geserveerd op injera. Van de intense warmte van doro wat tot de zachte diepte van misir. Onze gerechten eren het erfgoed van Ethiopië en verwelkomen elke gast als familie.
            </p>
            <Link
              href="/reserveren"
              className="inline-block bg-[#1a1a1a] text-white px-8 py-4 font-body text-xs uppercase tracking-[0.2em] hover:bg-gold transition-colors duration-300"
            >
              Reserveer een Tafel
            </Link>
          </div>

          {/* Bottom Image Component */}
          <ParallaxImage 
            src="/menu-placeholder.jpg" 
            alt="Ethiopische gerechten" 
            className="flex-grow min-h-[400px] lg:min-h-[auto] w-full border-t border-background/20 bg-[#e3ddd3]"
            sizes="(max-width: 1024px) 100vw, 50vw"
            offset={8} // Subtle parallax (8%)
          />
        </div>
      </section>

      {/* 4.5 Visual Reviews / Impressions */}
      <section className="py-12 md:py-16 bg-foreground overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center mb-8">
          <span className="text-gold text-xs tracking-[4px] uppercase font-body font-medium mb-3">BELEEF GOJO</span>
          <AnimatedText text="JOUW THUIS" el="h2" className="font-headline text-4xl text-white mb-6" />
          <div className="w-16 h-px bg-gold mx-auto"></div>
        </div>

        <ImageSlider />
      </section>

      {/* 4.6 Three-Column Feature Section */}
      <FeatureSlider />


      {/* 6. Google Reviews Section */}
      <section className="pt-24 pb-16 bg-background overflow-hidden relative z-10 w-full">
        <div className="max-w-6xl mx-auto px-6 text-center mb-0 relative z-20">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-gold text-2xl">★</span>
            <span className="font-headline text-xl text-deep-red">4,9 / 5.0</span>
            <span className="text-text/60 text-sm font-body">(138 Google Reviews)</span>
          </div>
          <AnimatedText text="WOORDEN VAN ONZE GASTEN" el="h2" className="font-headline text-4xl md:text-5xl text-deep-red mb-6" />
          <div className="w-16 h-px bg-gold mx-auto mb-12"></div>
        </div>
        <div className="w-full relative z-0">
          <ReviewsMarquee />
        </div>
      </section>

      {/* 5. Location & Booking Info */}
      <section className="py-24 bg-off-white" id="reserveren">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 lg:gap-12 text-center">

            <div className="flex flex-col items-center p-10 bg-white rounded-lg shadow-sm">
              <span className="section-label">Openingstijden</span>
              <h3 className="text-2xl font-headline text-deep-red mb-4">Wanneer open?</h3>
              <div className="w-12 h-px bg-gold/30 mb-6"></div>
              <p className="font-body text-text mb-2">Woensdag - Zaterdag</p>
              <p className="font-body text-gold text-xl font-semibold mb-4">17:00 - 22:00</p>
              <p className="font-body text-text/60 text-sm">Zondag t/m Dinsdag gesloten</p>
            </div>

            <div className="flex flex-col items-center p-10 bg-gold rounded-lg text-white shadow-xl relative md:-mt-12 z-20">
              <span className="text-white/80 text-xs tracking-[4px] uppercase font-body font-medium mb-3">Kom Proeven</span>
              <h3 className="text-3xl lg:text-4xl font-headline text-white mb-4">Tafel Reserveren</h3>
              <div className="w-12 h-px bg-white/50 mb-6"></div>
              <p className="font-body text-white mb-10 italic leading-relaxed">
                Verzeker uzelf van een tafel voor uw authentieke Ethiopische ervaring. Reserveren is aanbevolen, speciaal in het weekend.
              </p>
              <Link href="/reserveren" className="btn-outline-white bg-white/10 mt-auto whitespace-nowrap">
                Boek uw tafel
              </Link>
            </div>

            <div className="flex flex-col items-center p-10 bg-white rounded-lg shadow-sm">
              <span className="section-label">Locatie</span>
              <h3 className="text-2xl font-headline text-deep-red mb-4">Wij zijn hier</h3>
              <div className="w-12 h-px bg-gold/30 mb-6"></div>
              <p className="font-body text-text font-medium mb-1">Weerd 22</p>
              <p className="font-body text-text mb-6">8911 HM Leeuwarden</p>
              <a href="https://maps.google.com/?q=Weerd+22+Leeuwarden" target="_blank" rel="noopener noreferrer" className="font-body text-gold hover:text-deep-red transition-colors text-sm uppercase tracking-wider font-semibold">
                Bekijk op Kaart
              </a>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

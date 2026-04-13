import Link from "next/link";
import Image from "next/image";

const visualReviews = [
  "hf_20260410_104907_1591dbf1-5b08-44bb-8d84-90b593863df4 (1).png",
  "hf_20260410_104926_f8abff01-3c32-4423-a071-7be6e7378744 (1).png",
  "hf_20260410_104953_a34698c7-c226-4625-849b-ab801f6b4159 (1).png",
  "hf_20260410_105006_29a8fd84-cac3-42fc-a17b-82d1a39c388c (1).png",
  "hf_20260410_105022_c8d1cdf3-78c1-472a-a16b-aa3b8c891860 (2).png",
  "hf_20260410_105115_0bb4298a-aeba-48ad-bdf0-b6cd20a62c32 (1).png"
];

const googleReviews = [
  {
    name: "Milan van Wincoop",
    text: "Ik ben zo erg verrast! Hiervoor had ik nog nooit ethiopisch gegeten, maar ik heb zo mega genoten dat ik hier zeker terug ga komen! Aanrader om voor zo’n mixed dishes gerecht te gaan...",
    rating: 5
  },
  {
    name: "Hanneke vanDam",
    text: "Heel lekker eten en een gemoedelijke sfeer. Wij hadden een mix van groenten & vlees en dat was zeer smaakvol en zéker genoeg. Daarna kregen wij traditionele Ethiopische koffie aangeboden.",
    rating: 5
  },
  {
    name: "Nicolien Koetsier",
    text: "Authentiek Ethiopisch restaurant met heerlijk eten en fantastische ambiance. Na het eten een demonstratie gekregen van traditionele koffie maken. Zeker een aanrader!",
    rating: 5
  }
];

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-background">
      {/* 1. Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-[url('/header-mobile.png')] md:bg-[url('/header-desktop.png')]"
        >
          <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-black/80 to-black/30"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-10">
          <p className="text-gold text-sm md:text-base tracking-[4px] uppercase font-body font-medium mb-4 shadow-black drop-shadow-md">
            Welkom bij
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline text-white mb-6 drop-shadow-lg">
            Restaurant Gojo
          </h1>
          <div className="w-24 h-px bg-gold mx-auto mb-8 shadow-sm"></div>
          <p className="text-lg md:text-xl text-off-white font-body italic mb-10 max-w-2xl mx-auto drop-shadow-md">
            Ontdek de authentieke smaken, geuren en tradities van de Ethiopische keuken in het hart van Leeuwarden.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
            <Link href="#reserveren" className="btn-primary">
              Tafel Reserveren
            </Link>
            <Link href="#menu" className="btn-outline-white">
              Bekijk Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Philosophy Section: "Always Home..." */}
      <section className="py-24 bg-off-white" id="over-ons">
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2 relative h-[500px] w-full rounded-tl-[100px] rounded-br-[100px] overflow-hidden shadow-2xl">
            <Image 
              src="https://images.unsplash.com/photo-1544025162-476ea964f482?q=80&w=2000&auto=format&fit=crop" 
              alt="Koffieceremonie Ethiopië" 
              fill
              className="object-cover"
            />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <span className="section-label">Onze Filosofie</span>
            <h2 className="section-title mb-6">Altijd Thuis,<br/>Altijd Gojo</h2>
            <div className="divider-gold mx-auto md:mx-0"></div>
            <p className="font-body text-text/80 text-lg leading-relaxed mb-6">
              Gojo betekent "Hut" of "Thuis" in het Amhaars. Bij ons draait alles om samen eten, delen en genieten zoals in Ethiopië gebruikelijk is. De traditionele injera vormt letterlijk en figuurlijk de basis van de maaltijd — we eten samen van één grote schaal, met onze handen.
            </p>
            <p className="font-body text-text/80 leading-relaxed mb-8">
              Ervaar niet alleen de rijke kruiden en stoofpotten, maar ook onze unieke Ethiopische koffieceremonie, een teken van respect en vriendschap in onze cultuur.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Menu Section */}
      <section className="py-24 bg-background" id="menu">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="section-label">Onze Specialiteiten</span>
          <h2 className="section-title mb-6">Ethiopisch Menu</h2>
          <div className="w-16 h-px bg-gold mx-auto mb-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12 text-left">
            {/* Menu Item 1 */}
            <div>
              <div className="flex justify-between items-baseline mb-2 border-b border-gray-200 pb-2">
                <h4 className="font-headline text-2xl text-deep-red">Doro Wat</h4>
                <span className="font-body text-gold font-bold">€ 19.50</span>
              </div>
              <p className="font-body text-text/70">
                De beroemdste Ethiopische stoofpot. Kip gestoofd in een rijke berbere-saus, geserveerd met een hardgekookt ei en huisgemaakte kaas op een verse injera.
              </p>
            </div>

            {/* Menu Item 2 */}
            <div>
              <div className="flex justify-between items-baseline mb-2 border-b border-gray-200 pb-2">
                <h4 className="font-headline text-2xl text-deep-red">Special Beyaynetu</h4>
                <span className="font-body text-gold font-bold">€ 22.00</span>
              </div>
              <p className="font-body text-text/70">
                De ultieme proeverij! Een kleurrijke mix van verschillende vegetarische, veganistische gerechten en gekruide linzen, prachtig gepresenteerd op injera.
              </p>
            </div>

            {/* Menu Item 3 */}
            <div>
              <div className="flex justify-between items-baseline mb-2 border-b border-gray-200 pb-2">
                <h4 className="font-headline text-2xl text-deep-red">Kitfo</h4>
                <span className="font-body text-gold font-bold">€ 21.00</span>
              </div>
              <p className="font-body text-text/70">
                Fijngehakt mager rundvlees gemarineerd in mitmita (een hete kruidenmix) en geklaarde boter. Kan rauw of licht gebakken geserveerd worden.
              </p>
            </div>

            {/* Menu Item 4 */}
            <div>
              <div className="flex justify-between items-baseline mb-2 border-b border-gray-200 pb-2">
                <h4 className="font-headline text-2xl text-deep-red">Tibs</h4>
                <span className="font-body text-gold font-bold">€ 20.50</span>
              </div>
              <p className="font-body text-text/70">
                Malse stukjes lams- of rundvlees, gebakken met rozemarijn, uien, jalapeño pepers en traditionele kruiden.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <p className="font-body italic text-text/60 mb-6 font-medium">Alle gerechten worden standaard geserveerd met injera.</p>
            <Link href="/menu" className="btn-outline">Volledige Kaart Zien</Link>
          </div>
        </div>
      </section>

      {/* 4. Customer Reviews Section */}
      <section className="py-24 bg-deep-red text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-gold text-2xl">★</span>
            <span className="font-headline text-xl text-white">4,9 / 5.0</span>
            <span className="text-off-white/80 text-sm font-body">(138 Google Reviews)</span>
          </div>
          <h2 className="font-headline text-4xl md:text-5xl text-white mb-6">Wat Gasten Over Ons Zeggen</h2>
          <div className="w-16 h-px bg-gold mx-auto mb-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            {googleReviews.map((review, idx) => (
              <div key={idx} className="p-8 bg-black/20 rounded-lg border border-gold/10 hover:border-gold/40 transition-colors">
                <div className="flex text-gold mb-4 text-sm">
                  {Array(review.rating).fill('★').join('')}
                </div>
                <p className="font-body text-off-white italic mb-6 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center text-deep-red font-bold font-headline">
                    {review.name.charAt(0)}
                  </div>
                  <span className="font-body font-medium text-white">{review.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4.5 Visual Reviews / Impressions */}
      <section className="py-24 bg-foreground overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center mb-16">
          <span className="text-gold text-xs tracking-[4px] uppercase font-body font-medium mb-3">Sfeerimpressies</span>
          <h2 className="font-headline text-4xl text-white mb-6">In Beeld</h2>
          <div className="w-16 h-px bg-gold mx-auto"></div>
        </div>

        <style>{`.hide-scrollbar::-webkit-scrollbar { display: none; }`}</style>
        <div className="flex overflow-x-auto gap-6 px-6 pb-8 snap-x snap-mandatory flex-nowrap hide-scrollbar" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {visualReviews.map((img, idx) => (
            <div key={idx} className="relative min-w-[300px] h-[350px] md:min-w-[400px] md:h-[450px] rounded-lg overflow-hidden shadow-2xl snap-center flex-shrink-0 transition-transform hover:-translate-y-2 duration-300">
              <Image 
                src={`/reviews/${img}`} 
                alt={`Gojo Sfeer ${idx + 1}`} 
                fill
                className="object-cover"
              />
            </div>
          ))}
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

import AnimatedText from "@/components/AnimatedText";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";

import AboutHeroScroll from "@/components/AboutHeroScroll";

export const metadata: Metadata = {
  title: "Over Ons | Restaurant Gojo",
  description: "Het verhaal achter Restaurant Gojo en de ziel van de Ethiopische keuken."
};

export default function OverOnsPage() {
  return (
    <main className="min-h-screen bg-background">
      
      {/* SCROLLING HERO SECTION */}
      <AboutHeroScroll />

      {/* CHAPTER I: ONZE REIS */}
      <section className="py-24 md:py-32 px-6 bg-off-white" id="chapter-1">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 md:gap-24 items-center">
           {/* Text Side */}
           <div className="flex flex-col items-start">
              <span className="font-headline text-gold text-xl italic mb-6">I.</span>
              <h2 className="font-headline text-4xl md:text-5xl text-deep-red mb-8 tracking-[-0.01em]">Onze Reis</h2>
              <div className="text-text/80 font-body leading-relaxed space-y-6 max-w-lg">
                <p>
                  Welkom bij Restaurant Gojo. Al vele jaren vieren wij de rijke cultuur en diepe, warme smaken van Ethiopië, middenin de historische binnenstad van Leeuwarden. Gojo betekent 'hut' of 'thuis' in de Amhaarse taal — en dat is precies het warme, omarmende gevoel dat wij onze gasten willen bieden.
                </p>
                <p>
                  Onze reis begon met een simpele maar krachtige droom: het delen van de authentieke familierecepten die van generatie op generatie zijn doorgegeven. Verwacht geen concessies aan smaak. Wij serveren gerechten zoals ze in Addis Ababa geproefd worden, vol van de krachtige berbere en de verzachtende niter kibbeh.
                </p>
              </div>
           </div>

           {/* Image Side */}
           <div className="w-full h-[70vh] md:h-[90vh] relative">
              <Image src="/ABOUT-US-2.png" alt="Detail" fill className="object-cover" />
           </div>
        </div>
      </section>

      {/* CHAPTER II: TRADITIE & COMFORT */}
      <section className="py-32 md:py-48 px-6 bg-deep-red text-[#FFF6E5] text-center" id="chapter-2">
         <div className="max-w-4xl mx-auto">
            <span className="font-headline text-gold text-2xl italic mb-8 block">II.</span>
            <h2 className="font-headline text-3xl md:text-5xl lg:text-7xl leading-[1.1] mb-12 tracking-[-0.01em]">
              TRADITIE ONTMOET <br/> EIGENTIJDS COMFORT
            </h2>
            <p className="font-body text-sm md:text-base leading-relaxed max-w-2xl mx-auto opacity-90">
              Gojo is een snelle, fijne eetervaring. Waar de wereld steeds sneller lijkt te draaien, creëren wij een plek waar de tijd even stilstaat. We behouden de essentie van de Ethiopische gastvrijheid, maar presenteren het in een eigentijdse, elegante setting die perfect past bij het moderne Leeuwarden.
            </p>
         </div>
      </section>

      {/* QUOTE / PHILOSOPHY SECTION */}
      <section className="py-24 md:py-32 px-6 bg-background">
         <div className="max-w-7xl mx-auto grid md:grid-cols-5 gap-16 items-center">
            {/* Huge Quote (Spans 3 cols) */}
            <div className="md:col-span-3 md:order-2">
              <h3 className="font-headline text-3xl md:text-5xl lg:text-[4rem] text-deep-red leading-[1.05] tracking-[-0.02em]">
                &quot;Gastvrijheid zit niet in wat we serveren, maar in hoe we de cultuur met u delen.&quot;
              </h3>
            </div>
            
            {/* Portrait Image (Spans 2 cols) */}
            <div className="md:col-span-2 md:order-1 w-full h-[60vh] relative bg-stone-200">
               <Image src="/ABOUT-US-3.png" alt="Philosophie Voorbeeld" fill className="object-cover" />
            </div>
         </div>
      </section>

      {/* CHAPTER III: CULINAIRE FILOSOFIE (Pillars) */}
      <section className="py-24 md:py-32 px-6 bg-off-white" id="chapter-3">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
              <span className="font-headline text-gold text-xl italic mb-4 block">III.</span>
              <h2 className="font-headline text-4xl md:text-6xl text-deep-red tracking-[-0.01em]">Culinaire Filosofie</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
               {/* Pillar 1 */}
               <div className="flex flex-col gap-6">
                  <div className="w-12 h-px bg-gold"></div>
                  <h3 className="font-headline text-2xl text-deep-red">Erfgoed Eerst</h3>
                  <p className="font-body text-sm text-text/70 leading-relaxed">
                    We doen geen concessies aan de klassieke bereiding. Onze stoofschotels sudderen urenlang op zacht vuur, precies zoals traditie het voorschrijft.
                  </p>
               </div>
               {/* Pillar 2 */}
               <div className="flex flex-col gap-6">
                  <div className="w-12 h-px bg-gold"></div>
                  <h3 className="font-headline text-2xl text-deep-red">Pure Kruiden</h3>
                  <p className="font-body text-sm text-text/70 leading-relaxed">
                    Specerijen worden zorgvuldig geselecteerd en met de hand gemengd in huis, voor die onmiskenbare, diepe aromatische hitte.
                  </p>
               </div>
               {/* Pillar 3 */}
               <div className="flex flex-col gap-6">
                  <div className="w-12 h-px bg-gold"></div>
                  <h3 className="font-headline text-2xl text-deep-red">De Injera</h3>
                  <p className="font-body text-sm text-text/70 leading-relaxed">
                    Onze trots. Dagelijks vers gefermenteerd en gebakken, 100% glutenvrij door de kracht van zuiver teffmeel. Het ultieme gereedschap voor je maaltijd.
                  </p>
               </div>
               {/* Pillar 4 */}
               <div className="flex flex-col gap-6">
                  <div className="w-12 h-px bg-gold"></div>
                  <h3 className="font-headline text-2xl text-deep-red">Samen Delen</h3>
                  <p className="font-body text-sm text-text/70 leading-relaxed">
                    Bij ons geen individuele bordjes, maar de kenmerkende grote schaal. Ethiopisch eet je samen, en met de hand.
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* CHAPTER IV: DE MENSEN */}
      <section className="relative w-full h-screen bg-foreground flex items-center justify-center" id="chapter-4">
         {/* Background Image / Pattern */}
         <div className="absolute inset-0 z-0 opacity-40">
            <Image src="/1st HERO.png" alt="De Mensen Achter Gojo" fill className="object-cover" />
         </div>
         
         {/* Content */}
         <div className="relative z-10 text-center px-6 max-w-3xl">
            <span className="font-headline text-gold text-2xl italic mb-6 block">IV.</span>
            <h2 className="font-headline text-4xl md:text-5xl lg:text-7xl text-[#FFF6E5] mb-8 tracking-[-0.01em]">De Mensen</h2>
            <p className="font-body text-[#FFF6E5]/90 text-base md:text-lg leading-relaxed mb-12">
               Achter iedere schaal Doro Wat en elke verse Injera staat een team van gepassioneerde mensen. Familie is voor ons een breed begrip, en vanaf het moment dat je de deur opent, hoor jij daar ook bij.
            </p>
            <Link href="/reserveren" className="inline-block bg-gold border border-gold text-black hover:bg-transparent hover:text-gold transition-all duration-300 px-8 py-3.5 font-body text-xs uppercase tracking-[0.2em] font-semibold">
               Schuif aan
            </Link>
         </div>
      </section>

    </main>
  );
}

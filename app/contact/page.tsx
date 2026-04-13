import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      {/* Page hero */}
      <section className="pt-32 pb-16 bg-off-white px-6 border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <p className="section-label">Restaurant Gojo</p>
          <h1 className="font-headline text-5xl md:text-7xl font-light text-text mb-4">
            Get in <span className="italic text-deep-red">Touch</span>
          </h1>
          <div className="w-12 h-px bg-gold mb-6" />
          <p className="font-body text-gray-500 max-w-xl leading-relaxed">
            Questions, feedback, private events, or just want to say hello —
            we&apos;d love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-16">
          {/* Info sidebar */}
          <div className="lg:col-span-1 space-y-10">
            <div>
              <p className="text-[10px] tracking-[4px] uppercase text-gold font-body mb-4">
                Address
              </p>
              <address className="not-italic font-body text-sm text-gray-600 space-y-1 leading-relaxed">
                <p className="font-medium text-text">Restaurant Gojo</p>
                <p>Weerd 22</p>
                <p>8911 HM Leeuwarden</p>
                <p>Netherlands</p>
              </address>
              <a
                href="https://maps.google.com/?q=Weerd+22+Leeuwarden"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-4 text-[11px] tracking-[2px] uppercase font-body text-gold hover:text-deep-red transition-colors duration-200"
              >
                Open in Maps →
              </a>
            </div>

            <div className="w-full h-px bg-gray-100" />

            <div>
              <p className="text-[10px] tracking-[4px] uppercase text-gold font-body mb-4">
                Contact
              </p>
              <div className="space-y-2 font-body text-sm text-gray-600">
                <p>
                  <a
                    href="tel:+31580000000"
                    className="hover:text-gold transition-colors duration-200"
                  >
                    +31 58 000 0000
                  </a>
                </p>
                <p>
                  <a
                    href="mailto:info@restaurantgojo.nl"
                    className="hover:text-gold transition-colors duration-200"
                  >
                    info@restaurantgojo.nl
                  </a>
                </p>
              </div>
            </div>

            <div className="w-full h-px bg-gray-100" />

            <div>
              <p className="text-[10px] tracking-[4px] uppercase text-gold font-body mb-4">
                Opening Hours
              </p>
              <div className="space-y-2 font-body text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Tue – Thu</span>
                  <span>17:00 – 22:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Fri – Sat</span>
                  <span>17:00 – 23:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>17:00 – 21:00</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Monday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>

            <div className="w-full h-px bg-gray-100" />

            {/* Map embed */}
            <div className="aspect-video bg-gray-100 overflow-hidden">
              <iframe
                title="Restaurant Gojo location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=5.782,53.200,5.810,53.215&layer=mapnik&marker=53.2014,5.7999"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

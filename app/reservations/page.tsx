import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReservationForm from "@/components/ReservationForm";

export default function ReservationsPage() {
  return (
    <>
      <Navbar />

      {/* Page hero */}
      <section className="pt-32 pb-16 bg-off-white px-6 border-b border-gray-200">
        <div className="max-w-6xl mx-auto">
          <p className="section-label">Restaurant Gojo</p>
          <h1 className="font-headline text-5xl md:text-7xl font-light text-text mb-4">
            Reserve a <span className="italic text-deep-red">Table</span>
          </h1>
          <div className="w-12 h-px bg-gold mb-6" />
          <p className="font-body text-gray-500 max-w-xl leading-relaxed">
            We look forward to welcoming you. For groups of 8 or more, please
            contact us directly.
          </p>
        </div>
      </section>

      {/* Form + info */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-16">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-10">
              <div>
                <p className="text-[10px] tracking-[4px] uppercase text-gold font-body mb-4">
                  Opening Hours
                </p>
                <div className="space-y-2 font-body text-sm text-gray-600">
                  <div className="flex justify-between">
                    <span>Tuesday – Thursday</span>
                    <span>17:00 – 22:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Friday – Saturday</span>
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

              <div>
                <p className="text-[10px] tracking-[4px] uppercase text-gold font-body mb-4">
                  Location
                </p>
                <address className="not-italic font-body text-sm text-gray-600 space-y-1">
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
                  Get Directions →
                </a>
              </div>

              <div className="w-full h-px bg-gray-100" />

              <div>
                <p className="text-[10px] tracking-[4px] uppercase text-gold font-body mb-4">
                  Need Help?
                </p>
                <p className="font-body text-sm text-gray-500 mb-3">
                  For large groups, private events, or special dietary
                  enquiries, reach us directly.
                </p>
                <a
                  href="tel:+31580000000"
                  className="block font-body text-sm text-text hover:text-gold transition-colors duration-200"
                >
                  +31 58 000 0000
                </a>
                <a
                  href="mailto:info@restaurantgojo.nl"
                  className="block font-body text-sm text-text hover:text-gold transition-colors duration-200"
                >
                  info@restaurantgojo.nl
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <ReservationForm />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

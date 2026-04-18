import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu | Restaurant Gojo",
  description:
    "Bekijk ons volledige menu met Ethiopische hoofdgerechten, lunch en toetjes.",
};

/* ─── Data ────────────────────────────────────────────────────────────── */

const meatDishes = [
  {
    name: "Key Sega Wot (zegni) / Alicha",
    desc: "Rundvlees in pittige rode saus of milde saus",
    price: "€ 17",
  },
  {
    name: "Doro Wot (1 p.)",
    desc: "Kip met een hardgekookt ei in pittige rode saus\n• 2 personen (met chekla dest) – € 30",
    price: "€ 17",
  },
  {
    name: "Gomen Besega",
    desc: "Lamsbout of rundvlees in Ethiopische boerenkool",
    price: "€ 17",
  },
  {
    name: "Tibs (wit/rood)",
    desc: "Gemarineerd rund of lamsvlees in milde of pittige saus",
    price: "€ 17",
  },
  {
    name: "Kitfo (leb leb)",
    desc: "(rauw) fijngehakt rundvlees, op smaak gebracht met mitmita (kruidenmengsel) en niter kibbeh (gekruide boter)",
    price: "€ 17",
  },
  {
    name: "Shekla zelzel (500 g)",
    desc: "Gemarineerde rund vlees\n1 kilo (€ 35,–)",
    price: "€ 21",
  },
];

const vegDishes = [
  {
    name: "Shiro Wot",
    desc: "Kikkererwtenmeel en sjalotten in een berbersaus, traditionele pittige rode saus",
    price: "€ 15",
  },
  {
    name: "Misir Wot",
    desc: "Linzen in pittige rode saus",
    price: "€ 15",
  },
  {
    name: "Gomen (Bedinche)",
    desc: "Gekruide boerenkool (met aardappels)",
    price: "€ 15",
  },
  {
    name: "Fosolia Tekel Gomen",
    desc: "Witte kool met wortels en sperziebonen in milde gele saus",
    price: "€ 15",
  },
];

const specials = [
  {
    name: "Ethiopia Tibs",
    desc: "Combinatie rundvlees / lamsvlees met pitt",
    price: "€ 20",
  },
  {
    name: "Kitfo – Special",
    desc: "Pittig gekruid runder tartaar met gomen (gekruide boerenkool) en ayeb (cottage cheese)",
    price: "€ 25",
  },
  {
    name: "Atekelt Beyayentu",
    desc: "Aardappel stoofpot, mild of spicy – Mix van verschillende vegetarische gerechten",
    price: "€ 23",
  },
];

const lunchItems = [
  { name: "Tosti", desc: "", price: "€ 7" },
  { name: "Salade met kip / rund vlees", desc: "", price: "€ 15" },
  { name: "Salade met geitenkaas", desc: "", price: "€ 15" },
];

const desserts = [
  {
    name: "Ijs (ice cream)",
    desc: "Vanille / aardbei",
    price: "€ 5",
  },
  { name: "Sorbet", desc: "", price: "€ 7" },
];

/* ─── Sub-components ──────────────────────────────────────────────────── */

function SectionHeader({
  nl,
  en,
}: {
  nl: string;
  en?: string;
}) {
  return (
    <div className="menu-section-header">
      <h2 className="menu-section-title">{nl}</h2>
      {en && <p className="menu-section-sub">{en}</p>}
    </div>
  );
}

function CategoryLabel({ label }: { label: string }) {
  return <p className="menu-category-label">{label}</p>;
}

function MenuItem({
  name,
  desc,
  price,
}: {
  name: string;
  desc: string;
  price: string;
}) {
  return (
    <div className="menu-item">
      <div className="menu-item-top">
        <span className="menu-item-name">{name}</span>
        <span className="menu-item-price">{price}</span>
      </div>
      {desc && (
        <p className="menu-item-desc">
          {desc.split("\n").map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

/* ─── Page ────────────────────────────────────────────────────────────── */

export default function MenuPage() {
  return (
    <>
      <style>{`
        /* ── Layout ── */
        .menu-page {
          background: #1a0a0a;
          min-height: 100vh;
          padding: 5rem 1rem 6rem;
          font-family: 'Georgia', serif;
          color: #f5e6d0;
        }
        .menu-page-inner {
          max-width: 1100px;
          margin: 0 auto;
        }
        .menu-page-title {
          text-align: center;
          font-family: 'Georgia', serif;
          font-size: clamp(2.2rem, 6vw, 3.5rem);
          font-weight: 700;
          color: #f5e6d0;
          letter-spacing: 0.04em;
          margin-bottom: 0.4rem;
        }
        .menu-page-divider {
          width: 60px;
          height: 3px;
          background: #b5892a;
          margin: 0 auto 4rem;
          border-radius: 2px;
        }

        /* ── Sections ── */
        .menu-section {
          margin-bottom: 3.5rem;
        }
        .menu-section-header {
          background: #3d1414;
          border-radius: 8px 8px 0 0;
          padding: 1.4rem 2rem;
          text-align: center;
          margin-bottom: 0;
        }
        .menu-section-title {
          font-family: 'Georgia', serif;
          font-size: clamp(1.6rem, 4vw, 2.2rem);
          font-weight: 700;
          color: #f5e6d0;
          margin: 0 0 0.15rem;
        }
        .menu-section-sub {
          font-family: sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.18em;
          color: #c9a96e;
          text-transform: uppercase;
          margin: 0;
        }
        .menu-section-body {
          background: #5a1e1e;
          border-radius: 0 0 8px 8px;
          padding: 2rem 2rem 1.5rem;
        }
        .menu-section-cols {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0 3rem;
        }
        @media (max-width: 680px) {
          .menu-section-cols { grid-template-columns: 1fr; }
        }
        .menu-column {}

        /* ── Category label ── */
        .menu-category-label {
          font-family: sans-serif;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: #f5e6d0;
          margin: 0 0 1.2rem;
          padding-bottom: 0.4rem;
          border-bottom: 1px solid rgba(245,230,208,0.2);
        }

        /* ── Item ── */
        .menu-item {
          margin-bottom: 1.4rem;
        }
        .menu-item-top {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 1rem;
        }
        .menu-item-name {
          font-family: 'Georgia', serif;
          font-size: 1.05rem;
          font-weight: 700;
          color: #c9a96e;
          line-height: 1.3;
        }
        .menu-item-price {
          font-family: 'Georgia', serif;
          font-size: 1rem;
          font-weight: 700;
          color: #f5e6d0;
          white-space: nowrap;
        }
        .menu-item-desc {
          font-family: sans-serif;
          font-size: 0.82rem;
          color: #e0cbb5;
          line-height: 1.55;
          margin: 0.25rem 0 0;
        }

        /* ── Specials / single-col sections ── */
        .menu-section-body-single {
          background: #5a1e1e;
          border-radius: 0 0 8px 8px;
          padding: 2rem 2rem 1.5rem;
        }

        /* ── Lunch & Dessert minimal ── */
        .menu-item-simple {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          gap: 1rem;
          margin-bottom: 1.2rem;
        }
        .menu-item-simple-name {
          font-family: 'Georgia', serif;
          font-size: 1.05rem;
          font-weight: 700;
          color: #f5e6d0;
        }
        .menu-item-simple-price {
          font-family: 'Georgia', serif;
          font-size: 1rem;
          font-weight: 700;
          color: #f5e6d0;
          white-space: nowrap;
        }
        .menu-item-simple-sub {
          font-family: sans-serif;
          font-size: 0.8rem;
          color: #e0cbb5;
          margin: 0.15rem 0 0;
        }
      `}</style>

      <main className="menu-page">
        <div className="menu-page-inner">
          <h1 className="menu-page-title">Menu</h1>
          <div className="menu-page-divider" />

          {/* ── HOOFDGERECHTEN ── */}
          <section className="menu-section">
            <SectionHeader nl="Hoofdgerechten" en="Main Dishes" />
            <div className="menu-section-body">
              <div className="menu-section-cols">
                {/* Vlees */}
                <div className="menu-column">
                  <CategoryLabel label="Vlees / Meat" />
                  {meatDishes.map((item) => (
                    <MenuItem key={item.name} {...item} />
                  ))}
                </div>

                {/* Vegetarisch */}
                <div className="menu-column">
                  <CategoryLabel label="Vegetarian" />
                  {vegDishes.map((item) => (
                    <MenuItem key={item.name} {...item} />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── SPECIALS ── */}
          <section className="menu-section">
            <SectionHeader nl="Specials" />
            <div className="menu-section-body-single">
              <div className="menu-section-cols">
                <div className="menu-column">
                  <CategoryLabel label="Main Dishes (Specials)" />
                  {specials.slice(0, 2).map((item) => (
                    <MenuItem key={item.name} {...item} />
                  ))}
                </div>
                <div className="menu-column">
                  <CategoryLabel label="Vegetarisch / Vegetarian" />
                  {specials.slice(2).map((item) => (
                    <MenuItem key={item.name} {...item} />
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ── LUNCH ── */}
          <section className="menu-section">
            <SectionHeader nl="Lunch" />
            <div className="menu-section-body-single">
              {lunchItems.map((item) => (
                <div key={item.name} className="menu-item-simple">
                  <span className="menu-item-simple-name">{item.name}</span>
                  <span className="menu-item-simple-price">{item.price}</span>
                </div>
              ))}
            </div>
          </section>

          {/* ── TOETJES ── */}
          <section className="menu-section">
            <SectionHeader nl="Toetjes" en="Dessert" />
            <div className="menu-section-body-single">
              {desserts.map((item) => (
                <div key={item.name}>
                  <div className="menu-item-simple">
                    <span className="menu-item-simple-name">{item.name}</span>
                    <span className="menu-item-simple-price">{item.price}</span>
                  </div>
                  {item.desc && (
                    <p className="menu-item-simple-sub">{item.desc}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

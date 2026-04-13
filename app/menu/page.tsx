const menuItems = [
  { name: "Doro Wat", desc: "Kipstoofpotje, langzaam gegaard in een pittige berbere-saus, traditioneel geserveerd met een ei.", price: "€18" },
  { name: "Shiro Wat", desc: "Een romige en smaakvolle kikkererwtenstoof, langzaam gegaard.", price: "€15" },
  { name: "Kitfo", desc: "Fijngehakt rauw rundvlees, gemarineerd in mitmita (kruidenmengsel met chili).", price: "€20" },
  { name: "Tibs", desc: "Gebakken stukjes vlees (rund of lams) met groenten, uien en verse Ethiopische kruiden.", price: "€19" },
  { name: "Misir Wat", desc: "Rode linzenstoof, gekookt in een rijke en licht pittige berbere-saus.", price: "€14" },
  { name: "Beyaynetu", desc: "Een uitgebreide vegetarische proeverij van diverse stoofgerechten en verse groenten op een grote injera.", price: "€22" },
];

export default function Menu() {
  return (
    <main className="bg-background py-16 px-4">
      <div className="w-full max-w-6xl mx-auto">
        <h1 className="font-heading text-4xl text-gojo-red font-bold mb-8 text-center">Menu</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, idx) => (
            <div key={idx} className="bg-white border p-6 rounded shadow-sm hover:shadow-md transition flex flex-col items-stretch">
              <div className="w-full h-48 bg-stone-100 rounded mb-4 flex items-center justify-center text-stone-400 font-body text-sm font-semibold">
                [Foto van Gerecht]
              </div>
              <h3 className="font-heading text-2xl font-bold text-gojo-red mb-2">{item.name}</h3>
              <p className="font-body text-gojo-text flex-1 mb-4">{item.desc}</p>
              <div className="font-heading text-xl font-bold text-gojo-gold block">
                {item.price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

'use client'

export default function Home() {
  const products = [
    { id: 1, name: 'VERELUNE', category: 'Night Perfume | Pria', icon: '🌙', description: 'Parfum pria malam dengan aroma sensual & maskulin.', notes: 'Lavender • Mint → Vanilla • Benzoin → Honey', price: 90000 },
    { id: 2, name: 'ROSÉLAT', category: 'Daily Perfume | Unisex', icon: '🌹', description: 'Parfum unisex manis dengan karakter soft.', notes: 'Candy Apple → Rose Floral → Vanilla Cream', price: 90000 },
    { id: 3, name: 'PEACHAVE', category: 'Cheerful Scent | Unisex', icon: '🍑', description: 'Parfum unisex fruity dengan karakter manis.', notes: 'Berry Pear • Peach → Bubblegum → Vanilla', price: 90000 },
  ]

  const handleWA = (name) => {
    const msg = `Halo! Saya tertarik membeli ${name} dari Cavindhi Essence. Harga Rp90.000. Berapa cara pembayarannya?`
    window.open(`https://wa.me/6281917977687?text=${encodeURIComponent(msg)}`, '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-stone-50 to-stone-100">
      <header className="fixed top-0 w-full bg-white bg-opacity-95 z-50 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="text-2xl font-light tracking-widest text-stone-800">
            CAVINDHI<span className="text-stone-400"> essence</span>
          </div>
        </div>
      </header>

      <section className="pt-32 pb-20 px-4 text-center">
        <h1 className="text-5xl font-light text-stone-900 mb-6">Aroma yang Meninggalkan Kesan</h1>
        <p className="text-lg text-stone-600 font-light mb-8">Koleksi parfum premium Extrait de Parfum</p>
        <p className="text-stone-500 italic">"Be Gentle, Be Unforgettable"</p>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-light text-center text-stone-900 mb-16">Koleksi Parfum</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((p) => (
              <div key={p.id} className="bg-white rounded-lg shadow-sm border border-stone-100">
                <div className="h-80 bg-gradient-to-b from-stone-50 to-stone-100 flex items-center justify-center text-6xl">
                  {p.icon}
                </div>
                <div className="p-8">
                  <p className="text-xs text-stone-500 uppercase mb-3">{p.category}</p>
                  <h3 className="text-2xl font-light text-stone-900 mb-2">{p.name}</h3>
                  <p className="text-sm text-stone-600 mb-4">{p.description}</p>
                  <div className="border-t border-stone-100 pt-4 mb-4">
                    <p className="text-xs text-stone-500 uppercase mb-1">Aroma Notes</p>
                    <p className="text-sm text-stone-700">{p.notes}</p>
                  </div>
                  <div className="text-3xl font-light text-stone-900 mb-3">Rp {p.price.toLocaleString('id-ID')}</div>
                  <button onClick={() => handleWA(p.name)} className="w-full bg-stone-900 text-white py-3 rounded-lg hover:bg-stone-800">
                    Pesan via WhatsApp
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-stone-900 text-white py-12 px-4 text-center">
        <h3 className="text-2xl font-light tracking-widest mb-4">CAVINDHI<span className="text-stone-400"> essence</span></h3>
        <a href="https://wa.me/6281917977687" target="_blank" className="text-white">WhatsApp: 0819-1797-7687</a>
        <p className="text-stone-500 text-sm mt-6">© 2024 Cavindhi Essence</p>
      </footer>
    </div>
  )
}
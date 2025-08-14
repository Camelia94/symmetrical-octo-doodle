import React, { useState } from "react";
import { motion } from "framer-motion";

// Demo shop landing page focused on Cash on Delivery (ramburs)
// Text in Romanian. Everything is client-side; no real orders are processed.
// TailwindCSS classes are used for styling (available in this environment).

const products = [
  {
    id: 1,
    name: "Tricou Basic",
    price: "69,00 lei",
    img: "https://picsum.photos/seed/tricou/600/400",
    desc: "Bumbac 100% – culori multiple.",
  },
  {
    id: 2,
    name: "Hanorac Comfort",
    price: "149,00 lei",
    img: "https://picsum.photos/seed/hanorac/600/400",
    desc: "Moale, călduros, potrivit pentru toamnă.",
  },
  {
    id: 3,
    name: "Șapcă Logo",
    price: "49,00 lei",
    img: "https://picsum.photos/seed/sapca/600/400",
    desc: "Cozoroc curbat, mărime ajustabilă.",
  },
];

function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset bg-white/60 ring-gray-200">
      {children}
    </span>
  );
}

function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
  );
}

function AnnouncementBar() {
  return (
    <div className="w-full bg-yellow-50 border-b border-yellow-200">
      <Container className="py-2 text-center text-sm">
        <strong>Mod test:</strong> comenzile <u>nu</u> vor fi onorate. Site folosit pentru testare și prezentare.
      </Container>
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-gray-100">
      <Container className="flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-2xl bg-black text-white grid place-items-center font-bold">M</div>
          <span className="font-semibold">Magazin Demo</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#produse" className="hover:underline">Produse</a>
          <a href="#cum-functioneaza" className="hover:underline">Cum funcționează</a>
          <a href="#contact" className="hover:underline">Contact</a>
          <a href="#legal" className="hover:underline">Legal</a>
        </nav>
        <a href="#produse" className="rounded-2xl px-4 py-2 text-sm font-medium bg-black text-white">Vezi produse</a>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <Container className="grid lg:grid-cols-2 gap-10 py-14 lg:py-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        <Badge>Plată la livrare (ramburs) • Retur 14 zile (demo)</Badge>
        <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
          Magazin online simplu, cu <span className="underline">plată ramburs</span>
        </h1>
        <p className="mt-4 text-gray-600 text-base lg:text-lg">
          Acesta este un site de <strong>test</strong>. Poți vedea cum arată un magazin cu produse,
          formulare de comandă și secțiuni legale — fără plăți reale.
        </p>
        <div className="mt-6 flex items-center gap-3">
          <a href="#produse" className="rounded-2xl px-5 py-3 bg-black text-white font-medium">Începe</a>
          <a href="#cum-functioneaza" className="rounded-2xl px-5 py-3 ring-1 ring-gray-300">Cum funcționează</a>
        </div>
        <ul className="mt-6 text-sm text-gray-600 grid grid-cols-1 sm:grid-cols-2 gap-2">
          <li>• Fără plăți online — doar ramburs</li>
          <li>• Politică de retur (exemplu)</li>
          <li>• Date de contact afișate</li>
          <li>• Termeni & GDPR (șabloane)</li>
        </ul>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
        <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-sm ring-1 ring-gray-200">
          <img src="https://picsum.photos/seed/hero-shop/1200/900" alt="Mockup magazin online" className="h-full w-full object-cover" />
        </div>
      </motion.div>
    </Container>
  );
}

function ProductCard({ p, onOrder }) {
  return (
    <div className="group rounded-3xl ring-1 ring-gray-200 overflow-hidden bg-white shadow-sm hover:shadow-md transition">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={p.img} alt={p.name} className="h-full w-full object-cover group-hover:scale-105 transition" />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold">{p.name}</h3>
          <span className="text-sm text-gray-600">{p.price}</span>
        </div>
        <p className="mt-1 text-sm text-gray-600">{p.desc}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Badge>Ramburs</Badge>
            <Badge>Livrare 1-3 zile*</Badge>
          </div>
          <button onClick={() => onOrder(p)} className="rounded-xl px-3 py-2 text-sm font-medium bg-black text-white">Comandă</button>
        </div>
      </div>
    </div>
  );
}

function Products({ onOrder }) {
  return (
    <Container id="produse" className="py-12">
      <div className="flex items-end justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">Produse demo</h2>
          <p className="text-sm text-gray-600">Imaginile și prețurile sunt exemplificative.</p>
        </div>
        <a href="#contact" className="text-sm underline">Cauți altceva?</a>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} p={p} onOrder={onOrder} />
        ))}
      </div>
    </Container>
  );
}

function HowItWorks() {
  const steps = [
    {
      title: "Plasezi comanda",
      text: "Completezi formularul simplu cu nume, adresă și telefon.",
    },
    {
      title: "Confirmare telefonică",
      text: "Te sunăm pentru confirmare (opțional).",
    },
    {
      title: "Livrare rapidă",
      text: "Expediem prin curier. Plătești numerar la livrare (ramburs).",
    },
    {
      title: "Retur 14 zile",
      text: "Dacă te răzgândești, poți returna produsul conform politicii.",
    },
  ];
  return (
    <Container id="cum-functioneaza" className="py-16">
      <h2 className="text-2xl font-bold">Cum funcționează</h2>
      <div className="mt-6 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <div key={i} className="rounded-3xl ring-1 ring-gray-200 p-5 bg-white">
            <div className="text-3xl font-extrabold">{i + 1}</div>
            <div className="mt-3 font-semibold">{s.title}</div>
            <div className="text-sm text-gray-600 mt-1">{s.text}</div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-500 mt-4">*Termenele sunt orientative. Acesta este un site demo pentru testare.</p>
    </Container>
  );
}

function Contact() {
  return (
    <Container id="contact" className="py-16">
      <div className="grid lg:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-bold">Contact</h2>
          <p className="mt-2 text-gray-600 text-sm">
            Pentru întrebări, scrie-ne. În acest demo, formularul nu trimite mesaje reale.
          </p>
          <ul className="mt-4 text-sm text-gray-700">
            <li><strong>Email:</strong> contact@exemplu.ro</li>
            <li><strong>Telefon:</strong> 07xx xxx xxx</li>
            <li><strong>Adresă (exemplu):</strong> Str. Exemplu 123, București</li>
          </ul>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="rounded-3xl ring-1 ring-gray-200 p-6 bg-white space-y-4">
          <div>
            <label className="block text-sm font-medium">Nume</label>
            <input className="mt-1 w-full rounded-xl border-gray-300 ring-1 ring-gray-200 p-2" placeholder="Numele tău" />
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input type="email" className="mt-1 w-full rounded-xl border-gray-300 ring-1 ring-gray-200 p-2" placeholder="email@exemplu.ro" />
          </div>
          <div>
            <label className="block text-sm font-medium">Mesaj</label>
            <textarea className="mt-1 w-full rounded-xl border-gray-300 ring-1 ring-gray-200 p-2 h-28" placeholder="Întrebarea ta" />
          </div>
          <button className="rounded-2xl px-4 py-2 bg-black text-white">Trimite (demo)</button>
        </form>
      </div>
    </Container>
  );
}

function Legal() {
  return (
    <Container id="legal" className="py-16">
      <h2 className="text-2xl font-bold">Informații legale (șabloane)</h2>
      <div className="mt-6 grid md:grid-cols-2 gap-6 text-sm text-gray-700">
        <div className="rounded-3xl ring-1 ring-gray-200 p-6 bg-white">
          <h3 className="font-semibold">Termeni și Condiții (demo)</h3>
          <p className="mt-2 text-gray-600">
            Acesta este un text demonstrativ. În varianta finală vei include identitatea comerciantului (PFA/SRL),
            politica de livrare, retur, garanție și procedura de soluționare a reclamațiilor.
          </p>
        </div>
        <div className="rounded-3xl ring-1 ring-gray-200 p-6 bg-white">
          <h3 className="font-semibold">Politica de Confidențialitate (GDPR)</h3>
          <p className="mt-2 text-gray-600">
            Explică ce date colectezi (ex: nume, adresă, telefon pentru livrare), temeiul legal, durata păstrării și drepturile persoanei vizate.
            În demo nu se colectează date reale.
          </p>
        </div>
        <div className="rounded-3xl ring-1 ring-gray-200 p-6 bg-white">
          <h3 className="font-semibold">Informații Contact & Identificare</h3>
          <p className="mt-2 text-gray-600">
            Nume firmă/PFA, CUI, Reg. Comerțului, adresă, email, telefon. Pentru test poți afișa doar date generice.
          </p>
        </div>
        <div className="rounded-3xl ring-1 ring-gray-200 p-6 bg-white">
          <h3 className="font-semibold">Drept de retragere (14 zile)</h3>
          <p className="mt-2 text-gray-600">
            Include instrucțiuni privind returul și un formular de retragere. Menționează excepțiile legale, dacă există.
          </p>
        </div>
      </div>
    </Container>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gray-100">
      <Container className="py-8 text-sm text-gray-600 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>© {new Date().getFullYear()} Magazin Demo. Toate drepturile rezervate.</div>
        <div className="flex gap-4">
          <a href="#legal" className="underline">Termeni</a>
          <a href="#legal" className="underline">Confidențialitate</a>
          <a href="#contact" className="underline">Contact</a>
        </div>
      </Container>
    </footer>
  );
}

export default function MagazinDemoRamburs() {
  const [modal, setModal] = useState(null);

  const handleOrder = (product) => {
    setModal(product);
  };

  return (
    <div id="top" className="min-h-screen bg-gradient-to-b from-white to-gray-50 text-gray-900">
      <AnnouncementBar />
      <Nav />
      <main>
        <Hero />
        <Products onOrder={handleOrder} />
        <HowItWorks />
        <Contact />
        <Legal />
      </main>
      <Footer />

      {/* Modal demo pentru comenzi */}
      {modal && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <div className="absolute inset-0 bg-black/40" onClick={() => setModal(null)} />
          <div className="relative z-10 w-full max-w-md rounded-3xl bg-white p-6 ring-1 ring-gray-200 shadow-xl">
            <h3 className="text-lg font-semibold">Comandă demo</h3>
            <p className="mt-2 text-sm text-gray-600">
              Ai selectat: <strong>{modal.name}</strong> — {modal.price}
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Acesta este un <strong>site în testare</strong>. Comenzile nu sunt procesate.
            </p>
            <form className="mt-4 space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input className="w-full rounded-xl ring-1 ring-gray-200 p-2" placeholder="Nume și prenume" />
              <input className="w-full rounded-xl ring-1 ring-gray-200 p-2" placeholder="Adresă de livrare" />
              <input className="w-full rounded-xl ring-1 ring-gray-200 p-2" placeholder="Telefon" />
              <button className="w-full rounded-2xl px-4 py-2 bg-black text-white">Plasează comanda (demo)</button>
              <button type="button" onClick={() => setModal(null)} className="w-full rounded-2xl px-4 py-2 ring-1 ring-gray-300">Închide</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

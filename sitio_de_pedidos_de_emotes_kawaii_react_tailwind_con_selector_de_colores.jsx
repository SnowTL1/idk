import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Heart, Palette, Mail, Instagram, Twitter, Wand2, Image as ImageIcon, ShoppingBag, Sparkles, X, RefreshCw } from "lucide-react";

/**
 * 💖 Emote Orders — Kawaii Theme (React + Tailwind)
 * -------------------------------------------------
 * - Paleta pastel personalizable con color pickers
 * - Galería de ejemplo
 * - Catálogo/Servicios
 * - Formulario de pedidos (genera email con mailto, fácil de usar sin backend)
 * - Guarda la paleta en localStorage
 *
 * ✅ Para usarlo tal cual en un proyecto Next.js/React:
 * - Asegúrate de tener Tailwind configurado.
 * - Copia este componente en /app o /pages (Next.js) o en tu app React y úsalo como página.
 * - Cambia los datos de "CONFIG" abajo (nombre, correo, redes, etc.).
 */

// —— CONFIG PERSONALIZABLE ——
const CONFIG = {
  ARTIST_NAME: "TuNoviaArt",
  TAGLINE: "Emotes personalizados para streamers y creadores ✨",
  CONTACT_EMAIL: "tunovia@example.com", // <- cámbialo
  SOCIALS: {
    instagram: "https://instagram.com/tuusuario",
    twitter: "https://x.com/tuusuario",
  },
  SERVICES: [
    { id: "basic", title: "Emote estático", desc: "1 emote en PNG, 3 tamaños (112/56/28)", price: 8 },
    { id: "pack3", title: "Pack x3", desc: "3 emotes estáticos", price: 20 },
    { id: "animated", title: "Emote animado", desc: "GIF/WebP animado (hasta 3s)", price: 18 },
    { id: "badges", title: "Insignias", desc: "Pack de 6 niveles de sub/badge", price: 22 },
  ],
  SAMPLE_GALLERY: [
    { id: 1, label: "Nya~", emoji: "😺" },
    { id: 2, label: "Hype", emoji: "🔥" },
    { id: 3, label: "GG", emoji: "✨" },
    { id: 4, label: "Love", emoji: "💖" },
    { id: 5, label: "Shock", emoji: "😲" },
    { id: 6, label: "Sip", emoji: "🫖" },
  ],
};

// —— PALETAS PRESETEADAS ——
const PRESETS = [
  {
    name: "Fresa Leche",
    vars: {
      "--bg": "#fff8fb",
      "--card": "#ffeaf3",
      "--primary": "#ff6fa3",
      "--secondary": "#c6b5ff",
      "--accent": "#ffd3e2",
      "--text": "#44283d",
    },
  },
  {
    name: "Cielo Menta",
    vars: {
      "--bg": "#f6fffd",
      "--card": "#e6fbff",
      "--primary": "#6fd1ff",
      "--secondary": "#97f7cf",
      "--accent": "#dff6ff",
      "--text": "#1e3940",
    },
  },
  {
    name: "Lavanda",
    vars: {
      "--bg": "#fbf8ff",
      "--card": "#f1e9ff",
      "--primary": "#a183ff",
      "--secondary": "#ffc8f2",
      "--accent": "#e8dbff",
      "--text": "#352a54",
    },
  },
  {
    name: "Melón",
    vars: {
      "--bg": "#fffdf6",
      "--card": "#fff1d6",
      "--primary": "#ffaf6f",
      "--secondary": "#ffd86f",
      "--accent": "#ffe7bf",
      "--text": "#3f2b1e",
    },
  },
];

const DEFAULT_VARS = PRESETS[0].vars;
const STORAGE_KEY = "kawaii-theme-vars_v1";

function useThemeVars() {
  const [vars, setVars] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_VARS;
    } catch {
      return DEFAULT_VARS;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(vars));
  }, [vars]);

  const setVar = (name: string, value: string) => setVars((v) => ({ ...v, [name]: value }));
  const applyPreset = (presetVars: Record<string, string>) => setVars(presetVars);
  const reset = () => setVars(DEFAULT_VARS);

  return { vars, setVar, applyPreset, reset };
}

function KawaiiCard({ children, className = "" }: React.PropsWithChildren<{ className?: string }>) {
  return (
    <div
      className={`rounded-2xl shadow-md p-5 border ${className}`}
      style={{
        background: "var(--card)",
        borderColor: "var(--accent)",
      }}
    >
      {children}
    </div>
  );
}

function HeaderBar() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-[color:var(--bg)/0.7] border-b" style={{ borderColor: "var(--accent)" }}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Heart size={18} />
          <span className="font-bold text-lg">{CONFIG.ARTIST_NAME}</span>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#inicio" className="hover:opacity-80">Inicio</a>
          <a href="#galeria" className="hover:opacity-80">Galería</a>
          <a href="#servicios" className="hover:opacity-80">Servicios</a>
          <a href="#pedido" className="hover:opacity-80">Pedido</a>
          <a href="#contacto" className="hover:opacity-80">Contacto</a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-3">
            Emotes kawaii a tu medida
          </h1>
          <p className="opacity-90 text-lg mb-6">
            {CONFIG.TAGLINE}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#pedido" className="px-5 py-3 rounded-xl font-semibold inline-flex items-center gap-2 shadow-md hover:translate-y-[-1px] transition"
               style={{ background: "var(--primary)", color: "white" }}>
              <ShoppingBag size={18} /> Hacer un pedido
            </a>
            <a href="#galeria" className="px-5 py-3 rounded-xl font-semibold inline-flex items-center gap-2 border hover:translate-y-[-1px] transition"
               style={{ borderColor: "var(--accent)" }}>
              <ImageIcon size={18} /> Ver trabajos
            </a>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          <KawaiiCard className="text-center">
            <div className="text-6xl mb-3">( ^_^ )</div>
            <p className="opacity-80">¡Hola! Soy {CONFIG.ARTIST_NAME}. Me encanta crear emotes tiernos y expresivos para tu comunidad. 💕</p>
          </KawaiiCard>
        </motion.div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="galeria" className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles size={18} />
        <h2 className="text-2xl font-bold">Galería</h2>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {CONFIG.SAMPLE_GALLERY.map((g) => (
          <motion.div key={g.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.25 }}
            className="aspect-square rounded-2xl shadow-md flex flex-col items-center justify-center text-center p-2"
            style={{ background: "var(--card)", border: "1px solid var(--accent)" }}>
            <div className="text-4xl mb-1">{g.emoji}</div>
            <div className="text-sm opacity-80">{g.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="servicios" className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 mb-4">
        <Wand2 size={18} />
        <h2 className="text-2xl font-bold">Servicios</h2>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {CONFIG.SERVICES.map((s) => (
          <KawaiiCard key={s.id}>
            <div className="text-lg font-semibold mb-1">{s.title}</div>
            <p className="text-sm opacity-80 mb-4">{s.desc}</p>
            <div className="flex items-center justify-between">
              <div className="text-xl font-extrabold" style={{ color: "var(--text)" }}>
                ${s.price}
              </div>
              <a href="#pedido" className="px-4 py-2 rounded-xl font-semibold shadow-md"
                 style={{ background: "var(--secondary)", color: "#1f2937" }}>
                Pedir
              </a>
            </div>
          </KawaiiCard>
        ))}
      </div>
    </section>
  );
}

function OrderForm() {
  const [service, setService] = useState(CONFIG.SERVICES[0]?.id ?? "basic");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [desc, setDesc] = useState("");
  const [refs, setRefs] = useState("");

  const mailtoUrl = useMemo(() => {
    const s = CONFIG.SERVICES.find((x) => x.id === service)?.title || service;
    const subject = encodeURIComponent(`Pedido de emote — ${s}`);
    const body = encodeURIComponent(
      `Hola ${CONFIG.ARTIST_NAME}!\n\nMe gustaría encargar: ${s}\n\nNombre: ${name}\nEmail: ${email}\nReferencias: ${refs}\n\nDescripción del pedido:\n${desc}\n\n¡Gracias!`
    );
    return `mailto:${CONFIG.CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }, [service, name, email, desc, refs]);

  return (
    <section id="pedido" className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 mb-4">
        <ShoppingBag size={18} />
        <h2 className="text-2xl font-bold">Hacer un pedido</h2>
      </div>

      <KawaiiCard>
        <form className="grid gap-4">
          <div className="grid gap-2">
            <label className="text-sm font-medium">Servicio</label>
            <select value={service} onChange={(e) => setService(e.target.value)}
                    className="rounded-xl p-3 border" style={{ borderColor: "var(--accent)", background: "var(--bg)" }}>
              {CONFIG.SERVICES.map((s) => (
                <option key={s.id} value={s.id}>{s.title} — ${s.price}</option>
              ))}
            </select>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-medium">Tu nombre</label>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ej. Alex"
                     className="rounded-xl p-3 border" style={{ borderColor: "var(--accent)", background: "var(--bg)" }} />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium">Tu email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tucorreo@dominio.com"
                     className="rounded-xl p-3 border" style={{ borderColor: "var(--accent)", background: "var(--bg)" }} />
            </div>
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium">Referencias (links)</label>
            <input value={refs} onChange={(e) => setRefs(e.target.value)} placeholder="Comparte URLs de imágenes o ideas"
                   className="rounded-xl p-3 border" style={{ borderColor: "var(--accent)", background: "var(--bg)" }} />
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium">Descripción del pedido</label>
            <textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={5} placeholder="Cuéntame el estilo, emociones, colores, referencias, tamaño…"
                      className="rounded-xl p-3 border" style={{ borderColor: "var(--accent)", background: "var(--bg)" }} />
          </div>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="text-sm opacity-70">El envío abrirá tu app de correo con el mensaje listo para {CONFIG.ARTIST_NAME}.</div>
            <a href={mailtoUrl} className="px-5 py-3 rounded-xl font-semibold shadow-md inline-flex items-center gap-2"
               style={{ background: "var(--primary)", color: "white" }}>
              <Mail size={18} /> Enviar pedido
            </a>
          </div>
        </form>
      </KawaiiCard>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contacto" className="mt-16 border-t" style={{ borderColor: "var(--accent)" }}>
      <div className="max-w-6xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-6 items-center">
        <div className="text-sm opacity-80">
          <div className="font-semibold">{CONFIG.ARTIST_NAME}</div>
          <div>© {new Date().getFullYear()} — Emotes con amor.</div>
        </div>
        <div className="flex md:justify-end gap-3">
          <a href={`mailto:${CONFIG.CONTACT_EMAIL}`} className="px-4 py-2 rounded-xl border inline-flex items-center gap-2"
             style={{ borderColor: "var(--accent)" }}>
            <Mail size={16} /> Email
          </a>
          <a href={CONFIG.SOCIALS.instagram} target="_blank" className="px-4 py-2 rounded-xl border inline-flex items-center gap-2"
             style={{ borderColor: "var(--accent)" }}>
            <Instagram size={16} /> Instagram
          </a>
          <a href={CONFIG.SOCIALS.twitter} target="_blank" className="px-4 py-2 rounded-xl border inline-flex items-center gap-2"
             style={{ borderColor: "var(--accent)" }}>
            <Twitter size={16} /> X/Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}

function ThemePanel({ vars, setVar, applyPreset, reset }: {
  vars: Record<string, string>;
  setVar: (name: string, value: string) => void;
  applyPreset: (v: Record<string, string>) => void;
  reset: () => void;
}) {
  const [open, setOpen] = useState(true);
  return (
    <div className="fixed right-4 bottom-4 z-40">
      {open ? (
        <KawaiiCard className="w-80 relative">
          <button onClick={() => setOpen(false)} className="absolute -top-2 -right-2 rounded-full p-1 shadow border" style={{ background: "var(--card)", borderColor: "var(--accent)" }}>
            <X size={16} />
          </button>
          <div className="flex items-center gap-2 mb-3">
            <Palette size={18} />
            <div className="font-semibold">Colores</div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {Object.entries(vars).map(([k, v]) => (
              <label key={k} className="flex items-center justify-between gap-2">
                <span>{k.replace("--", "")}</span>
                <input type="color" value={v} onChange={(e) => setVar(k, e.target.value)} className="h-8 w-14 rounded overflow-hidden cursor-pointer" />
              </label>
            ))}
          </div>
          <div className="mt-4 grid gap-2">
            <div className="text-xs opacity-70">Presets</div>
            <div className="grid grid-cols-2 gap-2">
              {PRESETS.map((p) => (
                <button key={p.name} onClick={() => applyPreset(p.vars)} className="rounded-xl p-2 border text-sm"
                        style={{ borderColor: "var(--accent)", background: p.vars["--card"], color: "var(--text)" }}>
                  {p.name}
                </button>
              ))}
            </div>
            <button onClick={reset} className="mt-2 px-3 py-2 rounded-xl inline-flex items-center gap-2 border text-sm"
                    style={{ borderColor: "var(--accent)" }}>
              <RefreshCw size={16} /> Restaurar
            </button>
          </div>
        </KawaiiCard>
      ) : (
        <button onClick={() => setOpen(true)} className="px-4 py-3 rounded-2xl shadow-md inline-flex items-center gap-2"
                style={{ background: "var(--secondary)" }}>
          <Palette size={18} /> Colores
        </button>
      )}
    </div>
  );
}

export default function EmoteOrdersKawaii() {
  const { vars, setVar, applyPreset, reset } = useThemeVars();

  // Aplicar variables CSS al root del componente
  const styleVars = useMemo(() => vars, [vars]);

  return (
    <main className="min-h-screen text-[var(--text)] bg-[var(--bg)]" style={styleVars as React.CSSProperties}>
      <HeaderBar />
      <Hero />
      <Gallery />
      <Services />
      <OrderForm />
      <Footer />
      <ThemePanel vars={vars} setVar={setVar} applyPreset={applyPreset} reset={reset} />

      {/* Estrellitas decorativas */}
      <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
        <div className="absolute top-10 left-6 text-2xl opacity-30">✦</div>
        <div className="absolute bottom-20 right-10 text-xl opacity-30">✧</div>
        <div className="absolute top-1/3 right-1/4 text-3xl opacity-20">♡</div>
      </div>
    </main>
  );
}

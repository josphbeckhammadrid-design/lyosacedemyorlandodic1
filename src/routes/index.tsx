import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import hero from "@/assets/hero-capilar.png.asset.json";
import antesDespues from "@/assets/antes-despues.webp.asset.json";
import retrato from "@/assets/cristina-retrato.webp.asset.json";
import presenta from "@/assets/cristina-presenta.webp.asset.json";
import tricologia from "@/assets/tricologia.webp.asset.json";
import alteraciones from "@/assets/alteraciones.webp.asset.json";
import analisis from "@/assets/analisis.webp.asset.json";
import quimica from "@/assets/quimica.webp.asset.json";
import equipo from "@/assets/equipo.webp.asset.json";
import protocolo from "@/assets/protocolo.webp.asset.json";
import scalp from "@/assets/scalp-detox.webp.asset.json";
import dia2 from "@/assets/dia2-lyos.png.asset.json";
import afro from "@/assets/alisado-afro.webp.asset.json";
import densificacion from "@/assets/densificacion.webp.asset.json";
import amino from "@/assets/aminocomplex.webp.asset.json";
import bioCertificacion from "@/assets/bioregeneracion-certificacion.png.asset.json";
import bioPractica from "@/assets/bioregeneracion-practica.png.asset.json";
import bioGrupo from "@/assets/bioregeneracion-grupo.png.asset.json";
import egresadas from "@/assets/egresadas.webp.asset.json";
import ref1 from "@/assets/ref-1.webp.asset.json";
import ref2 from "@/assets/ref-2.webp.asset.json";
import ref3 from "@/assets/ref-3.webp.asset.json";
import kit from "@/assets/kit.webp.asset.json";
import { bioregeneracionModulos, jornada, notaModelos, notaRefrigerio, promocionTresDias } from "@/lib/masterclass-jornada";
import { Gift, BadgePercent } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Master Class Capilar · Orlando, Florida · 1 al 3 de diciembre" },
      { name: "description", content: "Capacitación capilar presencial de 3 días con Cristina en Orlando, Florida: tricología, alisados, reparación intensiva y BIOREGENERACIÓN." },
      { property: "og:title", content: "Master Class Capilar · Orlando, Florida" },
      { property: "og:description", content: `1 al 3 de diciembre · Formación presencial en Orlando, Florida, con ${jornada.modelos.cantidad} modelos de práctica.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const WA = `https://wa.me/573135959808?text=${encodeURIComponent("Quiero más información sobre la capacitación en Estados Unidos, Orlando")}`;

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>;
}

function Counter({ to, prefix = "" }: { to: number; prefix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => { const p = Math.min(1, (t - start) / 1400); setN(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{prefix}{n}</span>;
}

function CTA({ children = "Reservar mi cupo", variant = "gold" }: { children?: ReactNode; variant?: "gold" | "outline" }) {
  return (
    <a href="#inscripcion" className={`inline-flex items-center justify-center rounded-full px-8 py-4 text-sm font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-0.5 ${variant === "gold" ? "bg-gold text-primary-foreground shadow-gold hover:brightness-110" : "border border-primary text-foreground hover:bg-primary/10"}`}>
      {children}
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">{children}</p>;
}

const pilares = [["Ciencia", "que explica"], ["Técnica", "que transforma"], ["Diagnóstico", "que guía"], ["Resultados", "que se ven"]];

function Pilares({ dark = false }: { dark?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {pilares.map(([a, b], i) => (
        <Reveal key={a} delay={i * 80}>
          <div className={`lift rounded-2xl p-5 text-center ${dark ? "glass-dark" : "glass"}`}>
            <p className="text-lg font-bold text-gold">{a}</p>
            <p className={`text-sm font-light ${dark ? "opacity-70" : "text-muted-foreground"}`}>{b}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

type Modulo = { n: number; t: string; img: string; intro?: string; items: string[]; tags?: string[] };

function Modulos({ data }: { data: Modulo[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="space-y-4">
      {data.map((m, i) => {
        const isOpen = open === i;
        return (
          <Reveal key={m.t}>
            <div className={`overflow-hidden rounded-3xl border bg-card shadow-soft transition-colors duration-300 ${isOpen ? "border-primary" : ""}`}>
              <button onClick={() => setOpen(isOpen ? -1 : i)} className="flex w-full items-center gap-4 p-5 text-left md:p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold font-bold text-primary-foreground">{m.n}</span>
                <span className="flex-1 text-base font-semibold md:text-xl">{m.t}</span>
                <span className={`text-2xl text-primary transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>+</span>
              </button>
              <div className={`grid transition-all duration-500 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="grid gap-6 px-5 pb-6 md:grid-cols-[2fr_3fr] md:px-6">
                    <img src={m.img} alt={m.t} loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
                    <div>
                      {m.intro && <p className="mb-4 font-light text-muted-foreground">{m.intro}</p>}
                      <ul className="space-y-2">
                        {m.items.map((x) => (
                          <li key={x} className="flex gap-3 text-sm"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />{x}</li>
                        ))}
                      </ul>
                      {m.tags && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {m.tags.map((t) => <span key={t} className="rounded-full border border-primary/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">{t}</span>)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}

const dia1: Modulo[] = [
  { n: 1, t: "Tricología aplicada", img: tricologia.url, items: ["Estructura del cabello y cuero cabelludo.", "Tipos de cabello y cuero cabelludo.", "Ciclo de crecimiento capilar.", "Estructura y características de la fibra capilar."] },
  { n: 2, t: "Alteraciones del cuero cabelludo y la fibra", img: alteraciones.url, items: ["Tipos de alopecias.", "Caspa, dermatitis seborreica y psoriasis.", "Alteraciones de descamación, oleosidad e inflamación.", "Alteraciones de la fibra capilar.", "Identificación de signos de alerta y criterios de remisión."] },
  { n: 3, t: "Análisis capilar profesional", img: analisis.url, items: ["Anamnesis: recopilación de antecedentes, hábitos y procesos capilares.", "Macroscopia: evaluación visual del cuero cabelludo y la fibra.", "Tricoscopia: observación del folículo, cuero cabelludo, densidad y calidad de la fibra.", "Manejo del capilógrafo y microcámara.", "Interpretación de imágenes y resultados.", "Inteligencia Artificial aplicada como herramienta de apoyo.", "Razonamiento clínico: integración de hallazgos para orientar cada caso."] },
  { n: 4, t: "Química cosmética y pH capilar", img: quimica.url, items: ["Interpretación de ingredientes y activos capilares.", "Escala de pH y su importancia.", "Acción de los productos sobre cuero cabelludo y fibra.", "Seguridad y compatibilidad cosmética.", "Procesos químicos y prevención del daño."] },
  { n: 5, t: "Aparatología y herramientas", img: equipo.url, items: ["Principales equipos utilizados en terapias capilares.", "Función, indicaciones y contraindicaciones.", "Uso correcto y seguro."] },
  { n: 6, t: "Personalización de protocolos capilares", img: protocolo.url, items: ["Cómo construir un protocolo a partir del análisis capilar.", "Geoterapia y fitoterapia.", "Arcillas, aceites vegetales y aceites esenciales.", "Selección de activos según las necesidades identificadas.", "Personalización de tratamientos.", "Recomendación de Home Care.", "Análisis y práctica con casos reales."], tags: ["Análisis: cuero cabelludo mixto · caída y oleosidad", "Objetivos: regular oleosidad · fortalecer el folículo · estimular el crecimiento", "Tratamiento: geoterapia · arcilla verde · aceite esencial de romero · Home Care"] },
  { n: 7, t: "Scalp Detox coreano", img: scalp.url, items: ["Aprende a realizar un protocolo de Scalp Detox Coreano.", "Preparación, higiene y evaluación previa del cuero cabelludo.", "Selección de productos y activos según las necesidades capilares.", "Aplicación del protocolo para cueros cabelludos grasos.", "Tratamiento cosmético de la descamación.", "Técnicas de exfoliación, limpieza profunda y equilibrio del cuero cabelludo.", "Indicaciones, contraindicaciones y cuidados posteriores.", "Recomendación de Home Care para mantener los resultados.", "Práctica guiada del protocolo completo."], tags: ["Limpieza profunda", "Exfoliación detox", "Nutrición y equilibrio", "Salud capilar"] },
];

const dia2Mods: Modulo[] = [
  { n: 1, t: "Alisado para cabellos afro y crespos", img: afro.url, intro: "Aprenderás a trabajar cabellos afro, crespos y de alta resistencia respetando las características particulares de su fibra.", items: ["Identificación del tipo de cabello y nivel de resistencia.", "Selección del alisado según las condiciones de la fibra.", "Aplicación correcta y distribución del producto.", "Manejo adecuado de temperatura y pasadas.", "Técnicas para conseguir un alisado uniforme, brillante y con movimiento, minimizando el riesgo de sobreprocesamiento y quiebre."] },
  { n: 2, t: "Densificación capilar", img: densificacion.url, intro: "Protocolo especialmente indicado para cabellos rubios, previamente alisados o con adelgazamiento marcado de medios a puntas. Aprenderás técnicas avanzadas enfocadas en evitar el adelgazamiento progresivo de la fibra, mejorar su resistencia y aportar mayor cuerpo a medios y puntas. El objetivo será fortalecer y acondicionar la fibra, buscando un cabello visualmente más uniforme, resistente, fuerte y radiante.", items: ["Evaluación del adelgazamiento y porosidad.", "Aplicación de densificantes para reforzar la estructura interna.", "Técnicas para aumentar el cuerpo y la resistencia de la fibra.", "Resultado: cabello más denso, uniforme y radiante."] },
  { n: 3, t: "Aminocomplex — reparación intensiva de puntas", img: amino.url, intro: "Protocolo reparador y rellenador intensivo dirigido especialmente a puntas debilitadas, porosas y con pérdida de masa. Aprenderás a trabajar mediante la combinación estratégica de componentes proteicos, lípidos y aminoácidos. Una técnica enfocada en mejorar la resistencia, el grosor cosmético y la apariencia de las zonas más comprometidas de la fibra, especialmente medios y puntas.", items: ["Diagnóstico de puntas debilitadas y porosas.", "Aplicación de complejo reparador multicomponente.", "Relleno y reconstrucción de la estructura interna.", "Aporte de fuerza, elasticidad y protección.", "Resultado: puntas con más cuerpo, resistencia y aspecto saludable."], tags: ["Proteínas", "Lípidos", "Aminoácidos"] },
];

const precios = [
  { tag: "Opción 1", dias: "2 días", title: "1 y 2 de diciembre", extra: "+ Kit de Restauración Capilar", price: 697 },
  { tag: "Opción 2", dias: "Día 3", title: "3er día", extra: "Sólo BIOREGENERACIÓN", price: 597 },
  { tag: "Opción 3", dias: "3 días", title: "Los 3 días full", extra: "1, 2 y 3 de diciembre", price: promocionTresDias.precioUSD, featured: true },
];

const beneficios = [
  ["📖", "Recibe documentos impresos", "Manuales y protocolos profesionales con contenido completo y detallado."],
  ["📱", "O digitales", "Acceso a materiales digitales exclusivos para estudiar y consultar cuando quieras."],
  ["🏅", "Certificado de formación profesional", "Recibe un certificado expedido por Lyos Academy que acredita la formación teórico-práctica realizada."],
  ["🌐", "Formación con estándares internacionales", "Metodologías de vanguardia • Práctica profesional • Experiencia que te diferencia."],
  ["🎓", "Aprende con expertos", "Formación 100% práctica con instructores especializados y acompañamiento personalizado."],
];

function Index() {
  return (
    <main className="overflow-x-hidden font-light">
      {/* NAV */}
      <header className="fixed inset-x-0 top-3 z-50 px-3">
        <nav className="glass mx-auto flex max-w-5xl items-center justify-between rounded-full px-5 py-3 shadow-soft">
          <span className="text-xs font-bold tracking-[0.3em]">LYOS <span className="text-gold">ACADEMY</span></span>
          <div className="hidden gap-6 text-xs font-semibold uppercase tracking-widest md:flex">
            <a href="#temario" className="hover:text-primary">Temario</a>
            <a href="#inversion" className="hover:text-primary">Inversión</a>
            <a href="#referencias" className="hover:text-primary">Referencias</a>
          </div>
          <a href="#inscripcion" className="rounded-full bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-foreground">Inscríbete</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative flex min-h-screen items-center">
        <img src={hero.url} alt="Cristina en su centro de diagnóstico y cuidado capilar" className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
        <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-6 pt-28 pb-16 md:grid-cols-[3fr_2fr] md:items-end">
          <Reveal>
            <span className="glass inline-flex rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em]">📅 1 al 3 de diciembre</span>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.4em] text-muted-foreground">Capacitación capilar</p>
            <h1 className="text-6xl font-bold leading-[0.95] md:text-8xl">Master<br /><span className="text-gold">Class</span></h1>
            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.3em]">Estados Unidos<span className="mt-2 block">Orlando Florida</span></p>
            <p className="mt-6 max-w-lg text-lg">3 días de formación presencial y de mucha práctica.<strong className="mt-2 block font-semibold">{notaModelos}</strong></p>
            <p className="mt-3 text-sm font-semibold text-muted-foreground">{notaRefrigerio}</p>
            <div className="mt-8 flex flex-wrap gap-3"><CTA /><CTA variant="outline">Ver temario</CTA></div>
          </Reveal>
          <Reveal delay={200} className="hidden md:block">
            <div className="glass lift ml-auto max-w-xs rounded-3xl p-3">
              <img src={antesDespues.url} alt="Antes y después de tratamiento capilar" className="rounded-2xl" />
              <p className="mt-2 text-center text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">Antes y después</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TEMARIO */}
      <section id="temario" className="bg-secondary px-6 py-24 text-secondary-foreground">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <Eyebrow>Temario</Eyebrow>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Lo que dominarás en 3 días</h2>
            <p className="mx-auto mt-4 max-w-2xl opacity-80">3 días de formación presencial y de mucha práctica.<strong className="mt-2 block font-semibold">{notaModelos}</strong></p>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {["Tricología capilar aplicada en la peluquería.", "Técnicas avanzadas en reparación intensiva.", "Protocolos, alisados tecnológicos.", "Análisis capilar con capilógrafo.", "Terapias capilares (personalización de protocolos), alisados tecnológicos."].map((t, i) => (
              <Reveal key={t} delay={i * 60}><div className="glass-dark lift h-full rounded-2xl p-6"><span className="text-gold font-bold">0{i + 1}</span><p className="mt-2">{t}</p></div></Reveal>
            ))}
            <Reveal delay={300}>
              <div className="lift h-full rounded-2xl bg-gold p-6 text-primary-foreground shadow-gold">
                <span className="text-xs font-bold uppercase tracking-[0.3em]">★ Tema destacado</span>
                <p className="mt-2 text-2xl font-bold">BIOREGENERACIÓN</p>
              </div>
            </Reveal>
          </div>
          <div className="mt-14 grid grid-cols-3 gap-4 text-center">
            {[[3, "Días de formación", ""], [jornada.modelos.cantidad, "Modelos de práctica", ""], [190, "Personas capacitadas", "+"]].map(([n, l, p]) => (
              <Reveal key={l as string}><p className="text-4xl font-bold text-gold md:text-6xl"><Counter to={n as number} prefix={p as string} /></p><p className="mt-1 text-xs uppercase tracking-widest opacity-70">{l}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* MENTORA */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2">
        <Reveal><img src={retrato.url} alt="Cristina, creadora de LYOS Professional" className="w-full rounded-[2rem] shadow-gold" /></Reveal>
        <Reveal delay={150}>
          <Eyebrow>Tu mentora</Eyebrow>
          <h2 className="mt-3 text-4xl font-bold">¿Por qué capacitarse con <span className="text-gold">Cristina</span>?</h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>En esta clase compartiré contigo las técnicas y conocimientos que he perfeccionado a lo largo de mi carrera, respaldados por años de estudio, formación internacional, pruebas de productos, viajes y experiencia práctica.</p>
            <p>Soy <strong className="font-semibold text-foreground">tricoterapeuta y especialista en salud capilar</strong>, con formación y certificaciones en Corea del Sur, Brasil y Tailandia. Además, soy creadora de <strong className="font-semibold text-foreground">LYOS Professional</strong> y embajadora de <strong className="font-semibold text-foreground">Natureza Cosméticos Brasil</strong>.</p>
            <p>A través de miles de estudios capilares y casos atendidos en Tina Belleza, he podido analizar diferentes condiciones del cuero cabelludo y la fibra capilar, crear protocolos personalizados y observar su evolución y resultados.</p>
            <p>Hoy quiero compartir contigo esa experiencia: casos reales, análisis capilares, protocolos, tecnologías y aprendizajes obtenidos en la práctica, para que no solo aprendas una técnica, sino que desarrolles criterio profesional y puedas ofrecer un cuidado capilar mucho más integral.</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">{["🇰🇷 Corea del Sur", "🇧🇷 Brasil", "🇹🇭 Tailandia"].map((c) => <span key={c} className="glass rounded-full px-4 py-2">{c}</span>)}</div>
          <p className="mt-8 text-xl font-semibold">¡Únete y lleva tus habilidades al siguiente nivel!</p>
          <div className="mt-6"><CTA /></div>
        </Reveal>
      </section>

      {/* DIA 1 */}
      <section className="bg-muted px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <Reveal className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <Eyebrow>Día 1 · 1 de diciembre</Eyebrow>
              <h2 className="mt-3 text-4xl font-bold md:text-5xl">Salud capilar y <span className="text-gold">terapias capilares</span></h2>
            </div>
            <img src={presenta.url} alt="Cristina presentando" className="w-full rounded-3xl shadow-soft" />
          </Reveal>
          <div className="my-10"><Pilares /></div>
          <Modulos data={dia1} />
        </div>
      </section>

      {/* DIA 2 */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <Reveal className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <Eyebrow>Día 2 · 2 de diciembre · Alisados</Eyebrow>
              <h2 className="mt-3 text-4xl font-bold md:text-5xl">Alisados y recuperación <span className="text-gold">avanzada de la fibra capilar</span></h2>
            </div>
            <img src={dia2.url} alt="Alisados y recuperación avanzada de la fibra capilar" className="w-full rounded-3xl shadow-soft" />
          </Reveal>
          <div className="my-10"><Pilares /></div>
          <Reveal className="mb-10"><img src={antesDespues.url} alt="Antes y después: alisado" className="mx-auto max-w-sm rounded-3xl shadow-gold" /></Reveal>
          <Modulos data={dia2Mods} />
          <div className="mt-10 text-center"><CTA /></div>
        </div>
      </section>

      {/* DIA 3 */}
      <section id="bioregeneracion" className="bg-secondary px-6 py-24 text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <Reveal>
            <Eyebrow>Día 3 · 3 de diciembre</Eyebrow>
            <h2 className="mt-3 break-words text-4xl font-bold text-gold md:text-5xl">BIOREGENERACIÓN<br /><span className="text-2xl text-secondary-foreground md:text-3xl">Capilar avanzada</span></h2>
            <p className="mt-6 opacity-80">Una jornada completa dedicada a la bioregeneración capilar, con práctica en modelos reales.</p>
            <p className="mt-6 font-semibold text-gold">{notaModelos}</p>
            <p className="mt-3 font-semibold">{notaRefrigerio}</p>
            <div className="mt-8"><CTA /></div>
          </Reveal>
          <div className="grid grid-cols-2 items-center gap-4">
            <img src={bioCertificacion.url} alt="Entrega de certificado en el catálogo de bioregeneración capilar" className="aspect-[3/4] w-full object-contain" />
            <img src={bioPractica.url} alt="Práctica capilar del catálogo de bioregeneración" className="aspect-[3/4] w-full object-contain" />
            <img src={bioGrupo.url} alt="Grupo de participantes del catálogo de bioregeneración capilar" className="col-span-2 mx-auto aspect-[450/389] w-full max-w-sm object-contain" />
          </div>
        </div>
        <div className="mx-auto mt-14 max-w-6xl"><Pilares dark /></div>
        <div className="mx-auto mt-14 grid max-w-6xl gap-x-12 gap-y-10 md:grid-cols-2">
          {bioregeneracionModulos.map((modulo) => (
            <Reveal key={modulo.n} className="border-t border-primary/40 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">Módulo {modulo.n}</p>
              <h3 className="mt-2 text-xl font-semibold">{modulo.titulo}</h3>
              <ul className="mt-5 space-y-3">
                {modulo.temas.map((tema) => (
                  <li key={tema} className="flex gap-3 text-sm"><span aria-hidden="true" className="text-gold">✓</span><span>{tema}</span></li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      {/* INVERSION */}
      <section id="inversion" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal className="text-center">
            <Eyebrow>Inversión</Eyebrow>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Tu futuro, tu mejor inversión</h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {precios.map((p, i) => (
              <Reveal key={p.tag} delay={i * 100}>
                <div className="glass lift relative flex h-full flex-col rounded-3xl border p-8 shadow-soft">
                  <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">{p.tag} · {p.dias}</span>
                  <h3 className="mt-4 text-2xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm opacity-80">{p.extra}</p>
                  {p.featured && (
                    <div className="mt-6 space-y-5 border-t border-primary/30 pt-5">
                      <div className="flex items-start gap-3">
                        <Gift aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <div>
                          <p className="text-sm font-semibold text-primary">Regalos incluidos</p>
                          <p className="mt-1 text-sm font-semibold">{promocionTresDias.regalo.nombre} GRATIS</p>
                          <ul className="mt-2 space-y-1 text-xs opacity-80">
                            {promocionTresDias.regalo.productos.map((producto) => <li key={producto}>✓ {producto}</li>)}
                          </ul>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <BadgePercent aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <p className="text-sm font-semibold">{promocionTresDias.descuento.porcentaje}% de descuento en {promocionTresDias.descuento.categoria}</p>
                      </div>
                    </div>
                  )}
                  <div className="mt-auto pt-8">
                    {p.featured && <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-primary">Precio full</p>}
                    <p className="text-4xl font-bold text-gold">${p.price.toLocaleString("en-US")} <span className="text-base">USD</span></p>
                    <a href="#inscripcion" className="mt-6 block rounded-full bg-gold py-3 text-center text-sm font-semibold uppercase tracking-widest text-primary-foreground transition hover:brightness-110">Reservar</a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="relative mt-12 bg-secondary px-8 py-10 text-secondary-foreground md:px-12">
            <span className="absolute -top-3 right-6 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase text-primary-foreground">Preventa</span>
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">{promocionTresDias.preventa.numero}ª preventa</p>
                <h3 className="mt-3 text-3xl font-bold">Primera preventa</h3>
                <p className="mt-2 text-sm opacity-80">Los 3 días · 1, 2 y 3 de diciembre</p>
                <p className="mt-5 text-4xl font-bold text-gold">${promocionTresDias.preventa.precioUSD.toLocaleString("en-US")} <span className="text-base">USD</span></p>
                <p className="mt-2 text-sm">Hasta el {promocionTresDias.preventa.limite.dia} de {new Intl.DateTimeFormat("es", { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2026, promocionTresDias.preventa.limite.mes - 1, 1)))}</p>
              </div>
              <div className="border-t border-primary/30 pt-6 md:border-t-0 md:border-l md:pl-8 md:pt-0">
                <p className="text-lg font-semibold">Separa el cupo con <span className="text-primary">${promocionTresDias.reservaUSD} USD</span></p>
                <p className="mt-3 text-sm opacity-80">Precio full: <span className="font-semibold">${promocionTresDias.precioUSD.toLocaleString("en-US")} USD</span></p>
                <a href="#inscripcion" className="mt-6 block rounded-full bg-gold px-6 py-3 text-center text-sm font-semibold uppercase tracking-widest text-primary-foreground transition hover:brightness-110">Reservar preventa</a>
              </div>
            </div>
          </div>
          <p className="mt-8 text-center font-semibold uppercase tracking-[0.3em] text-primary">✓ Cupos limitados</p>
          <Reveal className="mt-12"><img src={egresadas.url} alt="Egresadas de Lyos Academy con sus certificados" className="w-full rounded-[2rem] shadow-soft" /></Reveal>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="bg-muted px-6 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <Reveal><Eyebrow>Beneficios</Eyebrow><h2 className="mt-3 text-4xl font-bold md:text-5xl">Todo lo que te llevas</h2></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {beneficios.map(([ic, h, t], i) => (
              <Reveal key={h} delay={i * 70}>
                <div className="glass lift h-full rounded-3xl p-6">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-primary text-2xl">{ic}</div>
                  <h3 className="mt-4 text-sm font-semibold uppercase">{h}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{t}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14">
            <h3 className="text-2xl font-semibold">Formación con estándares internacionales</h3>
            <div className="mt-6 flex flex-wrap justify-center gap-3">{["Metodologías de vanguardia", "Práctica profesional", "Experiencia que te diferencia"].map((x) => <span key={x} className="glass rounded-full px-5 py-2 text-sm font-semibold">{x}</span>)}</div>
            <p className="mt-8 text-lg italic">Más conocimiento. Más técnica. Más resultados.</p>
            <p className="mt-1 font-bold uppercase tracking-[0.3em] text-gold">Tu futuro, tu mejor inversión.</p>
          </Reveal>
        </div>
      </section>

      {/* REFERENCIAS */}
      <section id="referencias" className="px-6 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <Reveal>
            <Eyebrow>Referencias</Eyebrow>
            <h2 className="mt-3 text-4xl font-bold md:text-5xl">Hemos capacitado a más de <span className="text-gold"><Counter to={190} /></span> personas</h2>
            <p className="mt-4 text-muted-foreground">¿Qué esperas en aprender con nosotros y llevar tu negocio a otro nivel?</p>
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[ref1, ref2, ref3].map((r, i) => <Reveal key={r.url} delay={i * 100}><img src={r.url} alt="Grupo de estudiantes certificados" loading="lazy" className="lift aspect-[4/5] w-full rounded-3xl object-cover" /></Reveal>)}
          </div>
        </div>
      </section>

      {/* KIT */}
      <section className="bg-secondary px-6 py-24 text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
          <Reveal><img src={kit.url} alt="Cristina con el Kit de Restauración Capilar LYOS" className="w-full rounded-[2rem] shadow-gold" /></Reveal>
          <Reveal delay={150}>
            <Eyebrow>LYOS Professional · Promoción limitada</Eyebrow>
            <h2 className="mt-3 text-4xl font-bold">Kit de Restauración Capilar</h2>
            <p className="mt-3 text-sm font-semibold uppercase tracking-widest text-gold">Reposición proteica • lipídica • booster molecular</p>
            <p className="mt-4 opacity-80">Sistema profesional basado en la biotecnología capilar, diseñado para reconstruir, reponer y restaurar la fibra capilar desde el interior, devolviendo elasticidad, brillo y vitalidad al cabello.</p>
            <ul className="mt-6 space-y-3">{["1 reposición lipídica", "1 reposición proteica", "1 reposición aminoácidos"].map((x) => <li key={x} className="glass-dark rounded-xl px-5 py-3">✦ {x}</li>)}</ul>
            <p className="mt-6 text-sm opacity-80">Incluido en la Opción 1 (1 y 2 de diciembre) y de regalo en la Opción 3 (los 3 días full).</p>
            <div className="mt-6"><CTA>Solicita tu kit hoy</CTA></div>
          </Reveal>
        </div>
      </section>

      <LeadForm />

      <footer className="border-t px-6 py-10 text-center text-xs text-muted-foreground">© LYOS Academy · Master Class Capilar · Orlando, Florida</footer>

      {/* WHATSAPP */}
      <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="¡Agenda tu valoración!" className="group" style={{ position: "fixed", bottom: 24, right: 24, zIndex: 9999 }}>
        <span className="pointer-events-none absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-secondary-foreground opacity-0 shadow-soft transition-opacity group-hover:opacity-100 md:opacity-100">¡Agenda tu valoración!</span>
        <span className="wa-pulse flex h-16 w-16 items-center justify-center rounded-full bg-whatsapp text-secondary-foreground shadow-soft transition-transform group-hover:scale-110">
          <svg viewBox="0 0 32 32" className="h-8 w-8" fill="currentColor" aria-hidden><path d="M16 3C9 3 3.3 8.7 3.3 15.7c0 2.2.6 4.4 1.7 6.3L3.2 29l7.2-1.9c1.8 1 3.9 1.5 5.9 1.5 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.3 1.1 1.1-4.2-.3-.4c-1.1-1.7-1.6-3.6-1.6-5.6C5.1 9.9 10 5.1 16 5.1S26.9 10 26.9 16 22 26.2 16 26.2zm6-8.1c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1.1-1 1.3-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z" /></svg>
        </span>
      </a>
    </main>
  );
}

const schema = z.object({
  nombre: z.string().trim().min(1, "Escribe tu nombre").max(100),
  apellido: z.string().trim().min(1, "Escribe tu apellido").max(100),
  telefono: z.string().trim().regex(/^[+\d\s()-]{7,30}$/, "Teléfono no válido"),
  email: z.string().trim().email("Correo no válido").max(255),
});
type Form = z.infer<typeof schema>;

function LeadForm() {
  const [v, setV] = useState<Form>({ nombre: "", apellido: "", telefono: "", email: "" });
  const [err, setErr] = useState<Partial<Record<keyof Form, string>>>({});
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = schema.safeParse(v);
    if (!r.success) {
      const f: Partial<Record<keyof Form, string>> = {};
      r.error.issues.forEach((i) => { f[i.path[0] as keyof Form] = i.message; });
      setErr(f);
      return;
    }
    setErr({});
    setState("sending");
    const { error } = await supabase.from("masterclass_inscripciones").insert(r.data);
    setState(error ? "error" : "ok");
  }

  const fields: [keyof Form, string, string][] = [["nombre", "Nombre", "text"], ["apellido", "Apellido", "text"], ["telefono", "Teléfono", "tel"], ["email", "Correo electrónico", "email"]];

  return (
    <section id="inscripcion" className="px-6 py-24">
      <Reveal className="glass mx-auto max-w-3xl rounded-[2rem] p-8 shadow-gold md:p-12">
        <div className="text-center">
          <Eyebrow>Inscripción</Eyebrow>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">Asegura tu cupo en la Master Class</h2>
          <p className="mt-3 text-muted-foreground">1 al 3 de diciembre · Estados Unidos · Florida · Orlando. Déjanos tus datos y te contactaremos para confirmar tu lugar.</p>
        </div>
        {state === "ok" ? (
          <div className="mt-10 rounded-2xl bg-gold p-8 text-center text-primary-foreground">
            <p className="text-3xl">✓</p>
            <p className="mt-2 text-xl font-bold">¡Gracias, {v.nombre}!</p>
            <p className="mt-1">Recibimos tus datos. Te contactaremos pronto.</p>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="mt-10 grid gap-5 md:grid-cols-2">
            {fields.map(([k, label, type]) => (
              <label key={k} className="block">
                <span className="text-xs font-semibold uppercase tracking-widest">{label} *</span>
                <input
                  type={type}
                  inputMode={type === "tel" ? "tel" : undefined}
                  value={v[k]}
                  maxLength={k === "email" ? 255 : 100}
                  onChange={(e) => setV({ ...v, [k]: e.target.value })}
                  className={`mt-2 w-full rounded-xl border bg-card px-4 py-3 font-normal outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/30 ${err[k] ? "border-destructive" : ""}`}
                />
                {err[k] && <span className="mt-1 block text-xs text-destructive">{err[k]}</span>}
              </label>
            ))}
            <button type="submit" disabled={state === "sending"} className="mt-2 rounded-full bg-gold py-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary-foreground shadow-gold transition hover:-translate-y-0.5 hover:brightness-110 disabled:opacity-60 md:col-span-2">
              {state === "sending" ? "Enviando..." : "Reservar mi cupo"}
            </button>
            {state === "error" && <p className="text-center text-sm text-destructive md:col-span-2">No pudimos enviar tus datos. Intenta de nuevo o escríbenos por WhatsApp.</p>}
            <p className="text-center text-xs text-muted-foreground md:col-span-2">Cupos limitados</p>
          </form>
        )}
      </Reveal>
    </section>
  );
}

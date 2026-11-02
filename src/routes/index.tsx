import { createFileRoute } from "@tanstack/react-router";
import antes from "@/assets/antes.jpg.asset.json";
import lab from "@/assets/lab.jpg.asset.json";
import grupo from "@/assets/grupo.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Master Class Capilar · Orlando, Florida · 1 al 3 de diciembre" },
      {
        name: "description",
        content:
          "Capacitación capilar presencial de 3 días en Orlando, Florida: tricología, alisados, reparación intensiva y BIOREGENERACIÓN.",
      },
      { property: "og:title", content: "Master Class Capilar · Orlando, Florida" },
      {
        property: "og:description",
        content: "1 al 3 de diciembre. Formación presencial con 4 modelos y mucha práctica.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const temario = [
  "Tricología capilar aplicada en la peluquería",
  "Técnicas avanzadas en reparación intensiva",
  "Protocolos, alisados tecnológicos",
  "Análisis capilar con capilógrafo",
  "Terapias capilares (personalización de protocolos)",
];

const dias = [
  {
    n: "Día 1",
    t: "Salud capilar y terapias capilares",
    bloques: [
      { h: "1. Tricología aplicada", i: ["Estructura del cabello y cuero cabelludo", "Tipos de cabello y cuero cabelludo", "Ciclo de crecimiento capilar", "Estructura y características de la fibra capilar"] },
      { h: "2. Alteraciones del cuero cabelludo y la fibra", i: ["Tipos de alopecias", "Caspa, dermatitis seborreica y psoriasis", "Alteraciones de descamación, oleosidad e inflamación", "Alteraciones de la fibra capilar", "Identificación de signos de alerta y criterios de remisión"] },
      { h: "3. Análisis capilar profesional", i: ["Anamnesis", "Macroscopia", "Tricoscopia", "Manejo del capilógrafo y microcámara", "Interpretación de imágenes y resultados", "Inteligencia Artificial como herramienta de apoyo", "Razonamiento clínico"] },
      { h: "4. Química cosmética y pH capilar", i: ["Interpretación de ingredientes y activos capilares", "Escala de pH y su importancia", "Acción de los productos sobre cuero cabelludo y fibra", "Seguridad y compatibilidad cosmética", "Procesos químicos y prevención del daño"] },
      { h: "5. Aparatología y herramientas", i: ["Principales equipos en terapias capilares", "Función, indicaciones y contraindicaciones", "Uso correcto y seguro"] },
      { h: "6. Personalización de protocolos capilares", i: ["Protocolo a partir del análisis capilar", "Geoterapia y fitoterapia", "Arcillas, aceites vegetales y esenciales", "Selección de activos", "Recomendación de Home Care", "Práctica con casos reales"] },
      { h: "7. Scalp Detox coreano", i: ["Preparación, higiene y evaluación previa", "Selección de productos y activos", "Protocolo para cueros cabelludos grasos", "Tratamiento cosmético de la descamación", "Exfoliación, limpieza profunda y equilibrio", "Indicaciones, contraindicaciones y cuidados", "Práctica guiada del protocolo completo"] },
    ],
  },
  {
    n: "Día 2",
    t: "Alisados y recuperación avanzada de la fibra",
    bloques: [
      { h: "1. Alisado para cabellos afro y crespos", i: ["Identificación del tipo de cabello y resistencia", "Selección del alisado según la fibra", "Aplicación y distribución del producto", "Manejo de temperatura y pasadas", "Alisado uniforme, brillante y con movimiento"] },
      { h: "2. Densificación capilar", i: ["Evaluación del adelgazamiento y porosidad", "Aplicación de densificantes", "Más cuerpo y resistencia de la fibra", "Resultado: cabello más denso, uniforme y radiante"] },
      { h: "3. Aminocomplex – reparación intensiva de puntas", i: ["Componentes proteicos, lípidos y aminoácidos", "Diagnóstico de puntas débiles y porosas", "Relleno y reconstrucción interna", "Fuerza, elasticidad y protección", "Puntas con más cuerpo y aspecto saludable"] },
    ],
  },
];

const precios = [
  { tag: "Opción 1", title: "1 y 2 de diciembre", extra: "+ Kit de restauración capilar", price: 697 },
  { tag: "Opción 2", title: "3er día", extra: "Sólo BIOREGENERACIÓN", price: 597 },
  { tag: "Opción 3", title: "Los 3 días full", extra: "1, 2 y 3 de diciembre", price: 1050, featured: true },
];

function Index() {
  return (
    <main className="overflow-hidden">
      {/* Portada */}
      <section className="relative mx-auto max-w-6xl px-6 pt-10 pb-16 text-center">
        <div className="mx-auto inline-block bg-gold px-8 py-4 font-display text-2xl font-bold tracking-wide text-secondary shadow-gold md:text-3xl">
          1 al 3 de diciembre
        </div>
        <img src={antes.url} alt="Antes y después" className="mx-auto mt-8 w-full max-w-md rounded-xl" />
        <p className="mt-8 font-display text-2xl tracking-[0.3em] md:text-4xl">
          CAPACITACIÓN <span className="text-gold">CAPILAR</span>
        </p>
        <h1 className="font-display text-7xl font-bold leading-none md:text-[9rem]">MASTER</h1>
        <h1 className="font-display text-7xl font-bold leading-none text-gold md:text-[9rem]">CLASS</h1>
        <img src={lab.url} alt="Cristina en su laboratorio capilar" className="mx-auto mt-6 w-full rounded-2xl" />
        <p className="mt-8 font-display text-3xl font-semibold text-gold md:text-5xl">
          Estados Unidos · Florida · Orlando
        </p>
      </section>

      {/* Temario */}
      <section className="bg-secondary px-6 py-16 text-secondary-foreground">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-6xl tracking-[0.25em]">TEMARIO</h2>
          <p className="mt-6 font-semibold uppercase">3 días de formación, presencial y de mucha práctica</p>
          <div className="mx-auto mt-6 inline-block rounded-full bg-gold px-6 py-3 font-bold uppercase text-secondary shadow-gold">
            Vamos a tener 4 modelos esos días
          </div>
          <ul className="mt-10 grid gap-3 text-left sm:grid-cols-2">
            {temario.map((t) => (
              <li key={t} className="rounded-lg border border-primary/40 px-4 py-3 uppercase text-sm">• {t}</li>
            ))}
            <li className="rounded-lg bg-gold px-4 py-3 text-sm font-bold uppercase text-secondary sm:col-span-2">
              ★ Tema destacado: BIOREGENERACIÓN
            </li>
          </ul>
        </div>
      </section>

      {/* Por qué */}
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-display text-5xl font-bold">¿Por qué capacitarse con <span className="text-gold">Cristina</span>?</h2>
          <div className="mt-6 space-y-4 text-muted-foreground">
            <p>En esta clase compartiré contigo las técnicas y conocimientos que he perfeccionado a lo largo de mi carrera, respaldados por años de estudio, formación internacional, pruebas de productos, viajes y experiencia práctica.</p>
            <p>Soy tricoterapeuta y especialista en salud capilar, con formación y certificaciones en Corea del Sur, Brasil y Tailandia. Además, soy creadora de LYOS Professional y embajadora de Natureza Cosméticos Brasil.</p>
            <p>A través de miles de estudios capilares y casos atendidos en Tina Belleza, he podido analizar diferentes condiciones del cuero cabelludo y la fibra capilar, crear protocolos personalizados y observar su evolución y resultados.</p>
          </div>
          <p className="mt-6 font-display text-2xl font-bold">¡Únete y lleva tus habilidades al siguiente nivel!</p>
        </div>
        <img src={grupo.url} alt="Alumnas certificadas" className="w-full rounded-full border-4 border-primary shadow-gold" />
      </section>

      {/* Días */}
      <section className="bg-muted px-6 py-20">
        <div className="mx-auto max-w-6xl space-y-16">
          {dias.map((d) => (
            <div key={d.n}>
              <p className="font-display text-3xl text-gold font-bold">{d.n}</p>
              <h3 className="font-display text-4xl font-bold md:text-5xl">{d.t}</h3>
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {d.bloques.map((b) => (
                  <div key={b.h} className="rounded-2xl border bg-card p-6">
                    <h4 className="font-bold uppercase text-sm">{b.h}</h4>
                    <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                      {b.i.map((x) => <li key={x}>• {x}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="rounded-3xl bg-secondary p-10 text-secondary-foreground shadow-gold">
            <p className="font-display text-3xl font-bold text-gold">Día 3</p>
            <h3 className="font-display text-5xl font-bold md:text-6xl">BIOREGENERACIÓN</h3>
            <p className="mt-4 max-w-2xl opacity-80">
              Jornada dedicada por completo a la bioregeneración capilar: protocolos para recuperar la salud del cuero cabelludo y la fibra, con práctica en modelos reales.
            </p>
          </div>
        </div>
      </section>

      {/* Inversión */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="font-display text-6xl font-bold">INVERSIÓN</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {precios.map((p) => (
            <div key={p.tag} className={`flex flex-col rounded-3xl border p-8 ${p.featured ? "bg-secondary text-secondary-foreground shadow-gold" : "bg-card"}`}>
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-primary">{p.tag}</span>
              <h3 className="mt-4 font-display text-3xl font-bold">{p.title}</h3>
              <p className="mt-2 text-sm opacity-80">{p.extra}</p>
              <div className="mt-auto pt-8">
                <div className="rounded-xl bg-gold px-4 py-4 font-display text-4xl font-bold text-secondary">
                  ${p.price.toLocaleString("en-US")} USD
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-8 font-display text-2xl text-gold font-bold">✓ CUPOS LIMITADOS</p>
      </section>

      {/* Beneficios */}
      <section className="bg-muted px-6 py-20">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="font-display text-5xl font-bold">BENEFICIOS</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["Documentos impresos", "Manuales y protocolos profesionales con contenido completo y detallado."],
              ["O digitales", "Acceso a materiales digitales exclusivos para estudiar y consultar cuando quieras."],
              ["Certificado profesional", "Certificado expedido por Lyos Academy que acredita la formación teórico-práctica."],
              ["Estándares internacionales", "Metodologías de vanguardia • Práctica profesional • Experiencia que te diferencia."],
              ["Aprende con expertos", "Formación 100% práctica con acompañamiento personalizado."],
            ].map(([h, t]) => (
              <div key={h} className="rounded-2xl bg-card p-6">
                <h4 className="font-bold uppercase">{h}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{t}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 font-display text-2xl italic">Más conocimiento. Más técnica. Más resultados.</p>
          <p className="font-display text-xl font-bold text-gold">TU FUTURO, TU MEJOR INVERSIÓN.</p>
        </div>
      </section>

      {/* Kit */}
      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary">LYOS Professional</p>
        <h2 className="mt-2 font-display text-5xl font-bold">Kit de Restauración Capilar</h2>
        <p className="mt-4 text-muted-foreground">Reposición proteica • lipídica • booster molecular. Sistema profesional basado en biotecnología capilar.</p>
        <ul className="mt-6 space-y-1 font-semibold">
          <li>1 reposición lipídica</li>
          <li>1 reposición proteica</li>
          <li>1 reposición aminoácidos</li>
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">Incluido en la Opción 1.</p>
        <p className="mt-12 text-sm text-muted-foreground">Hemos capacitado a más de 190 personas. ¿Qué esperas para llevar tu negocio a otro nivel?</p>
      </section>
    </main>
  );
}

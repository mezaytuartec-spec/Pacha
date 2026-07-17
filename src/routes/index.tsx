import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import hero from "@/assets/hero.jpg";
import plateRisotto from "@/assets/plate-risotto.jpg";
import plateBife from "@/assets/plate-bife.jpg";
import plateChocolate from "@/assets/plate-chocolate.jpg";
import interior from "@/assets/interior.jpg";
import chef from "@/assets/chef.jpg";
import vineyard from "@/assets/vineyard.jpg";

export const Route = createFileRoute("/")({
  component: Home,
});

const RESERVA_URL = "https://pacha.meitre.com/";

const NAV = [
  { href: "#menu", label: "Menú" },
  { href: "#lugar", label: "El Lugar" },
  { href: "#chef", label: "Chef" },
  { href: "#resenas", label: "Reseñas" },
  { href: "#reservas", label: "Reservas" },
];

function useReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (reduced) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
          scrolled ? "bg-cream/95 backdrop-blur-sm border-b border-line" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 md:px-10 md:py-5">
          <a
            href="#top"
            className={`text-2xl md:text-3xl tracking-tight ${
              scrolled ? "text-ink" : "text-cream"
            }`}
            style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}
          >
            PACHA
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className={`link-underline text-[0.72rem] uppercase tracking-[0.22em] ${
                  scrolled ? "text-ink" : "text-cream"
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={RESERVA_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-wine hidden md:inline-flex"
              style={{ minHeight: 42, padding: "0.65rem 1.2rem", fontSize: "0.68rem" }}
            >
              Reservar
            </a>
            <button
              aria-label="Abrir menú"
              onClick={() => setOpen(true)}
              className={`lg:hidden flex h-11 w-11 flex-col items-center justify-center gap-1.5 ${
                scrolled ? "text-ink" : "text-cream"
              }`}
            >
              <span className="block h-px w-6 bg-current" />
              <span className="block h-px w-6 bg-current" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-50 bg-cream transition-opacity duration-400 lg:hidden ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-4">
          <span className="text-2xl text-ink" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}>PACHA</span>
          <button
            aria-label="Cerrar menú"
            onClick={() => setOpen(false)}
            className="flex h-11 w-11 items-center justify-center text-ink"
          >
            <span className="text-2xl">×</span>
          </button>
        </div>
        <nav className="flex flex-col items-center gap-8 pt-16">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className="font-display text-3xl text-ink"
            >
              {n.label}
            </a>
          ))}
          <a
            href={RESERVA_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpen(false)}
            className="btn-wine mt-6"
          >
            Reservar mesa
          </a>
        </nav>
      </div>
    </>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <img
        src={hero}
        alt="Copa de Malbec sobre mesa de madera con los cerros de Cafayate al atardecer"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {/* localized gradient behind text, not blanketing image */}
      <div
        className="absolute inset-x-0 bottom-0 h-[80%]"
        style={{
          background:
            "linear-gradient(to top, rgba(20,12,10,0.72) 0%, rgba(20,12,10,0.35) 40%, rgba(20,12,10,0) 80%)",
        }}
      />
      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-5 pb-16 pt-32 md:px-12 md:pb-20 lg:px-20 lg:pb-24">
        <div className="max-w-3xl">
          <p className="eyebrow text-earth-soft">Cafayate · Valles Calchaquíes</p>
          <h1
            className="mt-5 text-cream font-display leading-[1.02]"
            style={{ fontSize: "clamp(2.6rem, 6.2vw, 5.2rem)", fontWeight: 300 }}
          >
            Cocina de autor en el corazón de los{" "}
            <span style={{ fontStyle: "italic" }}>Valles Calchaquíes</span>
          </h1>
          <p
            className="mt-6 max-w-xl text-cream/85"
            style={{ fontSize: "clamp(1rem, 1.15vw, 1.15rem)", lineHeight: 1.6 }}
          >
            Una experiencia de fine dining en pleno centro de Cafayate, con producto
            de altura y los grandes vinos de la ruta del vino de Salta.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={RESERVA_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-wine"
            >
              Reservar mesa
            </a>
            <a href="#menu" className="btn-outline">
              Ver menú
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Concepto() {
  const items = [
    {
      n: "01",
      t: "Producto de los Valles",
      d: "Ingredientes locales y vinos de altura, en una carta que cambia con la estación.",
    },
    {
      n: "02",
      t: "Martes a sábado",
      d: "Cena desde las 19:00. Turnos disponibles para reserva online.",
    },
    {
      n: "03",
      t: "Ambiente cercano",
      d: "Un espacio relajado y cuidado, accesible para todos.",
    },
  ];
  return (
    <section className="relative bg-cream px-5 py-24 md:px-10 md:py-32 lg:py-40">
      <div className="mx-auto max-w-3xl text-center reveal">
        <p className="eyebrow">Nuestra filosofía</p>
        <h2
          className="mt-5 font-display leading-[1.1]"
          style={{ fontSize: "clamp(1.9rem, 3.6vw, 3rem)", fontWeight: 300 }}
        >
          Cocinamos el paisaje que nos rodea: el sol, la altura, la tierra roja y las
          uvas que definen a Cafayate.
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-ink-soft" style={{ lineHeight: 1.75 }}>
          En Pacha trabajamos con productores de los Valles Calchaquíes para llevar a la
          mesa una cocina contemporánea de raíz salteña. Cada plato es un pequeño
          homenaje al lugar, servido con los grandes vinos de la región y un servicio
          cercano, sin protocolo.
        </p>
      </div>

      <div className="mx-auto mt-20 grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-3 md:gap-16">
        {items.map((it) => (
          <div key={it.n} className="reveal">
            <p className="font-display text-earth" style={{ fontSize: "1.25rem" }}>
              {it.n}
            </p>
            <div className="mt-4 hairline" />
            <h3 className="mt-6 font-display text-2xl leading-tight">{it.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{it.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

type Dish = { name: string; desc: string };
type Category = { title: string; dishes: Dish[]; image?: string; imageAlt?: string; imageSide?: "left" | "right"; placeholder?: string };


const MENU: Category[] = [
  {
    title: "Entradas",
    dishes: [
      {
        name: "Empanada de cabrito confitado",
        desc: "Masa fina hecha en casa, cabrito de la zona cocido a baja temperatura y un toque de ají amarillo.",
      },
      {
        name: "Tartar de trucha de altura",
        desc: "Trucha curada, cítricos del valle, palta y crocante de quinoa tostada.",
      },
      {
        name: "Humita cremosa de choclo criollo",
        desc: "Choclo asado a la parrilla, queso de cabra local y hierbas frescas del huerto.",
      },
    ],
  },
  {
    title: "Principales",
    image: plateBife,
    imageAlt: "Ojo de bife grillado con vegetales de estación",
    imageSide: "right",
    placeholder: "(imagen de ojo de bife grillado)",
    dishes: [
      {
        name: "Ojo de bife grillado",
        desc: "Carne argentina a la parrilla, chimichurri de hierbas serranas y guarnición de raíces asadas.",
      },
      {
        name: "Cordero de altura cocido siete horas",
        desc: "Paleta braseada con vino Malbec, puré ahumado de zapallo y jugo reducido.",
      },
      {
        name: "Trucha de los ríos calchaquíes",
        desc: "Filete dorado a la manteca, emulsión de limón sutano y verduras de estación al carbón.",
      },
    ],
  },

  {
    title: "Vegetarianos",
    image: plateRisotto,
    imageAlt: "Risotto cremoso con vegetales de estación",
    imageSide: "left",
    placeholder: "(imagen de risotto de vegetales de estación)",
    dishes: [
      {
        name: "Risotto cremoso de estación",
        desc: "Arroz carnaroli, caldo de vegetales asados, hongos de altura y queso curado de Amaicha.",
      },
      {
        name: "Ravioles de ricotta y hierbas",
        desc: "Pasta fresca hecha a mano, ricotta artesanal, hierbas del huerto y salsa de tomates asados al horno.",
      },
      {
        name: "Zapallo anco a la brasa",
        desc: "Zapallo asado entero, semillas tostadas, yogur de cabra y aceite de albahaca.",
      },
    ],
  },

  {
    title: "Postres",
    image: plateChocolate,
    imageAlt: "Volcán de chocolate con corazón fundente",
    imageSide: "right",
    placeholder: "(imagen de volcán de chocolate)",
    dishes: [
      {
        name: "Volcán de chocolate",
        desc: "Bizcocho tibio con corazón fundente de chocolate semiamargo y helado artesanal de vainilla.",
      },
      {
        name: "Cheesecake de mandarina",
        desc: "Base crocante, crema suave de queso y confitura de mandarinas y cítricos de la región.",
      },
      {
        name: "Postre de Torrontés y damasco",
        desc: "Sabayón de Torrontés, damascos asados de temporada y crumble de almendras tostadas.",
      },
    ],
  },

  {
    title: "Vinos & Bebidas",
    dishes: [
      {
        name: "Torrontés de altura",
        desc: "Selección de bodegas de los Valles Calchaquíes. Blanco aromático, ideal para la entrada.",
      },
      {
        name: "Malbec de finca",
        desc: "Malbecs de altura, expresivos y de gran cuerpo, elegidos por copa o botella.",
      },
      {
        name: "Vino de la casa",
        desc: "Nuestra selección semanal en tinto y blanco, servida por copa.",
      },
      {
        name: "Cocktails de autor",
        desc: "Coctelería inspirada en frutas, hierbas y destilados del Norte argentino.",
      },
    ],
  },
];

function MenuSection() {
  return (
    <section id="menu" className="bg-cream px-5 py-24 md:px-10 md:py-32 lg:py-40">
      <div className="mx-auto max-w-3xl text-center reveal">
        <p className="eyebrow">La carta</p>
        <h2
          className="mt-5 font-display leading-[1.05]"
          style={{ fontSize: "clamp(2.2rem, 4.6vw, 3.6rem)", fontWeight: 300 }}
        >
          Una carta viva, escrita por la <span style={{ fontStyle: "italic" }}>estación</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-ink-soft" style={{ lineHeight: 1.7 }}>
          Los platos cambian según lo que ofrece el valle y la inspiración del chef.
          Esta es una selección representativa de la temporada actual.
        </p>
      </div>

      <div className="mx-auto mt-24 max-w-5xl space-y-24 md:space-y-32">
        {MENU.map((cat) => (
          <MenuCategory key={cat.title} category={cat} />
        ))}
      </div>
    </section>
  );
}

function MenuCategory({ category }: { category: Category }) {
  const hasImage = Boolean(category.image);
  const imgLeft = category.imageSide === "left";
  return (
    <div className="reveal">
      <div className="mb-12 flex items-baseline gap-6">
        <h3
          className="font-display uppercase tracking-[0.22em]"
          style={{ fontSize: "0.85rem", letterSpacing: "0.32em", fontFamily: "var(--font-sans)", fontWeight: 500, color: "var(--wine)" }}
        >
          {category.title}
        </h3>
        <div className="hairline flex-1" />
      </div>

      <div
        className={`grid gap-14 ${
          hasImage ? "md:grid-cols-[1fr_1fr] md:gap-20 items-center" : ""
        }`}
      >
        {hasImage && imgLeft && (
          <figure className="overflow-hidden">
            <MenuImage placeholder={category.placeholder!} alt={category.imageAlt} />
          </figure>
        )}


        <ul className="space-y-10">
          {category.dishes.map((d) => (
            <li key={d.name}>
              <h4 className="font-display text-2xl md:text-[1.7rem] leading-tight">
                {d.name}
              </h4>
              <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-ink-soft">
                {d.desc}
              </p>
            </li>
          ))}
        </ul>

        {hasImage && !imgLeft && (
          <figure className="overflow-hidden md:order-last">
            <MenuImage placeholder={category.placeholder!} alt={category.imageAlt} />
          </figure>
        )}

      </div>
    </div>
  );
}

function MenuImage({ placeholder, alt }: { placeholder: string; alt?: string }) {
  return (
    <div
      className="flex h-[380px] w-full items-center justify-center bg-cream-deep px-6 text-center text-sm text-ink-soft transition-transform duration-[900ms] ease-out hover:scale-[1.03] md:h-[520px]"
      aria-label={placeholder ?? alt}
    >
      {placeholder}
    </div>
  );
}

function Lugar() {

  return (
    <section id="lugar" className="relative">
      <div className="relative h-[70svh] min-h-[420px] w-full overflow-hidden">
        <img
          src={interior}
          alt="Salón interior de Pacha con velas, adobe y mesas vestidas"
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="bg-cream px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-[1fr_1.4fr] md:gap-24">
          <div className="reveal">
            <p className="eyebrow">El lugar</p>
            <h2
              className="mt-5 font-display leading-[1.1]"
              style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.8rem)", fontWeight: 300 }}
            >
              A media cuadra de la plaza, con alma de finca calchaquí.
            </h2>
          </div>
          <div className="reveal space-y-6 text-ink-soft" style={{ lineHeight: 1.8 }}>
            <p>
              Nuestro salón conserva paredes de adobe, vigas de algarrobo y una luz
              cálida que invita a quedarse. Afuera, el patio se abre con hierbas del
              huerto y una vista sencilla de los cerros al atardecer.
            </p>
            <p>
              La mesa se viste con vajilla artesanal, copas para vinos de altura y un
              servicio pensado para que la cena sea, sobre todo, una conversación sin
              apuro.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Chef() {
  return (
    <section id="chef" className="bg-cream-deep px-5 py-24 md:px-10 md:py-32 lg:py-40">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.9fr_1.1fr] md:gap-20 items-center">
        <figure className="reveal overflow-hidden">
          <div
            className="flex h-[520px] w-full items-center justify-center bg-cream px-6 text-center text-sm text-ink-soft md:h-[640px]"
            aria-label="Foto de Tomás cocinando"
          >
            (foto de Tomás cocinando)
          </div>

        </figure>

        <div className="reveal">
          <p className="eyebrow">Nuestro chef</p>
          <h2
            className="mt-5 font-display leading-[1.05]"
            style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 300 }}
          >
            Tomás Casado
          </h2>
          <div className="mt-8 space-y-5 text-ink-soft" style={{ lineHeight: 1.8 }}>
            <p>
              Formado entre cocinas de Buenos Aires y Europa, Tomás volvió al Norte
              para construir un menú que respete la tradición salteña sin quedarse
              quieto en ella.
            </p>
            <p>
              Su cocina es una conversación entre técnica contemporánea y los
              ingredientes que dan los Valles: cabrito, quinoa, ajíes de altura,
              hierbas serranas y las uvas que hacen de esta zona algo único.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const REVIEWS = [
  {
    text: "Uno de esos lugares donde la cocina, el vino y el servicio están al mismo nivel. Salimos con la sensación de haber vivido algo especial.",
    author: "Lucía M.",
    context: "Buenos Aires · vía Google",
  },
  {
    text: "El ojo de bife estaba perfecto y el maridaje con Malbec local, notable. Volvería a Cafayate solo por esta cena.",
    author: "Andrés R.",
    context: "Córdoba · vía Tripadvisor",
  },
  {
    text: "Ambiente cálido, atención impecable y platos que cuentan la historia del valle. El volcán de chocolate es imperdible.",
    author: "Sofía & Martín",
    context: "Rosario · vía Google",
  },
];

function Resenas() {
  return (
    <section id="resenas" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img src={vineyard} alt="" loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: "rgba(43, 18, 30, 0.78)" }} />
      </div>
      <div className="relative px-5 py-28 md:px-10 md:py-36 lg:py-44">
        <div className="mx-auto max-w-3xl text-center reveal">
          <p className="eyebrow" style={{ color: "var(--earth-soft)" }}>
            Nos cuentan
          </p>
          <h2
            className="mt-5 font-display leading-[1.1] text-cream"
            style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)", fontWeight: 300 }}
          >
            <span className="font-display italic" style={{ fontSize: "1.4em" }}>
              4,5 / 5
            </span>
            <br />
            <span className="text-cream/80">
              en Google y Tripadvisor · más de 1.000 opiniones
            </span>
          </h2>
        </div>

        <div className="mx-auto mt-24 grid max-w-6xl gap-16 md:grid-cols-3 md:gap-10">
          {REVIEWS.map((r) => (
            <figure key={r.author} className="reveal text-center md:text-left">
              <blockquote
                className="font-display text-cream leading-[1.35]"
                style={{ fontSize: "clamp(1.1rem, 1.4vw, 1.35rem)", fontStyle: "italic", fontWeight: 300 }}
              >
                “{r.text}”
              </blockquote>
              <figcaption className="mt-6 text-[0.72rem] uppercase tracking-[0.22em] text-earth-soft">
                {r.author}
                <span className="mx-2 text-cream/40">—</span>
                <span className="text-cream/60">{r.context}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reservas() {
  return (
    <section id="reservas" className="bg-cream px-5 py-24 md:px-10 md:py-32 lg:py-40">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl reveal">
          <p className="eyebrow">Reservas y visita</p>
          <h2
            className="mt-5 font-display leading-[1.05]"
            style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.4rem)", fontWeight: 300 }}
          >
            Los esperamos en el corazón de Cafayate.
          </h2>
        </div>

        <div className="mt-16 grid gap-14 md:grid-cols-[1fr_1.2fr] md:gap-20">
          <div className="reveal space-y-10">
            <InfoBlock label="Dirección">
              Av. Gral. Güemes Sur 143
              <br />
              Cafayate, Salta · Argentina
              <br />
              <span className="text-sm text-ink-soft">A media cuadra de la plaza principal.</span>
            </InfoBlock>
            <InfoBlock label="Horarios">
              Martes a sábado
              <br />
              19:00 · 20:00 · 21:30
              <br />
              <span className="text-sm text-ink-soft">Domingo y lunes cerrado.</span>
            </InfoBlock>
            <InfoBlock label="Contacto">
              <a href="tel:+543868412206" className="link-underline">
                +54 3868 41-2206
              </a>
            </InfoBlock>
            <InfoBlock label="Precio por persona">
              <span className="text-base text-ink-soft">
                40.000 – 80.000 ARS (sin bebidas)
              </span>
            </InfoBlock>

            <div className="pt-4">
              <a
                href={RESERVA_URL}
                target="_blank"
                rel="noreferrer"
                className="btn-wine w-full sm:w-auto"
              >
                Reservar mesa online
              </a>
            </div>
          </div>

          <div className="reveal">
            <div className="aspect-[4/5] w-full overflow-hidden md:aspect-[4/4.4]">
              <iframe
                title="Ubicación de Pacha en Cafayate"
                src="https://www.google.com/maps?q=Av.%20Gral.%20G%C3%BCemes%20Sur%20143%2C%20Cafayate%2C%20Salta%2C%20Argentina&output=embed"
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, display: "block", filter: "grayscale(0.15) contrast(0.95)" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoBlock({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="eyebrow">{label}</p>
      <div className="mt-3 hairline" style={{ maxWidth: 60 }} />
      <p className="mt-4 font-display text-xl leading-relaxed md:text-2xl">{children}</p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-wine-deep px-5 py-16 text-cream md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl italic">Pacha</p>
            <p className="mt-4 max-w-sm text-sm text-cream/70" style={{ lineHeight: 1.7 }}>
              Cocina de autor en Cafayate. Producto de los Valles Calchaquíes, grandes
              vinos y una mesa cercana.
            </p>
          </div>
          <div>
            <p className="eyebrow" style={{ color: "var(--earth-soft)" }}>Visitá</p>
            <div className="mt-4 hairline" style={{ background: "rgba(247,243,238,0.18)", maxWidth: 60 }} />
            <p className="mt-4 text-sm leading-relaxed text-cream/85">
              Av. Gral. Güemes Sur 143
              <br />
              Cafayate, Salta
              <br />
              +54 3868 41-2206
            </p>
          </div>
          <div>
            <p className="eyebrow" style={{ color: "var(--earth-soft)" }}>Seguinos</p>
            <div className="mt-4 hairline" style={{ background: "rgba(247,243,238,0.18)", maxWidth: 60 }} />
            <ul className="mt-4 space-y-2 text-sm text-cream/85">
              <li><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="link-underline">Instagram</a></li>
              <li><a href={RESERVA_URL} target="_blank" rel="noreferrer" className="link-underline">Reservar en Meitre</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-14 hairline" style={{ background: "rgba(247,243,238,0.15)" }} />
        <div className="mt-6 flex flex-col justify-between gap-2 text-xs text-cream/55 sm:flex-row">
          <p>© {new Date().getFullYear()} Pacha Cocina de Autor. Todos los derechos reservados.</p>
          <p>Cafayate · Valles Calchaquíes · Argentina</p>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  useReveal();
  return (
    <main className="bg-cream text-ink">
      <Header />
      <Hero />
      <Concepto />
      <MenuSection />
      <Lugar />
      <Chef />
      <Resenas />
      <Reservas />
      <Footer />
    </main>
  );
}

// ── Casos de estudio (ES / EN) ───────────────────────────────────────
//
// Contenido estático y versionado en el repo (no en Mongo) para que se
// renderice en el servidor, no dependa de la base y cada caso tenga su URL.
// Para editar textos, métricas o imágenes: solo este archivo.

import type { Lang } from "./i18n";

export type Metric = { value: string; label: string };
export type Block = { title: string; body?: string[]; points?: string[] };
export type Shot = { src: string; caption: string; phone?: boolean };
export type Partner = { name: string; logo: string };
export type Video = { src: string; poster: string; caption: string };

export type CaseStudy = {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  summary: string;
  year: string;
  status: string;
  role: string;
  award?: { title: string; detail: string };
  highlights: string[];
  stack: string[];
  metrics: Metric[];
  cover: string;
  sections: Block[];
  gallery: Shot[];
  partners?: { title: string; list: Partner[] };
  showcase?: "tgo";
  video?: Video;
  liveUrl?: string;
  repoUrl?: string;
};

// ── Datos compartidos entre idiomas ──
const PARTNERS: Partner[] = [
  { name: "Pizza Crash", logo: "https://res.cloudinary.com/dt6iu9m9f/image/upload/f_auto,q_auto,w_240/v1786553835/takeasygo/pizza-crash/w3iqovmvzkxdhofdjbch.png" },
  { name: "Parrilla Compadres", logo: "https://res.cloudinary.com/dt6iu9m9f/image/upload/f_auto,q_auto,w_240/v1771737217/log_qe3u6a.png" },
  { name: "Keke&Larry", logo: "https://res.cloudinary.com/dt6iu9m9f/image/upload/f_auto,q_auto,w_240/v1779499780/takeasygo/kekelarry/dyxu6loezfulf3sudzq2.png" },
  { name: "Bryant Cafe", logo: "https://res.cloudinary.com/dt6iu9m9f/image/upload/f_auto,q_auto,w_240/v1780510318/takeasygo/bryant-coffee/jygjecmkid3cnbjbnlv7.png" },
  { name: "Sazón del Perú", logo: "https://res.cloudinary.com/dt6iu9m9f/image/upload/f_auto,q_auto,w_240/v1781406329/takeasygo/sazon-del-per/d7ogrmzcrpm08tmr55p2.png" },
  { name: "Los Muchachos de Punto y Banca", logo: "https://res.cloudinary.com/dt6iu9m9f/image/upload/f_auto,q_auto,w_240/v1785255722/takeasygo/losmuchachosdepuntoybanca/at0oxv1kspsnoj0nkhu8.png" },
  { name: "Chopis Burgers", logo: "https://res.cloudinary.com/dt6iu9m9f/image/upload/f_auto,q_auto,w_240/v1785540663/takeasygo/chopisburger/iockxpkwcupfwvvh3rtv.png" },
];

const TKG = {
  slug: "takeasygo",
  index: "01",
  name: "TakeasyGO",
  year: "2026",
  stack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Redis", "Tailwind CSS", "GSAP", "AWS"],
  cover: "https://res.cloudinary.com/dt6iu9m9f/image/upload/v1774644115/ssss_o9mac0.png",
  liveUrl: "https://takeasygo.com/",
  repoUrl: "https://github.com/Gonzalojpweb/takeasygo",
  img: {
    comanda: "https://res.cloudinary.com/nzuitz9u/image/upload/v1789145371/comanda.png",
    admin1: "https://res.cloudinary.com/nzuitz9u/image/upload/v1789145371/admin1.jpg",
    comandas2: "https://res.cloudinary.com/nzuitz9u/image/upload/v1789145371/comansas2.png",
    admin2: "https://res.cloudinary.com/nzuitz9u/image/upload/v1789145371/admin2.png",
  },
};

const TGO = {
  slug: "tgo",
  index: "02",
  name: "Tgo",
  year: "2026",
  stack: ["React", "Next.js", "TypeScript", "PWA", "Node.js", "MongoDB"],
  cover: "/work/tgo/tgo-hero.png",
  liveUrl: "https://www.takeasygo.com/tgo",
  img: {
    vivo: "/work/tgo/tgo-vivo.png",
    ciudad: "/work/tgo/tgo-ciudad.png",
    confianza: "/work/tgo/tgo-confianza.png",
    mobile: "/work/tgo/tgo-mobile.png",
    mobileTrust: "/work/tgo/tgo-confianza-mobile.png",
    splash: "/work/tgo/app-splash.png",
    nombre: "/work/tgo/app-nombre.png",
    edad: "/work/tgo/app-edad.png",
    login: "/work/tgo/app-login.png",
  },
  videoSrc: { src: "/work/tgo/tgo-scroll.webm", poster: "/work/tgo/tgo-scroll-poster.jpg" },
};

const MEET = {
  slug: "meeting",
  index: "03",
  name: "Meeting Resto Bar",
  year: "2023",
  stack: ["Next.js", "Node.js", "MongoDB", "Redis", "Tailwind CSS"],
  cover: "https://res.cloudinary.com/dt6iu9m9f/image/upload/v1774884390/meet6_orvenl.png",
  liveUrl: "https://www.meetingrestobar.com/",
  repoUrl: "https://github.com/Gonzalojp18/meeting",
  img: {
    m22: "https://res.cloudinary.com/dt6iu9m9f/image/upload/v1774884390/meet22_xanddl.png",
    m4: "https://res.cloudinary.com/dt6iu9m9f/image/upload/v1774884389/meet4_s8xvbo.png",
    m3: "https://res.cloudinary.com/dt6iu9m9f/image/upload/v1774884390/meet3_kcilny.png",
  },
};

// ═════════════════════════════════════════════════════════════════════
// ESPAÑOL
// ═════════════════════════════════════════════════════════════════════
const ES: CaseStudy[] = [
  {
    ...TKG,
    tagline: "Infraestructura digital para la gastronomía",
    summary:
      "SaaS multi-tenant y multimarca para que restaurantes vendan, cobren y facturen sin depender de las apps de delivery. Pagos con Mercado Pago y billeteras cripto, facturación electrónica con ARCA y deploy en AWS. Operando hoy en comercios reales de la Ciudad de Buenos Aires.",
    status: "En producción",
    role: "Fundador · Product Engineer · Full Stack",
    award: {
      title: "Seleccionado entre 40 startups por el Gobierno de la Ciudad de Buenos Aires",
      detail: "Programa de innovación en Economía Plateada — categoría Turismo y Gastronomía.",
    },
    highlights: ["Monorepo", "Multi-tenant", "Multimarca", "Mercado Pago", "Billeteras cripto", "Facturación electrónica ARCA", "AWS", "Security by design"],
    metrics: [
      { value: "+10", label: "establecimientos operando en CABA" },
      { value: "+500", label: "transacciones reales, sumando todos los comercios de la red" },
      { value: "800+", label: "usuarios registrados en la red (Tgo)" },
    ],
    sections: [
      {
        title: "El problema",
        body: [
          "Cuando terminé el sistema de Meeting Resto Bar entendí algo: ese problema no lo tenía un solo restaurante. Los comercios gastronómicos dependen de plataformas de delivery que se quedan con la comisión, con el dato del cliente y con el control de la operación.",
          "Las alternativas existentes estaban fragmentadas: una herramienta para el menú, otra para cobrar, otra para facturar, ninguna pensada para el flujo real de una cocina.",
        ],
      },
      {
        title: "Qué construí",
        body: ["Una plataforma completa para que cualquier restaurante digitalice su operación con su propia marca:"],
        points: [
          "Menú digital, takeaway y delivery propio, y reservas.",
          "Cobros con Mercado Pago e integración con billeteras virtuales de criptomonedas.",
          "Panel administrativo conectado con ARCA para emisión de factura electrónica.",
          "Comandas a cocina, upselling inteligente y KPIs de venta en tiempo real.",
          "ICO — Índice de Consistencia Operativa: una métrica propia que mide la regularidad de cada local (tiempos cumplidos, pedidos sin cancelar) y da previsibilidad a la red.",
        ],
      },
      {
        title: "Arquitectura",
        body: [
          "TakeasyGO es un monorepo que sirve a múltiples comercios (multi-tenant) y a múltiples marcas dentro de un mismo comercio (multimarca), con una sola base de código y configuración por tenant.",
        ],
        points: [
          "Aislamiento de datos y configuración por comercio.",
          "Una misma plataforma alimenta el panel del local, el canal de venta propio y la app Tgo.",
          "Integraciones de pago y facturación fiscal desacopladas del núcleo del producto.",
          "Infraestructura desplegada y operada en AWS.",
        ],
      },
      {
        title: "Security by design",
        body: [
          "Con pagos, datos fiscales y varios comercios compartiendo plataforma, la seguridad no podía ser un agregado al final. Se diseñó desde el modelo de datos: separación estricta entre tenants, permisos por rol dentro de cada comercio, validación del lado del servidor y credenciales fuera del código.",
        ],
      },
      {
        title: "Resultados",
        points: [
          "Seleccionado por el Gobierno de la Ciudad de Buenos Aires entre 40 startups del programa de innovación en Economía Plateada (Turismo y Gastronomía).",
          "Operativo en más de 10 establecimientos de la Ciudad.",
          "Más de 500 transacciones reales procesadas, sumando todos los comercios de la red.",
          "Más de 800 usuarios registrados de forma orgánica en Tgo, la app de la red.",
        ],
      },
      {
        title: "Lo que aprendí",
        body: [
          "Construir un producto no termina cuando deployás. TakeasyGO me llevó del código al go-to-market: vender a comercios, capacitar equipos, producir contenido y escuchar a quien lo usa todos los días.",
        ],
      },
    ],
    partners: { title: "Algunos comercios de la red", list: PARTNERS },
    gallery: [
      { src: TKG.img.comanda, caption: "Comanda de cocina" },
      { src: TKG.img.admin1, caption: "Panel administrativo" },
      { src: TKG.img.comandas2, caption: "Flujo de pedidos" },
      { src: TKG.img.admin2, caption: "Métricas del local" },
    ],
  },
  {
    ...TGO,
    tagline: "La ciudad de los 15 minutos, aplicada a la comida",
    summary:
      "PWA que mapea el barrio en tiempo real: qué está abierto ahora, qué es confiable de verdad y qué tenés a menos de 15 minutos caminando. Cada local es una cara en el mapa y la confianza se gana con datos operativos, no con ratings. Corre sobre la infraestructura multi-tenant de TakeasyGO.",
    status: "En producción",
    role: "Product Design · Full Stack",
    highlights: ["PWA", "Mobile-first", "Tiempo real", "Geolocalización", "Índice de Consistencia Operativa", "Club de beneficios", "Multi-tenant"],
    metrics: [
      { value: "800+", label: "usuarios registrados orgánicamente" },
      { value: "15′", label: "radio caminable que define qué ves" },
      { value: "0", label: "inversión en pauta para crecer" },
    ],
    sections: [
      {
        title: "La idea",
        body: [
          "La ciudad de los 15 minutos es un principio de planificación urbana: todo lo que necesitás debería estar a una caminata corta. Tgo aplica esa lógica a la comida.",
          "Un barrio que resuelve tu día, no un algoritmo que decide por vos: Tgo muestra lo que está cerca de verdad, no lo que paga más por aparecer primero.",
        ],
      },
      {
        title: "Decisiones de diseño",
        body: [
          "Cada local vive en el mapa como una cara con tres expresiones —activo, descansando, con guiño— para entender qué pasa en el barrio sin leer una palabra.",
          "La confianza se representa con un anillo que se gana con tiempo de entrega cumplido y pedidos sin cancelar. Nada de rating comprado: cuanto más consistente es el local, más sube de nivel.",
        ],
      },
      {
        title: "Qué construí",
        points: [
          "Mapa del barrio en tiempo real con el estado de cada local.",
          "Anillo de confianza basado en el ICO (Índice de Consistencia Operativa) con cuatro niveles.",
          "Club Tgo: beneficios en los locales que más visitás, sin puntos que caducan ni letra chica.",
          "Pedidos directos al local, con el mismo flujo de pagos de TakeasyGO.",
          "PWA instalable desde el navegador, pensada primero para el celular.",
          "Onboarding para que nuevos restaurantes se sumen a la red.",
        ],
      },
      {
        title: "Arquitectura",
        body: [
          "Tgo no duplica backend: consume la misma infraestructura multi-tenant de TakeasyGO. Cada comercio que se suma a la plataforma aparece en la red con su catálogo, horarios y medios de pago, y sus datos operativos alimentan el índice de confianza.",
        ],
      },
      {
        title: "Resultados",
        points: [
          "Más de 800 usuarios registrados sin inversión en publicidad.",
          "Crecimiento apoyado en los propios comercios de la red y en el contacto directo con sus clientes.",
        ],
      },
    ],
    showcase: "tgo",
    gallery: [
      { src: TGO.img.ciudad, caption: "La idea: la ciudad de los 15 minutos" },
      { src: TGO.img.vivo, caption: "Cada local vive en el mapa como una cara" },
      { src: TGO.img.confianza, caption: "Índice de Consistencia Operativa: confianza que se gana" },
      { src: TGO.img.splash, caption: "App — splash", phone: true },
      { src: TGO.img.nombre, caption: "Onboarding 1/3 — personalización", phone: true },
      { src: TGO.img.edad, caption: "Onboarding 2/3 — perfil", phone: true },
      { src: TGO.img.login, caption: "Perfil gastronómico — login", phone: true },
      { src: TGO.img.mobile, caption: "Landing mobile", phone: true },
      { src: TGO.img.mobileTrust, caption: "Niveles de confianza en mobile", phone: true },
    ],
    video: { ...TGO.videoSrc, caption: "Recorrido por la landing de Tgo en mobile" },
  },
  {
    ...MEET,
    tagline: "ERP a medida para gastronomía",
    summary:
      "Sistema de gestión completo para una cadena gastronómica con 3 sucursales en la Ciudad: takeaway propio, tracking de pedidos en tiempo real, impresión automática en cocina, cobros con Mercado Pago y KPIs de venta.",
    status: "En producción",
    role: "Full Stack — y antes, camarero",
    highlights: ["ERP", "Tiempo real", "Impresión en cocina", "Mercado Pago", "KPIs"],
    metrics: [
      { value: "3", label: "sucursales en la Ciudad de Buenos Aires" },
      { value: "Real time", label: "tracking de pedidos y cocina" },
      { value: "Cocina", label: "impresión automática de comandas" },
    ],
    sections: [
      {
        title: "El origen",
        body: [
          "No llegué a este proyecto como desarrollador. Llegué como camarero.",
          "Mientras estudiaba trabajé en Meeting Resto Bar y viví de adentro la fricción de gestionar pedidos de takeaway sin herramientas propias, depender de plataformas externas y perder el control de la operación en cocina.",
        ],
      },
      {
        title: "Qué construí",
        points: [
          "Flujo de takeaway propio, de la carta al mostrador.",
          "Tracking de pedidos en tiempo real.",
          "Impresión automática de comandas en cocina.",
          "Cobros con Mercado Pago.",
          "KPIs de ventas y upselling inteligente.",
        ],
      },
      {
        title: "Resultado",
        body: [
          "El sistema opera en las 3 sucursales de la marca. Y fue la semilla de TakeasyGO: lo que resolví para un restaurante se convirtió en infraestructura para muchos.",
          "La diferencia entre quien resuelve problemas y quien los entiende es haber estado del otro lado del mostrador.",
        ],
      },
    ],
    gallery: [
      { src: MEET.img.m22, caption: "Carta y pedidos" },
      { src: MEET.img.m4, caption: "Gestión de pedidos" },
      { src: MEET.img.m3, caption: "Operación" },
    ],
  },
];

// ═════════════════════════════════════════════════════════════════════
// ENGLISH
// ═════════════════════════════════════════════════════════════════════
const EN: CaseStudy[] = [
  {
    ...TKG,
    tagline: "Digital infrastructure for restaurants",
    summary:
      "A multi-tenant, multi-brand SaaS that lets restaurants sell, get paid and invoice without depending on delivery apps. Payments via Mercado Pago and crypto wallets, electronic invoicing through ARCA (Argentina's tax authority) and deployed on AWS. Live today in real businesses across Buenos Aires.",
    status: "In production",
    role: "Founder · Product Engineer · Full Stack",
    award: {
      title: "Selected by the Buenos Aires City Government as one of 40 startups",
      detail: "Silver Economy innovation program — Tourism & Food category.",
    },
    highlights: ["Monorepo", "Multi-tenant", "Multi-brand", "Mercado Pago", "Crypto wallets", "ARCA e-invoicing", "AWS", "Security by design"],
    metrics: [
      { value: "10+", label: "venues live in Buenos Aires" },
      { value: "500+", label: "real transactions across all venues on the network" },
      { value: "800+", label: "registered users across the network (Tgo)" },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "After finishing the system for Meeting Resto Bar I realized something: this wasn't one restaurant's problem. Restaurants depend on delivery platforms that keep the commission, the customer data and control over operations.",
          "The existing alternatives were fragmented: one tool for the menu, another for payments, another for invoicing — none designed around how a real kitchen works.",
        ],
      },
      {
        title: "What I built",
        body: ["A complete platform so any restaurant can digitize its operations under its own brand:"],
        points: [
          "Digital menu, own takeaway and delivery channel, and reservations.",
          "Payments with Mercado Pago plus crypto wallet integrations.",
          "Back office connected to ARCA to issue legally valid electronic invoices.",
          "Kitchen tickets, smart upselling and real-time sales KPIs.",
          "ICO — Operational Consistency Index: a proprietary metric measuring each venue's reliability (on-time orders, no cancellations) to make the network predictable.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "TakeasyGO is a monorepo serving many businesses (multi-tenant) and many brands within the same business (multi-brand), from a single codebase with per-tenant configuration.",
        ],
        points: [
          "Per-business data and configuration isolation.",
          "One platform powers the venue's back office, its own sales channel and the Tgo app.",
          "Payment and tax integrations decoupled from the product core.",
          "Infrastructure deployed and operated on AWS.",
        ],
      },
      {
        title: "Security by design",
        body: [
          "With payments, tax data and multiple businesses sharing a platform, security couldn't be an afterthought. It was designed from the data model up: strict tenant separation, role-based permissions within each business, server-side validation and secrets kept out of the codebase.",
        ],
      },
      {
        title: "Results",
        points: [
          "Selected by the Buenos Aires City Government as one of 40 startups in its Silver Economy innovation program (Tourism & Food).",
          "Live in more than 10 venues across the city.",
          "More than 500 real transactions processed across all venues on the network.",
          "More than 800 users registered organically on Tgo, the network's consumer app.",
        ],
      },
      {
        title: "What I learned",
        body: [
          "Building a product doesn't end at deploy. TakeasyGO took me from code to go-to-market: selling to businesses, training staff, producing content and listening to the people who use it every day.",
        ],
      },
    ],
    partners: { title: "Some of the venues on the network", list: PARTNERS },
    gallery: [
      { src: TKG.img.comanda, caption: "Kitchen ticket" },
      { src: TKG.img.admin1, caption: "Back office" },
      { src: TKG.img.comandas2, caption: "Order flow" },
      { src: TKG.img.admin2, caption: "Venue metrics" },
    ],
  },
  {
    ...TGO,
    tagline: "The 15-minute city, applied to food",
    summary:
      "A PWA that maps your neighborhood in real time: what's open now, what's genuinely reliable and what's within a 15-minute walk. Every venue is a face on the map, and trust is earned with operational data, not ratings. Built on TakeasyGO's multi-tenant infrastructure.",
    status: "In production",
    role: "Product Design · Full Stack",
    highlights: ["PWA", "Mobile-first", "Real time", "Geolocation", "Operational Consistency Index", "Loyalty club", "Multi-tenant"],
    metrics: [
      { value: "800+", label: "organically registered users" },
      { value: "15′", label: "walking radius that defines what you see" },
      { value: "0", label: "spent on paid acquisition" },
    ],
    sections: [
      {
        title: "The idea",
        body: [
          "The 15-minute city is an urban planning principle: everything you need should be a short walk away. Tgo applies that logic to food.",
          "A neighborhood that solves your day, not an algorithm deciding for you: Tgo shows what's actually close, not whoever pays the most to show up first.",
        ],
      },
      {
        title: "Design decisions",
        body: [
          "Every venue lives on the map as a face with three expressions — active, resting, winking — so you can read the neighborhood at a glance without a single word.",
          "Trust is shown as a ring earned through on-time deliveries and non-cancelled orders. No bought ratings: the more consistent the venue, the higher it levels up.",
        ],
      },
      {
        title: "What I built",
        points: [
          "Real-time neighborhood map with each venue's live status.",
          "Trust ring powered by the ICO (Operational Consistency Index), with four levels.",
          "Tgo Club: perks at the places you visit most — no expiring points, no fine print.",
          "Direct orders to the venue, using TakeasyGO's payment flow.",
          "Installable PWA straight from the browser, mobile-first.",
          "Onboarding flow for new restaurants to join the network.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "Tgo doesn't duplicate the backend: it consumes TakeasyGO's multi-tenant infrastructure. Every business that joins the platform appears on the network with its catalog, hours and payment methods, and its operational data feeds the trust index.",
        ],
      },
      {
        title: "Results",
        points: [
          "800+ registered users without any advertising spend.",
          "Growth driven by the network's own venues and direct contact with their customers.",
        ],
      },
    ],
    showcase: "tgo",
    gallery: [
      { src: TGO.img.ciudad, caption: "The idea: the 15-minute city" },
      { src: TGO.img.vivo, caption: "Every venue lives on the map as a face" },
      { src: TGO.img.confianza, caption: "Operational Consistency Index: trust that's earned" },
      { src: TGO.img.splash, caption: "App — splash", phone: true },
      { src: TGO.img.nombre, caption: "Onboarding 1/3 — personalization", phone: true },
      { src: TGO.img.edad, caption: "Onboarding 2/3 — profile", phone: true },
      { src: TGO.img.login, caption: "Food profile — sign in", phone: true },
      { src: TGO.img.mobile, caption: "Mobile landing", phone: true },
      { src: TGO.img.mobileTrust, caption: "Trust levels on mobile", phone: true },
    ],
    video: { ...TGO.videoSrc, caption: "A scroll through Tgo's landing on mobile" },
  },
  {
    ...MEET,
    tagline: "Custom ERP for a restaurant chain",
    summary:
      "A complete management system for a restaurant chain with 3 branches in Buenos Aires: own takeaway channel, real-time order tracking, automatic kitchen printing, Mercado Pago payments and sales KPIs.",
    status: "In production",
    role: "Full Stack — and before that, waiter",
    highlights: ["ERP", "Real time", "Kitchen printing", "Mercado Pago", "KPIs"],
    metrics: [
      { value: "3", label: "branches in Buenos Aires" },
      { value: "Real time", label: "order and kitchen tracking" },
      { value: "Kitchen", label: "automatic ticket printing" },
    ],
    sections: [
      {
        title: "The origin",
        body: [
          "I didn't join this project as a developer. I joined as a waiter.",
          "While studying I worked at Meeting Resto Bar and lived the friction firsthand: managing takeaway orders without proper tools, depending on external platforms and losing control of kitchen operations.",
        ],
      },
      {
        title: "What I built",
        points: [
          "Own takeaway flow, from menu to counter.",
          "Real-time order tracking.",
          "Automatic kitchen ticket printing.",
          "Payments with Mercado Pago.",
          "Sales KPIs and smart upselling.",
        ],
      },
      {
        title: "Outcome",
        body: [
          "The system runs across the brand's 3 branches. And it was the seed of TakeasyGO: what I solved for one restaurant became infrastructure for many.",
          "The difference between someone who solves problems and someone who understands them is having stood on the other side of the counter.",
        ],
      },
    ],
    gallery: [
      { src: MEET.img.m22, caption: "Menu and orders" },
      { src: MEET.img.m4, caption: "Order management" },
      { src: MEET.img.m3, caption: "Operations" },
    ],
  },
];

export const CASES: Record<Lang, CaseStudy[]> = { es: ES, en: EN };
export const SLUGS = ES.map((c) => c.slug);

export function getCase(lang: Lang, slug: string) {
  return CASES[lang].find((c) => c.slug === slug);
}

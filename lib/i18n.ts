// ── i18n ─────────────────────────────────────────────────────────────
// Español en la raíz (/, /proyectos/<slug>) e inglés bajo /en
// (/en, /en/projects/<slug>). Textos de interfaz acá; contenido de los
// casos en lib/cases.ts.

export type Lang = "es" | "en";

export const homeHref = (lang: Lang) => (lang === "es" ? "/" : "/en");
export const caseHref = (lang: Lang, slug: string) =>
  lang === "es" ? `/proyectos/${slug}` : `/en/projects/${slug}`;
export const sectionHref = (lang: Lang, id: string) =>
  id === "inicio" ? homeHref(lang) : lang === "es" ? `/#${id}` : `/en#${id}`;

export const langFromPath = (p: string): Lang => (p === "/en" || p.startsWith("/en/") ? "en" : "es");

/** Ruta equivalente en el otro idioma. */
export function switchPath(p: string): string {
  const es = p.match(/^\/proyectos\/([^/]+)/);
  if (es) return `/en/projects/${es[1]}`;
  const en = p.match(/^\/en\/projects\/([^/]+)/);
  if (en) return `/proyectos/${en[1]}`;
  return langFromPath(p) === "en" ? "/" : "/en";
}

const es = {
  nav: {
    links: ["Inicio", "Manifiesto", "Proyectos", "Sobre mí", "Contacto"],
    talk: "Hablemos",
    writeMe: "Escribime",
    open: "Abrir menú",
    close: "Cerrar menú",
    main: "Navegación principal",
    home: "Gonzalo Palomo — inicio",
    switchLabel: "English version",
    switchShort: "EN",
    cv: "Descargar CV",
  },
  skip: "Saltar al contenido",
  loader: { right: "Portfolio — 2026" },
  hero: {
    city: "Buenos Aires, AR",
    status: "Disponible para nuevas oportunidades",
    role: ["Full Stack Developer", "creador de producto"],
    pitch: [
      "Construyo software que opera en el mundo real: plataformas multi-tenant, pagos, facturación electrónica y deploy en AWS. Creador de ",
      "TakeasyGO",
      ", seleccionado por el ",
      "Gobierno de la Ciudad de Buenos Aires",
      " entre 40 startups de innovación en Economía Plateada.",
    ],
    seeWork: "Ver proyectos",
    contact: "Contactame",
    cv: "Descargar CV",
    metricsLabel: "Resultados",
    metrics: [
      { value: "+10", label: "establecimientos operando con TakeasyGO" },
      { value: "+500", label: "transacciones reales en toda la red" },
      { value: "800+", label: "usuarios orgánicos en Tgo" },
      { value: "3", label: "sucursales con mi ERP (Meeting)" },
    ],
    photoAlt: "Retrato de Gonzalo Palomo",
  },
  manifesto: {
    eyebrow: "II. Manifiesto",
    words: ["El", "producto", "no", "es", "la", "interfaz,", "es", "el", "recorrido."],
    kicker: "No llegué a la programación desde un aula.",
    big: ["Llegué como ", "camarero."],
    lead: "Esa es la diferencia entre resolver un problema y entenderlo. Cada línea de código que escribí después nació de haber estado del otro lado del mostrador.",
    journey: [
      { year: "2022", title: "Meeting Resto Bar", text: "Trabajaba de camarero. Vi el problema desde adentro y construí el sistema que hoy opera en 3 sucursales." },
      { year: "2026", title: "TakeasyGO", text: "Entendí que no era el problema de un solo local. Lo convertí en infraestructura multi-tenant para toda la gastronomía." },
      { year: "2026", title: "Tgo", text: "Faltaba la otra punta: las personas. Una app que mapea el barrio en tiempo real y ya suma 800+ usuarios orgánicos." },
    ],
  },
  work: {
    eyebrow: "III. Proyectos",
    title: ["Cinco productos.", "Un mismo ", "recorrido."],
    intro: "Software en producción, con usuarios y transacciones reales. Del mostrador de un restaurante a una plataforma que hoy usan comercios de toda la Ciudad.",
    seeFull: "Ver caso completo",
    see: "Ver caso",
    caseAria: "Ver caso",
    capabilities: "Capacidades",
    shotAlt: "Captura de",
  },
  marquee: {
    label: "Capacidades",
    row1: ["Product Engineering", "Multi-tenant SaaS", "Pagos & billeteras", "Facturación electrónica", "Security by design", "AWS"],
    row2: ["UX/UI Design", "Next.js & TypeScript", "Node.js & MongoDB", "Integraciones de APIs", "Real time", "Go-to-market"],
  },
  about: {
    eyebrow: "IV. Sobre mí",
    title: ["Construyo productos", "que ", "importan."],
    lead: ["Soy ", "Gonzalo Palomo", ", desarrollador full stack con mirada de producto, basado en Buenos Aires."],
    p1: "Me muevo donde el diseño, la tecnología y el negocio se cruzan. Diseñé, programé, desplegué y salí a vender un SaaS que hoy procesa pagos reales, factura electrónicamente y opera en comercios de la Ciudad.",
    p2: ["Busco sumarme a un equipo donde pueda aportar esa autonomía de punta a punta como", " Full Stack Developer o Product Engineer", ", remoto o presencial."],
    videoLabel: "Video retrato de Gonzalo Palomo",
    principles: [
      { title: "De punta a punta", text: "Del problema al diseño, del diseño al deploy, y del deploy a la calle a vender y escuchar." },
      { title: "Producto antes que código", text: "Entiendo métricas y operación, no solo tickets. Construyo lo que mueve el negocio." },
      { title: "Seguridad desde el diseño", text: "Pagos, datos fiscales y multi-tenant me obligaron a pensar la seguridad desde el modelo de datos." },
      { title: "IA como palanca", text: "Uso IA para acelerar la ejecución, no para reemplazar el criterio." },
    ],
    stackTitle: ["Stack ", "técnico"],
    stackCols: ["Frontend", "Backend & Infra", "Datos", "Integraciones", "Producto & IA"],
    beyondTitle: ["Más allá del ", "código"],
    beyondText: "La fotografía me entrenó el ojo para el encuadre, la luz y el detalle. Lo mismo que busco en una interfaz.",
    quote: "“En la periferia de lo que ignoramos está la sabiduría que realmente necesitamos.”",
    photoAlt: "Fotografía de Gonzalo Palomo",
    featured: "Destacada · 2020",
  },
  footer: {
    eyebrow: "V. Contacto",
    title: ["Construyamos algo ", "real."],
    sub: "Estoy buscando mi próximo equipo como Full Stack Developer o Product Engineer. Si tenés una posición abierta, o un producto que necesita salir a la calle, hablemos.",
    write: "Escribime",
    web: "En la web",
    made: "Diseñado y desarrollado en Buenos Aires",
  },
  case: {
    back: "Todos los proyectos",
    role: "Rol",
    stack: "Stack",
    links: "Links",
    live: "Ver en vivo",
    repo: "Repositorio",
    results: "Resultados",
    gallery: "Galería",
    next: "Siguiente proyecto",
    caseStudy: "caso de estudio",
  },
  contact: {
    types: [
      ["Oportunidad laboral", "Oportunidad laboral"],
      ["Desarrollo Web", "Desarrollo Web"],
      ["App Mobile", "App Mobile"],
      ["Diseño", "Diseño"],
      ["Asesoría", "Asesoría"],
      ["Creación de Producto", "Creación de Producto"],
      ["Otros", "Otros"],
    ] as [string, string][],
    dialog: "Formulario de contacto",
    close: "Cerrar",
    sentTitle: "¡Mensaje recibido!",
    sentSub: ["Te voy a responder a la brevedad.", "Gracias por escribirme."],
    eyebrow: "Contacto",
    title: ["Trabajemos", "juntos en algo ", "real."],
    first: "Nombre",
    last: "Apellido",
    phone: "Email, teléfono o WhatsApp",
    phonePh: "vos@empresa.com · +54 9 11 0000 0000",
    type: "Motivo",
    message: "Contame",
    messagePh: "Brevemente: la posición o el proyecto, en qué etapa está, cuándo querés arrancar...",
    selectType: "Seleccioná un motivo.",
    sendError: "Error al enviar.",
    sending: "Enviando...",
    send: "Enviar mensaje",
  },
};

export type Dict = typeof es;

const en: Dict = {
  nav: {
    links: ["Home", "Manifesto", "Work", "About", "Contact"],
    talk: "Let's talk",
    writeMe: "Get in touch",
    open: "Open menu",
    close: "Close menu",
    main: "Main navigation",
    home: "Gonzalo Palomo — home",
    switchLabel: "Versión en español",
    switchShort: "ES",
    cv: "Download CV",
  },
  skip: "Skip to content",
  loader: { right: "Portfolio — 2026" },
  hero: {
    city: "Buenos Aires, AR",
    status: "Open to new opportunities",
    role: ["Full Stack Developer", "product builder"],
    pitch: [
      "I build software that runs in the real world: multi-tenant platforms, payments, electronic invoicing and AWS deployments. Founder of ",
      "TakeasyGO",
      ", selected by the ",
      "Buenos Aires City Government",
      " as one of 40 startups in its Silver Economy innovation program.",
    ],
    seeWork: "See my work",
    contact: "Get in touch",
    cv: "Download CV",
    metricsLabel: "Results",
    metrics: [
      { value: "10+", label: "venues running on TakeasyGO" },
      { value: "500+", label: "real transactions across the network" },
      { value: "800+", label: "organic users on Tgo" },
      { value: "3", label: "restaurant branches on my ERP (Meeting)" },
    ],
    photoAlt: "Portrait of Gonzalo Palomo",
  },
  manifesto: {
    eyebrow: "II. Manifesto",
    words: ["The", "product", "isn't", "the", "interface,", "it's", "the", "journey."],
    kicker: "I didn't come to software from a classroom.",
    big: ["I came as a ", "waiter."],
    lead: "That's the difference between solving a problem and understanding it. Every line of code I wrote afterwards came from having stood on the other side of the counter.",
    journey: [
      { year: "2022", title: "Meeting Resto Bar", text: "I was waiting tables. I saw the problem from the inside and built the system that now runs across 3 branches." },
      { year: "2026", title: "TakeasyGO", text: "It wasn't one restaurant's problem. I turned it into multi-tenant infrastructure for the whole food industry." },
      { year: "2026", title: "Tgo", text: "The missing piece was people. An app that maps your neighborhood in real time, already at 800+ organic users." },
    ],
  },
  work: {
    eyebrow: "III. Work",
    title: ["Five products.", "One ", "journey."],
    intro: "Software in production, with real users and real transactions. From a restaurant counter to a platform used by businesses across Buenos Aires.",
    seeFull: "Read the case study",
    see: "Case study",
    caseAria: "Case study:",
    capabilities: "Capabilities",
    shotAlt: "Screenshot of",
  },
  marquee: {
    label: "Capabilities",
    row1: ["Product Engineering", "Multi-tenant SaaS", "Payments & wallets", "Electronic invoicing", "Security by design", "AWS"],
    row2: ["UX/UI Design", "Next.js & TypeScript", "Node.js & MongoDB", "API integrations", "Real time", "Go-to-market"],
  },
  about: {
    eyebrow: "IV. About",
    title: ["I build products", "that ", "matter."],
    lead: ["I'm ", "Gonzalo Palomo", ", a full stack developer with a product mindset, based in Buenos Aires."],
    p1: "I work where design, technology and business meet. I designed, coded, deployed and went out to sell a SaaS that today processes real payments, issues electronic invoices and runs in businesses across the city.",
    p2: ["I'm looking to join a team where I can bring that end-to-end ownership as a", " Full Stack Developer or Product Engineer", ", remote or on-site."],
    videoLabel: "Video portrait of Gonzalo Palomo",
    principles: [
      { title: "End to end", text: "From problem to design, from design to deploy, and from deploy to the street to sell and listen." },
      { title: "Product before code", text: "I understand metrics and operations, not just tickets. I build what moves the business." },
      { title: "Security by design", text: "Payments, tax data and multi-tenancy taught me to think about security from the data model up." },
      { title: "AI as leverage", text: "I use AI to speed up execution, not to replace judgment." },
    ],
    stackTitle: ["Tech ", "stack"],
    stackCols: ["Frontend", "Backend & Infra", "Data", "Integrations", "Product & AI"],
    beyondTitle: ["Beyond ", "code"],
    beyondText: "Photography trained my eye for framing, light and detail. The same things I look for in an interface.",
    quote: "“At the edge of what we don't know lies the wisdom we actually need.”",
    photoAlt: "Photograph by Gonzalo Palomo",
    featured: "Featured · 2020",
  },
  footer: {
    eyebrow: "V. Contact",
    title: ["Let's build something ", "real."],
    sub: "I'm looking for my next team as a Full Stack Developer or Product Engineer. If you have an open role, or a product that needs to ship, let's talk.",
    write: "Get in touch",
    web: "Online",
    made: "Designed and built in Buenos Aires",
  },
  case: {
    back: "All projects",
    role: "Role",
    stack: "Stack",
    links: "Links",
    live: "Live site",
    repo: "Repository",
    results: "Results",
    gallery: "Gallery",
    next: "Next project",
    caseStudy: "case study",
  },
  contact: {
    // [valor guardado en la base (en español, para el admin), etiqueta visible]
    types: [
      ["Oportunidad laboral", "Job opportunity"],
      ["Desarrollo Web", "Web development"],
      ["App Mobile", "Mobile app"],
      ["Diseño", "Design"],
      ["Asesoría", "Consulting"],
      ["Creación de Producto", "Product building"],
      ["Otros", "Other"],
    ],
    dialog: "Contact form",
    close: "Close",
    sentTitle: "Message received!",
    sentSub: ["I'll get back to you shortly.", "Thanks for reaching out."],
    eyebrow: "Contact",
    title: ["Let's work", "together on something ", "real."],
    first: "First name",
    last: "Last name",
    phone: "Email, phone or WhatsApp",
    phonePh: "you@company.com · +1 555 000 0000",
    type: "Reason",
    message: "Tell me more",
    messagePh: "Briefly: the role or project, what stage it's at, when you'd like to start...",
    selectType: "Please select a reason.",
    sendError: "Couldn't send the message.",
    sending: "Sending...",
    send: "Send message",
  },
};

export const DICT: Record<Lang, Dict> = { es, en };

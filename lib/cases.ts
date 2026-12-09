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

// Carta digital y pedidos de un cliente de la red (mobile first)
const CACHAPA = {
  slug: "que-cachapa",
  index: "03",
  name: "Que Cachapa",
  year: "2026",
  stack: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Redis", "Mercado Pago", "Cloudinary", "GSAP"],
  cover: "/work/cachapa/cover.jpg",
  liveUrl: "https://www.takeasygo.com/que-cachapa/menu/caballito",
  img: {
    home: "/work/cachapa/home.jpg",
    menu: "/work/cachapa/menu.jpg",
    club: "/work/cachapa/club.jpg",
    variantes: "/work/cachapa/variantes.jpg",
    upsell: "/work/cachapa/upsell.jpg",
    pedido: "/work/cachapa/pedido.jpg",
    datos: "/work/cachapa/datos.jpg",
    pago: "/work/cachapa/pago.jpg",
  },
};

// POS de TakeasyGO: la terminal del local
const POS = {
  slug: "pos",
  index: "04",
  name: "TakeasyGO POS",
  year: "2026",
  stack: ["React", "Vite", "TypeScript", "PWA", "Socket.IO", "Dexie", "Node.js", "MongoDB"],
  cover: "/work/pos/salon.png",
  liveUrl: "https://pos.takeasygo.com/",
  img: {
    salon: "/work/pos/salon.png",
    mostrador: "/work/pos/mostrador.png",
    resumen: "/work/pos/resumen.png",
    ventas: "/work/pos/ventas.png",
    impresoras: "/work/pos/impresoras.png",
    login: "/work/pos/login.png",
  },
};

const MEET = {
  slug: "meeting",
  index: "05",
  name: "Meeting Resto Bar",
  year: "2022",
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
    ...CACHAPA,
    tagline: "La carta de un cliente, en el bolsillo",
    summary:
      "Carta digital y pedidos mobile-first para Que Cachapa, un cliente de la red: estado del local en tiempo real, carta por categorías, configurador de productos, carrito con upselling y pago en tres pasos con Mercado Pago. Corre sobre la misma infraestructura multi-tenant de TakeasyGO, en español e inglés.",
    status: "En producción",
    role: "Product Design · Full Stack",
    highlights: ["Mobile-first", "Multi-sede", "Carrito & checkout", "Mercado Pago", "Club de fidelización", "Upselling", "i18n ES/EN", "Real time"],
    metrics: [
      { value: "3 pasos", label: "del carrito al pago, sin app que instalar" },
      { value: "ES/EN", label: "una sola carta, bilingüe" },
      { value: "Real time", label: "estado del local y seguimiento del pedido" },
    ],
    sections: [
      {
        title: "Qué es",
        body: [
          "Que Cachapa es un cliente de TakeasyGO: gastronomía venezolana en Caballito, con carta propia, promociones y club de fidelización. Toda su presencia digital vive en una sola URL pensada para el celular, que se comparte por WhatsApp e Instagram y no pide instalar nada.",
          "Esa misma dirección es a la vez vitrina y canal de venta: quien llega ve si el local está abierto, entra a la carta y termina el pedido en el mismo navegador.",
        ],
      },
      {
        title: "Qué construí",
        points: [
          "Hub del local: logo, estado «Abierto ahora» calculado desde los horarios, accesos directos a pedido, carta y ubicación, horarios, Instagram y reseñas.",
          "Carta con categorías en scroll horizontal, destacados y precios visibles; cada plato se abre en un configurador de opciones obligatorias antes de entrar al carrito.",
          "Checkout en tres pasos —pedido, datos, pago— con ventana de retiro, Mercado Pago, transferencia y efectivo, y recargo transparente cuando el medio de pago lo tiene.",
          "Upselling contextual: «lo que más se pide» al agregar y «lo que otros combinaron» dentro del carrito, con los puntos que gana cada suma.",
          "Club con puntos, barra de progreso hacia el siguiente premio, catálogo de canje y billetera digital guardada durante el checkout.",
          "Carta bilingüe ES/EN desde un solo contenido, y pedidos que llegan en tiempo real al panel del local.",
        ],
      },
      {
        title: "Decisiones de diseño",
        body: [
          "Mobile-first de verdad: todo el flujo se opera con un pulgar —botones grandes, precios siempre a la vista y acción principal fija abajo—. No hay versión de escritorio que rescatar: la carta se ve igual en el celular del cliente que en la tablet del mostrador.",
          "El producto es la URL: se abre desde un link, se guarda en el navegador y se comparte sin pasar por una tienda de aplicaciones.",
        ],
      },
      {
        title: "Arquitectura",
        body: [
          "No es un sitio aparte: corre dentro del monorepo multi-tenant de TakeasyGO. Cada comercio configura su carta, horarios, promociones y reglas de puntos desde el panel, y el front solo renderiza la configuración de la sede que corresponde —en este caso, Caballito.",
        ],
        points: [
          "Mismo backend, misma base y misma pasarela de pagos que el resto de la red.",
          "Los pedidos del canal propio entran al mismo flujo que los de la app: aparecen en el POS del local para aceptarlos y entregarlos.",
          "Los puntos del club se generan y se canjean con la misma regla de negocio que usa el resto de la red.",
          "Imágenes servidas desde Cloudinary y HTML renderizado en el servidor para que la carta cargue rápido en 4G.",
        ],
      },
      {
        title: "Resultado",
        body: [
          "La marca vende hoy por su propio canal, con la carta siempre actualizada y el pedido llegando a la cocina desde el mismo panel donde cobra y factura. Un cliente más de la red, sin app propia que desarrollar ni sitio que mantener aparte.",
        ],
      },
    ],
    gallery: [
      { src: CACHAPA.img.home, caption: "Hub del local — estado, accesos y horarios", phone: true },
      { src: CACHAPA.img.menu, caption: "Carta por categorías con destacados", phone: true },
      { src: CACHAPA.img.club, caption: "Club: puntos, progreso y catálogo de premios", phone: true },
      { src: CACHAPA.img.variantes, caption: "Configurador de opciones obligatorias", phone: true },
      { src: CACHAPA.img.upsell, caption: "Upselling contextual al agregar", phone: true },
      { src: CACHAPA.img.pedido, caption: "Carrito — resumen y qué combinaron otros", phone: true },
      { src: CACHAPA.img.datos, caption: "Datos del pedido y billetera de puntos", phone: true },
      { src: CACHAPA.img.pago, caption: "Pago: Mercado Pago, transferencia y efectivo", phone: true },
    ],
  },
  {
    ...POS,
    tagline: "El sistema operativo del salón",
    summary:
      "POS instalable para operar el restaurante de punta a punta: plano de mesas en tiempo real, mostrador con atajos de teclado, caja, reportes por canal y facturación con impresora fiscal. Funciona sin internet —sigue vendiendo en la terminal y sincroniza al volver— y comparte tipos y reglas de negocio con el resto de la plataforma.",
    status: "En producción",
    role: "Product Design · Full Stack",
    highlights: ["PWA offline", "Salón", "Caja", "Facturación fiscal", "Socket.IO", "Roles y permisos", "Atajos de teclado", "Impresora Epson"],
    metrics: [
      { value: "4 en 1", label: "salón, mostrador, caja y facturación en una terminal" },
      { value: "Offline", label: "opera sin internet y sincroniza al volver" },
      { value: "Real time", label: "mesas, comandas y cobros por Socket.IO" },
    ],
    sections: [
      {
        title: "El problema",
        body: [
          "El restaurante no vive en un dashboard: vive en el mostrador. Mesas que cambian de estado todo el día, pedidos que llegan de la mesa, de la app y del delivery, cobros que hay que cerrar antes de que se vaya el comensal y una impresora fiscal que no puede fallar.",
          "Las alternativas del mercado traen una lógica de negocio ajena a la operación local —u otra facturación—, o dependen de la conexión para hacer lo más básico, que es cobrar.",
        ],
      },
      {
        title: "Qué construí",
        points: [
          "Salón con plano de mesas editable: sectores, estado por mesa, comensales, zoom y edición del plano sin tocar código.",
          "Mostrador con búsqueda en toda la carta, categorías y atajos de teclado para no soltar el mouse: Enter agrega, Alt+1…9 salta de categoría, Esc limpia.",
          "Caja, ventas y resumen del período con filtros por día, canal (salón, mostrador, app, marketplaces), medio de pago y facturación, con export a PDF y Excel.",
          "Facturación y comandas en impresora fiscal Epson: precuenta, ticket, factura, nota de crédito y reportes de caja, con vista previa antes de imprimir.",
          "Acceso por PIN o email por terminal, roles con permisos por contexto y estado del equipo siempre a la vista: conexión, servidor y versión.",
          "PWA instalable con modo offline: la terminal sigue vendiendo cuando se corta la red y sincroniza los movimientos al volver.",
        ],
      },
      {
        title: "Arquitectura",
        body: [
          "El POS es una app del monorepo: comparte con el resto de la plataforma los tipos, las reglas de negocio y el sistema de diseño (packages/types, business y ui), así el mismo producto habla el mismo idioma en el panel, en la app del consumidor y en la terminal.",
        ],
        points: [
          "React 19 + Vite + TypeScript, empaquetado como PWA instalable con service worker.",
          "Socket.IO para todo lo que pasa en el salón en tiempo real: mesas ocupadas, comensales, pedidos de la app y deliveries en curso.",
          "IndexedDB (Dexie) como base local: la terminal no se bloquea si se corta la conexión.",
          "printer-agent en Node.js corriendo en la terminal, que habla con el driver Epson fiscal y reintenta la impresión si la red falla.",
          "Tests con Vitest y typecheck en CI, dentro del mismo pipeline de Turborepo que el resto de los apps.",
        ],
      },
      {
        title: "Security by design",
        body: [
          "Una terminal con caja, facturación y datos de clientes no puede dejar entrar a cualquiera. El acceso es por terminal y por rol: PIN rápido para el salón, email para quien administra, permisos por contexto y ninguna credencial en el código.",
        ],
      },
      {
        title: "Resultados",
        points: [
          "Un solo sistema para el salón, el mostrador, la caja y la facturación del local.",
          "Operando en comercios reales de la red, junto al canal propio y la app del consumidor.",
          "La operación no se detiene con un corte de luz o de internet: la terminal sigue vendiendo.",
          "Una sola base de código y tres superficies: panel, app y terminal.",
        ],
      },
    ],
    gallery: [
      { src: POS.img.salon, caption: "Salón — plano de mesas en tiempo real" },
      { src: POS.img.mostrador, caption: "Mostrador — carta, búsqueda y atajos de teclado" },
      { src: POS.img.resumen, caption: "Resumen del día en tiempo real, por canal" },
      { src: POS.img.ventas, caption: "Ventas — filtros, medios de pago y cierre en PDF o Excel" },
      { src: POS.img.impresoras, caption: "Impresoras fiscales y precuenta con vista previa" },
      { src: POS.img.login, caption: "Terminal lista para operar: acceso por PIN o email" },
    ],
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
    ...CACHAPA,
    tagline: "A client's menu, in your pocket",
    summary:
      "A mobile-first digital menu and ordering flow for Que Cachapa, a business on the network: live venue status, category browsing, a product configurator, a cart with contextual upselling and a three-step checkout with Mercado Pago. Runs on TakeasyGO's multi-tenant infrastructure, in Spanish and English.",
    status: "In production",
    role: "Product Design · Full Stack",
    highlights: ["Mobile-first", "Multi-venue", "Cart & checkout", "Mercado Pago", "Loyalty club", "Upselling", "i18n ES/EN", "Real time"],
    metrics: [
      { value: "3 steps", label: "from cart to payment, no app to install" },
      { value: "ES/EN", label: "one bilingual menu" },
      { value: "Real time", label: "venue status and order tracking" },
    ],
    sections: [
      {
        title: "What it is",
        body: [
          "Que Cachapa is a TakeasyGO client: Venezuelan food in Caballito, with its own menu, promotions and loyalty club. Its entire digital presence lives in a single mobile-first URL, shared through WhatsApp and Instagram, with nothing to install.",
          "That same address works as both showcase and sales channel: visitors see whether the venue is open, browse the menu and complete the order in the same browser.",
        ],
      },
      {
        title: "What I built",
        points: [
          "Venue hub: logo, an “Open now” status computed from opening hours, direct shortcuts to order, menu and location, hours, Instagram and reviews.",
          "Menu with horizontal category scrolling, featured items and visible prices; every dish opens into a required-options configurator before it hits the cart.",
          "Three-step checkout —cart, details, payment— with a pickup window, Mercado Pago, bank transfer and cash, plus a transparent surcharge when the payment method has one.",
          "Contextual upselling: “most ordered” when adding an item and “others combined this with” inside the cart, with the points each addition earns.",
          "Loyalty club with points, a progress bar toward the next reward, a redemption catalog and a digital wallet saved during checkout.",
          "Bilingual ES/EN menu from a single source of content, and orders arriving at the venue's back office in real time.",
        ],
      },
      {
        title: "Design decisions",
        body: [
          "Genuinely mobile-first: the whole flow is operated with a thumb —large buttons, prices always visible and the main action pinned to the bottom. There is no desktop version to rescue: the menu looks the same on the customer's phone as on the counter's tablet.",
          "The product is the URL: it opens from a link, lives in the browser and is shared without going through an app store.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "It is not a separate site: it runs inside TakeasyGO's multi-tenant monorepo. Each business configures its menu, hours, promotions and points rules from the back office, and the front end only renders the configuration of the matching venue — Caballito, in this case.",
        ],
        points: [
          "Same backend, same database and same payment gateway as the rest of the network.",
          "Orders from the owned channel enter the same flow as app orders: they show up in the venue's POS to be accepted and fulfilled.",
          "Club points are earned and redeemed with the same business rules used across the network.",
          "Images served from Cloudinary and HTML rendered on the server so the menu loads fast on 4G.",
        ],
      },
      {
        title: "Outcome",
        body: [
          "The brand now sells through its own channel, with a menu that is always current and orders reaching the kitchen from the same panel where it takes payments and issues invoices. One more business on the network, with no custom app to build and no separate site to maintain.",
        ],
      },
    ],
    gallery: [
      { src: CACHAPA.img.home, caption: "Venue hub — status, shortcuts and hours", phone: true },
      { src: CACHAPA.img.menu, caption: "Menu by category with featured items", phone: true },
      { src: CACHAPA.img.club, caption: "Club: points, progress and reward catalog", phone: true },
      { src: CACHAPA.img.variantes, caption: "Required-options configurator", phone: true },
      { src: CACHAPA.img.upsell, caption: "Contextual upselling when adding to cart", phone: true },
      { src: CACHAPA.img.pedido, caption: "Cart — summary and what others combined", phone: true },
      { src: CACHAPA.img.datos, caption: "Order details and points wallet", phone: true },
      { src: CACHAPA.img.pago, caption: "Payment: Mercado Pago, transfer and cash", phone: true },
    ],
  },
  {
    ...POS,
    tagline: "The operating system of the dining room",
    summary:
      "An installable POS to run the restaurant end to end: live floor plan, counter with keyboard shortcuts, cash register, channel reports and fiscal printing. Works without internet —it keeps selling on the terminal and syncs when the connection returns— and shares types and business rules with the rest of the platform.",
    status: "In production",
    role: "Product Design · Full Stack",
    highlights: ["Offline PWA", "Floor plan", "Cash register", "Fiscal invoicing", "Socket.IO", "Roles & permissions", "Keyboard shortcuts", "Epson printing"],
    metrics: [
      { value: "4 in 1", label: "floor, counter, cash register and invoicing on one terminal" },
      { value: "Offline", label: "keeps running without internet and syncs on reconnect" },
      { value: "Real time", label: "tables, tickets and payments over Socket.IO" },
    ],
    sections: [
      {
        title: "The problem",
        body: [
          "A restaurant doesn't live in a dashboard: it lives on the floor. Tables changing state all day, orders arriving from the table, the app and delivery, checks that must be closed before the diner leaves, and a fiscal printer that cannot fail.",
          "Market alternatives bring business logic that doesn't match local operations —or a different tax regime—, or they depend on a connection to do the most basic thing, which is taking money.",
        ],
      },
      {
        title: "What I built",
        points: [
          "Floor plan with editable tables: sections, per-table status, covers, zoom and layout editing without touching code.",
          "Counter with search across the whole menu, categories and keyboard shortcuts so the mouse never leaves your hand: Enter adds, Alt+1…9 jumps category, Esc clears.",
          "Cash register, sales and period summary with filters by day, channel (floor, counter, app, marketplaces), payment method and invoicing, exporting to PDF and Excel.",
          "Invoicing and tickets on an Epson fiscal printer: pre-check, receipt, invoice, credit note and cash reports, with a preview before printing.",
          "PIN or email access per terminal, roles with contextual permissions and the device state always visible: connection, server and version.",
          "Installable PWA with offline mode: the terminal keeps selling when the network drops and syncs movements on reconnect.",
        ],
      },
      {
        title: "Architecture",
        body: [
          "The POS is an app inside the monorepo: it shares types, business rules and the design system with the rest of the platform (packages/types, business and ui), so the same product speaks the same language in the back office, the consumer app and the terminal.",
        ],
        points: [
          "React 19 + Vite + TypeScript, packaged as an installable PWA with a service worker.",
          "Socket.IO for everything happening on the floor in real time: occupied tables, covers, app orders and deliveries in progress.",
          "IndexedDB (Dexie) as the local database: the terminal never blocks when the connection drops.",
          "A Node.js printer-agent running on the terminal, talking to the Epson fiscal driver and retrying the print job if the network fails.",
          "Vitest tests and typecheck in CI, inside the same Turborepo pipeline as the rest of the apps.",
        ],
      },
      {
        title: "Security by design",
        body: [
          "A terminal holding cash, invoices and customer data can't let anyone in. Access is per terminal and per role: a quick PIN for the floor, email for whoever administers, contextual permissions and no credentials in the codebase.",
        ],
      },
      {
        title: "Results",
        points: [
          "One system for the floor, the counter, the cash register and the venue's invoicing.",
          "Running in real businesses on the network, alongside the owned channel and the consumer app.",
          "Operations don't stop when the power or the internet goes down: the terminal keeps selling.",
          "One codebase and three surfaces: back office, app and terminal.",
        ],
      },
    ],
    gallery: [
      { src: POS.img.salon, caption: "Floor plan — live table map" },
      { src: POS.img.mostrador, caption: "Counter — menu, search and keyboard shortcuts" },
      { src: POS.img.resumen, caption: "Live daily summary, broken down by channel" },
      { src: POS.img.ventas, caption: "Sales — filters, payment methods and PDF/Excel close" },
      { src: POS.img.impresoras, caption: "Fiscal printers and pre-check with preview" },
      { src: POS.img.login, caption: "Terminal ready to operate: PIN or email access" },
    ],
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

export const content = {
  brand: {
    name: "MAGMA",
    url: "https://magmaenergy.shop",
    instagram: "https://instagram.com/energymagma",
    tiktok: "https://tiktok.com/@magma.energy",
    email: "magmaenergymarketing@gmail.com",
  },

  announcement: [
    { icon: "truck", text: "Envíos a todo Argentina" },
    { icon: "lock", text: "Pago seguro con Mercado Pago" },
  ],

  nav: {
    links: [
      { label: "Inicio", href: "/" },
      { label: "Producto", href: "/products/magma" },
    ],
    cta: { label: "Comprar", href: "/products/magma#bundles" },
  },

  hero: {
    badge: "SIN NICOTINA · SIN AZÚCAR · 100% CAFEÍNA",
    headline1: "ENERGIA",
    headline2: "SIN LIMITES",
    subheadline: "El pouch bajo el labio.",
    quote: '"Lo probé antes del gym y me resultó. Más de lo que esperaba."',
    quoteAuthor: "— uno de los primeros clientes",
    primaryCta: { label: "PEDIR MI PACK →", href: "/products/magma#bundles" },
    secondaryCta: { label: "Ver cómo funciona ↓", href: "#ritual" },
    stats: [
      { icon: "zap",      label: "~5 min" },
      { icon: "brain",    label: "focus sostenido" },
      { icon: "droplets", label: "0g azúcar" },
      { icon: "ban",      label: "∅ nicotina" },
    ],
  },

  marquee: [
    { icon: "zap",     text: "FOCUS ANYWHERE" },
    { icon: "flame",   text: "100mg DE CAFEÍNA" },
    { icon: "zap",     text: "VOLCANIC MINT" },
    { icon: "flame",   text: "LAVA CHERRY" },
    { icon: "zap",     text: "0G AZÚCAR" },
    { icon: "flame",   text: "SIN NICOTINA" },
    { icon: "zap",     text: "ABSORCIÓN RÁPIDA" },
    { icon: "flame",   text: "PORTABLE TOTAL" },
    { icon: "zap",     text: "SIN PREPARACIÓN" },
    { icon: "map-pin", text: "DESPACHO DESDE BS AS" },
  ],

  category: {
    eyebrow: "NUEVA CATEGORÍA",
    headline: "El primer pouch de cafeína de Argentina.",
    body: [
      "MAGMA es cafeína pura. Sin nicotina. Sin tabaco.",
      "Un pouch bajo el labio. Energía rápida sin preparar nada.",
    ],
    disclaimer:
      "MAGMA no contiene nicotina ni tabaco. Es una categoría nueva: energía oral, no sustituto de cigarrillo.",
    steps: [
      { n: "01", title: "Abrís.", body: "Sacás un pouch. Discreto." },
      { n: "02", title: "Colocás.", body: "Entre la encía y el labio. Sin masticar." },
      { n: "03", title: "Activás.", body: "Absorción directa. Focus activo." },
    ],
    cta: { label: "Ver los sabores →", href: "#bundles" },
  },

  bundles: {
    eyebrow: "ELEGÍ TU PACK",
    headline: "Elegí tu pack.",
    subheadline: "Más latas, más ahorro. Elegí tu sabor.",
    items: [
      { id: "1", label: "Probalo", qty: 1, price: 23900, originalPrice: null, savings: null, badge: null },
      { id: "2", label: "Para empezar", qty: 2, price: 45200, originalPrice: 47800, savings: 2600, badge: null },
      { id: "4", label: "MÁS ELEGIDO", qty: 4, price: 86090, originalPrice: 95600, savings: 9510, badge: { icon: "star", text: "MÁS ELEGIDO" } },
      { id: "6", label: "MEJOR VALOR", qty: 6, price: 114120, originalPrice: 143400, savings: 29280, badge: { icon: "tag",  text: "MEJOR VALOR" } },
    ],
    defaultSelected: "4",
    flavors: [
      { id: "mint", label: "Volcanic Mint", color: "#4ADE80" },
      { id: "cherry", label: "Lava Cherry", color: "#F87171" },
      { id: "mixed", label: "Mix", color: "#FFD100" },
    ],
    defaultFlavor: "mixed",
    testimonials: [
      { text: "Lo probé antes de entrenar. Me gustó bastante más de lo que esperaba.", name: "Matías R." },
      { text: "Lo llevo en la mochila para las tardes largas de facu. Ya no busco un café.", name: "Juli G." },
      { text: "Me sirve para esos días donde estoy apagado antes de una reunión larga.", name: "Nico B." },
    ],
    cta: "AGREGAR AL CARRITO →",
    ctaHref: "https://magmaenergy.shop/cart",
    trust: [
      { icon: "lock",    label: "Pago seguro" },
      { icon: "truck",   label: "Envíos a todo Argentina" },
      { icon: "map-pin", label: "Despacho desde Buenos Aires" },
    ],
  },

  ritual: {
    eyebrow: "THE RITUAL",
    headline: "Tres pasos.",
    headlineAccent: "Todo el focus.",
    bottom: "",
    steps: [
      { n: "01", title: "Abrís.", body: "Sacás un pouch. Discreto." },
      { n: "02", title: "Colocás.", body: "Entre la encía y el labio. Sin masticar." },
      { n: "03", title: "Activás.", body: "Absorción directa. Focus activo." },
    ],
  },

  benefits: {
    eyebrow: "POR QUÉ MAGMA",
    headline: "Diseñado para los que no esperan.",
    items: [
      { icon: "zap",      title: "100mg de cafeína", body: "Focus en ~5 min. Sin esperar que el estómago lo procese." },
      { icon: "ban",      title: "0g de azúcar", body: "Sin crash. Sin el bajón de las energéticas." },
      { icon: "droplets", title: "0 calorías", body: "Compatible con cualquier dieta." },
      { icon: "ban",      title: "0 nicotina", body: "Energía limpia. Nunca nicotina." },
      { icon: "package",  title: "Sin preparación", body: "Abrí. Colocá. Listo." },
      { icon: "backpack", title: "Portable total", body: "10 pouches en el bolsillo. Funciona donde estés." },
    ],
  },

  comparison: {
    eyebrow: "LA COMPARATIVA",
    headline: "Por qué cambiar tu ritual.",
    brandCol: "MAGMA",
    competitors: ["Café", "Energéticas", "Mate"],
    rows: [
      { attr: "Activación", brand: "~5 min", vals: ["20 min", "10 min", "20 min"], pos: [false, false, false] },
      { attr: "Azúcar", brand: "0g", brandGood: true, vals: ["Variable", "27g", "0g"], pos: [null, false, true] },
      { attr: "Preparación", brand: "Ninguna", brandGood: true, vals: ["Sí", "No", "Sí"], pos: [false, true, false] },
      { attr: "Portable", brand: "Total", brandGood: true, vals: ["No", "Parcial", "No"], pos: [false, null, false] },
    ],
    footnote: "Comparación basada en productos representativos del mercado.",
  },

  testimonials: {
    eyebrow: "VOCES REALES",
    headline: "Lo que dicen algunos de los primeros en probarlo.",
    items: [
      { text: "Lo probé antes de entrenar porque ya estaba cansado del café. Me gustó bastante más de lo que esperaba.", name: "Matías R.", location: "Buenos Aires" },
      { text: "Lo llevo en la mochila para las tardes largas de facu. No tengo que salir a buscar un café cada vez.", name: "Juli G.", location: "UBA" },
      { text: "Al principio me parecía raro, pero después de entender cómo funciona me terminó gustando.", name: "Tomás C.", location: "Córdoba" },
      { text: "Me sirve para esos días donde estoy medio apagado antes de una reunión larga.", name: "Nico B.", location: "CABA" },
      { text: "Lo bueno es que no tengo que andar buscando un café cada vez que necesito activarme un poco.", name: "Caro V.", location: "Rosario" },
    ],
    cta: { label: "Contanos tu experiencia →", href: "https://instagram.com/energymagma" },
  },

  useCases: {
    eyebrow: "BUILT FOR ANY MOMENT",
    headline: "Cualquier momento.",
    headlineAccent: "Cualquier lugar.",
    items: [
      { tag: "GYM", title: "Para el primer set.", body: "Sin shaker. Sin espera.\nActivá antes de entrar." },
      { tag: "ESTUDIO", title: "Para las 3AM del parcial.", body: "El cuarto café ya no rinde.\nEste sí." },
      { tag: "GAMING", title: "Para el ranked de las 2AM.", body: "Sin temblequera. Focus limpio." },
      { tag: "TRABAJO", title: "Para la reunión que no podés perder.", body: "Discreto. Profesional. Invisible." },
    ],
  },

  faq: {
    eyebrow: "FAQ",
    headline: "Lo que todos preguntan.",
    items: [
      { q: "¿MAGMA tiene nicotina?", a: "No. MAGMA es cafeína pura. Sin nicotina ni tabaco. La misma cafeína del café, en un formato completamente diferente." },
      { q: "¿Cómo sé que funciona de verdad?", a: "La absorción sublingual bypasea el sistema digestivo — la cafeína entra directo al torrente sanguíneo, más rápida que el café. 100mg equivale a un espresso doble." },
      { q: "¿En cuánto tiempo llega el pedido?", a: "CABA y GBA: 24-48 horas hábiles. Interior: 3-7 días según la localidad. Todos los pedidos salen desde Buenos Aires con tracking activo." },
      { q: "¿Cuántos puedo usar por día?", a: "No superar 4 pouches por día (400mg). Si sos sensible a la cafeína, empezá con 1. Cada pouch dura 1-2 horas." },
      { q: "¿Qué pasa si tengo un problema con mi pedido?", a: "Escribinos por Instagram @energymagma y lo resolvemos." },
      { q: "¿Es seguro? ¿Tiene alguna contraindicación?", a: "Para adultos sanos. No recomendado en menores de 18, embarazadas ni personas con condiciones cardíacas o ansiedad. Consultá a tu médico si tomás medicación." },
    ],
  },

  finalCta: {
    headline1: "ENOUGH READING.",
    headline2: "TIME TO ACTIVATE.",
    sub: "Tu primer MAGMA, a un click.",
    cta: { label: "ACTIVAR MI RITUAL →", href: "/products/magma#bundles" },
    trust: [
      { icon: "truck",   label: "Envíos a todo Argentina" },
      { icon: "map-pin", label: "Despacho desde Buenos Aires" },
      { icon: "lock",    label: "Pago 100% seguro" },
    ],
  },

  footer: {
    tagline: "Focus Anywhere.",
    disclaimer: "Diseñado para adultos sanos. No recomendado en menores de 18, embarazadas o personas sensibles a la cafeína.",
    links: {
      product: [
        { label: "Cómo funciona", href: "/light#ritual" },
        { label: "Producto", href: "/products/magma" },
        { label: "FAQ", href: "/light#faq" },
      ],
      company: [
        { label: "Contacto", href: "mailto:magmaenergymarketing@gmail.com" },
        { label: "Instagram", href: "https://instagram.com/energymagma" },
        { label: "TikTok", href: "https://tiktok.com/@magma.energy" },
      ],
      legal: [],
    },
    copyright: `© ${new Date().getFullYear()} MAGMA Energy. Hecho en Argentina.`,
  },

  sticky: {
    label: "PEDIR MI PACK",
    price: "Desde ARS 23.900",
    href: "/products/magma",
  },
} as const;

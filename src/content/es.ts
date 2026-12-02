import type { Texts } from "./texts";

// Neutral Latin American Spanish, "tú". Same facts as pt.ts; "empresas de todo el mundo" was confirmed by Junior on 2026-12-02.
export const es: Texts = {
  role: "Ingeniero de IA",
  location: "Brasil",
  whatsappMessage: "¡Hola, Junior! Vi tu portafolio y quiero hablar sobre un proyecto.",
  photoAlt: "Junior Pescador sonriendo, con camisa negra, sentado en la platea de un teatro",

  nav: { labels: ["Proyectos", "Servicios", "Sobre mí", "Contacto"], cta: "Hablemos" },

  seo: {
    title: "Junior Pescador — Ingeniero de IA | Agentes y automatización",
    description:
      "Ingeniero de IA en Brasil que trabaja con empresas de todo el mundo. Junior Pescador crea agentes de IA, RAG, automatizaciones y productos en producción.",
    keywords: [
      "ingeniero de IA",
      "desarrollador de IA",
      "agentes de IA para empresas",
      "automatización con IA",
      "consultor de inteligencia artificial",
      "RAG",
      "agente de IA en WhatsApp",
      "desarrollador full-stack",
      "tech lead",
      "Junior Pescador",
    ],
    ogAlt: "Junior Pescador — Ingeniero de IA. Sistemas con IA que trabajan por tu empresa.",
  },

  hero: {
    variants: {
      a: {
        title: ["Sistemas con IA", "que trabajan por tu empresa."],
        sub: "Agentes, automatizaciones y productos con IA, del diseño al despliegue. Procesos manuales de horas pasan a segundos.",
        cta: "Hablar por WhatsApp",
        secondary: "Ver proyectos",
      },
      b: {
        title: ["IA en producción.", "No en una presentación."],
        sub: "Prospección con IA, atención por WhatsApp, sistema de fábrica: soluciones con IA que funcionan todos los días, del diseño al despliegue.",
        cta: "Quiero una solución así",
        secondary: "Ver lo que está en línea",
      },
      c: {
        title: ["Menos trabajo manual.", "Más empresa."],
        sub: "Agentes de IA y automatizaciones que atienden, organizan y llenan sistemas por ti, en el WhatsApp que tu equipo ya usa.",
        cta: "Contar mi problema",
        secondary: "Ver proyectos",
      },
    },
    laptopAlt: "Embudo de ventas de Caçador de Leads abierto en la computadora, con empresas ficticias (pantalla en portugués)",
    phoneAlt: "Pantalla Hoy de Caçador de Leads abierta en el celular, con empresas ficticias (pantalla en portugués)",
    chips: [
      { title: "Caçador de Leads", text: "en producción", live: true },
      { title: "Puntaje de la IA", text: "para cada empresa", live: false },
    ],
  },

  sections: {
    projects: "Proyectos que ya funcionan.",
    services: "Lo que construyo.",
    servicesIntro: "Diseño y entrego soluciones con IA que reducen costos, aceleran equipos y se vuelven una ventaja competitiva.",
    process: "Cómo empieza.",
    about: "Quién lo construye.",
    faq: "Preguntas frecuentes.",
  },

  manifesto:
    "No vendo hype. Entrego IA que funciona en producción — agentes, automatizaciones y productos que resuelven problemas reales, medidos en horas ahorradas e ingresos generados.",

  stats: [
    { suffix: "+", label: "años escribiendo software" },
    { suffix: "+", label: "proyectos entregados" },
    { suffix: "", label: "empresas atendidas" },
    { suffix: " mil M", label: "tokens de IA procesados al mes" },
  ],

  services: [
    {
      title: "Agentes de IA",
      desc: "Agentes autónomos que ejecutan tareas de principio a fin: atención, ventas, back office y operaciones.",
      phrase: "Atención, ventas, back office y operaciones.",
      detail: "Agentes autónomos que ejecutan tareas de principio a fin.",
      tags: ["LLMs", "Tool use", "MCP"],
    },
    {
      title: "RAG y Conocimiento",
      desc: "Tu base de documentos se vuelve un cerebro consultable, con respuestas que citan la fuente y cero tolerancia a las alucinaciones.",
      tags: ["Embeddings", "Vector DB", "Evals"],
    },
    {
      title: "Automatización Inteligente",
      desc: "Flujos que leen, deciden y actúan. Procesos manuales de horas pasan a segundos.",
      tags: ["Workflows", "Integraciones", "APIs"],
    },
    {
      title: "Productos con IA",
      desc: "Del prototipo al SaaS en producción: arquitectura, front, back, infraestructura y observabilidad.",
      phrase: "Del prototipo al SaaS en producción.",
      detail: "Arquitectura, front, back, infraestructura y observabilidad.",
      tags: ["Next.js", "Node", "Cloud"],
    },
  ],

  work: {
    inmap: {
      title: "Inmap Fiberdocs",
      category: "IXC Soft",
      desc: "De desarrollador a tech lead en 6 años. Documentación y diseño de redes de fibra óptica para proveedores de internet: mapa de la red, cajas, cables y conexiones, en la web y en la app.",
      metric: "3× campeón · Marcas de Destaque RTI",
      alt: "Sello de 3× campeón en la encuesta Marcas de Destaque (marcas destacadas) de RTI",
      linkLabel: "Documentación",
    },
    cacador: {
      title: "Caçador de Leads",
      category: "Prospección con IA",
      desc: "Encuentra empresas en Google Maps, Instagram y Facebook por rubro y ciudad, les da un puntaje con IA según lo que vendes y lleva la venta en un embudo hecho para el teléfono y WhatsApp.",
      metric: "En producción",
      alt: "Caçador de Leads en uso: la búsqueda de clínicas dentales, las empresas con el puntaje de la IA, el embudo y la pantalla Hoy (empresas ficticias, pantalla en portugués)",
    },
    whatsapp: {
      title: "Atención con IA",
      category: "WhatsApp con IA",
      desc: "Atiende por WhatsApp con la API oficial de Meta. La IA entiende texto, audio y foto y agenda la cita en Google Calendar; el equipo toma la conversación, la transfiere y recibe un aviso cuando el cliente queda sin respuesta.",
      metric: "API oficial de Meta",
      shot: "/work/telas/whatsapp-celular-es.webp",
      alt: "Ejemplo de conversación en WhatsApp: el asistente de IA entiende un audio y agenda la cita en el calendario",
    },
    crm: {
      title: "CRM de consórcio",
      category: "Ventas para corredoras",
      desc: "Embudo, pantalla del día, simulador, propuestas y comisiones para corredoras que venden consórcio, el plan de compra en grupo de Brasil. Multiempresa: cada corredora ve solo sus datos, y cada asesor, solo sus clientes.",
      metric: "Multiempresa, web y celular",
      alt: "Embudo de ventas del CRM de consórcio con la empresa de ejemplo (datos ficticios, pantalla en portugués)",
    },
    mes: {
      title: "MES",
      category: "Sistema de fábrica · industria del acero",
      desc: "Sistema de planta que reemplaza software heredado módulo por módulo. La IA convierte planos PDF/DXF en programas de máquina.",
      metric: "Funcionando en la fábrica",
      alt: "Pantalla del MES en la planta (en portugués)",
    },
  },

  techSheetTitle: "Ficha técnica",
  techGroups: { languages: "Lenguajes", ai: "IA", data: "Datos", web: "Web y apps", infra: "Infra" },

  steps: [
    { title: "Conversación", text: "Me cuentas el problema por WhatsApp. Sin formularios." },
    { title: "Propuesta", text: "Diseño la solución y te envío alcance, plazo y precio por escrito." },
    { title: "Producción", text: "La construyo, la pongo en línea y sigo los números contigo." },
  ],

  about: [
    "Soy ",
    { strong: "Junior Pescador" },
    ", ingeniero de IA y desarrollador de software. Pasé de desarrollador a tech lead en ",
    { strong: "Inmap Fiberdocs" },
    ", de IXC Soft, 3× campeón en la encuesta Marcas de Destaque de RTI. Hoy creo soluciones con IA para empresas como cofundador de ",
    { company: "presenza" },
    " y socio propietario de ",
    { company: "pescador" },
    ". Trabajo desde Brasil con empresas de todo el mundo.",
  ],

  finalCta: {
    title: "¿Tienes un proceso que debería ser automático?",
    text: "Cuéntame por WhatsApp. Juntos descubrimos dónde la IA lo resuelve.",
    cta: "Hablar por WhatsApp",
    emailLead: "o escribe a",
  },

  faq: [
    {
      q: "¿Quién es Junior Pescador?",
      a: "Junior Pescador es ingeniero de IA y desarrollador de software. Pasó de desarrollador a tech lead en Inmap Fiberdocs, de IXC Soft, y hoy crea soluciones con IA para empresas.",
    },
    {
      q: "¿Qué tipo de soluciones con IA desarrollas?",
      a: "Agentes de IA que ejecutan tareas de principio a fin, RAG (búsqueda en documentos que cita la fuente), automatización inteligente de procesos y productos SaaS con IA, del prototipo a la producción.",
    },
    {
      q: "¿Creas agentes de IA para WhatsApp?",
      a: "Sí. Construyo atención con IA en WhatsApp con la API oficial de Meta: la IA entiende texto, audio y foto, agenda citas en Google Calendar y pasa la conversación al equipo cuando hace falta.",
    },
    {
      q: "¿Cuánto cuesta un proyecto?",
      a: "Depende del problema y del tamaño de la solución. Después de la primera conversación recibes alcance, plazo y precio por escrito.",
    },
    {
      q: "¿Qué proyectos ya entregaste?",
      a: "Entre los principales: Caçador de Leads (encuentra empresas, les da un puntaje con IA y lleva la venta en un embudo), atención con IA en WhatsApp, un CRM para corredoras de consórcio (el plan de compra en grupo de Brasil), un MES para la industria del acero e Inmap Fiberdocs (documentación de redes de fibra óptica, 3× campeón en la encuesta Marcas de Destaque de RTI).",
    },
    {
      q: "¿Con qué tecnologías trabajas?",
      a: "TypeScript, Python, Next.js, React, Node.js, modelos de OpenAI y Anthropic, LangGraph, PostgreSQL con pgvector, Redis, Docker, AWS y Railway.",
    },
    {
      q: "¿Cómo contratarte o hablar contigo?",
      a: "Por WhatsApp al +55 (54) 99955-0395 o por correo a ltdapescador@gmail.com. Trabajo desde Brasil con empresas de todo el mundo.",
    },
  ],

  ui: {
    sections: "Secciones",
    social: "Redes",
    email: "Correo",
    language: "Idioma",
    numbers: "En números",
    manifesto: "Manifiesto",
    featured: "Destacado",
    visit: "Visitar",
    gallery: "Proyectos, desliza hacia los lados",
    goToProject: "Ir al proyecto",
    project: "Proyecto",
    previousProject: "Proyecto anterior",
    nextProject: "Proyecto siguiente",
  },

  meta: {
    country: "Brasil",
    worldwide: true,
    knowsAbout: [
      "Inteligencia artificial",
      "Agentes de IA",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Automatización de procesos",
    ],
    serviceCatalog: "Servicios de IA",
    selectedProjects: "Proyectos seleccionados",
    llms: {
      about: "Sobre",
      services: "Servicios",
      projects: "Proyectos",
      numbers: "Números",
      technologies: "Tecnologías",
      contact: "Contacto",
      site: "Sitio",
      languages: "Idiomas",
    },
  },
};

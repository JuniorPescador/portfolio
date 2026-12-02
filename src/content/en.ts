import type { Texts } from "./texts";

// US English. Same facts as pt.ts; "works with companies worldwide" was confirmed by Junior on 2026-12-02.
export const en: Texts = {
  role: "AI Engineer",
  location: "Brazil",
  whatsappMessage: "Hi Junior! I saw your portfolio and I'd like to talk about a project.",
  photoAlt: "Junior Pescador smiling, in a black shirt, sitting in a theater audience",

  nav: { labels: ["Projects", "Services", "About", "Contact"], cta: "Let's talk" },

  seo: {
    title: "Junior Pescador — AI Engineer | AI Agents and Automation",
    description:
      "AI engineer based in Brazil, working with companies worldwide. Junior Pescador builds AI agents, RAG, automation and AI products in production.",
    keywords: [
      "AI engineer",
      "AI developer",
      "AI agents for business",
      "AI automation",
      "AI consultant",
      "RAG",
      "WhatsApp AI agent",
      "full-stack developer",
      "tech lead",
      "Junior Pescador",
    ],
    ogAlt: "Junior Pescador — AI Engineer. AI systems that work for your business.",
  },

  hero: {
    variants: {
      a: {
        title: ["AI systems", "that work for your business."],
        sub: "AI agents, automations and products, from design to deployment. Hours of manual work become seconds.",
        cta: "Chat on WhatsApp",
        secondary: "See projects",
      },
      b: {
        title: ["AI in production.", "Not in a slide deck."],
        sub: "AI prospecting, WhatsApp support, a factory system: AI solutions running every day, from design to deployment.",
        cta: "I want one like this",
        secondary: "See what's live",
      },
      c: {
        title: ["Less manual work.", "More business."],
        sub: "AI agents and automations that answer, organize and fill in systems for you, on the WhatsApp your team already uses.",
        cta: "Tell me your problem",
        secondary: "See projects",
      },
    },
    laptopAlt: "Caçador de Leads sales pipeline open on a laptop, with fictional companies (screen in Portuguese)",
    phoneAlt: "Caçador de Leads Today screen open on a phone, with fictional companies (screen in Portuguese)",
    chips: [
      { title: "Caçador de Leads", text: "in production", live: true },
      { title: "AI score", text: "for each company", live: false },
    ],
  },

  sections: {
    projects: "Projects already running.",
    services: "What I build.",
    servicesIntro: "I design and deliver AI solutions that cut costs, speed up teams and become a competitive edge.",
    process: "How it starts.",
    about: "Who builds it.",
    faq: "Frequently asked questions.",
  },

  manifesto:
    "I don't sell hype. I deliver AI that runs in production — agents, automations and products that solve real problems, measured in hours saved and revenue generated.",

  stats: [
    { suffix: "+", label: "years writing software" },
    { suffix: "+", label: "projects delivered" },
    { suffix: "", label: "companies served" },
    { suffix: "B", label: "AI tokens processed per month" },
  ],

  services: [
    {
      title: "AI Agents",
      desc: "Autonomous agents that carry out tasks end to end: customer service, sales, back office and operations.",
      phrase: "Customer service, sales, back office and operations.",
      detail: "Autonomous agents that carry out tasks end to end.",
      tags: ["LLMs", "Tool use", "MCP"],
    },
    {
      title: "RAG & Knowledge",
      desc: "Your document base becomes a brain you can query, with answers that cite the source and zero tolerance for hallucination.",
      tags: ["Embeddings", "Vector DB", "Evals"],
    },
    {
      title: "Smart Automation",
      desc: "Workflows that read, decide and act. Hours of manual work become seconds.",
      tags: ["Workflows", "Integrations", "APIs"],
    },
    {
      title: "AI Products",
      desc: "From prototype to SaaS in production: architecture, front end, back end, infrastructure and observability.",
      phrase: "From prototype to SaaS in production.",
      detail: "Architecture, front end, back end, infrastructure and observability.",
      tags: ["Next.js", "Node", "Cloud"],
    },
  ],

  work: {
    inmap: {
      title: "Inmap Fiberdocs",
      category: "IXC Soft",
      desc: "From developer to tech lead in 6 years. Fiber-optic network documentation and design for internet providers: network map, boxes, cables and connections, on the web and in the app.",
      metric: "3× champion · RTI Marcas de Destaque",
      alt: "Badge for 3× champion in RTI's Marcas de Destaque (leading brands) survey",
      linkLabel: "Documentation",
    },
    cacador: {
      title: "Caçador de Leads",
      category: "AI prospecting",
      desc: "Finds companies on Google Maps, Instagram and Facebook by industry and city, gives each one an AI score based on what you sell, and moves the sale through a pipeline built for phone and WhatsApp.",
      metric: "In production",
      alt: "Caçador de Leads in use: the search for dental clinics, companies with their AI score, the pipeline and the Today screen (fictional companies, screen in Portuguese)",
    },
    whatsapp: {
      title: "AI Customer Service",
      category: "AI on WhatsApp",
      desc: "Answers on WhatsApp through Meta's official API. The AI understands text, voice messages and photos and books the appointment in Google Calendar; the team takes over the chat, transfers it and gets an alert when a customer is left without a reply.",
      metric: "Meta's official API",
      shot: "/work/telas/whatsapp-celular-en.webp",
      alt: "Sample WhatsApp chat: the AI assistant understands a voice message and books the appointment in the calendar",
    },
    crm: {
      title: "Consórcio CRM",
      category: "Sales for brokerages",
      desc: "Pipeline, daily view, simulator, proposals and commissions for brokerages that sell consórcio, Brazil's group-purchase plan. Multi-company: each brokerage sees only its own data, and each consultant only their own clients.",
      metric: "Multi-company, web and mobile",
      alt: "Consórcio CRM sales pipeline with the sample company (fictional data, screen in Portuguese)",
    },
    mes: {
      title: "MES",
      category: "Factory system · steel industry",
      desc: "A shop-floor system that replaces legacy software module by module. AI converts PDF/DXF drawings into machine programs.",
      metric: "Running in the factory",
      alt: "MES screen on the shop floor (in Portuguese)",
    },
  },

  techSheetTitle: "Tech sheet",
  techGroups: { languages: "Languages", ai: "AI", data: "Data", web: "Web and apps", infra: "Infra" },

  steps: [
    { title: "Chat", text: "You tell me the problem on WhatsApp. No forms." },
    { title: "Proposal", text: "I design the solution and send you scope, timeline and price in writing." },
    { title: "Production", text: "I build it, put it live and track the numbers with you." },
  ],

  about: [
    "I'm ",
    { strong: "Junior Pescador" },
    ", an AI engineer and software developer. I went from developer to tech lead on ",
    { strong: "Inmap Fiberdocs" },
    ", by IXC Soft, 3× champion in RTI's Marcas de Destaque survey. Today I create AI solutions for companies as co-founder of ",
    { company: "presenza" },
    " and partner-owner of ",
    { company: "pescador" },
    ". I'm based in Brazil and work with companies worldwide.",
  ],

  finalCta: {
    title: "Have a process that should run itself?",
    text: "Tell me on WhatsApp. Together we'll find out where AI can solve it.",
    cta: "Chat on WhatsApp",
    emailLead: "or write to",
  },

  faq: [
    {
      q: "Who is Junior Pescador?",
      a: "Junior Pescador is an AI engineer and software developer. Junior went from developer to tech lead on Inmap Fiberdocs, by IXC Soft, and today creates AI solutions for companies.",
    },
    {
      q: "What kind of AI solutions do you build?",
      a: "AI agents that carry out tasks end to end, RAG (document search that cites the source), smart process automation and AI-powered SaaS products, from prototype to production.",
    },
    {
      q: "Do you build AI agents for WhatsApp?",
      a: "Yes. I build AI customer service on WhatsApp through Meta's official API: the AI understands text, voice messages and photos, books appointments in Google Calendar and hands the chat over to the team when needed.",
    },
    {
      q: "How much does a project cost?",
      a: "It depends on the problem and the size of the solution. After the first chat you get scope, timeline and price in writing.",
    },
    {
      q: "Which projects have you delivered?",
      a: "Among the main ones: Caçador de Leads (finds companies, gives an AI score and moves the sale through a pipeline), AI customer service on WhatsApp, a CRM for consórcio brokerages (Brazil's group-purchase plan), an MES for the steel industry and Inmap Fiberdocs (fiber-optic network documentation, 3× champion in RTI's Marcas de Destaque survey).",
    },
    {
      q: "Which technologies do you work with?",
      a: "TypeScript, Python, Next.js, React, Node.js, OpenAI and Anthropic models, LangGraph, PostgreSQL with pgvector, Redis, Docker, AWS and Railway.",
    },
    {
      q: "How can I hire or contact you?",
      a: "On WhatsApp at +55 (54) 99955-0395 or by email at ltdapescador@gmail.com. I'm based in Brazil and work with companies worldwide.",
    },
  ],

  ui: {
    sections: "Sections",
    social: "Social links",
    email: "Email",
    language: "Language",
    numbers: "In numbers",
    manifesto: "Manifesto",
    featured: "Featured",
    visit: "Visit",
    gallery: "Projects, scroll sideways",
    goToProject: "Go to project",
    project: "Project",
    previousProject: "Previous project",
    nextProject: "Next project",
  },

  meta: {
    country: "Brazil",
    worldwide: true,
    knowsAbout: [
      "Artificial intelligence",
      "AI agents",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Process automation",
    ],
    serviceCatalog: "AI services",
    selectedProjects: "Selected projects",
    llms: {
      about: "About",
      services: "Services",
      projects: "Projects",
      numbers: "Numbers",
      technologies: "Technologies",
      contact: "Contact",
      site: "Website",
      languages: "Languages",
    },
  },
};

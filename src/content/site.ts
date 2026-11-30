// Single source of truth for every text on the site (also feeds SEO, JSON-LD and /llms.txt).

/** Tech sheet shown in "Quem constrói"; the flat `site.stack` (JSON-LD, llms.txt) is derived from it. */
const techSheet = [
  { label: "Linguagens", items: ["TypeScript", "Python"] },
  { label: "IA", items: ["OpenAI", "Anthropic", "LangGraph"] },
  { label: "Dados", items: ["PostgreSQL", "pgvector", "Redis"] },
  { label: "Web e apps", items: ["Next.js", "React", "Node.js", "Three.js"] },
  { label: "Infra", items: ["Docker", "AWS", "Railway"] },
] as const;

export const site = {
  name: "Junior Pescador",
  firstName: "Junior",
  lastName: "Pescador",
  role: "Engenheiro de IA",
  location: "Brasil",
  timezone: "America/Sao_Paulo",
  email: "ltdapescador@gmail.com",
  whatsapp: {
    number: "5554999550395",
    message: "Oi Junior! Vi seu portfólio e quero conversar sobre um projeto.",
  },
  available: true,

  /** Companies named in "Quem constrói". The link shows the name; swap Pescador's `url` when its custom domain is live. */
  companies: {
    presenza: { name: "Presenza Soluções", url: "https://presenzasolucoes.com/" },
    pescador: { name: "Pescador de Soluções", url: "https://site-production-2850.up.railway.app/" },
  },

  photo: {
    src: "/me/junior-teatro.webp",
    width: 900,
    height: 1125,
    alt: "Junior Pescador sorrindo, de camisa preta, sentado numa plateia de teatro",
  },

  nav: {
    links: [
      { label: "Projetos", href: "#projetos" },
      { label: "Serviços", href: "#servicos" },
      { label: "Sobre", href: "#sobre" },
      { label: "Contato", href: "#contato" },
    ],
    cta: "Conversar",
  },

  seo: {
    title: "Junior Pescador — Engenheiro de IA | Agentes e automação com IA para empresas",
    description:
      "Junior Pescador é engenheiro de IA. Desenvolve agentes de IA, RAG, automações e produtos com IA em produção para empresas no Brasil.",
    keywords: [
      "engenheiro de IA",
      "desenvolvedor de IA",
      "agentes de IA para empresas",
      "automação com IA",
      "consultor de inteligência artificial",
      "RAG",
      "agente de IA no WhatsApp",
      "desenvolvedor full-stack",
      "tech lead",
      "Junior Pescador",
    ],
  },

  hero: {
    /** Which version is live. The other two are ready for an A/B test (spec, step 2). */
    active: "a" as "a" | "b" | "c",
    variants: {
      a: {
        title: ["Sistemas com IA", "que trabalham pela sua empresa."],
        sub: "Agentes, automações e produtos com IA, do desenho ao deploy. Processos manuais de horas viram segundos.",
        cta: "Conversar no WhatsApp",
        secondary: "Ver projetos",
      },
      b: {
        title: ["IA em produção.", "Não em apresentação."],
        sub: "Prospecção com IA, atendimento no WhatsApp, sistema de fábrica: soluções com IA rodando todos os dias, do desenho ao deploy.",
        cta: "Quero uma solução assim",
        secondary: "Ver o que está no ar",
      },
      c: {
        title: ["Menos trabalho manual.", "Mais empresa."],
        sub: "Agentes de IA e automações que atendem, organizam e preenchem sistemas por você, pelo WhatsApp que seu time já usa.",
        cta: "Contar meu problema",
        secondary: "Ver projetos",
      },
    },
    devices: {
      laptop: { src: "/work/telas/cacador-desktop.webp", width: 1760, height: 1100, alt: "Funil de vendas do Caçador de Leads aberto no computador, com empresas fictícias" },
      phone: { src: "/work/telas/cacador-celular.webp", width: 780, height: 1688, alt: "Tela Hoje do Caçador de Leads aberta no celular, com empresas fictícias" },
    },
    chips: [
      { title: "Caçador de Leads", text: "em produção", live: true },
      { title: "Nota da IA", text: "para cada empresa", live: false },
    ],
  },

  sections: {
    projects: "Projetos que já rodam.",
    services: "O que eu construo.",
    servicesIntro: "Desenho e entrego soluções com IA que cortam custo, aceleram times e viram vantagem competitiva.",
    process: "Como começa.",
    about: "Quem constrói.",
    faq: "Perguntas frequentes.",
  },

  manifesto:
    "Não vendo hype. Eu entrego IA que roda em produção — agentes, automações e produtos que resolvem problemas reais, medidos em horas economizadas e receita gerada.",

  stats: [
    { value: 6, suffix: "+", label: "anos escrevendo software" },
    { value: 15, suffix: "+", label: "projetos entregues" },
    { value: 5, suffix: "", label: "empresas atendidas" },
    { value: 11, suffix: "\u00A0bi", label: "tokens de IA processados por mês" },
  ],

  /** Large tiles show `phrase` + `detail` (the on-screen split of `desc`); `desc` stays whole for SEO. */
  services: [
    {
      id: "01",
      title: "Agentes de IA",
      desc: "Agentes autônomos que executam tarefas de ponta a ponta: atendimento, vendas, backoffice e operações.",
      phrase: "Atendimento, vendas, backoffice e operações.",
      detail: "Agentes autônomos que executam tarefas de ponta a ponta.",
      tags: ["LLMs", "Tool use", "MCP"],
    },
    {
      id: "02",
      title: "RAG & Conhecimento",
      desc: "Sua base de documentos vira um cérebro consultável, com respostas citando a fonte e zero alucinação tolerada.",
      tags: ["Embeddings", "Vector DB", "Evals"],
    },
    {
      id: "03",
      title: "Automação Inteligente",
      desc: "Fluxos que leem, decidem e agem. Processos manuais de horas viram segundos.",
      tags: ["Workflows", "Integrações", "APIs"],
    },
    {
      id: "04",
      title: "Produtos com IA",
      desc: "Do protótipo ao SaaS em produção: arquitetura, front, back, infraestrutura e observabilidade.",
      phrase: "Do protótipo ao SaaS em produção.",
      detail: "Arquitetura, front, back, infraestrutura e observabilidade.",
      tags: ["Next.js", "Node", "Cloud"],
    },
  ],

  /** Gallery order on the page (approved in the prototype); JSON-LD keeps the array order. */
  workOrder: ["Caçador de Leads", "Atendimento com IA", "CRM de consórcio", "MES", "Inmap Fiberdocs"],

  work: [
    {
      title: "Inmap Fiberdocs",
      media: { kind: "cover", src: "/work/fiberdocs.jpg", width: 1200, height: 600, alt: "Selo de 3× campeão na pesquisa Marcas de Destaque RTI" },
      image: "/work/fiberdocs.jpg",
      category: "IXC Soft",
      year: "2020—2026",
      desc: "De desenvolvedor a tech lead em 6 anos. Documentação e projeto de redes de fibra óptica para provedores de internet: mapa da rede, caixas, cabos e conexões, na web e no app.",
      metric: "3× campeão · Marcas de Destaque RTI",
      hue: 210,
      url: "https://wiki-erp.ixcsoft.com.br/documentacao/menu-sistema/inmap/fiberdocs/introducao-ao-fiberdocs",
      linkLabel: "Documentação",
    },
    {
      title: "Caçador de Leads",
      featured: true,
      media: {
        kind: "laptop",
        src: "/work/cacador/cacador-poster.webp",
        width: 1280,
        height: 800,
        alt: "Caçador de Leads em uso: a busca por clínicas odontológicas, as empresas com a nota da IA, o funil e a tela Hoje (empresas fictícias)",
        video: "/work/cacador/cacador-loop.mp4",
      },
      image: "/work/cacador/cacador-poster.webp",
      category: "Prospecção com IA",
      year: "2026",
      desc: "Encontra empresas no Google Maps, no Instagram e no Facebook por segmento e cidade, dá uma nota com IA pelo que você vende e leva a venda num funil feito para o telefone e o WhatsApp.",
      metric: "Em produção",
      hue: 200,
      url: "https://cacadordeleads.com",
    },
    {
      title: "Atendimento com IA",
      media: { kind: "phone", src: "/work/telas/whatsapp-celular.webp", width: 780, height: 1688, alt: "Exemplo de conversa no WhatsApp: o assistente de IA entende um áudio e marca o compromisso na agenda" },
      image: "/work/telas/whatsapp-celular.webp",
      category: "WhatsApp com IA",
      year: "2026",
      desc: "Atende pelo WhatsApp com a API oficial da Meta. A IA entende texto, áudio e foto e marca o compromisso no Google Agenda; a equipe assume a conversa, transfere e é avisada quando o cliente fica sem resposta.",
      metric: "API oficial da Meta",
      hue: 145,
    },
    {
      title: "CRM de consórcio",
      media: { kind: "laptop", src: "/work/telas/crm-desktop.webp", width: 1760, height: 1100, alt: "Funil de vendas do CRM de consórcio com a empresa de exemplo (dados fictícios)" },
      image: "/work/telas/crm-desktop.webp",
      category: "Vendas para corretoras",
      year: "2026",
      desc: "Funil, tela do dia, simulador, propostas e comissões num sistema multiempresa: cada corretora só enxerga os próprios dados, e o consultor, só os clientes dele.",
      metric: "Multiempresa, web e celular",
      hue: 220,
    },
    {
      title: "MES",
      media: { kind: "monitor", src: "/work/mes.png", width: 640, height: 400, alt: "Tela do MES no chão de fábrica" },
      image: "/work/mes.png",
      category: "Sistema de fábrica · indústria de aço",
      year: "2026",
      desc: "Sistema de chão de fábrica que substitui software legado módulo a módulo. IA converte desenhos PDF/DXF em programas de máquina.",
      metric: "Rodando na fábrica",
      hue: 340,
    },
  ] as {
    title: string;
    category: string;
    year: string;
    desc: string;
    metric: string;
    hue: number;
    image: string;
    url?: string;
    /** Label of the card link; "Visitar" when absent. */
    linkLabel?: string;
    /** The highlighted project: first in the gallery, with the "Destaque" badge. */
    featured?: boolean;
    /** `video` (laptop only): a muted loop that plays on the screen; `src` is its poster. */
    media: { kind: "phone" | "laptop" | "monitor" | "cover"; src: string; width: number; height: number; alt: string; video?: string };
  }[],

  techSheet,
  stack: techSheet.flatMap((g) => g.items),

  steps: [
    { title: "Conversa", text: "Você me conta o problema pelo WhatsApp. Sem formulário." },
    { title: "Proposta", text: "Eu desenho a solução e te mando escopo, prazo e valor por escrito." },
    { title: "Produção", text: "Construo, coloco no ar e acompanho os números com você." },
  ],

  /** "Quem constrói" bio: plain text, bold runs and company references (rendered from `companies`). */
  about: [
    "Sou ",
    { strong: "Junior Pescador" },
    ", engenheiro de IA e desenvolvedor de software. Fui de desenvolvedor a tech lead no ",
    { strong: "Inmap Fiberdocs" },
    ", da IXC Soft, 3× campeão na pesquisa Marcas de Destaque da RTI. Hoje crio soluções com IA para empresas como cofundador da ",
    { company: "presenza" },
    " e sócio proprietário da ",
    { company: "pescador" },
    ".",
  ] as (string | { strong: string } | { company: "presenza" | "pescador" })[],

  finalCta: {
    title: "Tem um processo que devia ser automático?",
    text: "Me conta pelo WhatsApp. A gente descobre juntos onde a IA resolve.",
    cta: "Conversar no WhatsApp",
  },

  faq: [
    {
      q: "Quem é Junior Pescador?",
      a: "Junior Pescador é engenheiro de IA e desenvolvedor de software. Foi de desenvolvedor a tech lead no Inmap Fiberdocs, da IXC Soft, e hoje cria soluções com IA para empresas.",
    },
    {
      q: "Que tipo de solução com IA você desenvolve?",
      a: "Agentes de IA que executam tarefas de ponta a ponta, RAG (busca em documentos com citação da fonte), automações inteligentes de processos e produtos SaaS com IA, do protótipo à produção.",
    },
    {
      q: "Você cria agentes de IA para WhatsApp?",
      a: "Sim. Construo atendimento com IA no WhatsApp pela API oficial da Meta: a IA entende texto, áudio e foto, marca compromissos no Google Agenda e passa a conversa para a equipe quando é preciso.",
    },
    {
      q: "Quanto custa um projeto?",
      a: "Depende do problema e do tamanho da solução. Depois da primeira conversa você recebe escopo, prazo e valor por escrito.",
    },
    {
      q: "Quais projetos você já entregou?",
      a: "Entre os principais: Caçador de Leads (encontra empresas, dá uma nota com IA e leva a venda num funil), atendimento com IA no WhatsApp, um CRM para corretoras de consórcio, um MES para a indústria do aço e o Inmap Fiberdocs (documentação de redes de fibra óptica, 3× campeão na pesquisa Marcas de Destaque da RTI).",
    },
    {
      q: "Com quais tecnologias você trabalha?",
      a: "TypeScript, Python, Next.js, React, Node.js, modelos da OpenAI e da Anthropic, LangGraph, PostgreSQL com pgvector, Redis, Docker, AWS e Railway.",
    },
    {
      q: "Como contratar ou falar com você?",
      a: "Pelo WhatsApp (54) 99955-0395 ou pelo e-mail ltdapescador@gmail.com.",
    },
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/JuniorPescador" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/junior-pescador-171764133" },
  ],
} as const;

export type Site = typeof site;

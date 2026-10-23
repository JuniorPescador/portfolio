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

  /** Companies named in "Quem constrói". The link shows the name; swap `url` when the custom domain is live. */
  companies: {
    presenza: { name: "Presenza Soluções" },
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
      "Junior Pescador é engenheiro de IA com 6 anos de experiência. Desenvolve agentes de IA, RAG, automações e produtos com IA em produção para empresas no Brasil.",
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
    kicker: "Engenharia de IA para empresas",
    lines: ["Eu construo", "sistemas que", "pensam."],
    sub: "Desenho e entrego soluções com IA que cortam custo, aceleram times e viram vantagem competitiva.",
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
        sub: "Agentes no WhatsApp, sistema de fábrica, gestão de frotas: soluções com IA rodando todos os dias, do desenho ao deploy.",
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
      laptop: { src: "/work/telas/agentes-desktop.webp", width: 1760, height: 1100, alt: "Agentes, funcionários de IA no WhatsApp, aberto no computador" },
      phone: { src: "/work/telas/trecho-celular.webp", width: 780, height: 1688, alt: "Trecho, gestão de frotas, aberto no celular" },
    },
    chips: [
      { title: "Agentes", text: "em produção", live: true },
      { title: "Trecho", text: "web + app do motorista", live: false },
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
  workOrder: ["Agentes", "MES", "Trecho", "Jornal IA", "Inmap Fiberdocs"],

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
    },
    {
      title: "Agentes",
      media: { kind: "phone", src: "/work/telas/agentes-celular.webp", width: 780, height: 1688, alt: "Agentes aberto no celular" },
      image: "/work/agentes.jpg",
      category: "Funcionários de IA no WhatsApp",
      year: "2026",
      desc: "SaaS que vende agentes de IA prontos para empresas. Cada agente roda sobre um núcleo comum: número próprio, cobrança, painel e custo medido por ação.",
      metric: "Em produção",
      hue: 265,
      url: "https://agentes.presenzasolucoes.com",
    },
    {
      title: "Trecho",
      media: { kind: "laptop", src: "/work/telas/trecho-desktop.webp", width: 1760, height: 1100, alt: "Trecho aberto no computador" },
      image: "/work/trecho.jpg",
      category: "Torre de controle para frotas",
      year: "2026",
      desc: "Radar de fretes, alocação da frota, app do motorista com GPS e foto do canhoto, e lucro real por viagem para donos de caminhão.",
      metric: "Web + app mobile",
      hue: 30,
    },
    {
      title: "Jornal IA",
      media: { kind: "phone", src: "/work/telas/jornal-celular.webp", width: 780, height: 1688, alt: "Jornal IA aberto no celular" },
      image: "/work/jornal.jpg",
      category: "Curadoria diária com LLM",
      year: "2026",
      desc: "Lê ~30 fontes toda madrugada, filtra e monta a edição do dia com IA. O modelo só escolhe IDs, então não inventa links.",
      metric: "Todo dia às 05:00",
      hue: 160,
      url: "https://jornal.presenzasolucoes.com/",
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
    media: { kind: "phone" | "laptop" | "monitor" | "cover"; src: string; width: number; height: number; alt: string };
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
      a: "Junior Pescador é engenheiro de IA e desenvolvedor de software com 6 anos de experiência. Foi de desenvolvedor a tech lead no Inmap Fiberdocs, da IXC Soft, e hoje cria soluções com IA para empresas.",
    },
    {
      q: "Que tipo de solução com IA você desenvolve?",
      a: "Agentes de IA que executam tarefas de ponta a ponta, RAG (busca em documentos com citação da fonte), automações inteligentes de processos e produtos SaaS com IA, do protótipo à produção.",
    },
    {
      q: "Você cria agentes de IA para WhatsApp?",
      a: "Sim. O projeto Agentes, em produção, vende funcionários de IA que trabalham pelo WhatsApp, com número próprio por agente, cobrança, painel e custo medido por ação.",
    },
    {
      q: "Quanto custa um projeto?",
      a: "Depende do problema e do tamanho da solução. Depois da primeira conversa você recebe escopo, prazo e valor por escrito.",
    },
    {
      q: "Quais projetos você já entregou?",
      a: "Entre os principais: Inmap Fiberdocs (documentação de redes de fibra óptica, 3× campeão na pesquisa Marcas de Destaque da RTI), Agentes (funcionários de IA no WhatsApp), Trecho (gestão de frotas de caminhões), Jornal IA (curadoria diária de notícias com LLM) e um MES para a indústria do aço.",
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

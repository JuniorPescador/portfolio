// Single source of truth for every text on the site.
// Replace the placeholders below with your real data.

export const site = {
  name: "Junior Pescador",
  firstName: "Junior",
  lastName: "Pescador",
  role: "AI Engineer",
  location: "Brasil",
  timezone: "America/Sao_Paulo",
  email: "ltdapescador@gmail.com",
  whatsapp: {
    number: "5554999550395",
    message: "Oi Junior! Vi seu portfólio e quero conversar sobre um projeto.",
  },
  available: true,

  hero: {
    kicker: "Engenharia de IA para empresas",
    lines: ["Eu construo", "sistemas que", "pensam."],
    sub: "6 anos transformando código em produto. Hoje, desenho e entrego soluções com IA que cortam custo, aceleram times e viram vantagem competitiva.",
  },

  manifesto:
    "Não vendo hype. Eu entrego IA que roda em produção — agentes, automações e produtos que resolvem problemas reais, medidos em horas economizadas e receita gerada.",

  stats: [
    { value: 6, suffix: "+", label: "anos escrevendo software" },
    { value: 15, suffix: "+", label: "projetos entregues" },
    { value: 5, suffix: "", label: "empresas atendidas" },
    { value: 11, suffix: "\u00A0bi", label: "tokens de IA processados por mês" },
  ],

  services: [
    {
      id: "01",
      title: "Agentes de IA",
      desc: "Agentes autônomos que executam tarefas de ponta a ponta: atendimento, vendas, backoffice e operações.",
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
      tags: ["Next.js", "Node", "Cloud"],
    },
  ],

  work: [
    {
      title: "Inmap Fiberdocs",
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
      image: "/work/trecho.jpg",
      category: "Torre de controle para frotas",
      year: "2026",
      desc: "Radar de fretes, alocação da frota, app do motorista com GPS e foto do canhoto, e lucro real por viagem para donos de caminhão.",
      metric: "Web + app mobile",
      hue: 30,
    },
    {
      title: "Jornal IA",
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
  }[],

  stack: [
    "TypeScript",
    "Python",
    "Next.js",
    "React",
    "Node.js",
    "OpenAI",
    "Anthropic",
    "LangGraph",
    "PostgreSQL",
    "pgvector",
    "Redis",
    "Docker",
    "AWS",
    "Railway",
    "Three.js",
  ],

  socials: [
    { label: "GitHub", href: "https://github.com/JuniorPescador" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/junior-pescador-171764133" },
  ],
} as const;

export type Site = typeof site;

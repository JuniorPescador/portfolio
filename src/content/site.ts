// Single source of truth for every text on the site.
// Replace the placeholders below with your real data.

export const site = {
  name: "Junior Pescador",
  firstName: "Junior",
  lastName: "Pescador",
  role: "AI Engineer",
  location: "Brasil",
  timezone: "America/Sao_Paulo",
  email: "contato@juniorpescador.dev",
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
    { value: 40, suffix: "+", label: "projetos entregues" },
    { value: 12, suffix: "", label: "empresas atendidas com IA" },
    { value: 1, suffix: "M+", label: "requisições de LLM por mês" },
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
      title: "Atlas",
      category: "Agente de atendimento",
      year: "2026",
      desc: "Agente omnichannel que resolve 72% dos tickets sem humano.",
      metric: "−72% tickets",
      hue: 265,
    },
    {
      title: "Lumen",
      category: "RAG corporativo",
      year: "2025",
      desc: "Busca semântica sobre 2M de documentos jurídicos com citação.",
      metric: "2M docs",
      hue: 190,
    },
    {
      title: "Forge",
      category: "Automação de backoffice",
      year: "2025",
      desc: "Pipeline que lê notas fiscais, valida e lança no ERP sozinho.",
      metric: "−40h/semana",
      hue: 320,
    },
    {
      title: "Pulse",
      category: "SaaS de analytics com IA",
      year: "2024",
      desc: "Dashboards que explicam os números em linguagem natural.",
      metric: "8k usuários",
      hue: 150,
    },
  ],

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
    { label: "LinkedIn", href: "https://linkedin.com/in/" },
    { label: "X", href: "https://x.com/" },
  ],
} as const;

export type Site = typeof site;

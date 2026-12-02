import type { Texts } from "./texts";

export const pt: Texts = {
  role: "Engenheiro de IA",
  location: "Brasil",
  whatsappMessage: "Oi Junior! Vi seu portfólio e quero conversar sobre um projeto.",
  photoAlt: "Junior Pescador sorrindo, de camisa preta, sentado numa plateia de teatro",

  nav: { labels: ["Projetos", "Serviços", "Sobre", "Contato"], cta: "Conversar" },

  seo: {
    title: "Junior Pescador — Engenheiro de IA | Agentes e automação",
    description:
      "Engenheiro de IA no Brasil que atende empresas do mundo todo. Junior Pescador cria agentes de IA, RAG, automações e produtos com IA em produção.",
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
    ogAlt: "Junior Pescador — Engenheiro de IA. Sistemas com IA que trabalham pela sua empresa.",
  },

  hero: {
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
    laptopAlt: "Funil de vendas do Caçador de Leads aberto no computador, com empresas fictícias",
    phoneAlt: "Tela Hoje do Caçador de Leads aberta no celular, com empresas fictícias",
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
    { suffix: "+", label: "anos escrevendo software" },
    { suffix: "+", label: "projetos entregues" },
    { suffix: "", label: "empresas atendidas" },
    { suffix: " bi", label: "tokens de IA processados por mês" },
  ],

  services: [
    {
      title: "Agentes de IA",
      desc: "Agentes autônomos que executam tarefas de ponta a ponta: atendimento, vendas, backoffice e operações.",
      phrase: "Atendimento, vendas, backoffice e operações.",
      detail: "Agentes autônomos que executam tarefas de ponta a ponta.",
      tags: ["LLMs", "Tool use", "MCP"],
    },
    {
      title: "RAG & Conhecimento",
      desc: "Sua base de documentos vira um cérebro consultável, com respostas citando a fonte e zero alucinação tolerada.",
      tags: ["Embeddings", "Vector DB", "Evals"],
    },
    {
      title: "Automação Inteligente",
      desc: "Fluxos que leem, decidem e agem. Processos manuais de horas viram segundos.",
      tags: ["Workflows", "Integrações", "APIs"],
    },
    {
      title: "Produtos com IA",
      desc: "Do protótipo ao SaaS em produção: arquitetura, front, back, infraestrutura e observabilidade.",
      phrase: "Do protótipo ao SaaS em produção.",
      detail: "Arquitetura, front, back, infraestrutura e observabilidade.",
      tags: ["Next.js", "Node", "Cloud"],
    },
  ],

  work: {
    inmap: {
      title: "Inmap Fiberdocs",
      category: "IXC Soft",
      desc: "De desenvolvedor a tech lead em 6 anos. Documentação e projeto de redes de fibra óptica para provedores de internet: mapa da rede, caixas, cabos e conexões, na web e no app.",
      metric: "3× campeão · Marcas de Destaque RTI",
      alt: "Selo de 3× campeão na pesquisa Marcas de Destaque RTI",
      linkLabel: "Documentação",
    },
    cacador: {
      title: "Caçador de Leads",
      category: "Prospecção com IA",
      desc: "Encontra empresas no Google Maps, no Instagram e no Facebook por segmento e cidade, dá uma nota com IA pelo que você vende e leva a venda num funil feito para o telefone e o WhatsApp.",
      metric: "Em produção",
      alt: "Caçador de Leads em uso: a busca por clínicas odontológicas, as empresas com a nota da IA, o funil e a tela Hoje (empresas fictícias)",
    },
    whatsapp: {
      title: "Atendimento com IA",
      category: "WhatsApp com IA",
      desc: "Atende pelo WhatsApp com a API oficial da Meta. A IA entende texto, áudio e foto e marca o compromisso no Google Agenda; a equipe assume a conversa, transfere e é avisada quando o cliente fica sem resposta.",
      metric: "API oficial da Meta",
      alt: "Exemplo de conversa no WhatsApp: o assistente de IA entende um áudio e marca o compromisso na agenda",
    },
    crm: {
      title: "CRM de consórcio",
      category: "Vendas para corretoras",
      desc: "Funil, tela do dia, simulador, propostas e comissões num sistema multiempresa: cada corretora só enxerga os próprios dados, e o consultor, só os clientes dele.",
      metric: "Multiempresa, web e celular",
      alt: "Funil de vendas do CRM de consórcio com a empresa de exemplo (dados fictícios)",
    },
    mes: {
      title: "MES",
      category: "Sistema de fábrica · indústria de aço",
      desc: "Sistema de chão de fábrica que substitui software legado módulo a módulo. IA converte desenhos PDF/DXF em programas de máquina.",
      metric: "Rodando na fábrica",
      alt: "Tela do MES no chão de fábrica",
    },
  },

  techSheetTitle: "Ficha técnica",
  techGroups: { languages: "Linguagens", ai: "IA", data: "Dados", web: "Web e apps", infra: "Infra" },

  steps: [
    { title: "Conversa", text: "Você me conta o problema pelo WhatsApp. Sem formulário." },
    { title: "Proposta", text: "Eu desenho a solução e te mando escopo, prazo e valor por escrito." },
    { title: "Produção", text: "Construo, coloco no ar e acompanho os números com você." },
  ],

  about: [
    "Sou ",
    { strong: "Junior Pescador" },
    ", engenheiro de IA e desenvolvedor de software. Fui de desenvolvedor a tech lead no ",
    { strong: "Inmap Fiberdocs" },
    ", da IXC Soft, 3× campeão na pesquisa Marcas de Destaque da RTI. Hoje crio soluções com IA para empresas como cofundador da ",
    { company: "presenza" },
    " e sócio proprietário da ",
    { company: "pescador" },
    ". Trabalho do Brasil e atendo empresas do mundo todo.",
  ],

  finalCta: {
    title: "Tem um processo que devia ser automático?",
    text: "Me conta pelo WhatsApp. A gente descobre juntos onde a IA resolve.",
    cta: "Conversar no WhatsApp",
    emailLead: "ou escreva para",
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
      a: "Pelo WhatsApp (54) 99955-0395 ou pelo e-mail ltdapescador@gmail.com. Trabalho do Brasil e atendo empresas do mundo todo.",
    },
  ],

  ui: {
    sections: "Seções",
    social: "Redes",
    email: "E-mail",
    language: "Idioma",
    numbers: "Em números",
    manifesto: "Manifesto",
    featured: "Destaque",
    visit: "Visitar",
    gallery: "Projetos, role para o lado",
    goToProject: "Ir para o projeto",
    project: "Projeto",
    previousProject: "Projeto anterior",
    nextProject: "Próximo projeto",
  },

  meta: {
    country: "Brasil",
    knowsAbout: [
      "Inteligência artificial",
      "Agentes de IA",
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Automação de processos",
    ],
    serviceCatalog: "Serviços de IA",
    selectedProjects: "Projetos selecionados",
    llms: {
      about: "Sobre",
      services: "Serviços",
      projects: "Projetos",
      numbers: "Números",
      technologies: "Tecnologias",
      contact: "Contato",
      site: "Site",
      languages: "Idiomas",
    },
  },
};

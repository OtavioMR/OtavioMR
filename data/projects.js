// Para trocar um placeholder pelo print real: salve o PNG/WebP 1280x720 em
// assets/projects/ e altere apenas o campo "image" abaixo (e no README).
// "short" aparece no card; "description" e "highlights" aparecem na página do projeto.
window.PROJECTS = [
  {
    id: 'blog',
    featured: true,
    title: 'Blog Full Stack',
    context: 'Projeto autoral · solo',
    role: 'Arquitetura, frontend, backend e deploy',
    short: 'Plataforma de blog com área autenticada, publicação de artigos e API própria em NestJS, com login seguro (JWT + 2FA) e filas assíncronas.',
    description: 'Plataforma de blog com área autenticada, publicação de artigos e API própria. O backend em NestJS implementa autenticação JWT com 2FA (TOTP), filas assíncronas com BullMQ/Redis para e-mails e processamento de imagens, rate limiting, health checks e rastreamento com OpenTelemetry. A API é documentada em Swagger e testada com Vitest.',
    highlights: [
      'Autenticação com JWT e Passport, mais 2FA por TOTP (otplib).',
      'Filas com BullMQ e Redis para envio de e-mails e processamento de imagens.',
      'Segurança com Helmet e rate limiting (Throttler).',
      'Observabilidade com OpenTelemetry e health checks.',
      'API documentada com Swagger e testes com Vitest.',
      'Frontend em Next.js, React e TypeScript, publicado em staging na Vercel.'
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'NestJS', 'PostgreSQL', 'TypeORM', 'Redis', 'BullMQ', 'JWT + 2FA', 'Swagger'],
    image: 'assets/projects/blog.svg',
    imageAlt: 'Tela principal do Blog Full Stack',
    links: [
      { label: 'Frontend', url: 'https://github.com/OtavioMR/Front-Blog', kind: 'repo' },
      { label: 'Backend', url: 'https://github.com/OtavioMR/Backend-Blog', kind: 'repo' },
      { label: 'Demo (staging)', url: 'https://griforio-staging.vercel.app', kind: 'deploy' }
    ]
  },
  {
    id: 'chamada-usp',
    title: 'Chamada USP',
    context: 'Uso real · solo',
    role: 'API e interface web',
    short: 'Sistema de controle de presença usado em aulas, com registro por QR Code, API em NestJS e interface web em React.',
    description: 'Sistema de controle de presença usado em aulas. A API em NestJS cuida de autenticação, das chamadas e da geração de QR Code para registrar presença, e se integra a APIs do Google. A interface web em React é usada para abrir chamadas e consultar os registros.',
    highlights: [
      'Registro de presença por QR Code.',
      'Autenticação com JWT e senhas protegidas com bcrypt.',
      'Integração com APIs do Google.',
      'Interface em React com React Router e TypeScript.'
    ],
    tags: ['NestJS', 'TypeORM', 'JWT', 'QR Code', 'Google APIs', 'React', 'TypeScript'],
    image: 'assets/projects/chamada-usp.svg',
    imageAlt: 'Tela de listagem de chamadas do Chamada USP',
    links: [
      { label: 'API', url: 'https://github.com/OtavioMR/Chamada-USP-API', kind: 'repo' },
      { label: 'Web', url: 'https://github.com/OtavioMR/ChamadaUSP-WEB', kind: 'repo' }
    ]
  },
  {
    id: 'recytech',
    title: 'RecyTech',
    context: 'Projeto Integrador · FATEC · equipe',
    role: 'Backend/APIs (principal) · apoio no frontend',
    short: 'Plataforma de apoio à coleta de recicláveis para catadores e cooperativas, com duas APIs (PostgreSQL e MongoDB) e mapa de pontos de coleta.',
    description: 'Plataforma de apoio à coleta de recicláveis para catadores e cooperativas. São duas APIs NestJS, uma relacional (TypeORM + PostgreSQL, documentada em Swagger) e outra em MongoDB, com cadastro, autenticação, pedidos de coleta e tipos de material. O front em React mostra pontos de coleta em mapa (Leaflet).',
    highlights: [
      'Duas APIs NestJS: uma relacional (PostgreSQL) e outra em MongoDB (Mongoose).',
      'Cadastro, autenticação, pedidos de coleta e tipos de material.',
      'Documentação da API em Swagger.',
      'Pontos de coleta exibidos em mapa com Leaflet.'
    ],
    tags: ['NestJS', 'PostgreSQL', 'MongoDB', 'TypeORM', 'Mongoose', 'JWT', 'React', 'Leaflet'],
    image: 'assets/projects/recytech.svg',
    imageAlt: 'Interface principal do RecyTechWeb',
    links: [
      { label: 'Web', url: 'https://github.com/OtavioMR/RecyTechWeb', kind: 'repo' },
      { label: 'API (SQL)', url: 'https://github.com/OtavioMR/RecyTechAPIBack', kind: 'repo' },
      { label: 'API (Mongo)', url: 'https://github.com/OtavioMR/RecyTechAPIMongo', kind: 'repo' },
      { label: 'Demo', url: 'https://recy-tech-web.vercel.app', kind: 'deploy' }
    ]
  },
  {
    id: 'workflow-fatec',
    title: 'WorkFlow FATEC · Helpdesk',
    context: 'Projeto acadêmico · FATEC · equipe',
    role: 'Arquitetura da API, rotas, regras de negócio e documentação',
    short: 'Portal de atendimento acadêmico com chamados, notificações em tempo real e API REST nível 3 (HATEOAS) em Fastify.',
    description: 'Portal de atendimento acadêmico com chamados, conversa e anexos, catálogo de serviços, setores e papéis, notificações em tempo real via WebSocket, e-mails automáticos e auditoria. A API em Fastify + Prisma/MySQL segue REST nível 3 (HATEOAS), valida dados com Zod, usa JWT com refresh token e Argon2 e é documentada em Swagger. Os testes de integração usam Testcontainers.',
    highlights: [
      'API REST nível 3 (HATEOAS) em Fastify, com Prisma e MySQL.',
      'Validação de entrada com Zod e documentação em Swagger.',
      'JWT com refresh token e hash de senha com Argon2.',
      'Notificações em tempo real por WebSocket e e-mails automáticos.',
      'Testes de integração com Vitest e Testcontainers; Docker e CI.'
    ],
    tags: ['Fastify', 'TypeScript', 'Prisma', 'MySQL', 'Zod', 'WebSocket', 'HATEOAS', 'Swagger', 'Docker'],
    image: 'assets/projects/workflow-fatec.svg',
    imageAlt: 'Swagger UI com os endpoints da API WorkFlow FATEC',
    links: [
      { label: 'Backend', url: 'https://github.com/4dsm2026/backend_fatecProjeto', kind: 'repo' },
      { label: 'Documentação', url: 'https://4dsm2026.github.io/docs_fatecProjeto/', kind: 'docs' }
    ]
  },
  {
    id: 'hobbieshub',
    title: 'HobbiesHub',
    context: 'Projeto acadêmico · TCC do Técnico em Informática',
    role: 'Desenvolvimento full stack',
    short: 'Rede para pessoas com hobbies em comum, com grupos por interesse e mensagens em tempo real, feita em C# com ASP.NET.',
    description: 'Rede para pessoas com hobbies em comum: perfis, criação de grupos por interesse, feed de atividades e mensagens em tempo real com Firebase Realtime Database. Feito em C# com ASP.NET.',
    highlights: [
      'Perfis, grupos por interesse e feed de atividades.',
      'Mensagens em tempo real com Firebase Realtime Database.',
      'Aplicação em C# com ASP.NET.'
    ],
    tags: ['C#', 'ASP.NET', '.NET', 'Firebase'],
    image: 'assets/projects/hobbieshub.svg',
    imageAlt: 'Tela principal do HobbiesHub',
    links: [
      { label: 'Repositório', url: 'https://github.com/OtavioMR/HobbiesHub-ASP.NET-', kind: 'repo' }
    ]
  }
];

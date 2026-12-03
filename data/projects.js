// Para trocar um placeholder pelo print real: salve o PNG/WebP 1280x720 em
// assets/projects/ e altere apenas o campo "image" abaixo (e no README).
window.PROJECTS = [
  {
    id: 'blog',
    featured: true,
    title: 'Blog Full Stack',
    context: 'Projeto autoral · solo',
    role: 'Arquitetura, frontend, backend e deploy',
    summary: 'Plataforma de blog com área autenticada, publicação de artigos e API própria. O backend em NestJS implementa autenticação JWT com 2FA (TOTP), filas assíncronas com BullMQ/Redis para e-mails e processamento de imagens, rate limiting, health checks e rastreamento com OpenTelemetry. A API é documentada em Swagger e testada com Vitest.',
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
    summary: 'Sistema de controle de presença usado em aulas. A API em NestJS cuida de autenticação, das chamadas e da geração de QR Code para registrar presença, e se integra a APIs do Google. A interface web em React é usada para abrir chamadas e consultar os registros.',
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
    summary: 'Plataforma de apoio à coleta de recicláveis para catadores e cooperativas. São duas APIs NestJS, uma relacional (TypeORM + PostgreSQL, documentada em Swagger) e outra em MongoDB, com cadastro, autenticação, pedidos de coleta e tipos de material. O front em React mostra pontos de coleta em mapa (Leaflet).',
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
    summary: 'Portal de atendimento acadêmico com chamados, conversa e anexos, catálogo de serviços, setores e papéis, notificações em tempo real via WebSocket, e-mails automáticos e auditoria. A API em Fastify + Prisma/MySQL segue REST nível 3 (HATEOAS), valida dados com Zod, usa JWT com refresh token e Argon2 e é documentada em Swagger. Os testes de integração usam Testcontainers.',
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
    summary: 'Rede para pessoas com hobbies em comum: perfis, criação de grupos por interesse, feed de atividades e mensagens em tempo real com Firebase Realtime Database. Feito em C# com ASP.NET.',
    tags: ['C#', 'ASP.NET', '.NET', 'Firebase'],
    image: 'assets/projects/hobbieshub.svg',
    imageAlt: 'Tela principal do HobbiesHub',
    links: [
      { label: 'Repositório', url: 'https://github.com/OtavioMR/HobbiesHub-ASP.NET-', kind: 'repo' }
    ]
  }
];

// UI strings for each supported language. Keys are referenced in index.html through
// data-i18n (plain text), data-i18n-html (trusted markup from this file only) and
// data-i18n-attr ("attribute:key" pairs separated by ";").
// Portuguese is the source language; keep both dictionaries with the same keys.
const TRANSLATIONS = {
  pt: {
    "meta.title": "Portfólio pessoal | Cíntia Belém",
    "meta.description": "Desenvolvedora backend em Java, Kotlin e Spring, em microsserviços e monolitos.",
    "lang.group": "Idioma",

    "nav.about": "Sobre",
    "nav.education": "Formação",
    "nav.projects": "Projetos",
    "nav.achievements": "Conquistas",
    "nav.recommendations": "Recomendações",
    "nav.contact": "Contato",

    "hero.role": "Desenvolvedora backend",
    "hero.lead": "Construo serviços em Java e Kotlin com Spring, em microsserviços e monolitos.",
    "hero.ctaProjects": "Ver projetos",
    "hero.ctaContact": "Entrar em contato",
    "hero.microservices": "Microsserviços",
    "hero.agenticAi": "IA agêntica",
    "hero.badge": "Aberta a oportunidades",

    "about.title": "Sobre",
    "about.headline": "Da gestão da informação ao código: <mark>tecnologia como condutora de mudanças</mark>.",
    "about.p1": "Sou desenvolvedora backend e trabalho com Java, Kotlin e Spring, em microsserviços e monolitos.",
    "about.p2": "Cheguei ao código depois de 8 anos em gestão da informação no ensino superior, onde liderei equipes, treinei pessoas, mapeei processos e transformei dados em relatórios e dashboards. Essa bagagem aparece no meu jeito de desenvolver: atenção à organização da informação, à documentação e a quem vai usar o sistema.",
    "about.p3": "Uso IA agêntica no dia a dia de desenvolvimento, com foco em revisão crítica, testes e decisões de arquitetura que continuam sendo minhas.",
    "about.p4": "Sou carioca do subúrbio, fã de Milton Nascimento e eterna caçadora de mim. Já fui revisora de textos, técnica de informática, bibliotecária, normalizadora, garçonete e vendedora. Acredito na transformação social pela educação e vejo a tecnologia como condutora dessas mudanças.",
    "about.fact1.value": "8 anos",
    "about.fact1.label": "em gestão da informação e ensino superior",
    "about.fact2.label": "com Spring no backend",
    "about.fact3.value": "3 formações",
    "about.fact3.label": "tecnologia, dados e biblioteconomia",

    "education.title": "Formação",

    "projects.title": "Projetos",
    "projects.subtitle": "Repositórios em Java, Kotlin e Spring no GitHub.",
    "projects.filterGroup": "Filtrar por linguagem",
    "projects.all": "Todos",
    "projects.empty": "Projetos em breve.",

    "achievements.title": "Conquistas",
    "achievements.place": "3º",
    "achievements.placeLabel": "lugar",
    "achievements.event": "WoHackathon Rio · Dezembro de 2026 · Ecossistema Solana",
    "achievements.description": "Conecta pessoas em busca da primeira experiência profissional a necessidades reais de organizações da sociedade civil. Voluntários realizam tarefas remotamente, a organização avalia o trabalho e emite um certificado assinado pela própria carteira na Solana, que qualquer pessoa pode verificar na blockchain sem depender da plataforma.",
    "achievements.roleTitle": "Meu papel",
    "achievements.role1": "Análise da integração da solução com a blockchain Solana",
    "achievements.role2": "Definição das etapas rastreáveis do processo e das vantagens do uso de blockchain",
    "achievements.role3": "Condução da discussão sobre o problema a ser resolvido",
    "achievements.role4": "Orquestração do desenvolvimento assistido por IA",
    "achievements.role5": "Construção do pitch",
    "achievements.teamTitle": "Equipe",
    "achievements.link": "Ver anúncio da WoHackers ↗",

    "recommendations.title": "Recomendações",
    "recommendations.subtitle": "O que dizem pessoas que trabalharam comigo.",
    "recommendations.linkedin": "Ver no LinkedIn ↗",
    "recommendations.translationNote": "",

    "contact.title": "Vamos <span>conversar</span>?",
    "contact.text": "Aberta a conversas sobre oportunidades e projetos backend. O caminho mais rápido é o LinkedIn.",
    "contact.email": "E-mail",
    "contact.copy": "Copiar e-mail",
    "contact.copied": "E-mail copiado",

    "footer.builtBy": "Desenvolvido por Cíntia Belém",
    "footer.hosting": "Publicado no GitHub Pages"
  },
  en: {
    "meta.title": "Personal portfolio | Cíntia Belém",
    "meta.description": "Backend developer working with Java, Kotlin and Spring, in microservices and monoliths.",
    "lang.group": "Language",

    "nav.about": "About",
    "nav.education": "Education",
    "nav.projects": "Projects",
    "nav.achievements": "Achievements",
    "nav.recommendations": "Recommendations",
    "nav.contact": "Contact",

    "hero.role": "Backend developer",
    "hero.lead": "I build services in Java and Kotlin with Spring, in microservices and monoliths.",
    "hero.ctaProjects": "See projects",
    "hero.ctaContact": "Get in touch",
    "hero.microservices": "Microservices",
    "hero.agenticAi": "Agentic AI",
    "hero.badge": "Open to opportunities",

    "about.title": "About",
    "about.headline": "From information management to code: <mark>technology as a driver of change</mark>.",
    "about.p1": "I'm a backend developer working with Java, Kotlin and Spring, in microservices and monoliths.",
    "about.p2": "I came to code after 8 years in information management in higher education, where I led teams, trained people, mapped processes and turned data into reports and dashboards. That background shows in the way I develop: attention to how information is organized, to documentation and to the people who will use the system.",
    "about.p3": "I use agentic AI in my day-to-day development, focusing on critical review, testing and architecture decisions that remain my own.",
    "about.p4": "I'm a carioca from the suburbs of Rio de Janeiro, a Milton Nascimento fan and forever a \"caçadora de mim\", always in search of myself. I've worked as a proofreader, IT technician, librarian, documentation standards specialist, waitress and salesperson. I believe in social transformation through education and see technology as the driver of that change.",
    "about.fact1.value": "8 years",
    "about.fact1.label": "in information management and higher education",
    "about.fact2.label": "with Spring on the backend",
    "about.fact3.value": "3 degrees",
    "about.fact3.label": "technology, data and library science",

    "education.title": "Education",

    "projects.title": "Projects",
    "projects.subtitle": "Java, Kotlin and Spring repositories on GitHub.",
    "projects.filterGroup": "Filter by language",
    "projects.all": "All",
    "projects.empty": "Projects coming soon.",

    "achievements.title": "Achievements",
    "achievements.place": "3rd",
    "achievements.placeLabel": "place",
    "achievements.event": "WoHackathon Rio · December 2026 · Solana ecosystem",
    "achievements.description": "Connects people looking for their first professional experience with real needs of civil society organizations. Volunteers complete tasks remotely, the organization reviews the work and issues a certificate signed by its own Solana wallet, which anyone can verify on the blockchain without depending on the platform.",
    "achievements.roleTitle": "My role",
    "achievements.role1": "Analysis of the solution's integration with the Solana blockchain",
    "achievements.role2": "Definition of the traceable steps of the process and the advantages of using blockchain",
    "achievements.role3": "Leading the discussion about the problem to be solved",
    "achievements.role4": "Orchestration of AI-assisted development",
    "achievements.role5": "Building the pitch",
    "achievements.teamTitle": "Team",
    "achievements.link": "See the WoHackers announcement ↗",

    "recommendations.title": "Recommendations",
    "recommendations.subtitle": "What people who worked with me say.",
    "recommendations.linkedin": "See on LinkedIn ↗",
    "recommendations.translationNote": "Translated from the original in Portuguese",

    "contact.title": "Let's <span>talk</span>",
    "contact.text": "Open to conversations about backend opportunities and projects. The fastest way to reach me is LinkedIn.",
    "contact.email": "Email",
    "contact.copy": "Copy email",
    "contact.copied": "Email copied",

    "footer.builtBy": "Built by Cíntia Belém",
    "footer.hosting": "Published on GitHub Pages"
  }
};

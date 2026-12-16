// Featured projects. Add one object per repository; the page renders them in this order.
// "lang" drives the filter buttons and the colored dot (supported: "Java", "Kotlin").
// "tags" accepts any labels, e.g. "Spring Boot", "SQL Server".
// "description" accepts { pt, en } for the language switch; a plain string is shown in both languages.
const PROJECTS = [
  {
    name: "raizes-do-nordeste",
    description: {
      pt: "API REST para uma rede de lanchonetes: pedidos por canal, estoque por unidade, pagamento simulado e auditoria, com autenticação JWT por perfil.",
      en: "REST API for a chain of snack bars: orders by channel, stock per unit, simulated payment and auditing, with role-based JWT authentication."
    },
    lang: "Java",
    tags: ["Spring Boot", "Spring Security", "JWT", "JPA"],
    url: "https://github.com/cintiambelem/raizes-do-nordeste"
  }
];

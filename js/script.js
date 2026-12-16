(function () {
  "use strict";

  const EDUCATION = [
    { when: "Tecnólogo", what: "Análise e Desenvolvimento de Sistemas", where: "UNINTER", current: true },
    { when: "Pós-graduação", what: "Big Data e Inteligência de Mercado", where: "ESPM" },
    { when: "Bacharelado", what: "Biblioteconomia", where: "UNIRIO" }
  ];
  const LANGUAGE_COLORS = { Java: "#e76f00", Kotlin: "#7f52ff" };
  const FILTERS = ["Todos", "Java", "Kotlin"];
  const EMAIL = "cintiambelem@gmail.com";

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]
  ));

  function renderEducation() {
    document.getElementById("edu").innerHTML = EDUCATION.map((e) => `
      <div><small>${e.when}</small><h3>${e.what}</h3><b class="${e.current ? "now" : ""}">${e.where}</b></div>`).join("");
  }

  function setupProjects() {
    const grid = document.getElementById("grid");
    const filters = document.getElementById("filters");
    const projects = typeof PROJECTS !== "undefined" ? PROJECTS : [];
    let current = "Todos";

    function render() {
      // Show only filters for languages that have at least one project; hide the bar if there is a single language.
      const available = FILTERS.filter((f) => f === "Todos" || projects.some((p) => p.lang === f));
      filters.hidden = available.length <= 2;
      filters.innerHTML = available.map((f) =>
        `<button type="button" id="f-${f}" aria-pressed="${f === current}">${f}</button>`).join("");

      const visible = projects.filter((p) => current === "Todos" || p.lang === current);
      grid.innerHTML = visible.length === 0
        ? "<p class=\"empty\">Projetos em breve.</p>"
        : visible.map((p) => `
          <a class="card" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">
            <div class="top"><span class="lang"><i style="background:${LANGUAGE_COLORS[p.lang] || "#9fa3aa"}"></i>${escapeHtml(p.lang || "")}</span><span class="arrow">↗</span></div>
            <h3>${escapeHtml(p.name)}</h3>
            <p>${escapeHtml(p.description)}</p>
            <div class="tags">${(p.tags || []).map((t) => `<span>${escapeHtml(t)}</span>`).join("")}</div>
          </a>`).join("");
    }

    filters.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      current = button.textContent;
      render();
      document.getElementById("f-" + current).focus();
    });
    render();
  }

  function renderRecommendations() {
    const container = document.getElementById("recs");
    const items = typeof RECOMMENDATIONS !== "undefined" ? RECOMMENDATIONS : [];
    const initials = (name) => name.split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    container.innerHTML = items.map((r) => `
      <figure class="rec">
        <blockquote>${r.text.map((t) => `<p>${escapeHtml(t)}</p>`).join("")}</blockquote>
        <figcaption>
          <span class="avatar" aria-hidden="true">${escapeHtml(initials(r.author))}</span>
          <span><strong>${escapeHtml(r.author)}</strong><small>${escapeHtml(r.role)}</small><small>${escapeHtml(r.relation)} · ${escapeHtml(r.date)}</small></span>
        </figcaption>
      </figure>`).join("");
  }

  function setupCopyEmail() {
    const button = document.getElementById("copy");
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        button.textContent = "E-mail copiado";
      } catch (error) {
        button.textContent = EMAIL;
      }
      setTimeout(() => { button.textContent = "Copiar e-mail"; }, 2200);
    });
  }

  renderEducation();
  setupProjects();
  renderRecommendations();
  setupCopyEmail();
})();

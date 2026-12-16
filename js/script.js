(function () {
  "use strict";

  const SUPPORTED_LANGUAGES = ["pt", "en"];
  const HTML_LANG = { pt: "pt-BR", en: "en" };
  const STORAGE_KEY = "lang";

  const EDUCATION = [
    { when: { pt: "Tecnólogo", en: "Technologist degree" }, what: { pt: "Análise e Desenvolvimento de Sistemas", en: "Systems Analysis and Development" }, where: "UNINTER", current: true },
    { when: { pt: "Pós-graduação", en: "Postgraduate specialization" }, what: { pt: "Big Data e Inteligência de Mercado", en: "Big Data and Market Intelligence" }, where: "ESPM" },
    { when: { pt: "Bacharelado", en: "Bachelor's degree" }, what: { pt: "Biblioteconomia", en: "Library Science" }, where: "UNIRIO" }
  ];
  const LANGUAGE_COLORS = { Java: "#e76f00", Kotlin: "#7f52ff" };
  const ALL = "all";
  const FILTERS = [ALL, "Java", "Kotlin"];
  const EMAIL = "cintiambelem@gmail.com";

  let language = "pt";

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c]
  ));

  // Returns the UI string for the current language, falling back to Portuguese.
  const t = (key) => {
    const dictionary = TRANSLATIONS[language] || TRANSLATIONS.pt;
    return key in dictionary ? dictionary[key] : (TRANSLATIONS.pt[key] ?? key);
  };

  // Data fields may be a plain string (same in every language) or an object keyed by language.
  const localize = (value) => (value !== null && typeof value === "object"
    ? (value[language] ?? value.pt ?? "")
    : (value ?? ""));

  function resolveInitialLanguage() {
    const fromQuery = new URLSearchParams(window.location.search).get("lang");
    if (SUPPORTED_LANGUAGES.includes(fromQuery)) return fromQuery;

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED_LANGUAGES.includes(stored)) return stored;
    } catch (error) {
      // Storage can be blocked (privacy mode); fall through to the browser language.
    }

    const preferred = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "pt"];
    const match = preferred.map((l) => String(l).toLowerCase().slice(0, 2)).find((l) => SUPPORTED_LANGUAGES.includes(l));
    return match || "en";
  }

  function applyStaticTexts() {
    document.documentElement.lang = HTML_LANG[language];
    document.title = t("meta.title");

    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    // Only markup authored in js/i18n.js goes through innerHTML.
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attribute, key] = pair.split(":").map((part) => part.trim());
        if (attribute && key) el.setAttribute(attribute, t(key));
      });
    });

    document.querySelectorAll(".lang-switch button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    });
  }

  function renderEducation() {
    document.getElementById("edu").innerHTML = EDUCATION.map((e) => `
      <div><small>${escapeHtml(localize(e.when))}</small><h3>${escapeHtml(localize(e.what))}</h3><b class="${e.current ? "now" : ""}">${escapeHtml(e.where)}</b></div>`).join("");
  }

  const projectsView = (function () {
    const grid = document.getElementById("grid");
    const filters = document.getElementById("filters");
    const projects = typeof PROJECTS !== "undefined" ? PROJECTS : [];
    let current = ALL;

    function render() {
      // Show only filters for languages that have at least one project; hide the bar if there is a single language.
      const available = FILTERS.filter((f) => f === ALL || projects.some((p) => p.lang === f));
      filters.hidden = available.length <= 2;
      filters.innerHTML = available.map((f) =>
        `<button type="button" id="f-${f}" data-filter="${f}" aria-pressed="${f === current}">${escapeHtml(f === ALL ? t("projects.all") : f)}</button>`).join("");

      const visible = projects.filter((p) => current === ALL || p.lang === current);
      grid.innerHTML = visible.length === 0
        ? `<p class="empty">${escapeHtml(t("projects.empty"))}</p>`
        : visible.map((p) => `
          <a class="card" href="${escapeHtml(p.url)}" target="_blank" rel="noopener">
            <div class="top"><span class="lang"><i style="background:${LANGUAGE_COLORS[p.lang] || "#9fa3aa"}"></i>${escapeHtml(p.lang || "")}</span><span class="arrow">↗</span></div>
            <h3>${escapeHtml(p.name)}</h3>
            <p>${escapeHtml(localize(p.description))}</p>
            <div class="tags">${(p.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("")}</div>
          </a>`).join("");
    }

    filters.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-filter]");
      if (!button) return;
      current = button.dataset.filter;
      render();
      document.getElementById("f-" + current).focus();
    });

    return { render };
  })();

  function renderRecommendations() {
    const container = document.getElementById("recs");
    const items = typeof RECOMMENDATIONS !== "undefined" ? RECOMMENDATIONS : [];
    const initials = (name) => name.split(" ").filter(Boolean).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    const note = t("recommendations.translationNote");
    // Translated quotes are flagged, since the authors wrote them in Portuguese.
    container.innerHTML = items.map((r) => {
      const paragraphs = localize(r.text);
      const translated = language !== "pt" && !Array.isArray(r.text);
      return `
      <figure class="rec">
        <blockquote>${paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}</blockquote>
        ${translated && note ? `<p class="rec-note">${escapeHtml(note)}</p>` : ""}
        <figcaption>
          <span class="avatar" aria-hidden="true">${escapeHtml(initials(r.author))}</span>
          <span><strong>${escapeHtml(r.author)}</strong><small>${escapeHtml(r.role)}</small><small>${escapeHtml(localize(r.relation))} · ${escapeHtml(localize(r.date))}</small></span>
        </figcaption>
      </figure>`;
    }).join("");
  }

  function setupCopyEmail() {
    const button = document.getElementById("copy");
    let resetTimer;
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        button.textContent = t("contact.copied");
      } catch (error) {
        button.textContent = EMAIL;
      }
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { button.textContent = t("contact.copy"); }, 2200);
    });
  }

  function setLanguage(next, persist) {
    if (!SUPPORTED_LANGUAGES.includes(next)) return;
    language = next;
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (error) { /* storage unavailable: keep choice for this visit only */ }
    }
    applyStaticTexts();
    renderEducation();
    projectsView.render();
    renderRecommendations();
  }

  function setupLanguageSwitch() {
    document.querySelector(".lang-switch").addEventListener("click", (event) => {
      const button = event.target.closest("button[data-lang]");
      if (button && button.dataset.lang !== language) setLanguage(button.dataset.lang, true);
    });
  }

  setupLanguageSwitch();
  setupCopyEmail();
  setLanguage(resolveInitialLanguage(), false);
})();

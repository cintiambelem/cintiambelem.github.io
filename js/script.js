(function () {
  "use strict";

  function createProjectCard(project) {
    const card = document.createElement("a");
    card.className = "card";
    card.href = project.url;
    card.target = "_blank";
    card.rel = "noopener";

    const title = document.createElement("h3");
    title.textContent = project.name;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tagList = document.createElement("ul");
    tagList.className = "tags";
    (project.tags || []).forEach(function (tag) {
      const item = document.createElement("li");
      item.textContent = tag;
      tagList.appendChild(item);
    });

    card.append(title, description, tagList);
    return card;
  }

  function renderProjects() {
    const container = document.getElementById("project-list");
    const projects = typeof PROJECTS !== "undefined" ? PROJECTS : [];

    if (projects.length === 0) {
      const empty = document.createElement("p");
      empty.className = "empty";
      empty.textContent = "Projetos em breve.";
      container.appendChild(empty);
      return;
    }

    projects.forEach(function (project) {
      container.appendChild(createProjectCard(project));
    });
  }

  renderProjects();
  document.getElementById("year").textContent = new Date().getFullYear();
})();

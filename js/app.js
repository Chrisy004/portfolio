// Rendering logic. Reads the PROJECTS array from data.js.
// Runs on both index.html (card grid) and project.html (single detail view).

function renderGrid() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;

  grid.innerHTML = PROJECTS.map((p) => `
    <a class="card" href="project.html?slug=${encodeURIComponent(p.slug)}">
      <span class="status">${escapeHtml(p.status)}</span>
      <h2>${escapeHtml(p.name)}</h2>
      <p class="tagline">${escapeHtml(p.tagline)}</p>
      <div class="tool-tags">
        ${p.tools.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
      </div>
    </a>
  `).join("");
}

function renderDetail() {
  const container = document.getElementById("project-detail");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("slug");
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    container.innerHTML = `<p>Project not found. <a href="index.html">Back to all projects</a>.</p>`;
    return;
  }

  document.title = `${project.name} - Chris's Projects`;

  container.innerHTML = `
    <span class="status">${escapeHtml(project.status)}</span>
    <h1>${escapeHtml(project.name)}</h1>
    <p class="tagline">${escapeHtml(project.tagline)}</p>

    <section>
      <h3>What it does</h3>
      <p>${escapeHtml(project.description)}</p>
    </section>

    <section>
      <h3>Tools</h3>
      <div class="tool-tags">
        ${project.tools.map((t) => `<span>${escapeHtml(t)}</span>`).join("")}
      </div>
    </section>

    <section>
      <h3>How it works</h3>
      <p>${escapeHtml(project.workflow)}</p>
    </section>

    <section>
      <h3>How it came about</h3>
      <p>${escapeHtml(project.origin)}</p>
    </section>

    <section>
      <h3>Notes &amp; recommendations</h3>
      <p>${escapeHtml(project.recommendations)}</p>
    </section>
  `;
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

renderGrid();
renderDetail();

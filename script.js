/* ============ EDIT YOUR CONTENT HERE ============ */
const SITE = {
  name: "Hyoeun Kelly Kang",
  about: [
    "a research-driven designer, creative director, and emerging curator working across art, design, and architecture. With an academic background in psychological sciences and cognitive science, my practice draws from disciplines including anthropology, philosophy, technology, and the built environment to investigate the relationship between larger systems and human experience.",
    "My work spans spatial and graphic design, visual communication, creative direction, and curatorial practice. Grounded in interdisciplinary research, I approach these fields as interconnected modes of inquiry and expression, translating complex ideas into visual languages, environments, and experiences. I am particularly interested in how material, spatial, cultural, and technological systems shape human perception, cognition, and behavior."
  ],
  // About page contact list. `href` makes it a link; leave it out for plain text.
  contact: [
    { label: "hyoeunkelly@gmail.com", href: "mailto:hyoeunkelly@gmail.com" },
    { label: "Instagram", href: "https://instagram.com/kivestudio" },
    { label: "b. Seoul, based in Los Angeles" }
  ]
};

// The filter menu. Each project's `type` uses names from this list.
const TYPES = ["Art Curation", "Research", "Creative Strategy", "Design"];

// Add a project = copy one block. Shown in this order on the index.
// `cover` = the grid image. `images` = stacked top to bottom on the project page.
// Leave any field as "" to hide it.
const PROJECTS = [
  {
    slug: "ctrl-save",
    title: "Ctrl+Save",
    client: "Kive Studio",
    type: ["Art Curation", "Design"],
    date: "October 2026",
    location: "Art/Space 114, Los Angeles",
    role: "Co-curator, Exhibition Designer, Programming Director, Producer, Graphic Designer",
    team: { "Collaborator": "Isabel Murphy" },
    cover: "ctrl_save_devin.png",
    images: ["ctrl_save_devin.png", "ctrl_save_alice.png", "DSC00558.png", "ctrl_save_romi.png", "ctrl_save_shuruq.png", "DSC00923.png", "DSC00519.png", "ctrl_save2.png"],
    description: [
      "Ctrl+Save is an interdisciplinary group exhibition curated and produced by Kive Studio, bringing together eight artists working across installation, sculpture, moving image, performance, and interactive art. Exploring the intersections of perception, memory, and systems of control, the exhibition examines how technological and cultural systems shape what is recorded, reproduced, preserved, and made visible.",
      "As Co-Curator and Creative Producer, I led curatorial research and conceptual development, working closely with artists and collaborators to translate the exhibition's framework into a cohesive spatial and experiential environment. My role extended across exhibition design, spatial planning, creative direction, technical coordination, partnerships, and public programming, overseeing the project from initial research through installation and realization.",
      "Situated within Art/Space 114, a former bank building in Downtown Los Angeles, the exhibition also engages the architectural and institutional history of its site, reframing a former infrastructure of financial exchange as a space for artistic experimentation and cultural dialogue."
    ]
  },
  {
    slug: "agathus-studios",
    title: "Living Archive Shop",
    client: "Living Archive Shop by Agathus Studios",
    type: ["Art Curation", "Creative Strategy", "Design"],
    date: "2026",
    location: "",
    role: "Art Director, Creative Strategy, Set Designer",
    team: { "Photographer": "Liz Carababas" },
    cover: "HERO_IMAGE_2_FINAL_APPROVED_EDIT", "EC-Agathus-LilyClark-Fountain-72.jpg", "Extended background bench.png
", "EC-Agathus-Gallery-091626-10.jpg",
    // "campaign photo 1", "agathus1.png", "agathus2", "agathus3" are empty files on GitHub — re-upload them, then add them back here
    images: ["EC-Agathus-LilyClark-Fountain-72.jpg"],
    description: [
      "As Artistic Director for Agathus Studios’ showroom, retail, and client projects, I developed an artist program that integrates contemporary art into the studio’s broader design practice. I curate and source artists and artworks for residential and commercial environments, develop artist collaborations and commissions, and shape the visual language of the showroom and its public-facing programming. My role spans artistic direction, creative strategy, graphic design, and creative production for the studio's showroom, retail shop, and architectural projects."
    ]
  },
  {
    slug: "restorative-environments",
    title: "Restorative Environments",
    type: ["Research"],
    date: "January - August 2024",
    location: "UC San Diego, La Jolla",
    role: "Research Assistant",
    team: { "Principal Investigator": "Dr. David Kirsh" },
    cover: "eye_tracking_li2021_web.mp4",
    images: ["eye_tracking_li2021_web.mp4", "biophillic.png"],
    description: [
  "An interdisciplinary research project led by Dr. David Kirsh at UC San Diego, using virtual reality to study how architectural environments and multisensory design affect psychological and physiological stress, and whether natural materials like wood support recovery.",
  "As Research Assistant, I reviewed literature across architecture, environmental psychology, neuroscience, and biophilic design to inform the experimental framework, researching stress biomarkers, environmental variables, and 3D assets for immersive VR testing rooms. This culminated in a handbook synthesizing 150+ publications, which critically evaluates past study methods and translates their gaps into criteria for more rigorous VR experiments."
]
  },
  {
    slug: "agathus-showroom",
    title: "Agathus Studios Showroom",
    client: "Agathus Studios",
    type: ["Design"],
    date: "2025 – 2026",
    location: "",
    role: "UI/UX Designer",
    cover: "",            // add an image file name
    images: [],
    description: [
      "As Artistic Director for Agathus Studios’ showroom, retail, and client projects, I developed an artist program that integrates contemporary art into the studio’s broader design practice. I curate and source artists and artworks for residential and commercial environments, develop artist collaborations and commissions, and shape the visual language of the showroom and its public-facing programming. My role spans artistic direction, creative strategy, graphic design, and creative production for the studio's showroom, retail shop, and architectural projects."
    ]
  },
  {
    slug: "Embodied Frequencies",
    title: "Embodied Frequencies: Group Exhibition",
    client: "Kive Studio",
    type: ["Art Curation", "Design"],
    date: "August 2025",
    location: "Echo Park, Los Angeles, CA",
    role: "Co-curator, Program Director, Exhibition Designer, Producer",
    cover: "",            // add an image file name
    images: [],
    description: [
      "As Artistic Director for Agathus Studios’ showroom, retail, and client projects, I developed an artist program that integrates contemporary art into the studio’s broader design practice. I curate and source artists and artworks for residential and commercial environments, develop artist collaborations and commissions, and shape the visual language of the showroom and its public-facing programming. My role spans artistic direction, creative strategy, graphic design, and creative production for the studio's showroom, retail shop, and architectural projects."
    ]
  },
];
/* ================================================= */

const $ = s => document.querySelector(s);
const view = $("#view");
let activeType = null;

$("#siteName").textContent = SITE.name;

/* ---------- filters ---------- */
const toggle = $("#filterToggle"), list = $("#filterList");
list.hidden = true;
list.innerHTML = TYPES.map(t => `<li><button type="button" aria-pressed="false" data-type="${t}">${t}</button></li>`).join("");
toggle.onclick = () => {
  const open = list.hidden;
  list.hidden = !open;
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = `Filters [ ${open ? "-" : "+"} ]`;
  if (!open) setFilter(null);            // closing the menu clears the filter
};
list.onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  setFilter(activeType === b.dataset.type ? null : b.dataset.type);
};
function setFilter(t) {
  activeType = t;
  list.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.type === t));
  let shown = 0;
  document.querySelectorAll(".tile").forEach(el => {
    const ok = !t || el.dataset.types.split("|").includes(t);
    el.hidden = !ok; shown += ok;
  });
  const empty = $(".empty"); if (empty) empty.hidden = shown > 0;
}

/* ---------- views ---------- */
const field = (k, v) => v ? `<dt>${k}</dt><dd>${v}</dd>` : "";
// .mp4 / .webm / .mov play as silent looping video; anything else is an image
const media = (src, alt, lazy = true) => /\.(mp4|webm|mov)$/i.test(src)
  ? `<video src="${src}" autoplay muted loop playsinline preload="metadata" aria-label="${alt}"></video>`
  : `<img src="${src}" alt="${alt}"${lazy ? ' loading="lazy"' : ""}>`;

function renderIndex() {
  view.innerHTML = `
    <section class="grid" aria-label="Projects">
      ${PROJECTS.map(p => `
        <a class="tile" href="#/project/${p.slug}" data-types="${p.type.join("|")}">
          ${p.cover ? media(p.cover, p.title) : `<span class="no-cover">${p.title}</span>`}
          <div class="over" aria-hidden="true">
            <h2>${p.title}</h2>
            <dl>
              ${field("Type", p.type.join(", "))}
              ${field("Date", p.date)}
              ${field("Location", p.location)}
              ${field("Role", p.role)}
            </dl>
          </div>
          <p class="cap">${p.title}<span>${p.type.join(", ")}</span></p>
        </a>`).join("")}
    </section>
    <p class="empty" hidden>Nothing here yet.</p>`;
  setFilter(activeType);
}

function renderProject(p) {
  const i = PROJECTS.indexOf(p);
  const prev = PROJECTS[(i - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  const row = (k, v, cls = "") => v ? `<div class="row ${cls}"><span class="k">${k}</span><span class="v">${v}</span></div>` : "";
  const team = Object.entries(p.team || {});
  view.innerHTML = `
    <article class="project">
      <aside class="credits">
        <h1>Project Credits</h1>
        ${row("Title & Client", `<em>${p.title}</em>${p.client ? `, ${p.client}` : ""}`)}
        ${row("Type", p.type.join(", "))}
        ${row("Date", p.date)}
        ${row("Location", p.location)}
        ${row("Role", p.role, "gap")}
        ${team.length ? row("Team", `<span class="team">${team.map(([k, v]) => `<span class="k">${k}</span><span>${v}</span>`).join("")}</span>`, "gap") : ""}
        ${row("Description", `<span class="desc">${p.description.map(t => `<p>${t}</p>`).join("")}</span>`, "gap")}
        ${PROJECTS.length > 1 ? `<nav class="pager"><a href="#/project/${prev.slug}">← ${prev.title}</a><a href="#/project/${next.slug}">${next.title} →</a></nav>` : ""}
      </aside>
      <div class="stack">
        ${p.images.filter(Boolean).map((s, j) => media(s, `${p.title} — image ${j + 1}`, j > 0)).join("")}
      </div>
    </article>`;
}

function renderAbout() {
  view.innerHTML = `
    <section class="about">
      <aside class="credits">
        <h1>Contact</h1>
        ${SITE.contact.map(c => `<div>${c.href ? `<a href="${c.href}" style="text-decoration:underline"${c.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${c.label}</a>` : c.label}</div>`).join("")}
      </aside>
      <div class="bio">${SITE.about.map(t => `<p>${t}</p>`).join("")}</div>
    </section>`;
}

/* ---------- routing: #/  #/project/slug  #/about ---------- */
function route() {
  const [, page, slug] = location.hash.split("/");
  const project = page === "project" && PROJECTS.find(p => p.slug === slug);
  document.body.classList.toggle("is-index", !project && page !== "about");
  $("#navAbout").toggleAttribute("aria-current", page === "about");
  if (project) { renderProject(project); document.title = `${project.title} — ${SITE.name}`; }
  else if (page === "about") { renderAbout(); document.title = `About — ${SITE.name}`; }
  else { renderIndex(); document.title = `${SITE.name} — Portfolio`; }
  window.scrollTo(0, 0);
}
addEventListener("hashchange", route);
route();

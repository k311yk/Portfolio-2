/* ============ EDIT YOUR CONTENT HERE ============ */
const SITE = {
  name: "Hyoeun Kelly Kang",
  role: "Researcher, Designer & Producer",
  about: [
    "a research-driven designer, creative director, and emerging curator working across art, design, and architecture. With an academic background in psychological sciences and cognitive science, my practice draws from disciplines including anthropology, philosophy, technology, and the built environment to investigate the relationship between larger systems and human experience.",
    "My work spans spatial and graphic design, visual communication, creative direction, and curatorial practice. Grounded in interdisciplinary research, I approach these fields as interconnected modes of inquiry and expression, translating complex ideas into visual languages, environments, and experiences. I am particularly interested in how material, spatial, cultural, and technological systems shape human perception, cognition, and behavior."
  ],
  // Contact column. `href` makes it a link; leave it out for plain text.
  contact: [
    { label: "hyoeunkelly@gmail.com", href: "mailto:hyoeunkelly@gmail.com" },
    { label: "Instagram", href: "https://instagram.com/kivestudio" },
    { label: "b. Seoul" },
    { label: "Based in Los Angeles" }
  ]
};

// Add a project = copy one block. Listed top to bottom, numbered automatically.
// `scatter` = optional portrait images shown below the slider (leave [] for none).
const PROJECTS = [
  { slug: "ctrl-save", title: "Ctrl+Save", year: "2026",
    subtitle: ["Kive Studio", "Exhibition & Curation"],
    images: ["ctrl_save2.png", "ctrl_save_alice.png", "DSC00558.png", "DSC00787.png", "ctrl_save_romi.png", "ctrl_save_shuruq.png", "ctrl_save_devin.png", "DSC00923.png", "DSC00519.png"],
    text: [
      "Ctrl+Save is an interdisciplinary group exhibition curated and produced by Kive Studio, bringing together eight artists working across installation, sculpture, moving image, performance, and interactive art. Exploring the intersections of perception, memory, and systems of control, the exhibition examines how technological and cultural systems shape what is recorded, reproduced, preserved, and made visible.",
      "As Co-Curator and Creative Producer, I led curatorial research and conceptual development, working closely with artists and collaborators to translate the exhibition's framework into a cohesive spatial and experiential environment. My role extended across exhibition design, spatial planning, creative direction, technical coordination, partnerships, and public programming, overseeing the project from initial research through installation and realization.",
      "Situated within Art/Space 114, a former bank building in Downtown Los Angeles, the exhibition also engages the architectural and institutional history of its site, reframing a former infrastructure of financial exchange as a space for artistic experimentation and cultural dialogue."
    ],
    role: { Role: "Co-curator, Exhibition Designer, Programming Director, Producer, Graphic Designer", For: "Kive Studio", Team: "Isabel Murphy" },
    scatter: [] },

  { slug: "agathus-studios", title: "Agathus Studios", year: "2024–26",
    subtitle: ["Agathus Studios", "Artistic Direction"],
    images: ["agathus4.png", "agathus5.png"],
    text: [
      "As Artistic Director for Agathus Studios’ showroom, retail, and client projects, I developed an artist program that integrates contemporary art into the studio’s broader design practice. I curate and source artists and artworks for residential and commercial environments, develop artist collaborations and commissions, and shape the visual language of the showroom and its public-facing programming. My role spans artistic direction, creative strategy, graphic design, and creative production for the studio's showroom, retail shop, and architectural projects."
    ],
    role: { Role: "Art & Creative Director, Graphic Designer, Producer", Client: "Agathus Studios" },
    scatter: [] }
];
/* ================================================= */

const $ = (s, r = document) => r.querySelector(s);
const pad = i => String(i + 1).padStart(2, "0") + ".";

document.title = `${SITE.name} — Portfolio`;
$("#siteName").textContent = SITE.name;
$("#siteRole").textContent = SITE.role;
$("#bio").innerHTML = SITE.about.map(t => `<p>${t}</p>`).join("");
$("#contact").innerHTML = SITE.contact.map(c => c.href
  ? `<li><a href="${c.href}"${c.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${c.label}</a></li>`
  : `<li class="plain">${c.label}</li>`).join("");

$("#index").innerHTML = PROJECTS.map((p, i) =>
  `<li><a href="#${p.slug}"><span class="n">${pad(i)}</span><span class="t">${p.title}</span><span class="y">${p.year}</span></a></li>`).join("");

$("#projects").innerHTML = PROJECTS.map((p, i) => `
  <article class="project" id="${p.slug}">
    <div class="p-num">${pad(i)}</div>
    <div class="p-body">
      <header class="p-head">
        <h3>${p.title}</h3><span class="p-year">${p.year}</span>
        ${p.subtitle.map(s => `<span class="p-sub">${s}</span>`).join("")}
      </header>
      ${p.images.length ? `
      <div class="slider" tabindex="0" aria-roledescription="carousel" aria-label="${p.title} images (use arrow keys)">
        <div class="track">${p.images.map((s, j) => `<img src="${s}" alt="${p.title} image ${j + 1}" draggable="false" ${j ? 'loading="lazy"' : ""}>`).join("")}</div>
        <button class="zone prev" aria-label="Previous image"></button>
        <button class="zone next" aria-label="Next image"></button>
      </div>
      <div class="caption"><span>${p.title}</span><span class="count" aria-live="polite"></span></div>` : ""}
      <div class="p-text">
        <div>${p.text.map(t => `<p>${t}</p>`).join("")}</div>
        <dl class="credits">${Object.entries(p.role).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl>
      </div>
      ${p.scatter.length ? `<div class="scatter">${p.scatter.map((s, j) => `<figure><img src="${s}" alt="${p.title} detail ${j + 1}" loading="lazy"></figure>`).join("")}</div>` : ""}
    </div>
  </article>`).join("");

// one independent slider per project
document.querySelectorAll(".project").forEach(proj => {
  const box = $(".slider", proj); if (!box) return;
  const track = $(".track", box), count = $(".count", proj), n = track.children.length;
  let i = 0, x0 = null;
  const go = d => { i = (i + d + n) % n; track.style.transform = `translateX(${-i * 100}%)`; count.textContent = `${i + 1} / ${n}`; };
  go(0);
  if (n < 2) { box.querySelectorAll(".zone").forEach(z => z.hidden = true); return; }
  $(".prev", box).onclick = () => go(-1);
  $(".next", box).onclick = () => go(1);
  box.addEventListener("keydown", e => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); });
  box.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  box.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); x0 = null; });
});

// highlight the project in the index as you scroll past it
const links = new Map([...document.querySelectorAll(".index a")].map(a => [a.hash.slice(1), a]));
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  links.forEach(a => a.removeAttribute("aria-current"));
  links.get(e.target.id)?.setAttribute("aria-current", "true");
}), { rootMargin: "-30% 0px -60% 0px" });
document.querySelectorAll(".project").forEach(p => spy.observe(p));

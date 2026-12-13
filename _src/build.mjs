// Static site generator. No dependencies.  Run:  node _src/build.mjs
import { writeFileSync, mkdirSync, existsSync, rmSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { site, person, hero, intro, projects, skills, training, experience, principles, education } from "./data.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STAMP = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, "");
const TODAY = new Date().toISOString().slice(0, 10);
const OG = "/assets/og.png";

const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p) => site.url + p;
const caseProjects = projects.filter((p) => p.caseStudy);

// ── Images referenced by pages are tracked so the build can fail on missing files
const referenced = new Set();
const img = (src, alt, w, h, extra = "") => {
  referenced.add(src);
  return `<img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}" ${extra}>`;
};

// ── JSON-LD
const personNode = {
  "@type": "Person",
  "@id": abs("/#person"),
  name: person.fullName,
  alternateName: person.variants.filter((v) => v !== person.fullName),
  givenName: "Chigaemezu",
  familyName: "Amadi",
  jobTitle: person.roleShort,
  description: person.summary,
  email: "mailto:" + person.email,
  telephone: person.phoneE164,
  url: abs("/"),
  address: { "@type": "PostalAddress", addressCountry: person.countryCode },
  nationality: { "@type": "Country", name: person.country },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Calabar", address: { "@type": "PostalAddress", addressCountry: "NG" } },
  knowsLanguage: person.languages,
  knowsAbout: [
    "AI training and evaluation", "Data annotation", "Data analysis", "Data visualisation", "Microsoft Excel", "Power BI",
    "Demographic and Health Surveys", "Social policy research", "Health research", "Women's health", "Mental health", "Child health",
    "Survey design", "Scientific literature research", "Information synthesis", "Physiology",
  ],
  hasOccupation: {
    "@type": "Occupation",
    name: "AI Research & Evaluation and Data Analysis",
    occupationLocation: { "@type": "Country", name: person.country },
    skills: "Data analysis, Microsoft Excel, Power BI, research synthesis, survey design, health communication",
  },
  hasCredential: training.map((t) => ({ "@type": "EducationalOccupationalCredential", name: t, credentialCategory: "training" })),
  subjectOf: { "@type": "DigitalDocument", name: person.cvLabel, url: abs(person.cv), encodingFormat: "application/pdf" },
  sameAs: [person.linkedin, person.github].filter(Boolean),
};
const websiteNode = {
  "@type": "WebSite",
  "@id": abs("/#website"),
  url: abs("/"),
  name: `${person.brand} | Portfolio`,
  inLanguage: site.lang,
  publisher: { "@id": abs("/#person") },
};
const crumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: abs(path) })),
});
const jsonld = (nodes) =>
  `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [websiteNode, personNode, ...nodes] }).replace(/</g, "\\u003c")}</script>`;

// ── Shared chrome
const monogram = `<span class="mono-tile" aria-hidden="true">${person.initials[0]}<b>${person.initials[1]}</b></span>`;
const nav = [
  ["Home", "/"],
  ["About", "/about/"],
  ["Projects", "/projects/"],
  ["Experience", "/#experience"],
  ["Contact", "/#contact"],
];
const sun = `<svg class="i-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
const moon = `<svg class="i-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
const arrow = `<span aria-hidden="true">→</span>`;

function header(current) {
  const links = nav
    .map(([label, href]) => {
      const cur = href === current ? ' aria-current="page"' : "";
      return `<li><a href="${href}"${cur}>${label}</a></li>`;
    })
    .join("");
  return `<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="/" aria-label="${esc(person.brand)}, home">${monogram}<span class="brand-name">${esc(person.brand)}</span></a>
    <nav class="nav" id="site-nav" aria-label="Main">
      <ul>${links}</ul>
      <a class="btn btn-ink nav-cta" href="/#contact">Let's Work Together</a>
    </nav>
    <div class="header-tools">
      <button class="icon-btn theme-toggle" type="button" aria-label="Toggle dark theme" aria-pressed="false">${sun}${moon}</button>
      <button class="icon-btn menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu"><span class="bars" aria-hidden="true"></span></button>
    </div>
  </div>
</header>`;
}

function footer() {
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div>
      <a class="brand" href="/">${monogram}<span class="brand-name">${esc(person.brand)}</span></a>
      <p class="footer-bio">${esc(person.fullName)} (also known as ${esc(person.variants.slice(1, 3).join(" or "))}) works in AI research and evaluation, data analysis and health research, based in ${esc(person.country)}.</p>
    </div>
    <nav aria-label="Footer">
      <p class="eyebrow">Site</p>
      <ul class="footer-links">${nav.map(([l, h]) => `<li><a href="${h}">${l}</a></li>`).join("")}<li><a href="${person.cv}">CV (PDF)</a></li></ul>
    </nav>
    <div>
      <p class="eyebrow">Contact</p>
      <ul class="footer-links">
        <li><a href="mailto:${person.email}">${esc(person.email)}</a></li>
        <li><a href="tel:${person.phoneE164}">${esc(person.phone)}</a></li>
        <li><a href="${person.linkedin}" rel="me noopener" target="_blank">LinkedIn</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer-base"><p>© ${new Date().getFullYear()} ${esc(person.fullName)}. All rights reserved.</p><p class="mono">Built as static HTML · v${STAMP}</p></div>
</footer>`;
}

function page({ path, title, description, current, body, ld = [], noindex = false, type = "website", extraHead = "" }) {
  const canonical = abs(path);
  return `<!doctype html>
<html lang="${site.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}">
<link rel="canonical" href="${canonical}">
<meta name="author" content="${esc(person.fullName)}">
<meta name="theme-color" content="${site.themeLight}" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="${site.themeDark}" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${esc(person.brand)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${abs(OG)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(person.brand)}: ${esc(person.roles.join(", "))}">
<meta property="og:locale" content="en_NG">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${abs(OG)}">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wdth,wght@75..100,400..700&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/site.css?v=${STAMP}">
<script>(function(){try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch(e){}})()</script>
${extraHead}${jsonld(ld)}
</head>
<body>
${header(current)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
<script src="/assets/site.js?v=${STAMP}" defer></script>
</body>
</html>
`;
}

// ── Reusable bits
const chips = (arr, cls = "chip") => `<ul class="chips" role="list">${arr.map((c) => `<li class="${cls}">${esc(c)}</li>`).join("")}</ul>`;
const eyebrow = (text, key) => `<p class="eyebrow">${key ? esc(text).replace(esc(key), `<span class="accent">${esc(key)}</span>`) : esc(text)}</p>`;
const breadcrumb = (items) =>
  `<nav class="breadcrumb" aria-label="Breadcrumb"><ol>${items
    .map(([n, h], i) => (i === items.length - 1 ? `<li><span aria-current="page">${esc(n)}</span></li>` : `<li><a href="${h}">${esc(n)}</a></li>`))
    .join("")}</ol></nav>`;

// Typographic project visual: no fake data, just the real subject words from the CV.
const visual = (p, big = false) =>
  `<div class="pvisual${big ? " pvisual-lg" : ""}" data-domain="${esc(p.domain)}" aria-hidden="true">
  <span class="pv-head mono">${esc(p.org)}</span>
  <span class="pv-words">${p.visualWords.map((w) => `<span>${esc(w)}</span>`).join("")}</span>
  <span class="pv-foot mono"><span>${esc(p.domain)}</span><span>${esc(p.period)}</span></span>
</div>`;

const contactRows = () => `<ul class="contact-rows" role="list">
  <li><a href="mailto:${person.email}"><span class="cr-label">Email</span><span class="cr-value">${esc(person.email)}</span><span class="cr-action mono">Write ${arrow}</span></a></li>
  <li><a href="tel:${person.phoneE164}"><span class="cr-label">Phone</span><span class="cr-value">${esc(person.phone)}</span><span class="cr-action mono">Call ${arrow}</span></a></li>
  <li><a href="${person.linkedin}" target="_blank" rel="me noopener"><span class="cr-label">LinkedIn</span><span class="cr-value">in/amadi-cedar</span><span class="cr-action mono">Connect ${arrow}</span></a></li>
  <li><a href="/about/#cv"><span class="cr-label">CV</span><span class="cr-value">Read my CV</span><span class="cr-action mono">Open ${arrow}</span></a></li>
</ul>`;

// ── HOME
function home() {
  const heroSection = `<section class="hero">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow"><span class="accent">${esc(person.roles[0])}</span> | ${esc(person.roles[1])}</p>
      <h1 class="display">Hi, I'm <span class="accent">${esc(person.brand)}</span>.</h1>
      <p class="hero-sub">${esc(hero.sub)}</p>
      <p class="hero-body">${esc(hero.body)}</p>
      <div class="cta-row">
        <a class="btn btn-ink" href="/projects/">Explore My Projects</a>
        <a class="btn btn-line" href="#contact">Let's Connect</a>
      </div>
      <ul class="proof" role="list">${hero.proof.map((p) => `<li><span class="dot" aria-hidden="true"></span>${esc(p)}</li>`).join("")}</ul>
    </div>
    <div class="hero-visual">
      <div class="release" aria-label="Recent milestones">
        <div class="release-top mono"><span>release-notes.md</span><span>${esc(person.brand.toLowerCase().replace(/\s/g, "-"))}</span></div>
        <ol class="release-list">
          ${hero.log.map((e, i) => `<li class="fade-up" style="--d:${i * 90}ms"><span class="rl-tag mono">v${esc(e.tag)}</span><span class="rl-body"><strong>${esc(e.title)}</strong><span class="mono">${esc(e.note)}</span></span></li>`).join("\n          ")}
        </ol>
      </div>
      <span class="float-tag ft-1 mono">Excel · Power BI</span>
      <span class="float-tag ft-2 mono">DHS indicators</span>
      <p class="hero-caption mono">Milestones from my CV.</p>
    </div>
  </div>
</section>`;

  const facts = [
    ["Full name", person.fullName],
    ["Also known as", person.variants.slice(1, 4).join(", ")],
    ["Focus", person.roles.join(", ")],
    ["Level", person.level],
    ["Experience", person.experience],
    ["Location", person.location],
    ["Open to", person.openTo],
  ];
  const introSection = `<section class="section alt" aria-labelledby="intro-h">
  <div class="wrap">
    ${eyebrow("01 / Introduction", "Introduction")}
    <h2 id="intro-h" class="visually-hidden">Introduction</h2>
    <div class="intro-grid">
      <p class="statement">${esc(intro.statement)}</p>
      <dl class="facts">${facts.map(([k, v]) => `<div><dt class="mono">${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </div>
    <div class="caps">${intro.capabilities.map((c) => `<div class="cap"><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`).join("")}</div>
  </div>
</section>`;

  const featured = `<section class="section" id="work" aria-labelledby="work-h">
  <div class="wrap">
    ${eyebrow("02 / Selected work", "Selected work")}
    <div class="section-head"><h2 id="work-h" class="h2">Projects and research</h2><a class="link-arrow" href="/projects/">All projects ${arrow}</a></div>
    <div class="feature-list">
      ${projects
        .map(
          (p, i) => `<article class="feature${i % 2 ? " flip" : ""}">
        ${visual(p)}
        <div class="feature-copy">
          <p class="eyebrow">${esc(p.domain)}</p>
          <h3 class="h3">${esc(p.name)}</h3>
          <p class="tagline">${esc(p.tagline)}</p>
          <p>${esc(p.problem)}</p>
          <p class="meta mono">${esc(p.role)} · ${esc(p.period)} · ${esc(p.org)}</p>
          ${chips(p.stack)}
          <div class="cta-row">${
            p.caseStudy
              ? `<a class="btn btn-ink" href="/projects/${p.slug}/">Read the case study</a>`
              : `<a class="btn btn-line" href="/projects/#${p.slug}">See details</a>`
          }</div>
        </div>
      </article>`
        )
        .join("\n      ")}
    </div>
  </div>
</section>`;

  const skillsSection = `<section class="section alt" id="skills" aria-labelledby="skills-h">
  <div class="wrap">
    ${eyebrow("03 / Skills", "Skills")}
    <h2 id="skills-h" class="h2">Tools and skills</h2>
    <div class="skill-rows">
      ${skills.map((g) => `<div class="skill-row"><h3 class="mono">${esc(g.group)}</h3>${chips(g.items, "pill")}</div>`).join("\n      ")}
      <div class="skill-row"><h3 class="mono">Training &amp; certifications</h3>${chips(training, "pill")}</div>
    </div>
  </div>
</section>`;

  const expSection = `<section class="section" id="experience" aria-labelledby="exp-h">
  <div class="wrap">
    ${eyebrow("04 / Experience", "Experience")}
    <h2 id="exp-h" class="h2">Experience</h2>
    <ol class="timeline">
      ${experience
        .map(
          (e) => `<li class="tl-item">
        <div class="tl-when mono"><span>${esc(e.dates)}</span><span>${esc(e.location)}</span></div>
        <div class="tl-body">
          <p class="tl-org">${esc(e.org)}</p>
          <h3 class="h3">${esc(e.title)}</h3>
          <p>${esc(e.summary)}</p>
          <ul class="bullets">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
          ${chips(e.chips)}
        </div>
      </li>`
        )
        .join("\n      ")}
    </ol>
  </div>
</section>`;

  const howSection = `<section class="section alt" aria-labelledby="how-h">
  <div class="wrap">
    ${eyebrow("05 / How I work", "How I work")}
    <h2 id="how-h" class="h2">How I work</h2>
    <div class="principles">${principles.map((p, i) => `<div class="principle"><span class="mono">0${i + 1}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join("")}</div>
  </div>
</section>`;

  const contactSection = `<section class="section" id="contact" aria-labelledby="contact-h">
  <div class="wrap">
    <div class="contact-card">
      <div>
        <p class="eyebrow">06 / <span class="accent">Contact</span></p>
        <h2 id="contact-h" class="contact-h">Let's work together.</h2>
        <p>I'm available for part-time remote work in AI training and evaluation, data annotation, research and related technology roles. Email is the fastest way to reach me.</p>
      </div>
      ${contactRows()}
    </div>
  </div>
</section>`;

  return page({
    path: "/",
    current: "/",
    title: `${person.brand} | AI Research & Evaluation and Data Analyst in ${person.country}`,
    description: `${person.fullName} (${person.brand}) is a ${person.country}-based AI research and evaluation and data analysis professional: UNICEF Social Policy Trainee, Excel and Power BI, health research. Open to remote work.`,
    body: heroSection + introSection + featured + skillsSection + expSection + howSection + contactSection,
    ld: [{ "@type": "ProfilePage", "@id": abs("/#profile"), url: abs("/"), name: `${person.brand} | Portfolio`, mainEntity: { "@id": abs("/#person") }, isPartOf: { "@id": abs("/#website") }, dateModified: TODAY }],
  });
}

// ── ABOUT
function about() {
  const body = `<section class="section page-top">
  <div class="wrap">
    ${breadcrumb([["Home", "/"], ["About", "/about/"]])}
    <div class="about-grid">
      <div class="prose">
        ${eyebrow("About", "About")}
        <h1 class="display-2">About ${esc(person.brand)}</h1>
        <p class="lead">${esc(person.summary)}</p>
        <h2 class="h3">My story</h2>
        <p>My name is ${esc(person.fullName)}. Most people call me ${esc(person.brand)}. I'm studying for a B.Sc. in Physiology at the University of Calabar in ${esc(person.country)}, with graduation expected in 2028.</p>
        <p>Physiology taught me to read scientific literature closely. I've applied that outside the classroom. In 2026 I completed a three-month Social Policy Trainee contract with UNICEF. I compiled state profile indicators, analysed state-level Demographic and Health Survey data in Microsoft Excel, built charts in Power BI and contributed to research and writing on women's health, mental health and child health.</p>
        <p>The same year, I designed a student survey on mental health and stigma at the University of Calabar. The findings shaped a proposed solution that won a problem-solving competition.</p>
        <p>Before that I worked freelance: as a social media manager (2024 – 2025), a UI/UX designer in Figma (2023 – 2024) and a dropshipping and web development consultant (2022 – 2023). That work taught me how digital products are built and how people use them.</p>
        <h2 class="h3">What I'm good at</h2>
        <ul class="bullets">
          <li>Analysing and visualising demographic and health indicators in Excel, Google Sheets and Power BI.</li>
          <li>Finding, checking and synthesising information from scientific literature, including with Semantic Scholar.</li>
          <li>Using AI-assisted research and productivity workflows, with critical thinking applied to the output.</li>
          <li>Designing surveys and collecting data with Google Forms.</li>
          <li>Writing clear health educational material and research summaries.</li>
        </ul>
        <h2 class="h3">What I'm looking for</h2>
        <p>Part-time remote opportunities in AI training and evaluation, data annotation, research and related technology roles, work where careful reading, analytical reasoning and clear writing matter.</p>
        <h2 class="h3">Education</h2>
        ${education.map((e) => `<p><strong>${esc(e.school)}</strong><br>${esc(e.degree)} · <span class="mono">${esc(e.dates)}</span></p>`).join("")}
        <h2 class="h3">Training &amp; certifications</h2>
        ${chips(training, "pill")}
        <h2 class="h3">Languages</h2>
        <p>${esc(person.languages.join(", "))}</p>
      </div>
      <aside class="side-card" aria-label="Profile summary">
        <p class="side-name">${esc(person.fullName)}</p>
        <dl class="side-facts">
          <div><dt class="mono">Also known as</dt><dd>${esc(person.variants.slice(1).join(", "))}</dd></div>
          <div><dt class="mono">Role</dt><dd>${esc(person.roles.join(", "))}</dd></div>
          <div><dt class="mono">Location</dt><dd>${esc(person.location)}</dd></div>
          <div><dt class="mono">Currently</dt><dd>${esc(person.currently)}</dd></div>
          <div><dt class="mono">Open to</dt><dd>Remote, part-time</dd></div>
        </dl>
        <div class="side-actions">
          <a class="btn btn-ink" href="mailto:${person.email}">Email me</a>
          <a class="btn btn-line" href="${person.linkedin}" target="_blank" rel="me noopener">LinkedIn</a>
          <button class="btn btn-line" type="button" data-copy="${person.email}">Copy email address</button>
        </div>
      </aside>
    </div>
  </div>
</section>
<section class="section alt" id="cv" aria-labelledby="cv-h">
  <div class="wrap">
    ${eyebrow("Curriculum vitae", "vitae")}
    <div class="section-head"><h2 id="cv-h" class="h2">My CV</h2><a class="btn btn-ink" href="${person.cv}" download>Download PDF</a></div>
    <div class="cv-viewer" data-pdf="${person.cv}">
      <p class="cv-fallback">A preview of my CV loads here. If it doesn't, <a href="${person.cv}">open the PDF</a>.</p>
    </div>
  </div>
</section>`;
  return page({
    path: "/about/",
    current: "/about/",
    title: `About ${person.brand} (${person.fullName}) | Research & Data Analysis`,
    description: `About ${person.fullName}, also known as ${person.brand}: Physiology undergraduate at the University of Calabar, former UNICEF Social Policy Trainee, data analysis and health research. Read the CV.`,
    type: "profile",
    body,
    ld: [
      { "@type": "ProfilePage", "@id": abs("/about/#profile"), url: abs("/about/"), name: `About ${person.brand}`, mainEntity: { "@id": abs("/#person") }, isPartOf: { "@id": abs("/#website") }, dateModified: TODAY },
      crumbs([["Home", "/"], ["About", "/about/"]]),
    ],
  });
}

// ── PROJECTS INDEX
function projectsIndex() {
  const domains = [...new Set(projects.map((p) => p.domain))];
  const cards = projects
    .map((p) => {
      const href = p.caseStudy ? `/projects/${p.slug}/` : null;
      const footRight = href ? `<a class="card-link mono" href="${href}">Case study ${arrow}</a>` : `<a class="card-link mono" href="/about/#cv">In my CV ${arrow}</a>`;
      return `<article class="card${href ? " is-link" : ""}" id="${p.slug}" data-domain="${esc(p.domain)}">
      ${visual(p)}
      <div class="card-body">
        <p class="eyebrow">${esc(p.domain)}</p>
        <h2 class="h4">${href ? `<a class="stretched" href="${href}">${esc(p.name)}</a>` : esc(p.name)}</h2>
        <p>${esc(p.tagline)}</p>
        ${p.bullets ? `<ul class="bullets small">${p.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>` : ""}
        ${chips(p.stack.slice(0, 4))}
      </div>
      <div class="card-foot"><span class="mono">${esc(p.role)} · ${esc(p.period)}</span>${footRight}</div>
    </article>`;
    })
    .join("\n    ");
  const body = `<section class="section page-top">
  <div class="wrap">
    ${breadcrumb([["Home", "/"], ["Projects", "/projects/"]])}
    ${eyebrow("Projects & research", "research")}
    <h1 class="display-2">Projects and research</h1>
    <p class="lead">Data analysis, health research and health communication work, described exactly as it happened. Team work is labelled as team work.</p>
    <div class="filters" role="group" aria-label="Filter projects by domain">
      <button type="button" class="filter" data-filter="all" aria-pressed="true">All</button>
      ${domains.map((d) => `<button type="button" class="filter" data-filter="${esc(d)}" aria-pressed="false">${esc(d)}</button>`).join("\n      ")}
    </div>
    <div class="card-grid">
    ${cards}
    </div>
  </div>
</section>`;
  return page({
    path: "/projects/",
    current: "/projects/",
    title: `Projects & Research | ${person.brand}`,
    description: `Projects by ${person.fullName} (${person.brand}): UNICEF state-level DHS indicator analysis in Excel and Power BI, a student mental-health survey that won a competition, and health educational content.`,
    body,
    ld: [
      {
        "@type": "CollectionPage",
        "@id": abs("/projects/#page"),
        url: abs("/projects/"),
        name: `Projects & Research | ${person.brand}`,
        isPartOf: { "@id": abs("/#website") },
        about: { "@id": abs("/#person") },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: p.name,
            url: abs(p.caseStudy ? `/projects/${p.slug}/` : `/projects/#${p.slug}`),
          })),
        },
      },
      crumbs([["Home", "/"], ["Projects", "/projects/"]]),
    ],
  });
}

// ── CASE STUDY
function caseStudy(p, i) {
  const cs = p.caseStudy;
  const prev = caseProjects[(i - 1 + caseProjects.length) % caseProjects.length];
  const next = caseProjects[(i + 1) % caseProjects.length];
  const path = `/projects/${p.slug}/`;
  const body = `<section class="section page-top">
  <div class="wrap">
    ${breadcrumb([["Home", "/"], ["Projects", "/projects/"], [p.name, path]])}
    ${eyebrow(`Case study · ${p.domain}`, p.domain)}
    <h1 class="display-2">${esc(p.name)}</h1>
    <p class="lead">${esc(p.tagline)}</p>
    <dl class="fact-grid">
      <div><dt class="mono">Role</dt><dd>${esc(p.role)}</dd></div>
      <div><dt class="mono">Period</dt><dd>${esc(p.period)}</dd></div>
      <div><dt class="mono">Tools</dt><dd>${esc(p.tools)}</dd></div>
      <div><dt class="mono">Status</dt><dd>${esc(p.status)}</dd></div>
    </dl>
    ${visual(p, true)}
    <div class="cs-grid">
      <article class="prose">
        <h2 class="h3">The problem</h2>
        <p>${esc(p.problem)}</p>
        <h2 class="h3">What I did</h2>
        <ul class="bullets">${cs.did.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
        ${cs.wider ? `<h2 class="h3">The wider project</h2><p>${esc(cs.wider)}</p><p class="note"><span class="mono">Note</span> ${esc(cs.mine)}</p>` : ""}
        <h2 class="h3">Technical notes</h2>
        <ul class="bullets">${cs.notes.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
      </article>
      <aside class="side-card cs-side" aria-label="Project details">
        <p class="eyebrow">Stack</p>
        ${chips(p.stack)}
        <p class="eyebrow">Status</p>
        <p class="status"><span class="dot" aria-hidden="true"></span>${esc(p.status)}</p>
        <p class="eyebrow">Context</p>
        <p>${esc(p.org)}${p.team ? " · team work" : ""}</p>
        <div class="nudge">
          <p>Need help with research or data work like this?</p>
          <a class="btn btn-ink" href="mailto:${person.email}">Email me</a>
        </div>
      </aside>
    </div>
    <nav class="pager" aria-label="More case studies">
      <a href="/projects/${prev.slug}/"><span class="mono">← Previous</span>${esc(prev.name)}</a>
      <a href="/projects/${next.slug}/"><span class="mono">Next →</span>${esc(next.name)}</a>
    </nav>
  </div>
</section>`;
  return page({
    path,
    current: "/projects/",
    type: "article",
    title: `${p.name} | Case Study by ${person.brand}`,
    description: `${p.tagline} Case study by ${person.fullName}: ${p.stack.join(", ")}.`.slice(0, 300),
    body,
    ld: [
      {
        "@type": "CreativeWork",
        "@id": abs(path + "#work"),
        name: p.name,
        url: abs(path),
        headline: p.name,
        description: p.tagline,
        creator: { "@id": abs("/#person") },
        dateCreated: /^\d{4}$/.test(p.period) ? p.period : undefined,
        keywords: p.stack.join(", "),
        about: { "@type": "Thing", name: p.domain, description: p.problem },
        sourceOrganization: { "@type": "Organization", name: p.org },
      },
      crumbs([["Home", "/"], ["Projects", "/projects/"], [p.name, path]]),
    ],
  });
}

// ── 404
function notFound() {
  return page({
    path: "/404.html",
    current: null,
    noindex: true,
    title: `Page not found | ${person.brand}`,
    description: "This page doesn't exist. Go back to the home page or browse projects.",
    body: `<section class="section page-top"><div class="wrap narrow">
  ${eyebrow("Error 404", "404")}
  <h1 class="display-2">This page doesn't exist.</h1>
  <p class="lead">The link may be old or mistyped.</p>
  <div class="cta-row"><a class="btn btn-ink" href="/">Go home</a><a class="btn btn-line" href="/projects/">See projects</a></div>
</div></section>`,
  });
}

// ── Write everything
const out = [];
const write = (rel, html) => {
  const file = join(ROOT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  out.push(rel);
};

// Clean old generated project pages
const projDir = join(ROOT, "projects");
if (existsSync(projDir)) for (const d of readdirSync(projDir)) if (d !== "index.html") rmSync(join(projDir, d), { recursive: true, force: true });

write("index.html", home());
write("about/index.html", about());
write("projects/index.html", projectsIndex());
caseProjects.forEach((p, i) => write(`projects/${p.slug}/index.html`, caseStudy(p, i)));
write("404.html", notFound());

const urls = [
  ["/", "1.0"],
  ["/about/", "0.8"],
  ["/projects/", "0.8"],
  ...caseProjects.map((p) => [`/projects/${p.slug}/`, "0.7"]),
];
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, pr]) => `  <url><loc>${abs(u)}</loc><lastmod>${TODAY}</lastmod><priority>${pr}</priority></url>`).join("\n")}
</urlset>
`
);
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /_src/\n\nSitemap: ${abs("/sitemap.xml")}\n`);

// Image + asset check
const mustExist = [...referenced, OG, "/assets/favicon.svg", "/assets/apple-touch-icon.png", person.cv, "/assets/site.css", "/assets/site.js"];
const missing = mustExist.filter((p) => !existsSync(join(ROOT, p)));
if (missing.length) {
  console.error("✗ Missing files:\n  " + missing.join("\n  "));
  process.exitCode = 1;
}
console.log(`✓ Built ${out.length} files (v${STAMP}):\n  ` + out.join("\n  "));

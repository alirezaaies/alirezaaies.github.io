/* =============================================================
   PORTFOLIO SCRIPT
   -------------------------------------------------------------
   Plain, dependency-free JavaScript. No build step, no frameworks.
   This file powers both index.html and project.html.

   Contents:
     1. Project data — EDIT THIS to add/update/remove projects
     2. Small utilities (icons, image fallback, file existence check)
     3. Theme toggle
     4. Mobile navigation
     5. Scroll-reveal animation + active nav link
     6. Footer year
     7. CV availability check
     8. Projects grid + filters (index.html)
     9. Project detail page (project.html)
     10. Init
   ============================================================= */

'use strict';

/* =============================================================
   1. PROJECT DATA
   -------------------------------------------------------------
   Add a new project by copying an object below and editing its
   fields. Every field except `slug`, `title`, `category`, `year`,
   and `summary` is optional — if you leave a field out, that part
   of the project page is simply not shown.

   slug          unique id used in the URL: project.html?slug=...
   title         project name
   category      short category label, used for the filter pills
   year          e.g. "2026" or "2025–2026"
   role          your role on the project (optional)
   summary       one or two sentences shown on the card + page top
   image         card/hero thumbnail (falls back to a placeholder
                 automatically if the file doesn't exist)
   technologies  array of strings shown as tags
   links         { github, demo, paper, docs } — omit any you don't have
   media         { type: "image" | "video", src, poster } for the
                 large media block at the top of the project page
   gallery       array of image paths for a "Visual Results" grid
   metrics       array of { label, value } shown as stat cards
   overview, problem, motivation, approach, architecture,
   implementation, dataset, model, experiments, results,
   challenges, futureWork   — free-text paragraphs for the detail page
   ============================================================= */
const projects = [
    {
        slug: 'project-one',
        title: '[Project Title]',
        category: 'Computer Vision',
        year: '2026',
        role: '[Your Role]',
        summary: '[One or two sentence summary of the project — what it does and why it matters.]',
        image: 'assets/projects/project-1-cover.jpg',
        technologies: ['Python', 'PyTorch', 'OpenCV', 'ONNX'],
        links: {
            github: '#',
            demo: '#',
            paper: '#'
        },
        media: {
            type: 'image',
            src: 'assets/projects/project-1-cover.jpg'
        },
        gallery: [
            'assets/projects/project-1-result-1.jpg',
            'assets/projects/project-1-result-2.jpg'
        ],
        metrics: [
            { label: 'Accuracy', value: '—' },
            { label: 'Inference', value: '—' },
            { label: 'Params', value: '—' }
        ],
        overview: '[High-level summary of what the project is and what problem it solves.]',
        problem: '[The specific problem or gap this project addresses.]',
        motivation: '[Why this problem is worth solving — context, use case, or research motivation.]',
        approach: '[Your overall approach at a glance, before implementation detail.]',
        architecture: '[Describe the system / model architecture. A diagram can go in the gallery above.]',
        implementation: '[Notable implementation details, engineering decisions, or trade-offs.]',
        dataset: '[Dataset(s) used, size, collection or preprocessing notes.]',
        model: '[Model design, key hyperparameters, or training setup.]',
        experiments: '[What you evaluated and how — baselines, ablations, metrics used.]',
        results: '[Summary of results. Use the metrics above for headline numbers.]',
        challenges: '[Notable challenges encountered and how they were addressed.]',
        futureWork: '[Planned improvements or possible extensions.]'
    },
    {
        slug: 'project-two',
        title: '[Project Title]',
        category: 'Embedded Systems',
        year: '2025',
        summary: '[One or two sentence summary of the project — what it does and why it matters.]',
        image: 'assets/projects/project-2-cover.jpg',
        technologies: ['C++', 'ARM Cortex-M', 'RTOS'],
        links: {
            github: '#'
        },
        overview: '[High-level summary of what the project is and what problem it solves.]',
        approach: '[Your overall approach at a glance.]',
        results: '[Summary of results or outcomes.]'
    },
    {
        slug: 'project-three',
        title: '[Project Title]',
        category: 'Research',
        year: '2025',
        summary: '[One or two sentence summary of the project — what it does and why it matters.]',
        image: 'assets/projects/project-3-cover.jpg',
        technologies: ['Python', 'JAX'],
        links: {
            paper: '#',
            code: '#'
        },
        overview: '[High-level summary of what the project is and what problem it solves.]'
    }
];

/* =============================================================
   2. UTILITIES
   ============================================================= */
const FALLBACK_PROFILE_IMG = 'assets/images/profile-placeholder.svg';
const FALLBACK_PROJECT_IMG = 'assets/projects/project-placeholder.svg';

const ICONS = {
    external: '<svg class="icon" viewBox="0 0 24 24" stroke-width="1.8" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    play: '<svg class="icon" viewBox="0 0 24 24" stroke-width="1.8" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>',
    image: '<svg class="icon" viewBox="0 0 24 24" stroke-width="1.8" aria-hidden="true"><circle cx="8.5" cy="9" r="1.6"/><path d="M4 17.5 9 12l3.5 3.5L16 12l4 5.5M4 5.5h16v13H4z"/></svg>',
    arrowRight: '<svg class="icon" viewBox="0 0 24 24" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    arrowLeft: '<svg class="icon" viewBox="0 0 24 24" stroke-width="1.8" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>'
};

/** Swap an <img> to a fallback source once, if it fails to load. */
function attachImageFallback(img, fallbackSrc) {
    if (!img) return;
    img.addEventListener('error', function onError() {
        img.removeEventListener('error', onError);
        img.src = fallbackSrc;
    });
}

/** Same-origin only — checks whether a local asset exists before we
 *  link/embed it, so we never show a broken video player or a dead
 *  download link. */
async function fileExists(path) {
    try {
        const response = await fetch(path, { method: 'HEAD' });
        return response.ok;
    } catch (err) {
        return false;
    }
}

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =============================================================
   3. THEME TOGGLE
   ============================================================= */
function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const getCurrentTheme = () => {
        const explicit = document.documentElement.getAttribute('data-theme');
        if (explicit) return explicit;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };

    const reflectState = () => {
        const isDark = getCurrentTheme() === 'dark';
        toggle.setAttribute('aria-pressed', String(isDark));
        toggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    };

    toggle.addEventListener('click', () => {
        const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
        reflectState();
    });

    reflectState();
}

/* =============================================================
   4. MOBILE NAVIGATION
   ============================================================= */
function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const panel = document.getElementById('nav-mobile-panel');
    if (!toggle || !panel) return;

    const close = () => {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        panel.classList.remove('is-open');
    };

    const open = () => {
        toggle.setAttribute('aria-expanded', 'true');
        toggle.setAttribute('aria-label', 'Close menu');
        panel.classList.add('is-open');
    };

    toggle.addEventListener('click', () => {
        const isOpen = panel.classList.contains('is-open');
        isOpen ? close() : open();
    });

    panel.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', close);
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') close();
    });
}

/* =============================================================
   5. SCROLL-REVEAL + ACTIVE NAV LINK
   ============================================================= */
function initScrollReveal() {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    // threshold: 0 means "as soon as even a sliver is visible" — these
    // reveal targets wrap whole, often tall, section blocks, so waiting
    // for a large fraction to be visible would leave a long blank gap
    // while scrolling through them.
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
}

function initActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav__link[href^="#"], .nav__link[href^="index.html#"]');
    const sections = document.querySelectorAll('main section[id]');
    if (!navLinks.length || !sections.length || !('IntersectionObserver' in window)) return;

    const linkFor = (id) =>
        document.querySelector(`.nav__link[href="#${id}"], .nav__link[href="index.html#${id}"]`);

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                const link = linkFor(entry.target.id);
                if (!link) return;
                if (entry.isIntersecting) {
                    navLinks.forEach((l) => l.classList.remove('is-active'));
                    link.classList.add('is-active');
                }
            });
        },
        { rootMargin: '-45% 0px -50% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
}

/* =============================================================
   6. FOOTER YEAR
   ============================================================= */
function initFooterYear() {
    const el = document.getElementById('footer-year');
    if (el) el.textContent = new Date().getFullYear();
}

/* =============================================================
   7. CV AVAILABILITY CHECK
   ============================================================= */
async function initCvCheck() {
    const buttons = [document.getElementById('cv-download-hero'), document.getElementById('cv-download-btn')].filter(Boolean);
    const statusText = document.getElementById('cv-status-text');
    const statusWrap = document.getElementById('cv-status');
    if (!buttons.length && !statusText) return;

    const cvPath = 'assets/cv/CV.pdf';
    const available = await fileExists(cvPath);

    if (available) {
        if (statusText) statusText.textContent = 'PDF available';
        if (statusWrap) statusWrap.classList.add('is-available');
    } else {
        if (statusText) statusText.textContent = 'CV coming soon';
        buttons.forEach((btn) => {
            btn.classList.add('is-disabled');
            btn.setAttribute('aria-disabled', 'true');
            btn.removeAttribute('href');
            btn.removeAttribute('download');
            btn.addEventListener('click', (e) => e.preventDefault());
        });
    }
}

/* =============================================================
   8. PROJECTS GRID + FILTERS (index.html)
   ============================================================= */
function projectCardMarkup(project) {
    const tags = (project.technologies || [])
        .slice(0, 4)
        .map((t) => `<span class="tag tag--muted">${t}</span>`)
        .join('');

    return `
        <article class="project-card">
            <div class="project-card__media">
                <img src="${project.image || FALLBACK_PROJECT_IMG}" alt="" loading="lazy" width="800" height="450">
            </div>
            <div class="project-card__body">
                <div class="project-card__meta">
                    <span class="category">${project.category}</span>
                    <span>${project.year}</span>
                </div>
                <h3 class="project-card__title"><a href="project.html?slug=${encodeURIComponent(project.slug)}">${project.title}</a></h3>
                <p class="project-card__desc">${project.summary}</p>
                <div class="project-card__tags tag-list">${tags}</div>
                <div class="project-card__footer">
                    <span>View case study</span>
                    ${ICONS.arrowRight}
                </div>
            </div>
        </article>
    `;
}

function renderProjectsGrid(activeCategory) {
    const grid = document.getElementById('projects-grid');
    const empty = document.getElementById('projects-empty');
    if (!grid) return;

    const filtered = activeCategory && activeCategory !== 'All'
        ? projects.filter((p) => p.category === activeCategory)
        : projects;

    grid.innerHTML = filtered.map(projectCardMarkup).join('');

    grid.querySelectorAll('.project-card__media img').forEach((img) => {
        attachImageFallback(img, FALLBACK_PROJECT_IMG);
    });

    if (empty) empty.classList.toggle('is-visible', filtered.length === 0);
}

function initProjectsSection() {
    const grid = document.getElementById('projects-grid');
    const filtersWrap = document.getElementById('project-filters');
    if (!grid) return;

    const categories = ['All', ...new Set(projects.map((p) => p.category))];

    if (filtersWrap && categories.length > 2) {
        filtersWrap.innerHTML = categories
            .map((cat, i) => `<button type="button" class="filter-btn${i === 0 ? ' is-active' : ''}" data-filter="${cat}">${cat}</button>`)
            .join('');

        filtersWrap.querySelectorAll('.filter-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                filtersWrap.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
                btn.classList.add('is-active');
                renderProjectsGrid(btn.dataset.filter);
            });
        });
    }

    renderProjectsGrid('All');
}

/* =============================================================
   9. PROJECT DETAIL PAGE (project.html)
   ============================================================= */
function linkButton(url, label, variant) {
    if (!url) return '';
    return `<a class="btn btn--${variant}" href="${url}" target="_blank" rel="noopener noreferrer">${ICONS.external} ${label}</a>`;
}

function sidebarLink(url, label) {
    if (!url) return '';
    return `<a class="sidebar-link" href="${url}" target="_blank" rel="noopener noreferrer">${ICONS.external} ${label}</a>`;
}

function textSection(id, heading, body) {
    if (!body) return '';
    return `
        <section class="project-section" id="${id}">
            <h2>${heading}</h2>
            <p>${body}</p>
        </section>
    `;
}

function resultsSection(project) {
    if (!project.results && !(project.metrics && project.metrics.length)) return '';
    const metricsHtml = project.metrics && project.metrics.length
        ? `<div class="results-grid">${project.metrics.map((m) => `
            <div class="metric-card">
                <span class="metric-card__value">${m.value}</span>
                <span class="metric-card__label">${m.label}</span>
            </div>`).join('')}</div>`
        : '';
    const textHtml = project.results ? `<p>${project.results}</p>` : '';
    return `
        <section class="project-section" id="results">
            <h2>Results</h2>
            ${metricsHtml}
            ${textHtml}
        </section>
    `;
}

function gallerySection(project) {
    if (!project.gallery || !project.gallery.length) return '';
    const imgs = project.gallery.map((src) => `<img src="${src}" alt="" loading="lazy">`).join('');
    return `
        <section class="project-section" id="visual-results">
            <h2>Visual Results</h2>
            <div class="gallery">${imgs}</div>
        </section>
    `;
}

async function mediaFrameMarkup(project) {
    const media = project.media;
    if (media && media.type === 'video' && media.src && (await fileExists(media.src))) {
        const poster = media.poster ? ` poster="${media.poster}"` : '';
        return `
            <div class="media-frame">
                <video controls preload="none"${poster}>
                    <source src="${media.src}" type="video/mp4">
                </video>
            </div>
        `;
    }

    if (media && media.type === 'image' && media.src && (await fileExists(media.src))) {
        return `
            <div class="media-frame">
                <img src="${media.src}" alt="${project.title} preview" loading="lazy">
            </div>
        `;
    }

    return `
        <div class="media-frame">
            <div class="media-placeholder">
                ${ICONS.image}
                <span>Project demo placeholder — add an image or video to <code>media</code> in script.js</span>
            </div>
        </div>
    `;
}

function projectInfoCard(project) {
    const tags = (project.technologies || []).map((t) => `<span class="tag tag--muted">${t}</span>`).join('');
    const roleRow = project.role ? `<div class="info-row"><dt>Role</dt><dd>${project.role}</dd></div>` : '';
    return `
        <div class="sidebar-card">
            <h3>Project Info</h3>
            <dl class="info-list">
                <div class="info-row"><dt>Category</dt><dd>${project.category}</dd></div>
                <div class="info-row"><dt>Year</dt><dd>${project.year}</dd></div>
                ${roleRow}
            </dl>
            ${tags ? `<div class="tag-list info-list__tags">${tags}</div>` : ''}
        </div>
    `;
}

function linksCard(project) {
    const links = project.links || {};
    const items = [
        sidebarLink(links.github, 'GitHub Repository'),
        sidebarLink(links.demo, 'Live Demo'),
        sidebarLink(links.paper, 'Paper'),
        sidebarLink(links.docs, 'Documentation'),
        sidebarLink(links.code, 'Code')
    ].filter(Boolean);

    if (!items.length) return '';

    return `
        <div class="sidebar-card">
            <h3>Links</h3>
            <div class="sidebar-links">${items.join('')}</div>
        </div>
    `;
}

async function renderProjectDetail() {
    const contentEl = document.getElementById('project-content');
    const notFoundEl = document.getElementById('project-not-found');
    if (!contentEl) return;

    const slug = new URLSearchParams(window.location.search).get('slug');
    const project = projects.find((p) => p.slug === slug);

    if (!project) {
        contentEl.classList.add('empty-state--hidden');
        if (notFoundEl) notFoundEl.classList.remove('empty-state--hidden');
        document.title = 'Project not found — [Your Name]';
        return;
    }

    document.title = `${project.title} — [Your Name]`;
    const pageTitleEl = document.getElementById('page-title');
    if (pageTitleEl) pageTitleEl.textContent = document.title;

    const actions = [
        linkButton(project.links && project.links.github, 'GitHub', 'secondary'),
        linkButton(project.links && project.links.demo, 'Live Demo', 'primary'),
        linkButton(project.links && project.links.paper, 'Paper', 'secondary')
    ].filter(Boolean).join('');

    const bodySections = [
        textSection('overview', 'Overview', project.overview),
        textSection('problem', 'Problem', project.problem),
        textSection('motivation', 'Motivation', project.motivation),
        textSection('approach', 'Approach', project.approach),
        textSection('architecture', 'System Architecture', project.architecture),
        textSection('implementation', 'Implementation', project.implementation),
        textSection('dataset', 'Dataset', project.dataset),
        textSection('model', 'Model', project.model),
        textSection('experiments', 'Experiments', project.experiments),
        resultsSection(project),
        gallerySection(project),
        textSection('challenges', 'Challenges', project.challenges),
        textSection('future-work', 'Future Work', project.futureWork)
    ].join('');

    const index = projects.indexOf(project);
    const prev = projects[index - 1];
    const next = projects[index + 1];

    contentEl.innerHTML = `
        <div class="project-hero__meta">
            <span class="tag">${project.category}</span>
            <span class="tag tag--muted">${project.year}</span>
        </div>
        <h1 class="project-hero__title">${project.title}</h1>
        <p class="project-hero__summary">${project.summary}</p>
        ${actions ? `<div class="project-hero__actions">${actions}</div>` : ''}
        <div id="project-media-slot"></div>
        <div class="project-detail__layout">
            <div class="project-body">${bodySections || '<p class="section-lede">Full write-up coming soon.</p>'}</div>
            <aside class="project-sidebar">
                ${projectInfoCard(project)}
                ${linksCard(project)}
            </aside>
        </div>
        <div class="project-nav-links">
            ${prev ? `<a class="text-link" href="project.html?slug=${encodeURIComponent(prev.slug)}">${ICONS.arrowLeft} ${prev.title}</a>` : '<span></span>'}
            ${next ? `<a class="text-link" href="project.html?slug=${encodeURIComponent(next.slug)}">${next.title} ${ICONS.arrowRight}</a>` : '<span></span>'}
        </div>
    `;

    const mediaSlot = document.getElementById('project-media-slot');
    if (mediaSlot) mediaSlot.innerHTML = await mediaFrameMarkup(project);

    contentEl.querySelectorAll('.gallery img, .media-frame img').forEach((img) => {
        attachImageFallback(img, FALLBACK_PROJECT_IMG);
    });
}

/* =============================================================
   10. INIT
   ============================================================= */
function initProfilePhotoFallback() {
    const img = document.getElementById('profile-photo');
    if (!img) return;
    attachImageFallback(img, img.dataset.fallback || FALLBACK_PROFILE_IMG);
}

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initMobileNav();
    initFooterYear();
    initCvCheck();
    initProfilePhotoFallback();
    initActiveNavLink();

    if (document.getElementById('projects-grid')) {
        initProjectsSection();
    }

    if (document.getElementById('project-content')) {
        renderProjectDetail();
    }

    initScrollReveal();
});

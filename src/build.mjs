// SYNAPTRON Website – statischer Generator ohne externe Abhängigkeiten.
// Aufruf:  node src/build.mjs            -> erzeugt die fertige Seite in ./dist
//          PREVIEW=1 node src/build.mjs  -> Links mit index.html (für Vorschau-Hosting)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(ROOT, '..', 'dist');
const PREVIEW = process.env.PREVIEW === '1';
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, 'content', f), 'utf8'));
const site = read('site.json');
const LANGS = Object.keys(site.languages);
const C = Object.fromEntries(LANGS.map((l) => [l, read(`${l}.json`)]));
const VERSION = Date.now().toString(36);
const INTRO_SVG = fs.readFileSync(path.join(ROOT, 'assets', 'intro.svg'), 'utf8');

// ---------- helpers ----------
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const br = (s = '') => esc(s).replace(/\n/g, '<br>');
const flat = (s = '') => String(s).replace(/\s*\n\s*/g, ' ');
const pad = (n) => String(n).padStart(2, '0');
const langPrefix = (l) => (l === site.defaultLanguage ? '' : `${l}/`);
const pages = {
  home: (l) => `${langPrefix(l)}`,
  service: (l, slug) => `${langPrefix(l)}${C[l].ui.servicesPath}/${slug}/`,
  legal: (l) => `${langPrefix(l)}${C[l].ui.legalPath}/`,
};
const abs = (p) => `${site.domain}/${p}`;
// relative link from the current page directory to a target directory path
function rel(from, to) {
  const depth = from.split('/').filter(Boolean).length;
  let r = '../'.repeat(depth) + to;
  if (PREVIEW && (r === '' || r.endsWith('/'))) r += 'index.html';
  return r || './';
}
const mail = (l, subject, to = site.contact.email) =>
  `mailto:${to}?subject=${encodeURIComponent(subject || C[l].mailSubject)}&body=${encodeURIComponent(C[l].ui.mailBody)}`;
const tel = site.contact.phone.replace(/\s+/g, '');

// ---------- shared fragments ----------
function head({ l, here, title, description, alternates, ogType = 'website', jsonld = '' }) {
  const a = (p) => rel(here, p);
  const hreflang = alternates
    .map(([lang, p]) => `<link rel="alternate" hreflang="${lang}" href="${abs(p)}">`)
    .join('\n    ');
  const xdef = alternates.find(([lang]) => lang === site.defaultLanguage);
  return `<!doctype html>
<html lang="${l === 'de' ? 'de-CH' : l}" class="no-js">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}">
    <meta name="theme-color" content="#0b0a09">
    <link rel="canonical" href="${abs(here)}">
    ${hreflang}
    <link rel="alternate" hreflang="x-default" href="${abs(xdef[1])}">
    <meta property="og:type" content="${ogType}">
    <meta property="og:site_name" content="Synaptron">
    <meta property="og:locale" content="${{ de: 'de_CH', en: 'en_GB', pl: 'pl_PL', sq: 'sq_AL' }[l]}">
    <meta property="og:title" content="${esc(title)}">
    <meta property="og:description" content="${esc(description)}">
    <meta property="og:url" content="${abs(here)}">
    <meta property="og:image" content="${site.domain}/assets/img/og-${l}.jpg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:image" content="${site.domain}/assets/img/og-${l}.jpg">
    <link rel="icon" href="${a('assets/img/favicon.svg')}" type="image/svg+xml">
    <link rel="apple-touch-icon" href="${a('assets/img/apple-touch-icon.png')}">
    <link rel="preload" href="${a('assets/fonts/Montserrat-var.woff')}" as="font" type="font/woff" crossorigin>
    <link rel="stylesheet" href="${a('assets/site.css')}?v=${VERSION}">
    <script>(function(d){d.classList.replace('no-js','js');try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('syn-intro')){d.classList.add('intro-on');sessionStorage.setItem('syn-intro','1')}}catch(e){}})(document.documentElement)</script>
    <script src="${a('assets/site.js')}?v=${VERSION}" defer></script>${jsonld}
  </head>`;
}

function header(l, here, alternates, onHome) {
  const t = C[l];
  const home = rel(here, pages.home(l));
  const anchor = (id) => (onHome ? `#${id}` : `${home}#${id}`);
  const ids = ['services', 'mandates', 'approach', 'team', 'contact'];
  const nav = t.nav.map((label, i) => `<li><a href="${anchor(ids[i])}">${esc(label)}</a></li>`).join('');
  const langs = alternates
    .map(([lang, p]) =>
      `<li><a href="${rel(here, p)}" hreflang="${lang}" lang="${lang}"${lang === l ? ' aria-current="true"' : ''}><span>${lang.toUpperCase()}</span> ${esc(site.languages[lang])}</a></li>`)
    .join('');
  return `
  <div class="site-intro" data-intro aria-hidden="true">${INTRO_SVG}<p class="intro-claim">${esc(t.ui.claim)}</p></div>
  <a class="skip" href="#main">${esc(t.ui.skip)}</a>
  <header class="site-header" data-header>
    <div class="wrap header-inner">
      <a class="brand" href="${home}" aria-label="Synaptron – ${esc(t.ui.home)}">
        <img src="${rel(here, 'assets/img/logo-header.svg')}" alt="SYNAPTRON" width="176" height="42">
      </a>
      <nav class="main-nav" id="main-nav" aria-label="${esc(t.ui.menu)}">
        <ul>${nav}</ul>
      </nav>
      <div class="header-tools">
        <details class="lang">
          <summary aria-label="${esc(t.controls.selectLanguage)}">${l.toUpperCase()}<svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"/></svg></summary>
          <ul>${langs}</ul>
        </details>
        <button class="menu-toggle" type="button" aria-controls="main-nav" aria-expanded="false" data-menu
          data-open="${esc(t.ui.menu)}" data-close="${esc(t.ui.close)}"><span></span><span></span><span class="sr">${esc(t.ui.menu)}</span></button>
      </div>
    </div>
  </header>`;
}

function footer(l, here, alternates) {
  const t = C[l];
  const co = site.company;
  const langs = alternates
    .map(([lang, p]) => `<a href="${rel(here, p)}" hreflang="${lang}"${lang === l ? ' aria-current="true"' : ''}>${esc(site.languages[lang])}</a>`)
    .join('<span aria-hidden="true">·</span>');
  return `
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-brand">
        <img src="${rel(here, 'assets/img/logo-header.svg')}" alt="SYNAPTRON" width="190" height="45" loading="lazy">
        <p class="claim">${esc(t.ui.claim)}</p>
      </div>
      <address class="footer-col">
        <span class="label">${esc(t.ui.address)}</span>
        ${esc(co.name)}<br>${esc(co.street)}<br>${esc(co.zip)} ${esc(co.city)} · ${esc(t.contact.place.split('·').pop().trim())}
      </address>
      <div class="footer-col">
        <span class="label">${esc(t.contact.direct)}</span>
        <a href="${mail(l)}">${esc(site.contact.email)}</a><br>
        <a href="tel:${tel}">${esc(site.contact.phone)}</a>
      </div>
      <div class="footer-col">
        <span class="label">${esc(t.legalLabel)}</span>
        <a href="${rel(here, pages.legal(l))}">${esc(t.ui.legalPage)}</a>
      </div>
      <div class="footer-col">
        <span class="label">LinkedIn</span>
        <a class="li-link" href="${site.linkedin}" target="_blank" rel="noopener">${LI_ICON} SYNAPTRON GmbH</a>
      </div>
    </div>
    <div class="wrap footer-bottom">
      <span>${esc(t.copyright)}</span>
      <nav class="footer-langs" aria-label="${esc(t.controls.selectLanguage)}">${langs}</nav>
    </div>
  </footer>`;
}

const eyebrow = (s) => `<p class="eyebrow">${esc(s)}</p>`;
const LI_ICON = '<svg class="li" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.6 4.77 6V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4z"/></svg>';
const arrow = '<svg class="arr" viewBox="0 0 16 10" aria-hidden="true"><path d="M0 5h14M10 1l4 4-4 4"/></svg>';

// ---------- home ----------
function homePage(l) {
  const t = C[l];
  const here = pages.home(l);
  const alternates = LANGS.map((x) => [x, pages.home(x)]);
  const img = (p) => rel(here, p);
  const s = t.services;
  const serviceCards = s.items
    .map((it, i) => `
        <li class="reveal">
          <a class="service-card" href="${rel(here, pages.service(l, site.serviceSlugs[i]))}">
            <span class="num">${pad(i + 1)}</span>
            <h3>${esc(it.title)}</h3>
            <p class="teaser">${esc(it.teaser)}</p>
            <span class="more">${esc(s.open)} ${arrow}</span>
          </a>
        </li>`)
    .join('');
  const im = t.impact;
  const cases = im.cases
    .map((c, i) => `
        <article class="case reveal">
          <div class="case-head">
            <span class="num">${pad(i + 1)}</span>
            <h3>${esc(c.title)}</h3>
          </div>
          <dl>
            <div><dt>${esc(im.caseLabel)}</dt><dd>${esc(c.context)}</dd></div>
            <div class="target"><dt>${esc(im.targetLabel)}</dt><dd>${esc(c.target)}</dd></div>
          </dl>
        </article>`)
    .join('');
  const ap = t.approach;
  const steps = ap.items
    .map(([title, text, result], i) => `
        <li class="step reveal">
          <span class="num">${pad(i + 1)}</span>
          <h3>${esc(title)}</h3>
          <p>${esc(text)}</p>
          <p class="result">${esc(result)}</p>
        </li>`)
    .join('');
  const mf = t.mandateFormats;
  const formats = mf.items.map(([a, b]) => `<li><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`).join('');
  const pr = t.profile;
  const tm = t.team;
  const members = tm.members
    .map((m) => `
        <article class="member reveal" id="${m.id}">
          <div class="member-photo"><img src="${img('assets/img/' + m.photo)}" alt="${esc(m.name)}" width="720" height="900" loading="lazy"></div>
          <div class="member-body">
            <p class="alias">${esc(m.alias)} <span>· ${esc(m.line)}</span></p>
            <h3>${esc(m.name)}</h3>
            ${m.role ? `<p class="role">${esc(m.role)}</p>` : ''}
            <p class="tagline">${esc(m.tagline)}</p>
            <p>${esc(m.statement)}</p>
            ${m.quote ? `<blockquote><p>${esc(m.quote)}</p></blockquote>` : ''}
            <ul class="facts">${m.facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
            <p class="direct">
              <a href="${mail(l, undefined, m.email)}">${esc(m.email)}</a><br>
              <a href="tel:${m.phone.replace(/\s+/g, '')}">${esc(m.phone)}</a>
            </p>
          </div>
        </article>`)
    .join('');
  const directList = tm.members
    .filter((m) => (site.directContact || []).includes(m.id))
    .map((m) => `
            <li>
              <span class="who">${esc(m.name)}<small>${esc(m.alias)}</small></span>
              <a href="${mail(l, undefined, m.email)}">${esc(m.email)}</a>
              <a href="tel:${m.phone.replace(/\s+/g, '')}">${esc(m.phone)}</a>
            </li>`)
    .join('');
  const jsonld = `
    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: site.company.name,
      alternateName: 'Synaptron',
      url: `${site.domain}/`,
      logo: `${site.domain}/assets/img/logo-gold.svg`,
      sameAs: [site.linkedin],
      image: `${site.domain}/assets/img/og-${l}.jpg`,
      description: t.heroLead,
      email: site.contact.email,
      telephone: tel,
      address: { '@type': 'PostalAddress', streetAddress: site.company.street, postalCode: site.company.zip, addressLocality: site.company.city, addressRegion: site.company.region, addressCountry: site.company.country },
      areaServed: ['Europe', 'Asia', 'North America'],
      knowsAbout: s.items.map((x) => x.title),
      founder: { '@type': 'Person', name: pr.name, jobTitle: pr.role },
    })}</script>`;
  return `${head({ l, here, title: `Synaptron | ${t.hero.title} ${t.hero.accent}`, description: t.heroLead, alternates, jsonld })}
  <body class="page-home">
  ${header(l, here, alternates, true)}
  <main id="main">
    <section class="hero" id="clarity" aria-labelledby="hero-title">
      <div class="hero-media" aria-hidden="true">
        <div class="hero-frame">
          <img src="${img('assets/img/hero-2560.webp')}" srcset="${img('assets/img/hero-1440.webp')} 1440w, ${img('assets/img/hero-2560.webp')} 2560w" sizes="(max-width: 900px) 260vw, 100vw" alt="" width="2560" height="1278" fetchpriority="high">
          <span class="beam-flash"></span>
        </div>
      </div>
      <div class="wrap hero-content">
        <p class="eyebrow">${esc(t.ui.claim)}</p>
        <h1 id="hero-title">${esc(t.hero.title)} <span class="accent">${esc(t.hero.accent)}</span></h1>
        <p class="lead">${esc(t.heroLead)}</p>
        <div class="actions">
          <a class="btn btn-primary" href="#contact">${esc(t.heroPrimary)}</a>
          <a class="btn btn-ghost" href="#services">${esc(t.heroSecondary)}</a>
        </div>
        <ul class="proof" aria-label="${esc(t.proofLabel)}">${t.heroProof.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
      </div>
    </section>

    <section class="proof-band" aria-labelledby="experience-title">
      <div class="wrap experience reveal">
        <h2 id="experience-title">${esc(im.experienceTitle)}</h2>
        <ul>${im.experience.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>
      </div>
    </section>

    <section class="section" id="services" aria-labelledby="services-title">
      <div class="wrap">
        <div class="section-head reveal">
          ${eyebrow(s.eyebrow)}
          <h2 id="services-title">${br(s.title)}</h2>
          <p class="intro">${esc(s.intro)}</p>
        </div>
        <ul class="service-grid">${serviceCards}
        </ul>
        <p class="section-note reveal">${esc(s.note)}</p>
      </div>
    </section>

    <section class="section section-mandates" id="mandates" aria-labelledby="mandates-title">
      <div class="mandates-media" aria-hidden="true"><img src="${img('assets/img/band-monolith.webp')}" alt="" loading="lazy" width="1200" height="709"></div>
      <div class="wrap">
        <div class="section-head reveal">
          ${eyebrow(im.eyebrow)}
          <h2 id="mandates-title">${br(im.title)}</h2>
          <p class="intro">${esc(im.intro)}</p>
        </div>
        <div class="case-grid">${cases}
        </div>
        <div class="formats reveal">
          <div>
            <h3>${esc(mf.title)}</h3>
            <p>${esc(mf.intro)}</p>
          </div>
          <ul>${formats}</ul>
        </div>
      </div>
    </section>

    <section class="section" id="approach" aria-labelledby="approach-title">
      <div class="wrap">
        <div class="section-head reveal">
          ${eyebrow(ap.eyebrow)}
          <h2 id="approach-title">${br(ap.title)}</h2>
          <p class="intro">${esc(ap.intro)}</p>
        </div>
        <ol class="steps">${steps}
        </ol>
      </div>
    </section>

    <section class="statement-band" aria-label="${esc(ap.eyebrow)}">
      <div class="band-media" aria-hidden="true"><img src="${img('assets/img/band-beam.webp')}" alt="" loading="lazy" width="2000" height="560"></div>
      <div class="wrap">
        <blockquote class="statement reveal"><p>${esc(t.approachStatement)}</p></blockquote>
        <p class="center reveal"><a class="btn btn-ghost" href="#contact">${esc(ap.cta)}</a></p>
      </div>
    </section>

    <section class="section section-team" id="team" aria-labelledby="team-title">
      <div class="wrap">
        <div class="section-head reveal">
          ${eyebrow(tm.eyebrow)}
          <h2 id="team-title">${br(tm.title)}</h2>
          <p class="intro">${esc(tm.intro)}</p>
        </div>
        <div class="team-grid">${members}
        </div>
      </div>
    </section>

    <section class="section section-contact" id="contact" aria-labelledby="contact-title">
      <div class="contact-media" aria-hidden="true"><img src="${img('assets/img/band-floor.webp')}" alt="" loading="lazy" width="2200" height="461"></div>
      <div class="wrap contact-grid">
        <div class="contact-copy reveal">
          ${eyebrow(t.contact.eyebrow)}
          <p class="overline">${esc(t.contact.overline)}</p>
          <h2 id="contact-title">${esc(flat(t.contact.title))}</h2>
          <p class="lead">${esc(t.contactLead)}</p>
          <div class="actions">
            <a class="btn btn-primary" href="${mail(l)}">${esc(t.contact.cta)}</a>
          </div>
          <p class="note">${esc(t.contactNote)}</p>
        </div>
        <aside class="direct-box reveal" aria-label="${esc(t.contact.direct)}">
          ${eyebrow(t.contact.direct)}
          <ul>${directList}
          </ul>
          <p class="place"><a class="li-link" href="${site.linkedin}" target="_blank" rel="noopener">${LI_ICON} SYNAPTRON GmbH</a></p>
          <p class="place">${esc(site.company.name)} · ${esc(site.company.street)} · ${esc(site.company.zip)} ${esc(t.contact.place)}</p>
        </aside>
      </div>
    </section>
  </main>
  ${footer(l, here, alternates)}
  </body>
</html>
`;
}

// ---------- service detail ----------
function servicePage(l, i) {
  const t = C[l];
  const it = t.services.items[i];
  const slug = site.serviceSlugs[i];
  const here = pages.service(l, slug);
  const alternates = LANGS.map((x) => [x, pages.service(x, slug)]);
  const d = t.services.dialog;
  const others = t.services.items
    .map((o, j) => (j === i ? '' : `<li><a href="${rel(here, pages.service(l, site.serviceSlugs[j]))}"><span class="num">${pad(j + 1)}</span>${esc(o.title)} ${arrow}</a></li>`))
    .join('');
  const jsonld = `
    <script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: it.title,
      description: it.mandate,
      serviceType: it.title,
      provider: { '@type': 'ProfessionalService', name: site.company.name, url: `${site.domain}/` },
      areaServed: ['Europe', 'Asia', 'North America'],
    })}</script>`;
  return `${head({ l, here, title: `${it.title} | Synaptron`, description: `${it.teaser} ${it.mandate}`.slice(0, 300), alternates, jsonld })}
  <body class="page-service">
  ${header(l, here, alternates, false)}
  <main id="main">
    <article class="detail">
      <div class="wrap">
        <a class="back" href="${rel(here, pages.home(l))}#services"><svg class="arr back-arr" viewBox="0 0 16 10" aria-hidden="true"><path d="M16 5H2M6 1L2 5l4 4"/></svg> ${esc(t.ui.back)}</a>
        <header class="detail-head">
          ${eyebrow(`${pad(i + 1)} / ${d[0]}`)}
          <h1>${esc(it.title)}</h1>
          <p class="lead">${esc(it.teaser)}</p>
        </header>
        <div class="detail-grid">
          <section class="block"><h2>${esc(d[1])}</h2><p>${esc(it.situation)}</p>
            <p class="trigger"><span>${esc(t.triggerLabel)}</span>${esc(t.triggers[i])}</p></section>
          <section class="block"><h2>${esc(d[2])}</h2><p>${esc(it.mandate)}</p></section>
          <section class="block"><h2>${esc(d[3])}</h2><ul class="checks">${it.services.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>
          <section class="block block-result"><h2>${esc(d[4])}</h2><p>${esc(it.result)}</p></section>
        </div>
        <section class="expertise"><h2>${esc(d[5])}</h2>
          <ul class="chips">${it.expertise.split('·').map((x) => `<li>${esc(x.trim())}</li>`).join('')}</ul>
        </section>
        <div class="detail-cta">
          <p>${esc(t.contactNote)}</p>
          <a class="btn btn-primary" href="${mail(l, `${t.mailSubject} – ${it.title}`)}">${esc(d[6])}</a>
        </div>
        <nav class="others" aria-label="${esc(t.ui.more)}">
          <h2>${esc(t.ui.more)}</h2>
          <ul>${others}</ul>
        </nav>
      </div>
    </article>
  </main>
  ${footer(l, here, alternates)}
  </body>
</html>
`;
}

// ---------- legal ----------
function legalPage(l) {
  const t = C[l];
  const g = t.legal;
  const here = pages.legal(l);
  const alternates = LANGS.map((x) => [x, pages.legal(x)]);
  const ids = ['impressum', 'privacy', 'terms'];
  const co = site.company;
  const imprint = [
    [g.labels[0], `${co.name}\n${co.street}\n${co.zip} ${co.city}\n${t.contact.place.split('·').pop().trim()}`],
    [g.labels[1], g.representative],
    [g.labels[2], g.registration],
    [g.labels[3], `${site.contact.email}\n${site.contact.phone}`],
  ];
  const list = (rows) => rows.map(([h, p]) => `<div class="legal-item"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join('');
  return `${head({ l, here, title: `${t.ui.legalPage} | Synaptron`, description: `${t.ui.legalPage} – ${co.name}, ${co.city}.`, alternates })}
  <body class="page-legal">
  ${header(l, here, alternates, false)}
  <main id="main">
    <div class="wrap legal">
      <a class="back" href="${rel(here, pages.home(l))}"><svg class="arr back-arr" viewBox="0 0 16 10" aria-hidden="true"><path d="M16 5H2M6 1L2 5l4 4"/></svg> ${esc(t.ui.home)}</a>
      ${eyebrow(g.eyebrow)}
      <h1>${esc(flat(g.title))}</h1>
      <nav class="legal-tabs" aria-label="${esc(g.eyebrow)}">${g.tabs.map((x, i) => `<a href="#${ids[i]}">${esc(x)}</a>`).join('')}</nav>
      <section id="impressum" class="legal-section"><h2>${esc(g.tabs[0])}</h2>
        <dl class="imprint">${imprint.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${br(v)}</dd></div>`).join('')}</dl>
      </section>
      <section id="privacy" class="legal-section"><h2>${esc(g.tabs[1])}</h2>${list(g.privacy)}</section>
      <section id="terms" class="legal-section"><h2>${esc(g.tabs[2])}</h2>
        <p class="terms-intro">${esc(g.termsIntro)}</p><p class="terms-version">${esc(g.termsVersion)}</p>
        ${list(g.terms)}
      </section>
    </div>
  </main>
  ${footer(l, here, alternates)}
  </body>
</html>
`;
}

// ---------- 404 ----------
function notFound() {
  const l = site.defaultLanguage;
  const t = C[l];
  const here = '';
  const alternates = LANGS.map((x) => [x, pages.home(x)]);
  return `${head({ l, here, title: `${t.ui.notFound} | Synaptron`, description: t.ui.notFoundText, alternates })
    .replace('<link rel="canonical"', '<meta name="robots" content="noindex">\n    <link rel="canonical"')}
  <body class="page-404">
  ${header(l, here, alternates, false)}
  <main id="main"><div class="wrap notfound">
    <p class="eyebrow">404</p>
    <h1>${esc(t.ui.notFound)}</h1>
    <p class="lead">${esc(t.ui.notFoundText)}</p>
    <p class="langs404">${LANGS.map((x) => `<a class="btn ${x === l ? 'btn-primary' : 'btn-ghost'}" href="/${langPrefix(x)}">${esc(C[x].ui.home)}</a>`).join(' ')}</p>
  </div></main>
  ${footer(l, here, alternates)}
  </body>
</html>
`;
}

// legacy redirect (#en/clarity -> /en/#clarity) for the old single-page app URLs
function legacyScript() {
  const map = Object.fromEntries(LANGS.map((l) => [l, { home: '/' + langPrefix(l), legal: '/' + pages.legal(l) }]));
  return `<script>(function(){var m=location.hash.match(/^#(de|en|pl|sq)\\/([a-z-]+)/);if(!m)return;var M=${JSON.stringify(map)}[m[1]];var c=m[2];var u=c==='legal'?M.legal:M.home+(c==='clarity'?'':'#'+c);if(u!==location.pathname+location.hash)location.replace(u);})();</script>`;
}

// ---------- write ----------
function write(p, html) {
  const file = path.join(DIST, p.endsWith('.html') ? p : path.join(p, 'index.html'));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
function copyDir(a, b) {
  fs.mkdirSync(b, { recursive: true });
  for (const f of fs.readdirSync(a)) {
    const s = path.join(a, f), d = path.join(b, f);
    fs.statSync(s).isDirectory() ? copyDir(s, d) : fs.copyFileSync(s, d);
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
const urls = [];
for (const l of LANGS) {
  let home = homePage(l);
  if (l === site.defaultLanguage && !PREVIEW) home = home.replace('</title>', `</title>\n    ${legacyScript()}`);
  write(pages.home(l), home); urls.push([pages.home(l), 'home']);
  site.serviceSlugs.forEach((slug, i) => { write(pages.service(l, slug), servicePage(l, i)); urls.push([pages.service(l, slug), 'service', slug]); });
  write(pages.legal(l), legalPage(l)); urls.push([pages.legal(l), 'legal']);
}
write('404.html', notFound());
copyDir(path.join(ROOT, 'assets'), path.join(DIST, 'assets'));

// sitemap with hreflang alternates
const today = new Date().toISOString().slice(0, 10);
const altFor = (kind, slug) => LANGS.map((x) => [x, kind === 'home' ? pages.home(x) : kind === 'legal' ? pages.legal(x) : pages.service(x, slug)]);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map(([p, kind, slug]) => `  <url><loc>${abs(p)}</loc><lastmod>${today}</lastmod>${altFor(kind, slug).map(([x, q]) => `<xhtml:link rel="alternate" hreflang="${x}" href="${abs(q)}"/>`).join('')}</url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`);
fs.writeFileSync(path.join(DIST, 'CNAME'), 'synaptron.ch\n');
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');
console.log(`Built ${urls.length + 1} pages -> ${path.relative(process.cwd(), DIST) || DIST}${PREVIEW ? ' (preview links)' : ''}`);

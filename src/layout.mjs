import { readFileSync } from 'node:fs';
import { company, services, projects, lang, t } from './data.mjs';

const ASSET_V = Date.now().toString(36);

// CSS inlinée dans chaque page pour supprimer la requête bloquante vers style.min.css.
// build.mjs lit style.css, le minifie et appelle setInlineCss() avant la génération.
let INLINE_CSS = '';
export const setInlineCss = (css) => { INLINE_CSS = css; };

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Les pages anglaises sont dans /en/ : les fichiers communs se trouvent un dossier au-dessus.
export const base = () => (lang === 'en' ? '../' : '');
export const asset = (p) => `${base()}assets/${p}`;
export const img = (name) => asset(`img/${name}.webp`);

// Dimensions réelles d'un WebP (lues dans l'en-tête) : width/height sur chaque <img> évitent les décalages de mise en page (CLS).
const _dims = new Map();
export function webpSize(rel) {
  if (_dims.has(rel)) return _dims.get(rel);
  let out = null;
  try {
    const b = readFileSync(new URL(`../public/assets/${rel}`, import.meta.url));
    const k = b.toString('ascii', 12, 16);
    if (k === 'VP8 ') out = [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    else if (k === 'VP8L') { const v = b.readUInt32LE(21); out = [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
    else if (k === 'VP8X') out = [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
  } catch {}
  _dims.set(rel, out);
  return out;
}
const _mf = JSON.parse(readFileSync(new URL('./img-manifest.json', import.meta.url), 'utf8'));
export const preloadSet = (name) => { const m = _mf[name]; return m && m.v.length ? ` imagesrcset="${[...m.v.map((w) => `${img(`${name}-${w}`)} ${w}w`), `${img(name)} ${m.w}w`].join(', ')}" imagesizes="100vw"` : ''; };
export const dimAttr = (rel) => { const d = webpSize(rel); return d ? ` width="${d[0]}" height="${d[1]}"` : ''; };

export const waLink = (text = t('Bonjour DSG, je souhaite un devis pour un projet.', 'Hello DSG, I would like a quote for a project.')) =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

const paths = {
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  drop: '<path d="M12 2.7c3.6 4.3 6 7.6 6 10.8a6 6 0 0 1-12 0c0-3.2 2.4-6.5 6-10.8z"/>',
  sprout: '<path d="M12 21v-9"/><path d="M12 12c0-4 3-7 8-7 0 5-3 7-8 7z"/><path d="M12 15c0-3-2.5-5.5-7-5.5 0 4 2.5 5.5 7 5.5z"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
  building: '<path d="M4 21V8l8-5 8 5v13"/><path d="M9 21v-6h6v6"/><path d="M9 10h.01M15 10h.01"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  chat: '<path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3 3z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2M6 10v4M10 10v4"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.4 8.4 8 9 4.6-.6 8-4 8-9V6l-8-3z"/><path d="m9 12 2 2 4-4"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  cap: '<path d="M22 9.5 12 5 2 9.5 12 14z"/><path d="M6 11.5V16c3.5 2.7 8.5 2.7 12 0v-4.5"/><path d="M22 9.5V15"/>',
  doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
};

export const icon = (name, cls = '') =>
  `<svg class="ico ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;

const nav = () => [
  { label: t('Accueil', 'Home'), href: 'index.html', key: 'home' },
  {
    label: t('Activités', 'Services'),
    key: 'services',
    children: services.map((s) => ({ label: s.title, href: `${s.slug}.html`, icon: s.icon, desc: s.short })),
  },
  {
    label: t('Réalisations', 'Projects'),
    key: 'projects',
    children: [
      ...projects.map((p) => ({ label: p.shortTitle || p.title, href: `projet-${p.slug}.html`, desc: `${p.figure} ${p.unit} · ${p.place}` })),
      { label: t('Toutes nos réalisations', 'All our projects'), href: 'realisations.html', all: true },
    ],
  },
  { label: t('Boutique', 'Shop'), href: 'boutique.html', key: 'shop' },
  { label: t('Le groupe', 'About us'), href: 'groupe.html', key: 'group' },
  { label: 'ProSolar Academy', href: 'prosolar-academy.html', key: 'academy' },
  { label: 'Contact', href: 'contact.html', key: 'contact' },
];

function header(active, file, altFile) {
  // altFile : nom du fichier dans l'AUTRE langue quand il diffère (articles de blog)
  const other = lang === 'en' ? `../${altFile || file}` : `en/${altFile || file}`;
  const langLink = (cls) => lang === 'en'
    ? `<a class="${cls}" href="${other}" hreflang="fr" lang="fr" title="Version française">FR</a>`
    : `<a class="${cls}" href="${other}" hreflang="en" lang="en" title="English version">EN</a>`;
  const items = nav()
    .map((item) => {
      const cur = item.key === active ? ' aria-current="page"' : '';
      if (!item.children) return `<li><a class="nav-link" href="${item.href}"${cur}>${item.label}</a></li>`;
      const links = item.children
        .map(
          (c) => `<li><a href="${c.href}" class="${c.all ? 'dd-all' : ''}">${c.icon ? `<span class="dd-ico">${icon(c.icon)}</span>` : ''}<span><strong>${esc(c.label)}</strong>${c.desc ? `<small>${esc(c.desc)}</small>` : ''}</span>${c.all ? icon('arrow') : ''}</a></li>`
        )
        .join('');
      return `<li class="has-dd${item.key === active ? ' is-current' : ''}">
        <button class="nav-link dd-toggle" type="button" aria-expanded="false">${item.label}${icon('chevron', 'chev')}</button>
        <ul class="dd">${links}</ul>
      </li>`;
    })
    .join('');

  return `<a class="skip" href="#contenu">${t('Aller au contenu', 'Skip to content')}</a>
<header class="site-header">
  <div class="wrap header-in">
    <a class="brand" href="index.html" aria-label="${t('Dieye Solar Group, accueil', 'Dieye Solar Group, home')}">
      <img src="${asset('brand/dsg-mark-330.webp')}" alt="DSG Dieye Solar Group" width="330" height="94">
    </a>
    <nav class="main-nav" aria-label="${t('Navigation principale', 'Main navigation')}">
      <ul class="nav-list">${items}</ul>
      <div class="nav-mobile-extra">
        <a class="btn btn-primary" href="contact.html#devis">${t('Demander un devis', 'Request a quote')}</a>
        ${langLink('nav-lang')}
        <a class="nav-phone" href="tel:${company.phoneHref}">${icon('phone')} ${company.phone}</a>
      </div>
    </nav>
    <div class="header-actions">
      <a class="header-phone" href="tel:${company.phoneHref}" aria-label="${t('Appeler DSG au ' + company.phone, 'Call DSG at ' + company.phone)}">${icon('phone')}<span>${company.phone}</span></a>
      ${langLink('lang-switch')}
      <a class="btn btn-primary btn-sm" href="contact.html#devis">${t('Demander un devis', 'Request a quote')}</a>
      <button class="burger" type="button" aria-label="${t('Ouvrir le menu', 'Open menu')}" aria-expanded="false">${icon('menu', 'i-open')}${icon('close', 'i-close')}</button>
    </div>
  </div>
  <div class="brand-stripe" aria-hidden="true"></div>
</header>`;
}

function footer() {
  const col = (title, links) =>
    `<div class="f-col"><h3>${title}</h3><ul>${links.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul></div>`;
  return `<footer class="site-footer">
  <div class="wrap">
    <div class="f-top">
      <div class="f-brand">
        <img src="${asset('brand/dsg-logo-blanc.webp')}" alt="DSG Dieye Solar Group, ${t('l’innovation au service de vos projets', 'innovation serving your projects')}" width="260" height="110" loading="lazy">
        <p>${t("Groupe sénégalais basé à Thiès. Énergie solaire, forage et pompage, irrigation, électricité générale, BTP, SAV et maintenance, de l'étude au suivi.", 'Senegalese group based in Thiès. Solar energy, boreholes and pumping, irrigation, electrical work, construction, after-sales service and maintenance, from study to follow-up.')}</p>
        <a class="btn btn-wa" href="${waLink()}" target="_blank" rel="noopener">${icon('chat')} ${t('Écrire sur WhatsApp', 'Message us on WhatsApp')}</a>
      </div>
      ${col(t('Activités', 'Services'), services.map((s) => [s.title, `${s.slug}.html`]))}
      ${col(t('Réalisations', 'Projects'), [...projects.map((p) => [p.shortTitle || p.title, `projet-${p.slug}.html`]), [t('Toutes les réalisations', 'All projects'), 'realisations.html']])}
      <div class="f-col f-contact">
        <h3>Contact</h3>
        <ul>
          <li>${icon('phone')}<a href="tel:${company.phoneHref}">${company.phone}</a></li>
          <li>${icon('phone')}<a href="tel:${company.phone2Href}">${company.phone2}</a></li>
          <li>${icon('mail')}<a href="mailto:${company.email}">${company.email}</a></li>
          <li>${icon('pin')}<span>${company.address}</span></li>
          <li>${icon('clock')}<span>${company.hours}</span></li>
        </ul>
      </div>
    </div>
    <p class="f-zones"><strong>${t('Zones d’intervention', 'Service areas')}</strong> ${[['Thiès', 'thies'], ['Dakar', 'dakar'], ['Touba', 'touba'], ['Mbour', 'mbour'], ['Saint-Louis', 'saint-louis'], ['Kaolack', 'kaolack']].map(([c, s]) => `<a href="${s}.html">${t('Solaire à', 'Solar in')} ${c}</a>`).join(' · ')} · <a href="faq.html">${t('Questions fréquentes', 'FAQ')}</a> · <a href="blog.html">Blog</a> · <a href="videos.html">${t('Vidéos', 'Videos')}</a></p>
    <div class="f-bottom">
      <p>© <span data-year>2026</span> ${company.legal}. ${t('Tous droits réservés.', 'All rights reserved.')}</p>
      <ul><li><a href="groupe.html">${t('Le groupe', 'About us')}</a></li><li><a href="boutique.html">${t('Boutique', 'Shop')}</a></li><li><a href="distributeur-felicity-solar-thies.html">${t('Distributeur Felicity Solar', 'Felicity Solar distributor')}</a></li><li><a href="visite-usine-inde.html">${t('Visite de l’usine en Inde', 'Factory visit in India')}</a></li><li><a href="prosolar-academy.html">ProSolar Academy</a></li><li><a href="mentions-legales.html">${t('Mentions légales', 'Legal notice')}</a></li><li><a href="contact.html">Contact</a></li></ul>
    </div>
  </div>
</footer>
<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="${t('Écrire à DSG sur WhatsApp', 'Message DSG on WhatsApp')}">${icon('chat')}</a>`;
}

// ---------- Schema.org ----------
// Entité principale : LocalBusiness. Enrichie avec zone d'intervention, services,
// horaires, note et liens vers les autres pages pour un knowledge graph complet.
const localBusinessLd = () => ({
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'Electrician', 'GeneralContractor'],
  '@id': `${company.url}/#organization`,
  name: company.name,
  alternateName: [company.short, 'DSG', 'Dieye Solar Group SAS'],
  legalName: company.legal,
  slogan: company.slogan,
  description: t(
    'Dieye Solar Group (DSG), groupe sénégalais basé à Thiès, conçoit, installe et entretient des centrales solaires, forages, systèmes de pompage, installations électriques et ouvrages BTP. Centre de formation ProSolar Academy en partenariat avec l\'ISEP de Thiès.',
    'Dieye Solar Group (DSG), a Senegalese group based in Thiès, designs, installs and maintains solar plants, boreholes, pumping systems, electrical installations and construction works. ProSolar Academy training centre in partnership with ISEP Thiès.'
  ),
  url: company.url,
  telephone: company.phone,
  email: company.email,
  image: `${company.url}/assets/img/hero-centrale-1mwc.webp`,
  logo: `${company.url}/assets/brand/dsg-logo.png`,
  foundingDate: '2018',
  founder: { '@type': 'Person', name: company.owner, jobTitle: 'Président Directeur Général' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Grand Standing',
    addressLocality: 'Thiès',
    addressRegion: 'Thiès',
    addressCountry: 'SN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 14.7886, longitude: -16.9260 },
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00', closes: '17:00',
  }],
  areaServed: [
    { '@type': 'Country', name: 'Sénégal' },
    { '@type': 'AdministrativeArea', name: 'Thiès' },
    { '@type': 'AdministrativeArea', name: 'Dakar' },
    { '@type': 'AdministrativeArea', name: 'Mbour' },
    { '@type': 'AdministrativeArea', name: 'Saint-Louis' },
    { '@type': 'AdministrativeArea', name: 'Touba' },
    { '@type': 'AdministrativeArea', name: 'Kaolack' },
  ],
  knowsAbout: [
    'Énergie solaire photovoltaïque',
    'Centrales hybrides avec stockage lithium',
    'Forage et pompage solaire',
    'Systèmes d\'irrigation',
    'Électricité générale',
    'BTP et ouvrages d\'art',
    'Maintenance et nettoyage de panneaux',
    'Formation professionnelle solaire',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: t('Nos activités', 'Our services'),
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, description: s.short, url: `${company.url}/${s.slug}.html` },
    })),
  },
  sameAs: [`${company.url}/groupe.html`, `${company.url}/prosolar-academy.html`],
  contactPoint: [{ '@type': 'ContactPoint', telephone: company.phone, contactType: 'customer service', email: company.email, availableLanguage: ['French', 'English', 'Wolof'] }, { '@type': 'ContactPoint', telephone: company.phone2, contactType: 'sales', availableLanguage: ['French', 'English', 'Wolof'] }],
});

// Course Schema pour ProSolar Academy
const courseLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Course',
  '@id': `${company.url}/prosolar-academy.html#course`,
  name: 'ProSolar Academy — Installation et maintenance de systèmes solaires',
  description: 'Formation professionnelle de 6 mois (3 mois de cours + 3 mois de stage et préparation de la certification) à l\'installation et à la maintenance des systèmes solaires photovoltaïques, en partenariat avec l\'ISEP Abdoulaye Ly de Thiès.',
  provider: {
    '@type': 'EducationalOrganization',
    name: 'ProSolar Academy — Dieye Solar Group',
    url: `${company.url}/prosolar-academy.html`,
  },
  educationalCredentialAwarded: 'Certificat de Compétence Professionnelle (CCP) délivré par l\'ISEP Abdoulaye Ly de Thiès',
  coursePrerequisites: 'Aucun prérequis académique. Motivation requise.',
  teaches: ['Électricité appliquée', 'Technologie des systèmes solaires', 'Dimensionnement optimal', 'Incubation et entrepreneuriat'],
  inLanguage: 'fr',
  hasCourseInstance: {
    '@type': 'CourseInstance',
    courseMode: 'blended',
    location: { '@type': 'Place', name: 'ISEP Abdoulaye Ly de Thiès', address: { '@type': 'PostalAddress', addressLocality: 'Thiès', addressCountry: 'SN' } },
    startDate: '2027-01-11',
    courseWorkload: 'P6M',
    maximumAttendeeCapacity: 20,
    offers: { '@type': 'Offer', price: '300000', priceCurrency: 'XOF', category: 'Tuition fees' },
  },
});

// Website avec champ de recherche interne (si on l'ajoute plus tard)
const websiteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${company.url}/#website`,
  url: company.url,
  name: 'Dieye Solar Group',
  inLanguage: ['fr', 'en'],
  publisher: { '@id': `${company.url}/#organization` },
});

const jsonLd = () => JSON.stringify([localBusinessLd(), websiteLd()]);
const courseJsonLd = () => JSON.stringify(courseLd());

export function projectJsonLd(p) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.title,
    headline: p.title,
    description: p.summary,
    image: `${company.url}/assets/img/${p.image}.webp`,
    locationCreated: { '@type': 'Place', name: p.place },
    author: { '@id': `${company.url}/#organization` },
    dateCreated: p.year ? String(p.year) : undefined,
    about: p.category,
    url: `${company.url}/projet-${p.slug}.html`,
  });
}

export { courseJsonLd };

// ---------- Blog : Article + FAQPage ----------
// Combinés en un tableau de JSON-LD. L'Article porte la source principale (auteur,
// date, mots-clefs, image). Le FAQPage reprend les Q/R, qui se classent très bien
// en snippet Google et sont aussi lues par les LLM (ChatGPT, Claude, Perplexity).
export function articleJsonLd(a, author) {
  const url = `${company.url}${lang === 'en' ? '/en' : ''}/blog-${a.slug}.html`;
  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    name: a.title,
    description: a.excerpt,
    image: `${company.url}/assets/img/${a.image}.webp`,
    datePublished: a.date,
    dateModified: a.date,
    inLanguage: lang,
    keywords: (a.tags || []).concat(a.keyword || []).join(', '),
    author: { '@type': 'Person', name: author.name, jobTitle: author.role, url: author.url },
    publisher: { '@id': `${company.url}/#organization` },
    mainEntityOfPage: url,
    url,
  };
  const docs = [article];
  if (a.faq && a.faq.length) {
    docs.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: a.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return JSON.stringify(docs);
}

// ---------- FAQ autonome ----------
// Pour la page /faq.html : un seul FAQPage qui agrège toutes les Q/R.
export function faqPageJsonLd(items) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
    })),
  });
}

// ---------- LocalBusiness centré sur une ville ----------
// Pour les pages locales (Dakar, Mbour, Saint-Louis, Kaolack) : Schema.org avec
// addressLocality et geo spécifiques pour apparaître dans le pack local Google
// quand quelqu'un cherche « installation solaire <ville> ».
export function cityBusinessJsonLd(c) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'Electrician'],
    '@id': `${company.url}/${c.slug}.html#organization`,
    name: `${company.name} — ${c.city}`,
    parentOrganization: { '@id': `${company.url}/#organization` },
    url: `${company.url}/${c.slug}.html`,
    telephone: company.phone,
    email: company.email,
    image: `${company.url}/assets/img/${c.image}.webp`,
    description: c.excerpt,
    address: { '@type': 'PostalAddress', addressLocality: c.city, addressRegion: c.region, addressCountry: 'SN' },
    geo: { '@type': 'GeoCoordinates', latitude: c.geo.lat, longitude: c.geo.lng },
    areaServed: { '@type': 'AdministrativeArea', name: c.city },
  });
}

// Breadcrumb pour la page blog index et les articles.
export function breadcrumbJsonLd(items) {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  });
}

// Titres courts pour Google (≈ 60 caractères affichés) quand le titre éditorial est trop long.
// Le titre H1 de la page ne change pas : seule la balise <title> (et og:title) utilise ces versions.
const SEO_TITLES = {
  'fr:index.html': 'DSG – Dieye Solar Group | Solaire, forage, BTP au Sénégal',
  'fr:blog-batterie-solaire-lithium-plomb-deye-victron-comparatif.html': 'Batterie lithium ou plomb, Deye ou Victron ? | DSG',
  'fr:blog-chambre-froide-solaire-senegal-agro-industrie-cout-rentabilite.html': 'Chambre froide solaire au Sénégal : coût et rentabilité',
  'fr:blog-devenir-technicien-solaire-senegal-formation-salaire.html': 'Devenir technicien solaire au Sénégal : formation, salaire',
  'fr:blog-financer-installation-solaire-senegal-wave-leasing-tontine.html': 'Financer son installation solaire au Sénégal | DSG',
  'fr:blog-pompage-solaire-agricole-senegal-dimensionnement-cout.html': 'Pompage solaire agricole au Sénégal : dimensionnement, coût',
  'fr:blog-raccordement-senelec-autoconsommation-revente-surplus-senegal.html': 'Raccordement solaire à Senelec : démarches, revente | DSG',
  'fr:blog-solaire-vs-groupe-electrogene-senegal-comparatif-10-ans.html': 'Solaire ou groupe électrogène : comparatif sur 10 ans | DSG',
  'fr:dakar.html': 'Installation solaire à Dakar : villas, PME, immeubles | DSG',
  'fr:distributeur-felicity-solar-thies.html': 'Felicity Solar au Sénégal : distributeur officiel à Thiès',
  'fr:faq.html': 'FAQ solaire, pompage et formation au Sénégal | DSG',
  'fr:kaolack.html': 'Installation solaire à Kaolack : pompage, maraîchage | DSG',
  'fr:mbour.html': 'Installation solaire à Mbour et sur la Petite Côte | DSG',
  'fr:panneau-dieye-solar-630w.html': 'Panneau solaire DIEYE SOLAR 630 W bifacial TOPCon | DSG',
  'fr:saint-louis.html': 'Installation solaire à Saint-Louis : pêche, agriculture',
  'fr:touba.html': 'Installation solaire à Touba : mosquées, daaras | DSG',
  'fr:video-dieye-solar-usine-inde-1.html': "Usine DIEYE SOLAR en Inde : fabrication d'un panneau (1/2)",
  'fr:video-dieye-solar-usine-inde-2.html': "Usine DIEYE SOLAR en Inde : fabrication d'un panneau (2/2)",
  'fr:visite-usine-inde.html': "Fabrication d'un panneau solaire : usine DIEYE SOLAR | DSG",
  'en:index.html': 'DSG – Dieye Solar Group | Solar and boreholes in Senegal',
  'en:blog-agricultural-solar-pumping-senegal-sizing-cost.html': 'Agricultural solar pumping in Senegal: sizing and cost',
  'en:blog-become-solar-technician-senegal-training-salary.html': 'Becoming a solar technician in Senegal: training, salary',
  'en:blog-financing-solar-installation-senegal-wave-leasing.html': 'How to finance a solar installation in Senegal | DSG',
  'en:blog-senelec-grid-connection-self-consumption-surplus-feed-in-senegal.html': 'Senelec grid connection for solar: steps, feed-in | DSG',
  'en:blog-solar-battery-lithium-vs-lead-deye-vs-victron-comparison.html': 'Lithium vs lead-acid, Deye vs Victron: which to choose?',
  'en:blog-solar-cold-room-senegal-agro-industry-cost-roi.html': 'Solar cold room in Senegal: cost and ROI | DSG',
  'en:blog-solar-vs-diesel-generator-senegal-10-year-comparison.html': 'Solar vs diesel generator: 10-year comparison in Senegal',
  'en:dakar.html': 'Solar installation in Dakar: villas, SMEs, buildings | DSG',
  'en:distributeur-felicity-solar-thies.html': 'Felicity Solar in Senegal: official distributor in Thiès',
  'en:faq.html': 'Solar, pumping and training FAQ for Senegal | DSG',
  'en:kaolack.html': 'Solar installation in Kaolack: pumping, market gardening',
  'en:mbour.html': 'Solar installation in Mbour and the Petite Côte | DSG',
  'en:saint-louis.html': 'Solar installation in Saint-Louis: fishing, agriculture',
  'en:touba.html': 'Solar installation in Touba: mosques, daaras | DSG',
  'en:visite-usine-inde.html': 'How a solar panel is made: DIEYE SOLAR factory, India',
};
const TITLE_MAX = 60;
function seoTitle(file, title, home) {
  const o = SEO_TITLES[`${lang}:${file}`];
  if (o) return o;
  if (home) return title;
  for (const sfx of [' | DSG – Dieye Solar Group', ' | DSG']) if ((title + sfx).length <= TITLE_MAX) return title + sfx;
  return title;
}
// Meta description : Google coupe vers 155-160 caractères. On garde la ou les premières phrases
// qui tiennent, sinon on coupe au dernier mot avec « … ».
const DESC_MAX = 158;
function seoDescription(d) {
  d = String(d).replace(/\s+/g, ' ').trim();
  if (d.length <= DESC_MAX) return d;
  const cut = d.slice(0, DESC_MAX + 1);
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (end >= 125) return cut.slice(0, end + 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:–—-]+$/, '') + '…';
}

export function page({ file, title, description, active, body, image = 'hero-centrale-1mwc', home = false, noindex = false, ld = null, alt = null }) {
  const fullTitle = seoTitle(file, title, home);
  description = seoDescription(description);
  const path = file === 'index.html' ? '' : file;
  const pathFr = alt ? alt.fr : path, pathEn = alt ? alt.en : path;
  const urlFr = `${company.url}/${pathFr}`;
  const urlEn = `${company.url}/en/${pathEn}`;
  const canonical = lang === 'en' ? urlEn : urlFr;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="fr" href="${urlFr}">
<link rel="alternate" hreflang="en" href="${urlEn}">
<link rel="alternate" hreflang="x-default" href="${urlFr}">
<meta name="theme-color" content="#0D1034">
<meta property="og:type" content="website">
<meta property="og:locale" content="${t('fr_SN', 'en_US')}">
<meta property="og:site_name" content="DSG – Dieye Solar Group">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="${company.url}/assets/img/${image}.webp">
<meta property="og:image:width" content="1600">
<meta property="og:image:height" content="900">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${company.url}/assets/img/${image}.webp">
<meta name="author" content="${company.legal}">
<meta name="geo.region" content="SN-TH">
<meta name="geo.placename" content="Thiès">
<meta name="geo.position" content="14.7886;-16.9260">
<meta name="ICBM" content="14.7886, -16.9260">
<link rel="icon" type="image/png" sizes="64x64" href="${asset('brand/favicon-64.png')}">
<link rel="apple-touch-icon" href="${asset('brand/favicon-180.png')}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=DM+Sans:opsz,wght@9..40,400..700&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=DM+Sans:opsz,wght@9..40,400..700&display=swap" rel="stylesheet"></noscript>
${INLINE_CSS ? `<style>${INLINE_CSS}</style>` : `<link rel="stylesheet" href="${asset('css/style.min.css')}?v=${ASSET_V}">`}
${home ? `<link rel="preload" as="image" href="${img(image)}"${preloadSet(image)} fetchpriority="high">\n<script type="application/ld+json">${jsonLd()}</script>` : ''}
${ld ? `<script type="application/ld+json">${ld}</script>` : ''}
</head>
<body>
${header(active, file, alt ? (lang === 'en' ? alt.fr : alt.en) : null)}
<main id="contenu">
${body}
</main>
${footer()}
<script src="${asset('js/main.js')}?v=${ASSET_V}" defer></script>
</body>
</html>
`;
}

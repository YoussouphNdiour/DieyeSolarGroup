// Pages de lecture vidéo : une page par vidéo, la vidéo en contenu principal.
// Google n'indexe une vidéo que si elle est le contenu principal de sa page
// (motif Search Console « La vidéo n'est pas sur une page de lecture »).
import { company, clips, projects, t } from './data.mjs';
import { esc, icon, asset } from './layout.mjs';
import { picture, pageHero, kicker } from './components.mjs';

// uploadDate = date de mise en ligne du fichier sur le site (premier commit du .mp4).
// related = page du site où la vidéo est présentée en contexte.
const VIDEOS = [
  { key: 'dieye-solar-usine-inde-1', date: '2026-12-16', related: 'visite-usine-inde.html',
    desc: ["Première partie de la visite de l'usine partenaire de Dieye Solar Group en Inde : les premières étapes de fabrication d'un panneau solaire DIEYE SOLAR, de la matière première à l'assemblage.", "Part one of the visit to Dieye Solar Group's partner factory in India: the first manufacturing steps of a DIEYE SOLAR solar panel, from raw material to assembly."] },
  { key: 'dieye-solar-usine-inde-2', date: '2026-12-16', related: 'visite-usine-inde.html',
    desc: ["Seconde partie de la visite de l'usine partenaire en Inde : la suite de la fabrication du panneau DIEYE SOLAR 630 W bifacial TOPCon, jusqu'au panneau fini et au contrôle qualité.", 'Part two of the partner factory visit in India: the rest of the manufacturing of the DIEYE SOLAR 630 W bifacial TOPCon panel, up to the finished panel and quality control.'] },
  { key: 'dieye-solar-toiture-usine-inde', date: '2026-12-16', related: 'visite-usine-inde.html',
    desc: ["Sur le toit de l'usine partenaire de Dieye Solar Group en Inde, couvert de panneaux solaires.", "On the roof of Dieye Solar Group's partner factory in India, covered with solar panels."] },
  { key: 'dsg-distributeur-felicity-solar', date: '2026-12-17', related: 'distributeur-felicity-solar-thies.html',
    desc: ['Annonce au showroom de Dieye Solar Group à Thiès : DSG devient officiellement représentant et distributeur de Felicity Solar (onduleurs, batteries lithium, stockage solaire).', 'Announcement at the Dieye Solar Group showroom in Thiès: DSG officially becomes a Felicity Solar representative and distributor (inverters, lithium batteries, solar storage).'] },
  { key: 'chambres-froides-sandiara', project: 'chambres-froides-sandiara', date: '2026-10-22', related: 'projet-chambres-froides-sandiara.html',
    desc: ['Les chambres froides solaires de Sandiara réalisées par Dieye Solar Group : deux conteneurs frigorifiques de 40 pieds alimentés au solaire, avec 60 kWh de stockage.', 'The Sandiara solar cold rooms built by Dieye Solar Group: two 40-foot refrigerated containers running on solar power, with 60 kWh of storage.'] },
  { key: 'mosquee-abdoulaye-diop', project: 'mosquee-abdoulaye-diop', date: '2026-10-22', related: 'projet-mosquee-abdoulaye-diop.html',
    desc: ["La centrale solaire hybride installée par Dieye Solar Group sur le toit de la mosquée Abdoulaye Diop : 40 kWh de batteries et 70 % d'autonomie.", 'The hybrid solar plant installed by Dieye Solar Group on the roof of the Abdoulaye Diop mosque: 40 kWh of batteries and 70% autonomy.'] },
  { key: 'casem-chantier', date: '2026-11-22', related: 'projet-installation-solaire-casem-africa.html',
    desc: ["Le chantier de l'installation solaire hybride de CASEM AFRICA à Thiès, réalisée par Dieye Solar Group.", 'The site of the CASEM AFRICA hybrid solar installation in Thiès, carried out by Dieye Solar Group.'] },
  { key: 'mbao-chantier', date: '2026-11-22', related: 'projet-installation-solaire-grand-mbao.html',
    desc: ["Le chantier d'une installation solaire domestique à Grand Mbao, réalisée par Dieye Solar Group.", 'The site of a residential solar installation in Grand Mbao, carried out by Dieye Solar Group.'] },
  { key: 'forage-foration-1', date: '2026-11-03', related: 'forage-pompage-solaire.html',
    desc: ["Foration d'un forage par les équipes de Dieye Solar Group au Sénégal.", 'Drilling of a borehole by the Dieye Solar Group teams in Senegal.'] },
  { key: 'forage-foration-2', date: '2026-11-03', related: 'forage-pompage-solaire.html',
    desc: ["Pendant la foration d'un forage par Dieye Solar Group : l'eau jaillit.", 'While Dieye Solar Group drills a borehole: the water gushes out.'] },
  { key: 'forage-foration-3', date: '2026-11-03', related: 'forage-pompage-solaire.html',
    desc: ['Fin de foration : le forage réalisé par Dieye Solar Group débite.', 'End of drilling: the borehole drilled by Dieye Solar Group is flowing.'] },
  { key: 'pompage-debit', date: '2026-11-03', related: 'forage-pompage-solaire.html',
    desc: ["Pompage solaire installé par Dieye Solar Group : sortie de l'eau en sortie de pompe.", 'Solar pumping installed by Dieye Solar Group: water coming out at the pump outlet.'] },
  { key: 'pompage-pose-panneaux', date: '2026-11-03', related: 'forage-pompage-solaire.html',
    desc: ["Pose des panneaux solaires au sol pour un système de pompage solaire Dieye Solar Group.", 'Installing ground-mounted solar panels for a Dieye Solar Group solar pumping system.'] },
  { key: 'sav-nettoyage-brosse', date: '2026-11-03', related: 'sav-maintenance.html',
    desc: ['Nettoyage de panneaux solaires à la brosse rotative par le service après-vente de Dieye Solar Group.', 'Cleaning solar panels with a rotating brush by the Dieye Solar Group after-sales service.'] },
];

export const videoFile = (key) => `video-${key}.html`;

// « 1 min 4 s » → PT1M4S
const isoDuration = (s) => {
  const m = /(\d+)\s*min/.exec(s || ''), sec = /(\d+)\s*s\b/.exec(s || '');
  return `PT${m ? `${m[1]}M` : ''}${sec ? `${sec[1]}S` : ''}` || undefined;
};

function info(v) {
  if (v.project) {
    const p = projects.find((x) => x.slug === v.project);
    return { title: p.title, duration: p.video.duration, poster: p.video.poster, portrait: false };
  }
  const c = clips[v.key];
  return { title: c.title, duration: c.duration, poster: `video-${v.key}`, portrait: true };
}

const relatedLabel = (file) => ({
  'visite-usine-inde.html': t("La visite de l'usine en Inde", 'The factory visit in India'),
  'distributeur-felicity-solar-thies.html': t('DSG, distributeur Felicity Solar', 'DSG, Felicity Solar distributor'),
  'forage-pompage-solaire.html': t('Forage et pompage solaire', 'Boreholes and solar pumping'),
  'sav-maintenance.html': t('SAV et maintenance', 'After-sales and maintenance'),
}[file] || t('Voir la réalisation', 'See the project'));

function videoLd(v, i) {
  const u = company.url;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: i.title,
    description: t(v.desc[0], v.desc[1]),
    thumbnailUrl: `${u}/assets/img/${i.poster}.webp`,
    contentUrl: `${u}/assets/video/${v.key}.mp4`,
    uploadDate: v.date,
    duration: isoDuration(i.duration),
    inLanguage: t('fr', 'en'),
    publisher: { '@id': `${u}/#organization` },
  });
}

function player(v, i) {
  return `<figure class="vid vid-watch${i.portrait ? ' vid-portrait' : ''}">
  <div class="vid-frame">
    ${picture(i.poster, '', { cls: 'vid-poster', eager: true })}
    <video controls preload="none" playsinline aria-label="${t('Vidéo', 'Video')} : ${esc(i.title)}">
      <source src="${asset(`video/${v.key}.mp4`)}" type="video/mp4">
    </video>
    <button class="vid-play" type="button" aria-label="${t('Lire la vidéo', 'Play video')} : ${esc(i.title)}">${icon('play')}</button>
  </div>
</figure>`;
}

export function videoPages() {
  const pages = VIDEOS.map((v) => {
    const i = info(v);
    const others = VIDEOS.filter((o) => o !== v && o.related === v.related).slice(0, 4);
    return [videoFile(v.key), {
      active: 'projects',
      title: i.title,
      description: t(v.desc[0], v.desc[1]),
      image: i.poster,
      ld: videoLd(v, i),
      body: `<section class="section watch">
  <div class="wrap">
    <nav class="crumbs crumbs-dark" aria-label="${t("Fil d'Ariane", 'Breadcrumb')}"><a href="index.html">${t('Accueil', 'Home')}</a><span>/</span><a href="videos.html">${t('Vidéos', 'Videos')}</a><span>/</span><span aria-current="page">${esc(i.title)}</span></nav>
    <h1 class="watch-title">${esc(i.title)}</h1>
    ${player(v, i)}
    <p class="watch-meta">${i.duration ? `${t('Durée', 'Length')} : ${i.duration} · ` : ''}Dieye Solar Group</p>
    <p class="watch-desc">${esc(t(v.desc[0], v.desc[1]))}</p>
    <div class="btn-row"><a class="btn btn-dark" href="${v.related}">${relatedLabel(v.related)} ${icon('arrow')}</a><a class="btn btn-outline" href="contact.html#devis">${t('Demander un devis', 'Request a quote')}</a></div>
    ${others.length ? `<h2 class="watch-more">${t('Dans la même série', 'In the same series')}</h2><ul class="watch-list">${others.map((o) => `<li><a href="${videoFile(o.key)}">${esc(info(o).title)}</a></li>`).join('')}</ul>` : ''}
  </div>
</section>`,
    }];
  });

  pages.push(['videos.html', {
    active: 'projects',
    title: t('Vidéos de nos chantiers et de notre usine', 'Videos of our sites and our factory'),
    description: t("Toutes les vidéos de Dieye Solar Group : forages, pompage solaire, installations solaires, chambres froides, maintenance et visite de l'usine DIEYE SOLAR en Inde.", 'All Dieye Solar Group videos: boreholes, solar pumping, solar installations, cold rooms, maintenance and the DIEYE SOLAR factory visit in India.'),
    image: 'video-dieye-solar-usine-inde-2',
    body: `${pageHero({ kickerText: t('En vidéo', 'On video'), title: t('Nos vidéos', 'Our videos'), lead: t("Forages, pompage solaire, chantiers, maintenance et fabrication de nos panneaux : nos réalisations filmées sur le terrain.", 'Boreholes, solar pumping, sites, maintenance and the making of our panels: our work filmed on site.'), crumbs: [[t('Vidéos', 'Videos')]], actions: false })}
<section class="section">
  <div class="wrap">
    ${kicker(t('Toutes les vidéos', 'All videos'))}
    <ul class="video-index">${VIDEOS.map((v) => { const i = info(v); return `<li><a href="${videoFile(v.key)}">${picture(i.poster, '', {})}<strong>${esc(i.title)}</strong>${i.duration ? `<span>${i.duration}</span>` : ''}</a></li>`; }).join('')}</ul>
  </div>
</section>`,
  }]);
  return pages;
}

export const hasWatchPage = (key) => VIDEOS.some((v) => v.key === key);

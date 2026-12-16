// Page « Visite de l'usine partenaire en Inde » et bloc d'accueil de la marque DIEYE SOLAR.
// Faits : usine partenaire en Inde, lancement de la marque DIEYE SOLAR, panneau 630 W bifacial TOPCon G12R, garantie 30 ans (communiqués par DSG).
import { company, t } from './data.mjs';
import { icon, esc, waLink, asset } from './layout.mjs';
import { kicker, picture, clipsSection, ctaBand } from './components.mjs';

const faqGroups = (groups) => groups.map((g) => `<section class="faq-group"><h2>${esc(g.title)}</h2><div class="faq-items">${g.items.map(([q, a], i) => `<details class="faq-item"${i === 0 ? ' open' : ''}><summary><span>${esc(q)}</span>${icon('chevron', 'faq-chev')}</summary><div class="faq-answer"><p>${esc(a)}</p></div></details>`).join('')}</div></section>`).join('');

export const INDE_CLIPS = ['dieye-solar-usine-inde-1', 'dieye-solar-usine-inde-2', 'dieye-solar-toiture-usine-inde'];
const FACTS = () => [['630', 'W'], ['TOPCon', t('bifacial', 'bifacial')], ['G12R', t('format', 'format')], ['30', t('ans de garantie', 'year warranty')]];

export const indeFaq = () => [
  [t('Où sont fabriqués les panneaux DIEYE SOLAR ?', 'Where are DIEYE SOLAR panels made?'), t("Dans une usine partenaire en Inde, que l'équipe de Dieye Solar Group a visitée et filmée : de la matière première à l'assemblage et au contrôle qualité.", 'In a partner factory in India, which the Dieye Solar Group team visited and filmed: from raw material to assembly and quality control.')],
  [t('Quelles sont les caractéristiques du panneau DIEYE SOLAR ?', 'What are the DIEYE SOLAR panel’s specifications?'), t("630 W, bifacial, technologie TOPCon, format G12R, avec une garantie de 30 ans.", '630 W, bifacial, TOPCon technology, G12R format, with a 30-year warranty.')],
  [t('Qu’est-ce qu’un panneau bifacial TOPCon ?', 'What is a bifacial TOPCon panel?'), t("Un panneau bifacial produit de l'électricité sur ses deux faces, la face arrière captant la lumière réfléchie par le sol ou la toiture. TOPCon est une technologie de cellules à haut rendement.", 'A bifacial panel produces electricity on both sides, the rear face capturing light reflected by the ground or roof. TOPCon is a high-efficiency cell technology.')],
  [t('Comment obtenir des panneaux DIEYE SOLAR ?', 'How can I get DIEYE SOLAR panels?'), t("Demandez un devis à Dieye Solar Group par WhatsApp, téléphone ou e-mail : nous répondons avec la disponibilité et les conditions.", 'Request a quote from Dieye Solar Group by WhatsApp, phone or email: we reply with availability and terms.')],
];

export function indeLd() {
  const u = company.url + (company.url.endsWith('/') ? '' : '');
  const vids = [['dieye-solar-usine-inde-1', 'PT5M', t("Visite de l'usine en Inde : de la matière première au panneau (1/2)", 'Factory visit in India: from raw material to panel (1/2)')], ['dieye-solar-usine-inde-2', 'PT5M8S', t("Visite de l'usine en Inde : de la matière première au panneau (2/2)", 'Factory visit in India: from raw material to panel (2/2)')], ['dieye-solar-toiture-usine-inde', 'PT59S', t("Sur le toit de l'usine partenaire, en Inde", 'On the roof of the partner factory, in India')]];
  return JSON.stringify([
    ...vids.map(([k, d, n]) => ({ '@context': 'https://schema.org', '@type': 'VideoObject', name: n, description: t("Dans les coulisses de la fabrication d'un panneau solaire DIEYE SOLAR 630 W bifacial TOPCon, dans l'usine partenaire de Dieye Solar Group en Inde.", 'Behind the scenes of making a DIEYE SOLAR 630 W bifacial TOPCon solar panel, at Dieye Solar Group’s partner factory in India.'), thumbnailUrl: `${u}/assets/img/video-${k}.webp`, contentUrl: `${u}/assets/video/${k}.mp4`, uploadDate: '2026-12-16', duration: d, publisher: { '@id': `${u}/#organization` } })),
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: indeFaq().map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ]);
}

export const indeTeaser = () => `<section class="section section-paper brand-feature-sec">
  <div class="wrap brand-feature">
    <div class="bf-photo" data-reveal>${picture('inde-ceo-toiture-usine', t("Le PDG de Dieye Solar Group sur la toiture de l'usine partenaire en Inde, couverte de panneaux solaires", 'The CEO of Dieye Solar Group on the roof of the partner factory in India, covered with solar panels'))}</div>
    <div data-reveal>
      ${kicker(t('Notre propre marque', 'Our own brand'))}
      <h2>${t('DIEYE SOLAR : on a visité l’usine en Inde.', 'DIEYE SOLAR: we visited the factory in India.')}</h2>
      <p class="section-intro">${t("Dieye Solar Group lance sa marque de panneaux, DIEYE SOLAR. Nous sommes allés voir, caméra à la main, comment un panneau est fabriqué dans notre usine partenaire : de la matière première à l'assemblage et au contrôle qualité.", 'Dieye Solar Group launches its own panel brand, DIEYE SOLAR. We went to see, camera in hand, how a panel is made at our partner factory: from raw material to assembly and quality control.')}</p>
      <ul class="bf-facts">${FACTS().map(([n, l]) => `<li><strong>${n}</strong><small>${l}</small></li>`).join('')}</ul>
      <a class="btn btn-primary" href="visite-usine-inde.html">${t('Voir la visite en vidéo', 'Watch the visit on video')} ${icon('arrow')}</a>
    </div>
  </div>
</section>`;

export function indeBody({ pageHero }) {
  return `${pageHero({ kickerText: t('DIEYE SOLAR', 'DIEYE SOLAR'), title: t("Dans les coulisses de la fabrication d'un panneau solaire en Inde.", 'Behind the scenes of making a solar panel in India.'), lead: t("Comment fabrique-t-on un panneau solaire ? Dieye Solar Group vous emmène dans son usine partenaire en Inde, de la matière première au produit fini.", 'How is a solar panel made? Dieye Solar Group takes you inside its partner factory in India, from raw material to finished product.'), crumbs: [[t('Le groupe', 'About us'), 'groupe.html'], [t('Visite en Inde', 'Visit to India')]], actions: false })}
<section class="section">
  <div class="wrap brand-feature">
    <div class="bf-photo" data-reveal>${picture('inde-ceo-toiture-usine', t("Le PDG de Dieye Solar Group sur la toiture de l'usine partenaire en Inde", 'The CEO of Dieye Solar Group on the roof of the partner factory in India'), { eager: true })}</div>
    <div data-reveal>
      ${kicker(t('Le panneau DIEYE SOLAR', 'The DIEYE SOLAR panel'))}
      <h2>${t('Une nouvelle étape pour le groupe.', 'A new step for the group.')}</h2>
      <p class="section-intro">${t("Cette visite s'inscrit dans le lancement de notre propre marque : DIEYE SOLAR. Au fil des vidéos, vous suivez les différentes étapes du processus industriel : la technologie, le savoir-faire, l'assemblage et le contrôle qualité.", 'This visit is part of the launch of our own brand: DIEYE SOLAR. In the videos, you follow the stages of the industrial process: the technology, the know-how, the assembly and the quality control.')}</p>
      <ul class="bf-facts">${FACTS().map(([n, l]) => `<li><strong>${n}</strong><small>${l}</small></li>`).join('')}</ul>
      <div class="btn-row"><a class="btn btn-primary" href="${waLink(t('Bonjour DSG, je souhaite un devis pour des panneaux DIEYE SOLAR 630 W.', 'Hello DSG, I would like a quote for DIEYE SOLAR 630 W panels.'))}" target="_blank" rel="noopener">${icon('chat')} ${t('Demander un devis', 'Request a quote')}</a><a class="btn btn-outline" href="contact.html#devis">${t('Formulaire de devis', 'Quote form')}</a></div>
    </div>
  </div>
</section>
${clipsSection(INDE_CLIPS, { kickerText: t('En vidéo', 'On video'), title: t("La visite de l'usine, en images.", 'The factory visit, on video.'), paper: true })}
<section class="section">
  <div class="wrap">
    ${kicker(t('Pourquoi aller voir', 'Why go and see'))}
    <h2>${t('Voir la fabrication de ses propres yeux.', 'Seeing manufacturing first-hand.')}</h2>
    <ul class="check-list">
      <li>${icon('check')}${t("Comprendre les étapes, de la matière première au produit fini.", 'Understand the stages, from raw material to finished product.')}</li>
      <li>${icon('check')}${t("Constater l'assemblage et le contrôle qualité sur la ligne de production.", 'See the assembly and quality control on the production line.')}</li>
      <li>${icon('check')}${t("Proposer à nos clients un panneau 630 W bifacial TOPCon G12R garanti 30 ans.", 'Offer our customers a 630 W bifacial TOPCon G12R panel with a 30-year warranty.')}</li>
    </ul>
  </div>
</section>
<section class="section section-paper">
  <div class="wrap faq-wrap">${faqGroups([{ title: t('DIEYE SOLAR : vos questions', 'DIEYE SOLAR: your questions'), items: indeFaq() }])}
    <p class="fineprint">${t('Voir aussi :', 'See also:')} <a href="energie-solaire.html">${t('énergie solaire', 'solar energy')}</a> · <a href="groupe.html">${t('le groupe', 'about us')}</a> · <a href="realisations.html">${t('réalisations', 'projects')}</a></p>
  </div>
</section>
${ctaBand()}`;
}

// ---------- Fiche produit DIEYE SOLAR 630 W ----------
// La fiche technique du fabricant se dépose dans public/assets/docs/fiche-technique-dieye-solar-630w.pdf : le bouton de téléchargement apparaît alors au build.
import { existsSync } from 'node:fs';
const PDF = 'docs/fiche-technique-dieye-solar-630w.pdf';
export const hasDatasheet = () => existsSync(new URL(`../public/assets/${PDF}`, import.meta.url));

export const productFaq = () => [
  [t('Quelle est la garantie du panneau DIEYE SOLAR 630 W ?', 'What warranty does the DIEYE SOLAR 630 W panel carry?'), t('Le panneau DIEYE SOLAR 630 W est garanti 30 ans.', 'The DIEYE SOLAR 630 W panel carries a 30-year warranty.')],
  [t('Le panneau DIEYE SOLAR est-il bifacial ?', 'Is the DIEYE SOLAR panel bifacial?'), t('Oui : il est bifacial, en technologie TOPCon, au format G12R. Sa face arrière capte aussi la lumière réfléchie.', 'Yes: it is bifacial, TOPCon technology, G12R format. Its rear face also captures reflected light.')],
  [t('Comment acheter des panneaux DIEYE SOLAR ?', 'How can I buy DIEYE SOLAR panels?'), t("Demandez un devis sur WhatsApp au +221 78 680 31 31 : nous répondons avec la disponibilité et les conditions, à l'unité ou en lot, avec ou sans installation.", 'Request a quote on WhatsApp at +221 78 680 31 31: we reply with availability and terms, singly or in batches, with or without installation.')],
];

export function productBody({ pageHero }) {
  const specs = [[t('Marque', 'Brand'), 'DIEYE SOLAR'], [t('Puissance', 'Power'), '630 W'], [t('Technologie', 'Technology'), 'TOPCon'], [t('Type', 'Type'), t('Bifacial', 'Bifacial')], [t('Format', 'Format'), 'G12R'], [t('Garantie', 'Warranty'), t('30 ans', '30 years')], [t('Fabrication', 'Manufacturing'), t('Usine partenaire en Inde', 'Partner factory in India')]];
  const wa = waLink(t('Bonjour DSG, je souhaite un devis pour des panneaux DIEYE SOLAR 630 W.', 'Hello DSG, I would like a quote for DIEYE SOLAR 630 W panels.'));
  const ds = hasDatasheet()
    ? `<a class="btn btn-outline" href="${asset(PDF)}" target="_blank" rel="noopener">${icon('doc')} ${t('Fiche technique du fabricant (PDF)', 'Manufacturer datasheet (PDF)')}</a>`
    : `<a class="btn btn-outline" href="${waLink(t('Bonjour DSG, pouvez-vous m’envoyer la fiche technique du panneau DIEYE SOLAR 630 W ?', 'Hello DSG, could you send me the DIEYE SOLAR 630 W panel datasheet?'))}" target="_blank" rel="noopener">${icon('doc')} ${t('Recevoir la fiche technique', 'Get the datasheet')}</a>`;
  return `${pageHero({ kickerText: t('Fiche produit', 'Product sheet'), title: t('Panneau solaire DIEYE SOLAR 630 W bifacial TOPCon.', 'DIEYE SOLAR 630 W bifacial TOPCon solar panel.'), lead: t('Le panneau de notre marque, fabriqué dans notre usine partenaire en Inde : 630 W, bifacial, TOPCon, format G12R, garanti 30 ans.', 'Our own-brand panel, made at our partner factory in India: 630 W, bifacial, TOPCon, G12R format, 30-year warranty.'), crumbs: [[t('Boutique', 'Shop'), 'boutique.html'], ['DIEYE SOLAR 630 W']], actions: false })}
<section class="section">
  <div class="wrap brand-feature">
    <div class="bf-photo" data-reveal>${picture('video-dieye-solar-usine-inde-2', t("Panneaux en sortie de ligne dans l'usine partenaire de DSG en Inde", 'Panels coming off the line at DSG’s partner factory in India'), { eager: true })}</div>
    <div data-reveal>
      ${kicker(t('Caractéristiques', 'Specifications'))}
      <h2>DIEYE SOLAR 630 W</h2>
      <table class="spec-table"><tbody>${specs.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>
      <div class="btn-row"><a class="btn btn-primary" href="${wa}" target="_blank" rel="noopener">${icon('chat')} ${t('Devis WhatsApp', 'WhatsApp quote')}</a>${ds}</div>
    </div>
  </div>
</section>
${clipsSection(INDE_CLIPS, { title: t('Voir la fabrication en vidéo.', 'Watch it being made.'), paper: true })}
<section class="section">
  <div class="wrap faq-wrap">${faqGroups([{ title: t('DIEYE SOLAR 630 W : vos questions', 'DIEYE SOLAR 630 W: your questions'), items: productFaq() }])}
    <p class="fineprint">${t('Voir aussi :', 'See also:')} <a href="visite-usine-inde.html">${t("la visite de l'usine en Inde", 'the factory visit in India')}</a> · <a href="boutique.html">${t('la boutique', 'the shop')}</a></p>
  </div>
</section>
${ctaBand()}`;
}

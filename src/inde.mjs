// Page « Visite de l'usine partenaire en Inde » et bloc d'accueil de la marque DIEYE SOLAR.
// Faits : usine partenaire en Inde, lancement de la marque DIEYE SOLAR, panneau 630 W bifacial TOPCon G12R, garantie produit 12 ans / performance 30 ans (fiche technique DSG-HG132N, déc. 2026).
import { company, t, lang } from './data.mjs';
import { icon, esc, waLink, asset } from './layout.mjs';
import { kicker, picture, clipsSection, ctaBand, gallery } from './components.mjs';

const faqGroups = (groups) => groups.map((g) => `<section class="faq-group"><h2>${esc(g.title)}</h2><div class="faq-items">${g.items.map(([q, a], i) => `<details class="faq-item"${i === 0 ? ' open' : ''}><summary><span>${esc(q)}</span>${icon('chevron', 'faq-chev')}</summary><div class="faq-answer"><p>${esc(a)}</p></div></details>`).join('')}</div></section>`).join('');

export const INDE_CLIPS = ['dieye-solar-usine-inde-1', 'dieye-solar-usine-inde-2', 'dieye-solar-toiture-usine-inde'];
const FACTS = () => [['630', 'W'], ['TOPCon', t('bifacial', 'bifacial')], ['G12R', t('format', 'format')], ['30', t('ans de garantie de performance', 'year performance warranty')]];

export const indeFaq = () => [
  [t('Où sont fabriqués les panneaux DIEYE SOLAR ?', 'Where are DIEYE SOLAR panels made?'), t("Dans une usine partenaire en Inde, que l'équipe de Dieye Solar Group a visitée et filmée : de la matière première à l'assemblage et au contrôle qualité.", 'In a partner factory in India, which the Dieye Solar Group team visited and filmed: from raw material to assembly and quality control.')],
  [t('Quelles sont les caractéristiques du panneau DIEYE SOLAR ?', 'What are the DIEYE SOLAR panel’s specifications?'), t("630 W, bifacial double verre, cellules N-type TOPCon au format G12R (132 demi-cellules), rendement de 23,3 %. Garantie produit de 12 ans et garantie de performance de 30 ans.", '630 W, bifacial dual glass, N-type TOPCon cells in G12R format (132 half-cut cells), 23.3% efficiency. 12-year product warranty and 30-year performance warranty.')],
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
    <div class="bf-photo" data-reveal>${picture('inde-dg-ligne-assemblage', t("Le PDG de Dieye Solar Group devant une ligne d'assemblage de panneaux solaires, dans l'usine partenaire en Inde", 'The CEO of Dieye Solar Group by a solar panel assembly line, in the partner factory in India'))}</div>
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
  return `${pageHero({ kickerText: t('DIEYE SOLAR', 'DIEYE SOLAR'), title: t("Dans les coulisses de la fabrication d'un panneau solaire en Inde.", 'Behind the scenes of making a solar panel in India.'), lead: t("Comment fabrique-t-on un panneau solaire ? Dieye Solar Group vous emmène dans son usine partenaire en Inde, de la matière première au produit fini.", 'How is a solar panel made? Dieye Solar Group takes you inside its partner factory in India, from raw material to finished product.'), image: 'inde-dg-ligne-assemblage', alt: t("Le dirigeant de Dieye Solar Group devant une ligne d'assemblage de panneaux solaires, dans l'usine partenaire en Inde", 'The head of Dieye Solar Group by a solar panel assembly line, in the partner factory in India'), crumbs: [[t('Le groupe', 'About us'), 'groupe.html'], [t('Visite en Inde', 'Visit to India')]], actions: false })}
<section class="section">
  <div class="wrap brand-feature">
    <div class="bf-photo" data-reveal>${picture('inde-dg-ligne-assemblage', t("Le PDG de Dieye Solar Group devant une ligne d'assemblage de panneaux solaires, dans l'usine partenaire en Inde", 'The CEO of Dieye Solar Group by a solar panel assembly line, in the partner factory in India'), { eager: true })}</div>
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
    ${kicker(t('En images', 'In pictures'))}
    <h2>${t("Dans l'usine et sur sa centrale.", 'Inside the factory and at its solar plant.')}</h2>
    ${gallery([
      ['inde-dg-machine-layup-slr', t("Le PDG de Dieye Solar Group devant la machine de mise en place des cellules (layup) de l'usine SLR Solar", 'The CEO of Dieye Solar Group by the cell layup machine at the SLR Solar factory')],
      ['inde-centrale-onduleurs-havells', t("Le PDG de Dieye Solar Group devant les onduleurs Havells de la centrale de 1,3 MWc installée par DSG sur le site de l'usine", 'The CEO of Dieye Solar Group by the Havells inverters of the 1.3 MWp plant installed by DSG at the factory site')],
    ])}
    <p class="fineprint">${t("Sur le site de l'usine, à Kishangarh (Rajasthan), Dieye Solar Group a aussi installé et mis en service une centrale solaire de 1,3 MWc :", 'At the factory site in Kishangarh (Rajasthan), Dieye Solar Group also installed and commissioned a 1.3 MWp solar plant:')} <a href="projet-centrale-1-3mwc-kishangarh-inde.html">${t('voir la réalisation', 'see the project')}</a>.</p>
  </div>
</section>
<section class="section section-paper">
  <div class="wrap">
    ${kicker(t('Pourquoi aller voir', 'Why go and see'))}
    <h2>${t('Voir la fabrication de ses propres yeux.', 'Seeing manufacturing first-hand.')}</h2>
    <ul class="check-list">
      <li>${icon('check')}${t("Comprendre les étapes, de la matière première au produit fini.", 'Understand the stages, from raw material to finished product.')}</li>
      <li>${icon('check')}${t("Constater l'assemblage et le contrôle qualité sur la ligne de production.", 'See the assembly and quality control on the production line.')}</li>
      <li>${icon('check')}${t("Proposer à nos clients un panneau 630 W bifacial TOPCon G12R avec 30 ans de garantie de performance.", 'Offer our customers a 630 W bifacial TOPCon G12R panel with a 30-year performance warranty.')}</li>
    </ul>
  </div>
</section>
<section class="section">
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
  [t('Quelle est la garantie du panneau DIEYE SOLAR 630 W ?', 'What warranty does the DIEYE SOLAR 630 W panel carry?'), t('Deux garanties : 12 ans sur le produit et 30 ans sur la performance. La perte de puissance est inférieure à 1 % la première année puis à 0,40 % par an, soit au moins 87,4 % de la puissance garantie à 30 ans. Les conditions complètes figurent dans les documents de garantie DSG.', 'Two warranties: 12 years on the product and 30 years on performance. Power loss is under 1% in year one and then under 0.40% per year, so at least 87.4% of rated power is guaranteed at year 30. Full terms are in the DSG warranty documents.')],
  [t('Le panneau DIEYE SOLAR est-il bifacial ?', 'Is the DIEYE SOLAR panel bifacial?'), t('Oui : il est bifacial, en technologie TOPCon, au format G12R. Sa face arrière capte aussi la lumière réfléchie.', 'Yes: it is bifacial, TOPCon technology, G12R format. Its rear face also captures reflected light.')],
  [t('Comment acheter des panneaux DIEYE SOLAR ?', 'How can I buy DIEYE SOLAR panels?'), t("Demandez un devis sur WhatsApp au +221 78 680 31 31 : nous répondons avec la disponibilité et les conditions, à l'unité ou en lot, avec ou sans installation.", 'Request a quote on WhatsApp at +221 78 680 31 31: we reply with availability and terms, singly or in batches, with or without installation.')],
];

export function productBody({ pageHero }) {
  const specs = [
    [t('Marque · modèle', 'Brand · model'), 'DIEYE SOLAR · DSG-HG132N-630'],
    [t('Puissance crête', 'Peak power'), t('630 Wc (gamme 610 à 635 Wc, tolérance 0 à +5 W)', '630 Wp (610 to 635 Wp range, 0 to +5 W tolerance)')],
    [t('Cellules', 'Cells'), t('132 demi-cellules N-type TOPCon 16BB, format G12R', '132 half-cut N-type TOPCon 16BB cells, G12R format')],
    [t('Type', 'Type'), t('Bifacial double verre, bifacialité 80 % ± 5 %', 'Bifacial dual glass, bifaciality 80% ± 5%')],
    [t('Rendement', 'Efficiency'), '23,32 %'],
    ['Vmp · Imp', '41,13 V · 15,32 A'],
    ['Voc · Isc', '47,82 V · 16,03 A'],
    [t('Coefficient de température (Pmax)', 'Temperature coefficient (Pmax)'), '−0,30 %/°C'],
    [t('Dimensions · poids', 'Dimensions · weight'), '2382 × 1134 × 30 mm · 33,5 kg'],
    [t('Tension système max.', 'Max. system voltage'), t('1500 V (IEC et UL)', '1500 V (IEC and UL)')],
    [t('Boîte de jonction · connecteur', 'Junction box · connector'), t('3 parties, IP68 · MC4', '3-part, IP68 · MC4')],
    [t('Charges mécaniques', 'Mechanical load'), t('Neige 5400 Pa, vent 2400 Pa', 'Snow 5400 Pa, wind 2400 Pa')],
    [t('Garanties', 'Warranties'), t('12 ans produit · 30 ans performance (87,4 % à 30 ans)', '12-year product · 30-year performance (87.4% at year 30)')],
    [t('Fabrication', 'Manufacturing'), t('Usine partenaire en Inde', 'Partner factory in India')],
  ].map(([k, v]) => [k, v.replace(/,(\d)/g, lang === 'en' ? '.$1' : ',$1')]);
  const wa = waLink(t('Bonjour DSG, je souhaite un devis pour des panneaux DIEYE SOLAR 630 W.', 'Hello DSG, I would like a quote for DIEYE SOLAR 630 W panels.'));
  const ds = hasDatasheet()
    ? `<a class="btn btn-outline" href="${asset(PDF)}" target="_blank" rel="noopener">${icon('doc')} ${t('Fiche technique du fabricant (PDF)', 'Manufacturer datasheet (PDF)')}</a>`
    : `<a class="btn btn-outline" href="${waLink(t('Bonjour DSG, pouvez-vous m’envoyer la fiche technique du panneau DIEYE SOLAR 630 W ?', 'Hello DSG, could you send me the DIEYE SOLAR 630 W panel datasheet?'))}" target="_blank" rel="noopener">${icon('doc')} ${t('Recevoir la fiche technique', 'Get the datasheet')}</a>`;
  return `${pageHero({ kickerText: t('Fiche produit', 'Product sheet'), title: t('Panneau solaire DIEYE SOLAR 630 W bifacial TOPCon.', 'DIEYE SOLAR 630 W bifacial TOPCon solar panel.'), lead: t('Le panneau de notre marque, fabriqué dans notre usine partenaire en Inde : 630 W, bifacial double verre, N-type TOPCon, format G12R, rendement 23,3 %, garantie de performance 30 ans.', 'Our own-brand panel, made at our partner factory in India: 630 W, bifacial dual glass, N-type TOPCon, G12R format, 23.3% efficiency, 30-year performance warranty.'), image: 'panneaux-bifaciaux-illustration', alt: t("Image d'illustration : panneaux bifaciaux sur structure au sol", 'Illustrative image: bifacial panels on a ground-mount structure'), crumbs: [[t('Boutique', 'Shop'), 'boutique.html'], ['DIEYE SOLAR 630 W']], actions: false })}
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
    <p class="fineprint">${t("Image du bandeau : image d'illustration. Caractéristiques issues de la fiche technique DSG-HG132N (2026) ; elles peuvent évoluer sans préavis, les conditions de garantie complètes figurent dans les documents de garantie DSG.", 'Banner image: illustrative. Specifications taken from the DSG-HG132N datasheet (2026); they may change without notice, and full warranty terms are in the DSG warranty documents.')}</p>
    <p class="fineprint">${t('Voir aussi :', 'See also:')} <a href="visite-usine-inde.html">${t("la visite de l'usine en Inde", 'the factory visit in India')}</a> · <a href="boutique.html">${t('la boutique', 'the shop')}</a></p>
  </div>
</section>
${ctaBand()}`;
}

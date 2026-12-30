// Boutique DSG : le matériel que Dieye Solar Group installe réellement (références issues de ses chantiers).
// Pas de prix en ligne : devis par WhatsApp. Les visuels de catégorie sont des images d'illustration.
import { t } from './data.mjs';
import { icon, esc, waLink, asset, dimAttr } from './layout.mjs';
import { kicker, picture, ctaBand } from './components.mjs';
import { FEL_PAGE } from './felicity.mjs';

const FEL = () => [t('Annonce officielle', 'Official announcement'), FEL_PAGE, t('Distributeur officiel :', 'Official distributor:')];

// [nom, marque (logo), caractéristiques, chantier où il est installé [libellé, page]]
const CATS = () => [
  { id: 'panneaux', title: t('Panneaux solaires', 'Solar panels'), img: 'boutique-panneaux', items: [
    ['DIEYE SOLAR 630 W', null, t('Bifacial TOPCon · format G12R · rendement 23,3 % · garantie de performance 30 ans · notre marque', 'Bifacial TOPCon · G12R format · 23.3% efficiency · 30-year performance warranty · our own brand'), [t('Fiche produit', 'Product sheet'), 'panneau-dieye-solar-630w.html']],
    ['Canadian Solar 630 W', 'canadian-solar', t('Bifacial', 'Bifacial'), [t('Villa à la Somone', 'Villa in La Somone'), 'projet-villa-somone.html']],
    ['Canadian Solar 710 W', 'canadian-solar', t('Grande puissance', 'High power'), ['CASEM AFRICA, Thiès', 'projet-installation-solaire-casem-africa.html']],
    ['Jinko 620 W', 'jinko-solar', t('Panneau monocristallin', 'Monocrystalline panel'), [t('Maison à Grand Mbao', 'Home in Grand Mbao'), 'projet-installation-solaire-grand-mbao.html']],
    ['JA Solar', 'ja-solar', t('Puissances sur demande', 'Ratings on request'), null],
  ] },
  { id: 'onduleurs', title: t('Onduleurs', 'Inverters'), img: 'boutique-local-technique', items: [
    [t('Deye 8 kW hybride', 'Deye 8 kW hybrid'), 'deye', t('Onduleur hybride avec batterie', 'Hybrid inverter with battery'), ['CASEM AFRICA, Thiès', 'projet-installation-solaire-casem-africa.html']],
    [t('Deye 12 kW monophasé', 'Deye 12 kW single-phase'), 'deye', t('Onduleur hybride monophasé', 'Single-phase hybrid inverter'), [t('Villa aux Mamelles', 'Villa in Les Mamelles'), 'projet-villa-mamelles.html']],
    [t('Deye 20 kW hybride', 'Deye 20 kW hybrid'), 'deye', t('Pour les grandes villas et PME', 'For large villas and SMEs'), [t('Villa à la Somone', 'Villa in La Somone'), 'projet-villa-somone.html']],
    ['Sungrow 115 kW', null, t('Onduleur d’injection pour centrale industrielle', 'Grid-tie inverter for industrial plants'), [t('Centrale 1 MWc, Sandiara', '1 MWp plant, Sandiara'), 'projet-centrale-1mwc-sandiara.html']],
    ['Huawei · Solis · SMA · Victron', 'huawei', t('Références sur demande selon le projet', 'References on request for your project'), null],
    [t('Onduleurs Felicity Solar', 'Felicity Solar inverters'), 'felicity', t('Onduleurs hybrides pour le résidentiel et le petit tertiaire, dont l’IVEM8048-II', 'Hybrid inverters for homes and small businesses, including the IVEM8048-II'), FEL()],
    ['Must · Livoltek', null, t('Onduleurs pour le résidentiel et le petit tertiaire', 'Inverters for homes and small businesses'), null],
  ] },
  { id: 'batteries', title: t('Batteries lithium', 'Lithium batteries'), img: 'boutique-local-technique', items: [
    ['Dyness 5 kWh', 'dyness', t('Batterie lithium', 'Lithium battery'), ['CASEM AFRICA, Thiès', 'projet-installation-solaire-casem-africa.html']],
    ['Dyness 10 kWh', 'dyness', t('Batterie lithium, modules associables', 'Lithium battery, stackable modules'), [t('Villa à la Somone', 'Villa in La Somone'), 'projet-villa-somone.html']],
    ['Dyness 16 kWh', 'dyness', t('Batterie lithium grande capacité', 'High-capacity lithium battery'), null],
    ['Uhome 5 kWh', 'uhome', t('Batterie lithium', 'Lithium battery'), null],
    ['Uhome 10 kWh', 'uhome', t('Batterie lithium', 'Lithium battery'), null],
    ['Uhome 16 kWh', 'uhome', t('Batterie lithium grande capacité', 'High-capacity lithium battery'), [t('Maison à Grand Mbao', 'Home in Grand Mbao'), 'projet-installation-solaire-grand-mbao.html']],
    ['GSB 10 kWh', null, t('Batterie lithium', 'Lithium battery'), [t('Villa aux Mamelles', 'Villa in Les Mamelles'), 'projet-villa-mamelles.html']],
    [t('Batteries Deye', 'Deye batteries'), 'deye', t('Batteries lithium compatibles avec les onduleurs hybrides Deye, capacités sur demande', 'Lithium batteries matched to Deye hybrid inverters, capacities on request'), null],
    [t('Batteries Felicity Solar', 'Felicity Solar batteries'), 'felicity', t('Batteries lithium LiFePO4 et solutions de stockage, capacités sur demande', 'LiFePO4 lithium batteries and storage solutions, capacities on request'), FEL()],
  ] },
  { id: 'pompage', title: t('Pompage solaire', 'Solar pumping'), img: 'forage-eau', items: [
    [t('Variateur solaire Hober', 'Hober solar pump drive'), 'hober', t('Variateur qui alimente la pompe directement depuis les panneaux solaires', 'Drive that powers the pump directly from the solar panels'), null],
    [t('Pompe solaire Hober 2,2 kW', 'Hober 2.2 kW solar pump'), 'hober', t('Pour forage, avec variateur solaire Hober. Débit et hauteur selon l’étude.', 'For boreholes, with a Hober solar drive. Flow and head set by the survey.'), null, t('2,2 kW', '2.2 kW')],
    [t('Pompe solaire Hober 5,5 kW', 'Hober 5.5 kW solar pump'), 'hober', t('Pour forage, avec variateur solaire Hober. Débit et hauteur selon l’étude.', 'For boreholes, with a Hober solar drive. Flow and head set by the survey.'), null, t('5,5 kW', '5.5 kW')],
    [t('Pompe solaire Hober 7,5 kW', 'Hober 7.5 kW solar pump'), 'hober', t('Pour forage, avec variateur solaire Hober. Débit et hauteur selon l’étude.', 'For boreholes, with a Hober solar drive. Flow and head set by the survey.'), null, t('7,5 kW', '7.5 kW')],
    [t('Pompe solaire Hober 11 kW', 'Hober 11 kW solar pump'), 'hober', t('Pour forage, avec variateur solaire Hober. Débit et hauteur selon l’étude.', 'For boreholes, with a Hober solar drive. Flow and head set by the survey.'), null, t('11 kW', '11 kW')],
    ['Caprari · Lorentz', null, t('Pompes immergées et de surface, modèle choisi après l’étude du forage', 'Submersible and surface pumps, model chosen after the borehole survey'), null, 'Caprari · Lorentz'],
  ] },
];

const logo = (slug, name, word) => slug
  ? `<img src="${asset(`logos/${slug}.webp`)}" alt="${esc(name)}"${dimAttr(`logos/${slug}.webp`)} loading="lazy">`
  : `<span class="shop-word">${esc(word || name.split(' ')[0])}</span>`;

const card = ([name, brand, desc, used, word]) => `<article class="shop-card" data-reveal>
  <div class="shop-logo">${logo(brand, name, word)}</div>
  <h3>${esc(name)}</h3>
  <p>${esc(desc)}</p>
  ${used ? `<p class="shop-used">${icon('check')}<span>${used[2] || t('Installé :', 'Installed:')} <a href="${used[1]}">${esc(used[0])}</a></span></p>` : ''}
  <a class="btn btn-primary btn-sm" href="${waLink(t(`Bonjour DSG, je souhaite un devis pour : ${name}.`, `Hello DSG, I would like a quote for: ${name}.`))}" target="_blank" rel="noopener">${icon('chat')} ${t('Devis WhatsApp', 'WhatsApp quote')}</a>
</article>`;

export function boutiqueBody({ pageHero }) {
  const cats = CATS();
  return `${pageHero({ kickerText: t('Boutique', 'Shop'), title: t('Le matériel que nous installons.', 'The equipment we install.'), lead: t("Panneaux, onduleurs, batteries et pompage solaire : les références que Dieye Solar Group pose sur ses chantiers, de la villa à la centrale de 1 MWc. Pas de prix en ligne : demandez votre devis sur WhatsApp, réponse avec disponibilité et conditions.", 'Panels, inverters, batteries and solar pumping: the references Dieye Solar Group installs on its sites, from villas to a 1 MWp plant. No online prices: request your quote on WhatsApp, with availability and terms in the reply.'), image: 'boutique-showroom', alt: t("Image d'illustration : showroom de matériel solaire", 'Illustrative image: solar equipment showroom'), crumbs: [[t('Boutique', 'Shop')]] })}
<section class="section">
  <div class="wrap">
    <nav class="shop-nav" aria-label="${t('Catégories', 'Categories')}">${cats.map((c) => `<a href="#${c.id}">${c.title}</a>`).join('')}</nav>
    ${cats.map((c) => `<div class="shop-cat" id="${c.id}">
      <div class="shop-cat-head">
        <div class="shop-cat-img">${picture(c.img, t(`Image d'illustration : ${c.title.toLowerCase()}`, `Illustrative image: ${c.title.toLowerCase()}`))}</div>
        <div>${kicker(t('Catégorie', 'Category'))}<h2>${c.title}</h2><p class="section-intro">${t('Références posées par nos équipes. Le lien « Installé » mène au chantier correspondant.', 'References installed by our teams. The “Installed” link leads to the matching project.')}</p></div>
      </div>
      <div class="shop-grid">${c.items.map(card).join('')}</div>
    </div>`).join('')}
    <p class="fineprint">${t("Les images de catégorie sont des images d'illustration. Disponibilités et prix communiqués sur devis.", 'Category images are illustrative. Availability and prices are given on quotation.')}</p>
  </div>
</section>
${ctaBand()}`;
}

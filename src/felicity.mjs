// DSG représentant et distributeur officiel de Felicity Solar (annonce du 17 décembre 2026, vidéo tournée au showroom de Thiès).
// Faits : texte d'annonce communiqué par DSG + ce que montre la vidéo (onduleur hybride IVEM8048-II, batteries lithium LiFePO4, application Fsolar).
import { company, t } from './data.mjs';
import { icon, esc, waLink, asset, dimAttr } from './layout.mjs';
import { kicker, picture, clipCard, ctaBand } from './components.mjs';

export const FEL_PAGE = 'distributeur-felicity-solar-thies.html';
const KEY = 'dsg-distributeur-felicity-solar';

export const felicityFaq = () => [
  [t('Où acheter du matériel Felicity Solar au Sénégal ?', 'Where can I buy Felicity Solar equipment in Senegal?'), t('Chez Dieye Solar Group (DSG), représentant et distributeur officiel de Felicity Solar, au Grand Standing à Thiès. Devis par WhatsApp ou au +221 78 680 31 31, livraison et installation partout au Sénégal.', 'At Dieye Solar Group (DSG), official Felicity Solar representative and distributor, in Grand Standing, Thiès. Quotes on WhatsApp or at +221 78 680 31 31, delivery and installation anywhere in Senegal.')],
  [t('Quels produits Felicity Solar propose DSG ?', 'Which Felicity Solar products does DSG offer?'), t('Toute la gamme Felicity Solar : onduleurs (dont l’onduleur hybride IVEM8048-II présenté dans notre showroom), batteries lithium LiFePO4 et solutions de stockage solaire, avec le suivi sur l’application Fsolar.', 'The full Felicity Solar range: inverters (including the IVEM8048-II hybrid inverter shown in our showroom), LiFePO4 lithium batteries and solar storage solutions, monitored through the Fsolar app.')],
  [t('DSG installe-t-il aussi le matériel Felicity Solar ?', 'Does DSG also install Felicity Solar equipment?'), t('Oui. Vous pouvez acheter le matériel seul, ou confier à nos équipes l’étude, l’installation et le service après-vente de votre système solaire.', 'Yes. You can buy the equipment on its own, or have our teams handle the study, installation and after-sales service of your solar system.')],
];

const wa = () => waLink(t('Bonjour DSG, je souhaite un devis pour du matériel Felicity Solar.', 'Hello DSG, I would like a quote for Felicity Solar equipment.'));

export function felicityLd() {
  const u = company.url;
  return JSON.stringify([
    { '@context': 'https://schema.org', '@type': 'VideoObject', name: t('DSG devient représentant et distributeur de Felicity Solar', 'DSG becomes a Felicity Solar representative and distributor'), description: t('Annonce au showroom de Dieye Solar Group à Thiès : DSG devient officiellement représentant et distributeur de Felicity Solar (onduleurs, batteries lithium, stockage solaire).', 'Announcement at the Dieye Solar Group showroom in Thiès: DSG officially becomes a Felicity Solar representative and distributor (inverters, lithium batteries, solar storage).'), thumbnailUrl: `${u}/assets/img/video-${KEY}.webp`, contentUrl: `${u}/assets/video/${KEY}.mp4`, uploadDate: '2026-12-17', duration: 'PT1M6S', publisher: { '@id': `${u}/#organization` } },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: felicityFaq().map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ]);
}

const RANGE = () => [
  ['bolt', t('Onduleurs', 'Inverters'), t('Onduleurs hybrides et solaires Felicity Solar, dont l’IVEM8048-II présenté dans notre showroom.', 'Felicity Solar hybrid and solar inverters, including the IVEM8048-II shown in our showroom.')],
  ['battery', t('Batteries lithium', 'Lithium batteries'), t('Batteries lithium LiFePO4 pour stocker l’énergie de vos panneaux et passer les coupures.', 'LiFePO4 lithium batteries to store your panels’ energy and ride through power cuts.')],
  ['grid', t('Stockage et suivi', 'Storage and monitoring'), t('Solutions de stockage solaire complètes, suivies à distance avec l’application Fsolar.', 'Complete solar storage solutions, monitored remotely with the Fsolar app.')],
];

export const felicityTeaser = () => `<section class="section brand-feature-sec">
  <div class="wrap brand-feature">
    <div class="bf-photo" data-reveal>${picture('dsg-felicity-annonce', t('Poignée de main entre Dieye Solar Group et Felicity Solar devant le mur DSG et Felicity Solar du showroom de Thiès', 'Handshake between Dieye Solar Group and Felicity Solar in front of the DSG and Felicity Solar wall of the Thiès showroom'))}</div>
    <div data-reveal>
      ${kicker(t('Grande nouvelle à Thiès', 'Big news in Thiès'))}
      <h2>${t('DSG, distributeur officiel de Felicity Solar.', 'DSG, official Felicity Solar distributor.')}</h2>
      <p class="section-intro">${t('Dieye Solar Group devient officiellement représentant et distributeur de Felicity Solar. Retrouvez toute la gamme chez DSG : onduleurs, batteries lithium et solutions de stockage solaire.', 'Dieye Solar Group officially becomes a Felicity Solar representative and distributor. Find the full range at DSG: inverters, lithium batteries and solar storage solutions.')}</p>
      <div class="btn-row"><a class="btn btn-primary" href="${FEL_PAGE}">${t('Voir l’annonce en vidéo', 'Watch the announcement')} ${icon('arrow')}</a><a class="btn btn-outline" href="${wa()}" target="_blank" rel="noopener">${icon('chat')} ${t('Devis WhatsApp', 'WhatsApp quote')}</a></div>
    </div>
  </div>
</section>`;

export function felicityBody({ pageHero }) {
  const faq = felicityFaq().map(([q, a]) => `<details class="faq-item"><summary><span>${esc(q)}</span>${icon('chevron', 'faq-chev')}</summary><div class="faq-answer">${esc(a)}</div></details>`).join('');
  return `${pageHero({ kickerText: t('Annonce officielle', 'Official announcement'), title: t('DSG, représentant et distributeur de Felicity Solar.', 'DSG, Felicity Solar representative and distributor.'), lead: t('Dieye Solar Group SAS devient officiellement représentant et distributeur de Felicity Solar®. Retrouvez désormais toute la gamme chez DSG, au Grand Standing à Thiès : onduleurs, batteries lithium et solutions de stockage solaire.', 'Dieye Solar Group SAS officially becomes a Felicity Solar® representative and distributor. The full range is now available at DSG, in Grand Standing, Thiès: inverters, lithium batteries and solar storage solutions.'), image: 'dsg-felicity-annonce', alt: t('Dieye Solar Group et Felicity Solar au showroom DSG de Thiès', 'Dieye Solar Group and Felicity Solar at the DSG showroom in Thiès'), crumbs: [[t('Boutique', 'Shop'), 'boutique.html'], ['Felicity Solar']], actions: false })}
<section class="section">
  <div class="wrap fel-announce">
    <div class="fel-video" data-reveal>${clipCard(KEY)}</div>
    <div data-reveal>
      ${kicker(t('Grande nouvelle à Thiès', 'Big news in Thiès'))}
      <h2>${t('L’annonce, depuis notre showroom.', 'The announcement, from our showroom.')}</h2>
      <p class="section-intro">${t('DIEYE SOLAR GROUP SAS devient officiellement représentant et distributeur de FELICITY SOLAR®. Retrouvez désormais toute la gamme de produits Felicity Solar chez DSG : onduleurs, batteries lithium et solutions de stockage solaire.', 'DIEYE SOLAR GROUP SAS officially becomes a FELICITY SOLAR® representative and distributor. The full Felicity Solar product range is now available at DSG: inverters, lithium batteries and solar storage solutions.')}</p>
      <ul class="fel-info">
        <li>${icon('pin')}<span>Grand Standing, Thiès</span></li>
        <li>${icon('phone')}<a href="tel:+221786803131">+221 78 680 31 31</a></li>
        <li>${icon('phone')}<a href="tel:+221784716924">+221 78 471 69 24</a></li>
      </ul>
      <div class="btn-row"><a class="btn btn-primary" href="${wa()}" target="_blank" rel="noopener">${icon('chat')} ${t('Devis WhatsApp', 'WhatsApp quote')}</a><a class="btn btn-outline" href="boutique.html">${t('Voir la boutique', 'See the shop')}</a></div>
    </div>
  </div>
</section>
<section class="section section-paper">
  <div class="wrap">
    ${kicker(t('La gamme Felicity Solar chez DSG', 'The Felicity Solar range at DSG'))}
    <h2>${t('Onduleurs, batteries et stockage.', 'Inverters, batteries and storage.')}</h2>
    <div class="shop-grid shop-grid-3">${RANGE().map(([ic, h, d]) => `<article class="shop-card" data-reveal>
      <div class="shop-logo"><img src="${asset('logos/felicity.webp')}" alt="Felicity Solar"${dimAttr('logos/felicity.webp')} loading="lazy"></div>
      <h3>${h}</h3><p>${d}</p>
      <a class="btn btn-primary btn-sm" href="${waLink(t(`Bonjour DSG, je souhaite un devis Felicity Solar : ${h.toLowerCase()}.`, `Hello DSG, I would like a Felicity Solar quote: ${h.toLowerCase()}.`))}" target="_blank" rel="noopener">${icon('chat')} ${t('Devis WhatsApp', 'WhatsApp quote')}</a>
    </article>`).join('')}</div>
    <p class="fineprint">${t('Disponibilités, modèles et prix communiqués sur devis. Vente seule ou avec étude, installation et SAV par nos équipes.', 'Availability, models and prices given on quotation. Equipment only, or with study, installation and after-sales service by our teams.')}</p>
  </div>
</section>
<section class="section">
  <div class="wrap faq-wrap">
    <section class="faq-group"><h2>${t('Felicity Solar chez DSG : vos questions', 'Felicity Solar at DSG: your questions')}</h2><div class="faq-items">${faq}</div></section>
    <p class="fineprint">${t('Voir aussi :', 'See also:')} <a href="boutique.html">${t('la boutique', 'the shop')}</a> · <a href="energie-solaire.html">${t('énergie solaire', 'solar energy')}</a> · <a href="contact.html">${t('nous trouver à Thiès', 'find us in Thiès')}</a></p>
  </div>
</section>
${ctaBand()}`;
}

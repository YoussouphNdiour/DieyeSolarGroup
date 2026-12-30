// Toutes les informations éditables du site DSG sont centralisées ici (version française).
// Les traductions anglaises sont dans data.en.mjs ; setLang() choisit la langue avant chaque page.
import { en } from './data.en.mjs';

const companyFr = {
  name: 'Dieye Solar Group',
  short: 'DSG',
  legal: 'DIEYE SOLAR GROUP SAS',
  slogan: "L'innovation au service de vos projets",
  tagline: 'Une vision globale, des solutions durables.',
  owner: 'Cheikh Mohamed Dieye',
  ownerTitles: [
    'Président Directeur Général de Dieye Solar Group SAS',
    'Enseignant formateur à l\'ISEP de Thiès',
    'Auditeur de centrales photovoltaïques',
  ],
  phone: '+221 78 680 31 31',
  phoneHref: '+221786803131',
  whatsapp: '221786803131',
  phone2: '+221 78 471 69 24',
  phone2Href: '+221784716924',
  email: 'info@dsg.sn',
  address: 'Grand Standing, Thiès, Sénégal',
  city: 'Thiès',
  hours: 'Lundi au vendredi, 8 h – 17 h',
  url: 'https://www.dsg.sn',
  rccm: 'SN THS 2026-B-5611',
  ninea: '013359395',
};

const servicesFr = [
  {
    slug: 'energie-solaire',
    icon: 'sun',
    title: 'Énergie solaire',
    short: 'Centrales en toiture ou au sol, hybrides avec stockage lithium et bascule automatique en cas de coupure.',
    image: 'mosquee-rangees',
    imageAlt: 'Rangées de panneaux solaires posés par DSG sur le toit de la mosquée Abdoulaye Diop',
    lead: "Produisez votre propre électricité, réduisez durablement votre facture Senelec et ne subissez plus les coupures. Nous concevons des centrales adaptées à votre consommation réelle, pas à un catalogue.",
    offers: [
      ['Centrales en autoconsommation', 'En toiture, au sol ou en ombrière, raccordées à votre installation existante.'],
      ['Systèmes hybrides avec stockage', 'Onduleurs hybrides et batteries lithium : le site reste alimenté pendant les coupures.'],
      ['Sites isolés', 'Solutions autonomes pour les zones sans réseau ou mal desservies.'],
      ['Supervision à distance', 'Suivi de la production et alertes, pour réagir avant la panne.'],
    ],
    audiences: ['Entreprises et industries', 'Agro-industrie et chambres froides', 'Lieux de culte et écoles', 'Villas et résidences'],
    gallery: ['mosquee-panneaux', 'local-batteries', 'mamelles-toiture', 'onduleur-batterie', 'petit-champ-sol', 'local-technique'],
    project: 'centrale-1mwc-sandiara',
  },
  {
    slug: 'forage-pompage-solaire',
    icon: 'drop',
    title: 'Forage et pompage solaire',
    short: "De l'eau fiable, sans gasoil : forage, pompe solaire et stockage pour exploitations, villages et industries.",
    image: 'forage-eau',
    imageAlt: "Arrivée de l'eau lors de la foration d'un forage par DSG",
    lead: "Le soleil pompe votre eau à la place du groupe électrogène. Nous réalisons le forage, dimensionnons la pompe selon votre débit et votre profondeur, et posons le champ solaire qui l'alimente.",
    offers: [
      ['Forage', 'Implantation, foration, équipement et essais de débit.'],
      ['Pompes solaires immergées et de surface', 'Variateurs solaires, protection contre la marche à sec, démarrage progressif.'],
      ['Stockage de l\'eau', 'Bassins, citernes et châteaux d\'eau dimensionnés pour vos besoins.'],
      ['Maintenance', 'Contrôle des pompes, nettoyage des panneaux, suivi du débit.'],
    ],
    audiences: ['Exploitations agricoles', 'Villages et communautés', 'Élevages', 'Sites industriels'],
    gallery: ['forage-jet-irrigation', 'forage-eau', 'forage-jet-2', 'forage-jet-3', 'pompage-champ-panneaux', 'keur-madaro-bassin'],
    videos: ['forage-foration-1', 'forage-foration-2', 'forage-foration-3', 'pompage-debit', 'pompage-pose-panneaux'],
    project: 'pompage-keur-madaro',
    steps: [
      ['Étude et implantation', "Besoin en eau par jour, usage, profondeur probable de la nappe : nous choisissons avec vous l'emplacement du forage."],
      ['Foration et essai de débit', "Nos équipes forent elles-mêmes, équipent le forage puis mesurent le débit disponible et le niveau de l'eau en pompage."],
      ['Pompe et variateur solaire', 'Pompe immergée ou de surface et variateur choisis selon le débit, la hauteur à remonter et la puissance solaire. Nous installons notamment des pompes Caprari et Lorentz.'],
      ['Champ solaire et câblage', 'Panneaux sur structure, câbles submersibles, colonne de refoulement et protections contre la marche à sec et les surtensions.'],
      ["Mise en service et suivi", "Essais, réglage du variateur, prise en main par l'exploitant, puis maintenance de l'installation."],
    ],
    sizing: [
      "Trois chiffres décident de la taille de l'installation : le volume d'eau voulu par jour, la hauteur totale à remonter (niveau de l'eau en pompage, hauteur du réservoir et pertes dans les tuyaux) et l'ensoleillement, de l'ordre de 5 à 6 heures de plein soleil par jour au Sénégal.",
      "Exemple indicatif : pour 30 m³ par jour remontés sur 50 m, il faut environ 4 kWh d'énergie hydraulique par jour, soit un champ solaire de l'ordre de 2 kWc une fois le rendement de la pompe et une marge de sécurité pris en compte. Seul l'essai de débit du forage permet de fixer les bons chiffres.",
    ],
    sizingLink: ['blog-pompage-solaire-agricole-senegal-dimensionnement-cout.html', 'Lire notre guide : dimensionnement et coût du pompage solaire agricole'],
    brands: [
      ['Caprari', 'Pompes immergées et de surface pour forages, irrigation et adduction d\'eau.'],
      ['Lorentz', 'Pompes et variateurs conçus pour le pompage solaire.'],
      ['Hober', 'Variateurs solaires qui alimentent la pompe depuis les panneaux. Pompes solaires Hober de 2,2, 5,5, 7,5 et 11 kW.'],
    ],
    brandsNote: "D'autres marques sont possibles selon le débit, la profondeur et le budget : nous vous conseillons après l'étude.",
    faq: [
      ['DSG réalise-t-il le forage lui-même ?', "Oui. Nos équipes réalisent l'implantation, la foration, l'équipement du forage et les essais de débit, puis installent la pompe solaire et les panneaux. Vous avez un seul interlocuteur, du forage jusqu'à l'eau au robinet."],
      ['Pompe immergée ou pompe de surface ?', "La pompe immergée descend dans le forage, là où se trouve l'eau. La pompe de surface convient pour un puits peu profond, une mare, un bassin ou pour mettre sous pression un réseau d'irrigation."],
      ['Faut-il des batteries ?', "En général non : on pompe pendant la journée et on stocke l'eau dans un bassin, une citerne ou un château d'eau, ce qui coûte moins cher et dure plus longtemps qu'une batterie. Un appoint (batteries ou groupe) se justifie seulement si l'on doit pomper la nuit."],
      ['Combien coûte un forage solaire ?', "Le prix dépend de la profondeur du forage, du débit, du volume d'eau voulu et de la hauteur à remonter. Nous établissons un devis après l'étude : demandez-le sur WhatsApp ou avec le formulaire de contact."],
      ['Quel entretien prévoir ?', "Nettoyer régulièrement les panneaux, surveiller le débit, contrôler la pompe, les câbles et les protections. DSG assure la maintenance des installations qu'elle réalise."],
    ],
  },
  {
    slug: 'irrigation',
    icon: 'sprout',
    title: "Systèmes d'irrigation",
    short: "Goutte-à-goutte, aspersion et bassins : chaque litre pompé au soleil arrive jusqu'à la plante.",
    image: 'keur-madaro-pompe',
    imageAlt: 'Pompe solaire installée par DSG au bord du bassin agricole de Keur Madaro',
    lead: "Un bon pompage ne suffit pas : l'eau doit être répartie au bon endroit, au bon moment. Nous concevons le réseau d'irrigation qui va avec votre pompage solaire, de la parcelle familiale au périmètre maraîcher.",
    offers: [
      ['Goutte-à-goutte', 'Économe en eau, adapté au maraîchage et à l\'arboriculture.'],
      ['Aspersion', 'Pour les grandes surfaces et les cultures fourragères.'],
      ['Bassins et réservoirs', 'Bassins bâchés ou maçonnés, citernes et réseaux de distribution.'],
      ['Programmation', 'Vannes et programmateurs pour irriguer aux heures utiles.'],
    ],
    audiences: ['Maraîchers', 'Arboriculteurs', 'Fermes et GIE', 'Projets agricoles'],
    gallery: ['irrigation-raccords', 'irrigation-vannes', 'irrigation-collecteur', 'keur-madaro-pompe', 'keur-madaro-chantier', 'pompage-champ-panneaux'],
    videos: ['pompage-debit'],
    project: 'pompage-keur-madaro',
  },
  {
    slug: 'electricite-generale',
    icon: 'bolt',
    title: 'Électricité générale',
    short: 'Tableaux, câblage, mise à la terre et protections, pour les maisons comme pour les sites industriels.',
    image: 'cablage-tableau',
    imageAlt: 'Technicien DSG en train de câbler un tableau électrique',
    lead: "Une installation solaire n'est fiable que si l'installation électrique qui la reçoit l'est aussi. Nos électriciens réalisent, mettent aux normes et dépannent vos installations, du logement à l'usine.",
    offers: [
      ['Installations neuves', 'Tableaux, distribution, prises, éclairage intérieur et extérieur.'],
      ['Mise aux normes', 'Mise à la terre, protections différentielles et parafoudres.'],
      ['Courant fort industriel', 'Armoires, départs moteurs, compensation et automatismes.'],
      ['Dépannage et diagnostic', 'Recherche de défauts, thermographie et remise en service.'],
    ],
    audiences: ['Particuliers', 'Commerces et bureaux', 'Industries', 'Bâtiments publics'],
    gallery: ['technicienne-onduleur', 'onduleurs-mur', 'sandiara-onduleurs'],
    project: 'chambres-froides-sandiara',
  },
  {
    slug: 'btp',
    icon: 'building',
    title: 'BTP et infrastructures',
    short: "Châteaux d'eau, réseaux, structures et ombrières solaires, locaux techniques.",
    image: 'chateau-eau',
    imageAlt: "Château d'eau construit pour un réseau de distribution",
    lead: "Nos équipes génie civil construisent les ouvrages qui accompagnent l'énergie et l'eau : supports de panneaux, châteaux d'eau, réseaux et locaux techniques. Un seul interlocuteur, du terrassement à la mise en service.",
    offers: [
      ["Châteaux d'eau et réservoirs", 'Ouvrages de stockage et réseaux de distribution d\'eau.'],
      ['Structures et ombrières', 'Charpentes métalliques pour panneaux, au sol ou en ombrière.'],
      ['Locaux techniques', 'Bâtiments pour onduleurs, batteries et équipements.'],
      ['Génie civil', 'Terrassement, fondations, dalles et voiries de chantier.'],
    ],
    audiences: ['Collectivités', 'Agro-industrie', 'Entreprises', 'Projets d\'hydraulique'],
    gallery: ['sandiara-charpente', 'sandiara-ombriere', 'sandiara-site'],
    project: 'chambres-froides-sandiara',
  },
  {
    slug: 'sav-maintenance',
    icon: 'wrench',
    title: 'SAV et maintenance',
    short: 'Nettoyage des panneaux à la brosse, maintenance préventive et curative, entretien de vos installations.',
    image: 'sav-brosse',
    imageAlt: 'Nettoyage de panneaux solaires avec une brosse rotative par un technicien DSG',
    lead: "Une centrale encrassée ou mal entretenue perd de la production chaque jour. Nos techniciens nettoient, contrôlent et dépannent vos installations pour qu'elles gardent leurs performances dans la durée.",
    offers: [
      ['Nettoyage des panneaux', 'Brosse rotative et eau, sans abîmer les modules : la poussière et le sable partent, la production remonte.'],
      ['Maintenance préventive', 'Visites programmées : contrôle des onduleurs, des batteries, des protections et des serrages.'],
      ['Maintenance curative', 'Diagnostic et dépannage rapide en cas de panne, remplacement des équipements défectueux.'],
      ["Contrats d'entretien", 'Un calendrier de passages adapté à votre site, avec un rapport après chaque intervention.'],
    ],
    audiences: ['Centrales solaires et hybrides', 'Entreprises et industries', 'Lieux de culte et écoles', 'Villas et résidences', 'Pompages solaires'],
    gallery: ['sav-nettoyage', 'sav-brosse-toiture', 'sav-nettoyage-mosquee', 'onduleurs-mur', 'local-technique', 'technicienne-onduleur'],
    videos: ['sav-nettoyage-brosse'],
    project: 'mosquee-abdoulaye-diop',
  },
];

const projectsFr = [
  {
    slug: 'centrale-1-3mwc-kishangarh-inde',
    title: 'Centrale solaire de 1,3\u00a0MWc à Kishangarh, en Inde',
    shortTitle: 'Centrale de 1,3\u00a0MWc en Inde',
    place: 'Kishangarh, Rajasthan (Inde)',
    year: 2026,
    category: 'Industrie',
    figure: '1,3',
    unit: 'MWc',
    summary: "1 312,5 kWc : 2 100 panneaux de 625 Wc et 8 onduleurs Havells de 125 kW, installés et mis en service sur le site de l'usine SLR Solar.",
    image: 'inde-ceo-toiture-usine',
    gallery: ['inde-centrale-onduleurs-havells', 'inde-toiture-usine-large', 'inde-dg-machine-layup-slr'],
    specs: [
      ['Puissance', '1 312,5 kWc'],
      ['Panneaux', '2 100 × 625 Wc SLR Solar'],
      ['Onduleurs', '8 × Havells 125 kW (1 MW)'],
      ['Supervision', 'Meteocontrol, compteur et pyranomètre'],
    ],
    challenge: "SLR Solar, fabricant de panneaux solaires à Kishangarh (Rajasthan, Inde), voulait une centrale photovoltaïque sur le site de son usine.",
    solution: "Dieye Solar Group a installé et raccordé 2 100 panneaux SLR Solar de 625 Wc, fourni et posé les armoires de protection DC et AC, installé, raccordé, configuré et mis en service 8 onduleurs Havells de 125 kW, posé le compteur de facturation et le pyranomètre, et configuré le système de communication Meteocontrol pour la supervision de la centrale.",
    result: "Après les essais techniques et la vérification des performances, la centrale de 1 312,5 kWc a été mise en service. SLR Solar a délivré à Dieye Solar Group une attestation de fin d'installation le 27 novembre 2026.",
  },
  {
    slug: 'centrale-1mwc-sandiara',
    title: 'Centrale solaire photovoltaïque de 1\u00a0MWc à Sandiara',
    shortTitle: 'Centrale de 1\u00a0MWc à Sandiara',
    place: 'Sandiara, région de Thiès',
    year: 2026,
    category: 'Industrie',
    figure: '1',
    unit: 'MWc',
    summary: 'Centrale en injection directe, 7 onduleurs Sungrow de 115 kW, 100 % des besoins journaliers de l\'usine couverts.',
    image: 'centrale-1mwc-aerien',
    gallery: ['hero-centrale-1mwc', 'centrale-1mwc-aerien'],
    specs: [
      ['Puissance', '1 MWc'],
      ['Onduleurs', '7 × Sungrow 115 kW'],
      ['Raccordement', 'Injection directe'],
      ['Autonomie', '100 % des besoins journaliers'],
    ],
    challenge: "Une usine à forte consommation électrique, qui voulait maîtriser ses coûts énergétiques et gagner en autonomie.",
    solution: "Installation d'une centrale solaire photovoltaïque de 1 MWc en injection directe, équipée de 7 onduleurs Sungrow de 115 kW chacun, destinée à couvrir 100 % des besoins énergétiques journaliers de l'usine.",
    result: "Ce projet illustre notre expertise dans la conception et la réalisation de solutions solaires industrielles performantes, qui optimisent les coûts énergétiques et renforcent l'autonomie énergétique de nos clients.",
  },
  {
    slug: 'installation-solaire-casem-africa',
    title: 'Installation solaire hybride pour CASEM AFRICA',
    shortTitle: 'CASEM AFRICA, Thiès',
    place: 'Thiès',
    year: 2026,
    category: 'Agro-industrie',
    figure: '9,94',
    unit: 'kWc',
    summary: '14 panneaux Canadian Solar de 710 W en toiture, un onduleur hybride Deye de 8 kW et une batterie Dyness de 5 kWh.',
    image: 'casem-toiture',
    gallery: ['casem-equipe', 'casem-pose', 'casem-armoire'],
    clips: ['casem-chantier'],
    specs: [
      ['Puissance', '9,94 kWc'],
      ['Panneaux', '14 × 710 W Canadian Solar'],
      ['Onduleur', '1 × Deye 8 kW hybride'],
      ['Stockage', '1 batterie Dyness de 5 kWh'],
    ],
    challenge: "Équiper en énergie solaire les locaux de CASEM AFRICA à Thiès, une entreprise du secteur agricole, avec du stockage pour utiliser l'énergie produite.",
    solution: 'Quatorze panneaux Canadian Solar de 710 W posés sur la toiture, un onduleur hybride Deye de 8 kW et une batterie Dyness de 5 kWh, avec leurs protections électriques.',
    result: "Les locaux produisent leur électricité en journée et stockent une partie de l'énergie dans la batterie.",
  },
  {
    slug: 'installation-solaire-grand-mbao',
    title: 'Installation solaire domestique à Grand Mbao',
    shortTitle: 'Maison à Grand Mbao',
    place: 'Grand Mbao, Dakar',
    year: 2026,
    category: 'Résidentiel',
    figure: '4,96',
    unit: 'kWc',
    summary: '8 panneaux Jinko de 620 W, un onduleur hybride Deye de 8 kW et une batterie Uhome de 16 kWh.',
    image: 'mbao-toiture',
    gallery: ['mbao-batterie', 'mbao-armoire'],
    clips: ['mbao-chantier'],
    specs: [
      ['Puissance', '4,96 kWc'],
      ['Panneaux', '8 × 620 W Jinko'],
      ['Onduleur', '1 × Deye 8 kW hybride'],
      ['Stockage', '1 batterie Uhome de 16 kWh'],
    ],
    challenge: "Doter une habitation de Grand Mbao d'une installation solaire domestique qui produit en journée et stocke l'énergie.",
    solution: 'Huit panneaux Jinko de 620 W sur la toiture terrasse, un onduleur hybride Deye de 8 kW et une batterie Uhome de 16 kWh, avec coffrets de protection.',
    result: "La maison produit son électricité au soleil et dispose de 16 kWh de stockage pour le soir et les coupures du réseau.",
  },
  {
    slug: 'mosquee-abdoulaye-diop',
    title: 'Mosquée Abdoulaye Diop',
    place: 'ZAC de Thiès',
    year: 2025,
    category: 'Lieu de culte',
    figure: '28,32',
    unit: 'kWc',
    summary: 'Centrale hybride en toiture, 40 kWh de batteries, 70 % d\'autonomie.',
    image: 'mosquee-aerien',
    video: { file: 'mosquee-abdoulaye-diop', poster: 'video-mosquee', duration: '1 min 47 s' },
    gallery: ['mosquee-toiture', 'mosquee-panneaux', 'mosquee-rangees'],
    specs: [
      ['Puissance', '28,32 kWc'],
      ['Panneaux', '48 bifaciaux'],
      ['Stockage', '40 kWh lithium'],
      ['Autonomie', '70 %'],
      ['Économies', '600 000 FCFA / mois'],
    ],
    challenge: "Une mosquée très fréquentée, avec éclairage, ventilation et sonorisation qui tournent à toute heure, et une facture d'électricité qui pesait lourd sur le comité de gestion.",
    solution: '48 panneaux bifaciaux en toiture, des onduleurs hybrides et 40 kWh de batteries lithium. Le soleil couvre la journée, les batteries prennent le relais le soir et pendant les coupures.',
    result: "70 % de l'énergie consommée est désormais produite sur place, soit environ 600 000 FCFA d'économies chaque mois.",
  },
  {
    slug: 'chambres-froides-sandiara',
    title: 'Chambres froides de Sandiara',
    place: 'Sandiara, région de Thiès',
    year: 2026,
    category: 'Agro-industrie',
    figure: '35,5',
    unit: 'kWc',
    summary: 'Deux conteneurs frigorifiques de 40 pieds alimentés au solaire, 60 kWh de stockage.',
    image: 'sandiara-aerien',
    video: { file: 'chambres-froides-sandiara', poster: 'sandiara-conteneurs', duration: '2 min 18 s' },
    gallery: ['sandiara-conteneurs', 'sandiara-charpente', 'sandiara-ombriere', 'sandiara-batteries', 'sandiara-techniciens', 'sandiara-onduleurs'],
    specs: [
      ['Puissance', '35,5 kWc'],
      ['Stockage', '60 kWh lithium'],
      ['Ouvrage', 'Ombrière métallique'],
      ['Équipement', '2 conteneurs de 40 pieds'],
    ],
    challenge: "Garder des produits frais au froid jour et nuit, sur un site où le réseau est instable. Une coupure de quelques heures peut faire perdre une marchandise entière.",
    solution: "Une ombrière métallique construite par nos équipes BTP abrite les deux conteneurs et porte 35,5 kWc de panneaux. Les onduleurs hybrides et 60 kWh de batteries lithium assurent le froid la nuit et pendant les coupures.",
    result: 'Une chaîne du froid alimentée par le soleil, avec un ouvrage qui protège en plus les conteneurs de la chaleur directe.',
  },
  {
    slug: 'villa-somone',
    title: 'Villa à la Somone',
    place: 'La Somone, Mbour (région de Thiès)',
    category: 'Résidentiel',
    figure: '25,2',
    unit: 'kWc',
    summary: 'Centrale hybride de 40 panneaux bifaciaux Canadian Solar, 2 onduleurs Deye de 20 kW, 40 kWh de batteries Dyness.',
    image: 'mamelles-villa',
    gallery: ['mamelles-toiture', 'mamelles-vue'],
    specs: [
      ['Puissance', '25,2 kWc'],
      ['Panneaux', '40 × 630 W bifaciaux Canadian Solar'],
      ['Onduleurs', '2 × Deye 20 kW hybrides'],
      ['Stockage', '4 batteries Dyness de 10 kWh'],
    ],
    challenge: 'Une grande villa avec piscine et climatisation : une consommation élevée, en journée comme le soir.',
    solution: "40 panneaux bifaciaux Canadian Solar de 630 W en toiture terrasse, deux onduleurs hybrides Deye de 20 kW et quatre batteries Dyness de 10 kWh pour la soirée et les coupures.",
    result: 'Une villa alimentée en priorité par le soleil, avec 40 kWh de stockage qui prennent le relais le soir et pendant les coupures du réseau.',
  },
  {
    slug: 'villa-mamelles',
    title: 'Villa aux Mamelles',
    place: 'Les Mamelles, Dakar',
    category: 'Résidentiel',
    figure: '11',
    unit: 'kWc',
    summary: 'Installation hybride en toiture terrasse : panneaux de 555 W, onduleur Deye 12 kW monophasé, 30 kWh de batteries GSB.',
    image: 'mamelles-11kwc-panneaux',
    gallery: ['mamelles-11kwc-pose', 'mamelles-11kwc-technicien'],
    specs: [
      ['Puissance', '11 kWc'],
      ['Panneaux', '555 W'],
      ['Onduleur', '1 × Deye 12 kW monophasé'],
      ['Stockage', '3 batteries GSB de 10 kWh'],
    ],
    challenge: 'Réduire la facture d\'électricité d\'une villa et garder le courant pendant les coupures.',
    solution: 'Une centrale de 11 kWc en panneaux de 555 W sur la toiture terrasse, un onduleur hybride Deye de 12 kW monophasé et trois batteries GSB de 10 kWh.',
    result: 'La villa produit son électricité en journée et dispose de 30 kWh de stockage pour le soir et les coupures.',
  },
  {
    slug: 'pompage-keur-madaro',
    title: 'Pompage solaire de Keur Madaro',
    place: 'Keur Madaro, Thiès',
    year: 2026,
    category: 'Agriculture',
    figure: '2,2',
    unit: 'kW',
    summary: 'Forage et pompe solaire pour le bassin d\'une exploitation agricole.',
    image: 'keur-madaro-bassin',
    gallery: ['keur-madaro-pompe', 'keur-madaro-chantier'],
    specs: [
      ['Pompe', '2,2 kW solaire'],
      ['Ouvrage', 'Forage + bassin'],
      ['Carburant', 'Zéro'],
    ],
    challenge: "Remplir le bassin d'irrigation d'une ferme sans dépendre du gasoil ni d'un raccordement au réseau.",
    solution: 'Un forage équipé d\'une pompe solaire de 2,2 kW et de son variateur, alimentés directement par un champ de panneaux.',
    result: "Le bassin se remplit chaque jour au soleil, sans frais de carburant, et alimente l'irrigation de l'exploitation.",
  },
];

const stepsFr = [
  ['Visite et étude', 'Un technicien vient sur place, relève vos consommations, vos factures et vos contraintes.'],
  ['Dimensionnement et devis', 'Nous calculons la solution juste nécessaire et vous remettons un devis détaillé.'],
  ['Fourniture et installation', 'Matériel de marques reconnues, posé par nos propres équipes.'],
  ['Mise en service et formation', 'Tests, réglages et prise en main de votre installation.'],
  ['Suivi et maintenance', 'Supervision, visites préventives et dépannage rapide.'],
];

const partnersFr = {
  clients: [
    ['senico', 'Senico'],
    ['patisen', 'Patisen'],
    ['terranga-farms', 'Terranga Farms Sénégal'],
    ['grips', 'GRIPS'],
    ['mp-energy', 'MP Energy'],
    ['tumiqui', 'Tumiqui Japon'],
  ],
  partners: [
    ['eranove', 'Eranove'],
    ['felicity', 'Felicity Solar'],
    ['solarx', 'SolarX'],
    ['solarig', 'Solarig'],
    ['infraenergy', 'Infranergy'],
    ['afreenergy', 'Afreenergy'],
    ['deye', 'Deye'],
    ['senelec', 'Senelec'],
    ['aner', 'ANER'],
    ['isep-thies', 'ISEP Thiès'],
    ['ambassade-etats-unis-dakar', 'Ambassade des États-Unis à Dakar'],
  ],
  brands: [
    ['jinko-solar', 'Jinko Solar'],
    ['ja-solar', 'JA Solar'],
    ['canadian-solar', 'Canadian Solar'],
    ['felicity', 'Felicity Solar'],
    ['solarig', 'Solarig'],
    ['deye', 'Deye'],
    ['huawei', 'Huawei'],
    ['solis', 'Solis'],
    ['dyness', 'Dyness'],
    ['livoltek', 'Livoltek'],
    ['uhome', 'Uhome'],
    ['hober', 'Hober'],
    ['must', 'Must'],
  ],
};

const academyFr = {
  name: 'ProSolar Academy',
  tagline: 'Centre de formation professionnelle en installation et maintenance de systèmes solaires',
  partner: 'ISEP Abdoulaye Ly de Thiès',
  nextSession: '11 janvier 2027',
  // Frais d'inscription payés via Wave pour valider la place, en plus du coût de la formation (le lien Wave est réglé sur ce montant)
  fee: '100\u00a0000\u00a0FCFA',
  cost: '300\u00a0000\u00a0FCFA',
  // Lien de paiement Wave (montant fixé dans l'URL)
  payUrl: 'https://pay.wave.com/m/M_sn_M3Cuivt2qVb3/c/sn/?amount=100000',
  place: 'ISEP Abdoulaye Ly de Thiès',
  facts: [
    ['6 mois', 'dont 3 mois de cours et 3 mois de stage et préparation de la certification'],
    ['CCP', "Certificat de Compétence Professionnelle délivré par l'ISEP Abdoulaye Ly de Thiès"],
    ['70 %', 'de pratique sur de vrais équipements'],
    ['11 janvier.', 'début de la prochaine session'],
  ],
  modules: [
    ['Électricité appliquée', ['Bases de l\'électricité, courant continu et alternatif', 'Tension, courant, puissance et énergie', 'Protections électriques et mise à la terre', 'Câblage, raccordement et lecture de schémas', 'Mesures électriques et multimètre']],
    ['Technologie des systèmes solaires', ['Principe du photovoltaïque, panneaux et caractéristiques', 'Régulateurs MPPT / PWM', 'Batteries et systèmes de stockage', 'Onduleurs off-grid et systèmes hybrides', 'Installation, configuration et mise en service']],
    ['Dimensionnement optimal', ['Analyse des besoins énergétiques', 'Champ photovoltaïque, batteries, onduleurs et protections', 'Câbles et chutes de tension', 'Systèmes de pompage solaire', 'Études de cas et conception complète d\'une installation']],
    ['Incubation et entrepreneuriat', ['Créer et structurer une activité solaire', 'Élaborer une offre commerciale et un devis', 'Gestion de projet et relation client', 'Business model et présentation de projet']],
  ],
  audiences: [
    ['Techniciens en activité', 'qui veulent se spécialiser ou se perfectionner dans le solaire.'],
    ['Électriciens', 'qui souhaitent élargir leurs compétences au photovoltaïque.'],
    ['Étudiants et jeunes diplômés', 'des filières techniques, à la recherche d\'une spécialisation concrète.'],
    ['Entrepreneurs', 'qui veulent se lancer dans la vente ou l\'installation de systèmes solaires.'],
    ['Agriculteurs', 'pour gagner en autonomie sur le diagnostic et l\'entretien de leurs pompes solaires.'],
    ['Personnes en reconversion', 'qui cherchent un métier porteur et générateur de revenus.'],
  ],
};

const fieldPhotosFr = [
  ['equipe-pose', 'Pose de panneaux en toiture par l\'équipe DSG'],
  ['sandiara-techniciens', 'Mise en service des onduleurs à Sandiara'],
  ['champ-solaire', 'Champ solaire au sol vu du ciel'],
  ['technicienne-onduleur', 'Raccordement d\'un onduleur hybride'],
  ['sandiara-charpente', 'Montage de la charpente de l\'ombrière de Sandiara'],
  ['local-onduleurs', 'Local technique : onduleurs et batteries lithium'],
  ['sav-nettoyage-mosquee', 'Nettoyage des panneaux de la mosquée Abdoulaye Diop'],
  ['forage-jet-3', 'Arrivée de l\'eau lors de la foration d\'un forage'],
  ['petit-champ-sol', 'Champ de panneaux au sol'],
];

// Vidéos courtes filmées au téléphone (format vertical)
const clipsFr = {
  'forage-foration-1': { title: 'Foration d\'un forage', duration: '39 s' },
  'forage-foration-2': { title: 'Foration : l\'eau jaillit', duration: '28 s' },
  'forage-foration-3': { title: 'Foration : le forage débite', duration: '16 s' },
  'pompage-debit': { title: 'Pompage : sortie de l\'eau', duration: '18 s' },
  'pompage-pose-panneaux': { title: 'Pose de panneaux au sol', duration: '9 s' },
  'sav-nettoyage-brosse': { title: 'Nettoyage des panneaux à la brosse rotative', duration: '24 s' },
  'casem-chantier': { title: 'Installation solaire CASEM AFRICA, Thiès', duration: '1 min 4 s' },
  'mbao-chantier': { title: 'Installation solaire à Grand Mbao', duration: '53 s' },
  'dieye-solar-usine-inde-1': { title: "Visite de l'usine en Inde : de la matière première au panneau (1/2)", duration: '5 min' },
  'dieye-solar-usine-inde-2': { title: "Visite de l'usine en Inde : de la matière première au panneau (2/2)", duration: '5 min 8 s' },
  'dieye-solar-toiture-usine-inde': { title: "Sur le toit de l'usine partenaire, en Inde", duration: '59 s' },
  'dsg-distributeur-felicity-solar': { title: 'DSG devient représentant et distributeur de Felicity Solar', duration: '1 min 6 s' },
};

// ---------- Langue courante ----------
// Les exports « let » sont des liaisons vivantes : les modules qui les importent voient la langue active.
export let lang = 'fr';
export let company = companyFr;
export let services = servicesFr;
export let projects = projectsFr;
export let steps = stepsFr;
export let partners = partnersFr;
export let academy = academyFr;
export let fieldPhotos = fieldPhotosFr;
export let clips = clipsFr;

/** Texte selon la langue active : t('Bonjour', 'Hello'). */
export const t = (fr, enText) => (lang === 'en' ? enText : fr);

export function setLang(l) {
  lang = l;
  const isEn = l === 'en';
  const pick = (base, tr) => (isEn && tr ? { ...base, ...tr } : base);
  company = pick(companyFr, en.company);
  services = servicesFr.map((s) => pick(s, en.services[s.slug]));
  projects = projectsFr.map((p) => {
    const out = pick(p, en.projects[p.slug]);
    if (isEn && p.video && en.projects[p.slug]?.video) out.video = { ...p.video, ...en.projects[p.slug].video };
    return out;
  });
  steps = isEn ? en.steps : stepsFr;
  partners = isEn
    ? Object.fromEntries(Object.entries(partnersFr).map(([k, list]) => [k, list.map(([f, n]) => [f, en.partnerNames[f] || n])]))
    : partnersFr;
  academy = pick(academyFr, en.academy);
  fieldPhotos = isEn ? fieldPhotosFr.map(([k, a]) => [k, en.fieldPhotos[k] || a]) : fieldPhotosFr;
  clips = isEn ? Object.fromEntries(Object.entries(clipsFr).map(([k, c]) => [k, { ...c, ...en.clips[k] }])) : clipsFr;
}

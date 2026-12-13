/* Contenu du portfolio : pour modifier un texte, une photo ou une légende, c'est ici. */
"use strict";

const IMG = (n) => `assets/img/photo-${String(n).padStart(2, "0")}.jpg`;

const DOMAINES = ["Construction et réhabilitation", "Gros œuvre et second œuvre", "Métrés, décomptes et devis", "Suivi de sous-traitants", "Gestion de projets BTP"];
const LOGICIELS = ["AutoCAD", "ArchiCAD", "Twinmotion", "Lumion", "Robot Structural Analysis", "CBS", "Word et Excel", "MS Project", "Trello"];

const COMPETENCES = [
  ["Coordination de chantier", "Équipes, sous-traitants, bureaux d’études et de contrôle."],
  ["Suivi technique, administratif et financier", "Avancement, situations, décomptes et budgets."],
  ["Planification et approvisionnements", "Plannings, commandes de matériaux, pointages."],
  ["Contrôle qualité", "Conformité des ouvrages aux plans et aux règles de sécurité."],
  ["Rapports techniques", "Comptes rendus quotidiens et rapports d’avancement."],
  ["Études et conception", "Plans, dimensionnement béton armé, appels d’offres."]
];

const EXPERIENCES = [
  { date: "2025 – aujourd’hui", poste: "Conductrice des travaux", societe: "DOLPHIN SARL, Dakar",
    details: ["Suivi de l’exécution et coordination des équipes et sous-traitants.", "Contrôle de conformité, suivi des approvisionnements, comptes rendus."] },
  { date: "2025 – aujourd’hui", poste: "Cheffe de projet", societe: "SIS-SUARL, Dakar",
    details: ["Postes de contrôle des pêches de Diogué et Kafountine : gros œuvre, maçonnerie, second œuvre, lots techniques.", "CEM de Yoff, Hôpital Grand Mbour, BST de Gossas.", "Pilotage des plannings et des intervenants."] },
  { date: "Août 2024 – aujourd’hui", poste: "Chargée de projets", societe: "SIIR SUARL, Dakar",
    details: ["Villa R+1 aux Maristes et extension d’une villa de R+1 à R+3 à Ouest Foire.", "Plannings, budgets, études, plans techniques et appels d’offres."] },
  { date: "Déc. 2024 – nov. 2025", poste: "Conductrice des travaux", societe: "SAM COMPANY, Dakar",
    details: ["Immeuble R+10 avec deux sous-sols, Cité Keur Gorgui.", "Supervision des équipes, gros œuvre, contrôle qualité, gestion des matériaux."] },
  { date: "Nov. 2023 – aujourd’hui", poste: "Chargée de projet", societe: "FBC – Fadal Business Company",
    details: ["Maisons de la jeunesse de Malem Hodar.", "Suivi du gros œuvre, dimensionnement béton armé, plans architecturaux."] },
  { date: "Fév. – nov. 2023", poste: "Assistante du directeur technique", societe: "Bati Concept, Dakar",
    details: ["Logements SNHLM de Ndiakhirate.", "Dossiers d’appel d’offres, sous-traitants, sécurité, planning et budget."] },
  { date: "Juin – déc. 2022", poste: "Conductrice des travaux", societe: "Ceratech Construction, Dakar / Saly",
    details: ["Immeuble R+3 à Saly.", "Lecture des plans et devis, rapports quotidiens, commandes de matériaux."] },
  { date: "Jan. – juin 2022", poste: "Stagiaire en génie civil", societe: "MEVA Construction",
    details: ["Immeuble R+4 à Ngor Diarama, gros œuvre et second œuvre.", "Contrôle de l’exécution, appui aux approvisionnements."] },
  { date: "Sept. 2020 – déc. 2021", poste: "Stagiaire en génie civil", societe: "SALIMTO CONSTRUCTION",
    details: ["Suivi technique, métrés, lecture des plans et contrôle des travaux."] }
];

const FORMATIONS = [
  ["Licence en génie civil", "Institut polytechnique de Dakar, 2020–2021"],
  ["BTS en génie civil", "Institut polytechnique de Dakar, 2019–2020"],
  ["Baccalauréat", "Lycée de Mbacké, 2017–2018"]
];

/* Catégories de l'album, dans l'ordre d'affichage */
const CATEGORIES = [
  { nom: "Postes de pêche", description: "Implantation, fondations et suivi des postes de contrôle des pêches, en bord de mer." },
  { nom: "Visites de site", description: "Reconnaissances et points techniques sur le terrain avec les équipes." },
  { nom: "Topographie", description: "Implantation et mise en station des instruments de mesure." },
  { nom: "Inspection", description: "Relevés et prises de notes sur des bâtiments existants." },
  { nom: "Gros œuvre", description: "Ferraillage et ouvrages en béton armé." },
  { nom: "Cérémonies", description: "Présentations officielles et lancement de travaux." },
  { nom: "Mes ajouts", description: "Photos ajoutées depuis cet appareil (non conservées après la fermeture de la page)." }
];

/* Photos de l'album : n = numéro du fichier assets/img/photo-NN.jpg.
   L'album les classe tout seul selon CATEGORIES, puis selon l'ordre ci-dessous. */
const PHOTOS = [
  { n: 10, cat: "Postes de pêche", legende: "Briefing d’équipe avant intervention" },
  { n: 11, cat: "Postes de pêche", legende: "Lecture des plans sur site" },
  { n: 12, cat: "Postes de pêche", legende: "Contrôle des cotes avec le chef d’équipe" },
  { n: 13, cat: "Postes de pêche", legende: "Implantation avec chaises et cordeaux" },
  { n: 14, cat: "Postes de pêche", legende: "Vérification des alignements" },
  { n: 15, cat: "Postes de pêche", legende: "Mesure des entraxes" },
  { n: 16, cat: "Postes de pêche", legende: "Fondations et longrines en cours" },
  { n: 17, cat: "Postes de pêche", legende: "Équipes au travail sur les fondations" },
  { n: 3, cat: "Visites de site", legende: "Visite de terrain avec l’équipe" },
  { n: 6, cat: "Visites de site", legende: "Reconnaissance de la parcelle" },
  { n: 5, cat: "Visites de site", legende: "Point technique sur site" },
  { n: 7, cat: "Visites de site", legende: "Visite au bord du fleuve" },
  { n: 1, cat: "Topographie", legende: "Implantation au niveau de chantier" },
  { n: 2, cat: "Topographie", legende: "Mise en station du trépied" },
  { n: 8, cat: "Inspection", legende: "Relevé sur un bâtiment existant" },
  { n: 9, cat: "Inspection", legende: "Prise de notes avec l’équipe d’inspection" },
  { n: 4, cat: "Gros œuvre", legende: "Ferraillage d’une dalle" },
  { n: 18, cat: "Cérémonies", legende: "Présentation du projet aux autorités" },
  { n: 19, cat: "Cérémonies", legende: "Lancement officiel des travaux" }
];

/* Chantiers : photo = numéro de fichier, ou texte = grand repère si pas de photo */
const CHANTIERS = [
  { titre: "Postes de contrôle des pêches de Diogué et Kafountine", meta: "SIS-SUARL, 2025 – en cours", photo: 16,
    texte: "Construction complète : fondations, gros œuvre, maçonnerie, second œuvre et lots techniques, en bord de mer." },
  { titre: "Maisons de la jeunesse de Malem Hodar", meta: "FBC – Fadal Business Company", photo: 3,
    texte: "Suivi du gros œuvre, des délais et de la qualité, avec participation au dimensionnement." },
  { titre: "Villa R+1 aux Maristes et extension à Ouest Foire", meta: "SIIR SUARL, depuis août 2024", photo: 9,
    texte: "Coordination générale, budgets, approvisionnements et échanges avec les maîtres d’ouvrage." },
  { titre: "Immeuble R+10, Cité Keur Gorgui", meta: "SAM COMPANY, 2024 – 2025", repere: "R+10",
    texte: "Deux sous-sols, supervision quotidienne et coordination avec le bureau de contrôle." },
  { titre: "CEM de Yoff, Hôpital Grand Mbour, BST de Gossas", meta: "SIS-SUARL", repere: "3",
    texte: "Réhabilitation, extension et construction de bâtiments scolaires, hospitaliers et administratifs." }
];

const VIDEOS = [
  { src: "assets/video/chantier-coffrage.mp4", poster: "assets/video/poster-coffrage.jpg", titre: "Coffrage et ferraillage",
    texte: "Panneaux de coffrage, poteaux et aciers en attente sur un chantier en ville." },
  { src: "assets/video/lancement-travaux.mp4", poster: "assets/video/poster-lancement.jpg", titre: "Lancement officiel des travaux",
    texte: "Présentation du projet sur site devant les autorités et les riverains." }
];

const PHOTO_ACCUEIL = 7;

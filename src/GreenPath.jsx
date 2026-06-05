import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Droplet, Leaf, Calendar, Sparkles, BookOpen, Search, Sun, CloudRain,
  Thermometer, MapPin, Heart, Award, ChevronRight, Lock, Check, Flame,
  Wind, TrendingUp, X, Home, Globe2, Plus, Trash2, Pencil, Stethoscope,
  Info, Quote, Sprout, Settings, Clock, Plane,
} from "lucide-react";

/* ----------------------------- Design tokens ----------------------------- */
const C = {
  bg: "#0f1611",
  panel: "#16201a",
  panel2: "#1c2a22",
  line: "#2a3a30",
  moss: "#5a8a5a",
  leaf: "#7cc77c",
  spring: "#9be29b",
  sun: "#e8c468",
  clay: "#c97b5a",
  water: "#6db5e8",
  ink: "#e8f0e6",
  mute: "#8aa091",
  faint: "#5f7066",
};

const SERIF = "'Fraunces', Georgia, serif";
const SANS = "'Outfit', system-ui, sans-serif";

/* ------------------------------- Thèmes ----------------------------------- */
/* Chaque thème est une « fenêtre sur la nature » : un ciel dégradé, des décors
   en couches (collines, arbres), une lumière d'ambiance et des particules
   animées (pluie, neige, pétales, lucioles, feuilles). */
const THEMES = {
  printemps: {
    label: "Forêt de pluie", emoji: "🌧️", base: "#0e1a1c",
    sky: ["#14323a", "#163a34", "#0e1f1e"],
    hills: ["#1c3b32", "#163029", "#102420"],
    foliage: "#3c6b4e", canopy: "#264a38",
    leaves: ["#74b877", "#5f9e63", "#9be29b", "#6fae74", "#8ed98f"],
    glow: "radial-gradient(70% 55% at 30% 12%, rgba(124,199,170,.20), transparent 62%),radial-gradient(60% 50% at 80% 85%, rgba(180,210,120,.14), transparent 60%)",
    particle: "rain", particleColor: "rgba(190,225,225,.55)",
  },
  ete: {
    label: "Coucher d'été", emoji: "🌅", base: "#1a130e",
    sky: ["#3a2418", "#7a3e22", "#c2683a"],
    hills: ["#3a2618", "#2a1a10", "#1a1009"],
    foliage: "#5a3a22", canopy: "#3a2415",
    leaves: ["#e8a76a", "#d98a5a", "#f0c47c", "#c97b5a", "#e8c468"],
    glow: "radial-gradient(80% 60% at 70% 18%, rgba(255,180,90,.30), transparent 60%),radial-gradient(55% 45% at 20% 85%, rgba(201,123,90,.16), transparent 60%)",
    particle: "fireflies", particleColor: "#ffd86b",
  },
  automne: {
    label: "Automne doré", emoji: "🍂", base: "#160f0a",
    sky: ["#2e2014", "#4a3018", "#6e4422"],
    hills: ["#3a2410", "#2a1a0c", "#1c1208"],
    foliage: "#6e4a1e", canopy: "#4a3014",
    leaves: ["#d98a3a", "#c2671f", "#e8a84a", "#a8501a", "#e8c468"],
    glow: "radial-gradient(75% 55% at 28% 15%, rgba(232,168,74,.22), transparent 60%),radial-gradient(60% 50% at 82% 82%, rgba(194,103,31,.16), transparent 60%)",
    particle: "leaves", particleColor: "#d98a3a",
  },
  hiver: {
    label: "Hiver neigeux", emoji: "❄️", base: "#0d1419",
    sky: ["#22323e", "#2e4452", "#3e5868"],
    hills: ["#2a3a44", "#1e2c34", "#152025"],
    foliage: "#3a4e54", canopy: "#2a3a40",
    leaves: ["#bcd6e0", "#9ec0cc", "#d8ecf2", "#aac8d2", "#c8e0e8"],
    glow: "radial-gradient(80% 60% at 50% 12%, rgba(200,224,232,.20), transparent 62%),radial-gradient(55% 45% at 18% 85%, rgba(158,192,204,.12), transparent 60%)",
    particle: "snow", particleColor: "rgba(240,250,255,.9)",
  },
  sakura: {
    label: "Sakura", emoji: "🌸", base: "#180f14",
    sky: ["#3a2230", "#5a3048", "#7a4060"],
    hills: ["#3a2230", "#2a1824", "#1c1018"],
    foliage: "#6e3a56", canopy: "#4a2840",
    leaves: ["#f0bcd6", "#e8a7c4", "#f6d4e4", "#d98ab0", "#fac8de"],
    glow: "radial-gradient(75% 55% at 30% 14%, rgba(248,196,224,.24), transparent 60%),radial-gradient(60% 50% at 80% 82%, rgba(232,167,196,.16), transparent 60%)",
    particle: "petals", particleColor: "#f6c4de",
  },
  nuit: {
    label: "Nuit étoilée", emoji: "🌙", base: "#080b14",
    sky: ["#0e1430", "#141d44", "#1c2a5a"],
    hills: ["#101830", "#0c1224", "#070b16"],
    foliage: "#1e2a48", canopy: "#141d38",
    leaves: ["#8a9ed0", "#6f7ab8", "#b8c4ec", "#5a6a9e", "#9babe2"],
    glow: "radial-gradient(70% 50% at 72% 16%, rgba(180,196,255,.16), transparent 60%),radial-gradient(60% 50% at 22% 84%, rgba(90,110,180,.14), transparent 60%)",
    particle: "stars", particleColor: "#dfe6ff",
  },
  minimal: {
    label: "Épuré", emoji: "⚪", base: "#0f1611",
    sky: ["#101a14", "#0d1611", "#0b130e"],
    hills: ["#16201a", "#121c16", "#0e1712"],
    foliage: "#1c2a22", canopy: "#16201a",
    leaves: [], glow: "none", particle: "none", particleColor: "transparent",
  },
  crepuscule: {
    label: "Crépuscule slave", emoji: "🏚️", base: "#0c1320", urban: true,
    sky: ["#1b2740", "#22304a", "#2c3a52"],     // ciel d'heure bleue, terne
    hills: ["#2a2e34", "#202329", "#16181d"],   // béton gris des panelki
    foliage: "#14201c", canopy: "#0f1814",      // arbres sombres
    leaves: ["#1c3330", "#16282a", "#22403a", "#18302e", "#1e3a34"],
    glow: "radial-gradient(70% 45% at 50% 12%, rgba(120,140,180,.12), transparent 64%),radial-gradient(34% 26% at 60% 40%, rgba(255,150,70,.10), transparent 60%)",
    particle: "stars", particleColor: "#b8c2d4",
    window: "#ff9a4d",   // lueur chaude des rares fenêtres éclairées
    concrete: "#3a3e44", // béton clair pour panneaux/joints
  },
};
const themeOf = (k) => THEMES[k] || THEMES.printemps;

/* Vitesse de rotation du globe (réglable depuis les Options). */
const GLOBE = { speed: 0.45 };

/* --------------------------- Plant personalities -------------------------- */
/* Chaque personnalité donne du caractère à une plante : ton, surnom suggéré,
   et petites répliques affichées dans la fiche et le jardin. */
const PERSONALITIES = {
  dramatique: {
    label: "La diva dramatique", emoji: "🎭", color: "#c97b5a",
    blurb: "Tout est une scène. Un peu d'eau en retard et elle laisse tomber une feuille pour le drame.",
    voice: ["« On m'a oubliée ?! »", "« Encore une feuille de perdue, quelle tragédie. »", "« Admirez-moi. »"],
  },
  stoique: {
    label: "Le sage stoïque", emoji: "🧘", color: "#5a8a5a",
    blurb: "Imperturbable. Sécheresse, oubli, pénombre — rien ne l'atteint.",
    voice: ["« Tout va bien. »", "« Je n'ai besoin de rien. »", "« La patience est une vertu. »"],
  },
  joyeux: {
    label: "L'optimiste rayonnant", emoji: "😄", color: "#e8c468",
    blurb: "Pousse vite, sourit au soleil et déborde d'énergie verte.",
    voice: ["« Quelle belle journée ! »", "« Encore un peu de soleil ? »", "« Je grandis, je grandis ! »"],
  },
  timide: {
    label: "La sensible discrète", emoji: "🌼", color: "#6db5e8",
    blurb: "Délicate et réservée, elle réagit au moindre courant d'air mais récompense la douceur.",
    voice: ["« Doucement avec moi… »", "« J'aime quand c'est calme. »", "« Merci de prendre soin de moi. »"],
  },
  rebelle: {
    label: "L'increvable rebelle", emoji: "🤘", color: "#9be29b",
    blurb: "Survit à tout, pousse partout, n'en fait qu'à sa tête. Indestructible.",
    voice: ["« Tu peux pas me tuer. »", "« Je pousse où je veux. »", "« Encore debout ! »"],
  },
  royal: {
    label: "L'élégante exigeante", emoji: "👑", color: "#7d4a6b",
    blurb: "Raffinée et capricieuse. Elle ne fleurit que si tout est parfait — mais quel spectacle alors.",
    voice: ["« J'exige le meilleur. »", "« La perfection se mérite. »", "« Mes fleurs valent l'attente. »"],
  },
};
const personaOf = (key) => PERSONALITIES[key] || PERSONALITIES.joyeux;

/* --------------------- Types de personnalité utilisateur ------------------ */
/* 6 types (A→F). Chaque plante distribue des points entre ces types.
   Le profil de l'utilisateur = somme des points de toutes ses plantes.
   Le type dominant définit sa personnalité botanique. */
const PERSO_TYPES = {
  A: {
    id: "A", label: "Le Gardien Serein", emoji: "🧘", color: "#5a8a5a",
    tagline: "Calme, fiable, increvable.",
    desc: "Vous cultivez la tranquillité. Vous aimez les plantes robustes et autonomes qui traversent les saisons sans drame, à votre image : posé, constant et rassurant. Pour vous, jardiner est une méditation plus qu'une performance.",
    strengths: ["Patience à toute épreuve", "Régularité", "Gestion du stress"],
    prefs: ["Plantes increvables", "Routines simples", "Coins calmes et stables"],
    traits: ["Serein", "Fiable", "Ancré"],
  },
  B: {
    id: "B", label: "L'Esthète Raffiné", emoji: "👑", color: "#7d4a6b",
    tagline: "Exigeant, élégant, perfectionniste.",
    desc: "Vous recherchez la beauté et l'excellence. Les plantes délicates et spectaculaires vous attirent, et vous savez que la perfection se mérite. Chaque floraison est une récompense que vous chérissez et exhibez avec fierté.",
    strengths: ["Sens du détail", "Goût sûr", "Persévérance"],
    prefs: ["Floraisons rares", "Mise en scène soignée", "Défis exigeants"],
    traits: ["Raffiné", "Méticuleux", "Ambitieux"],
  },
  C: {
    id: "C", label: "L'Explorateur Curieux", emoji: "🌿", color: "#2e8b57",
    tagline: "Aventureux, généreux, foisonnant.",
    desc: "Votre jungle intérieure ne connaît pas de limites. Vous aimez la diversité, le foisonnement et les feuillages spectaculaires. Toujours partant pour une nouvelle espèce, vous transformez chaque pièce en forêt tropicale.",
    strengths: ["Curiosité", "Adaptabilité", "Créativité"],
    prefs: ["Espèces variées", "Feuillages luxuriants", "Nouvelles découvertes"],
    traits: ["Curieux", "Généreux", "Enthousiaste"],
  },
  D: {
    id: "D", label: "L'Âme Sensible", emoji: "🌼", color: "#6db5e8",
    tagline: "Attentif, doux, empathique.",
    desc: "Vous prenez soin du vivant avec une attention rare. Les plantes délicates qui réclament douceur et constance s'épanouissent entre vos mains. Vous ressentez les besoins de vos végétaux presque avant eux.",
    strengths: ["Empathie", "Attention aux détails", "Douceur"],
    prefs: ["Plantes délicates", "Soins réguliers", "Ambiances apaisantes"],
    traits: ["Sensible", "Dévoué", "Attentionné"],
  },
  E: {
    id: "E", label: "Le Rebelle Libre", emoji: "🤘", color: "#9be29b",
    tagline: "Indépendant, spontané, indomptable.",
    desc: "Vous n'aimez pas les règles. Vos plantes poussent comme elles veulent, et c'est très bien ainsi. Spontané et résilient, vous voyez chaque plante un peu négligée qui survit comme une petite victoire personnelle.",
    strengths: ["Indépendance", "Résilience", "Spontanéité"],
    prefs: ["Plantes autonomes", "Liberté de pousser", "Zéro contrainte"],
    traits: ["Libre", "Résistant", "Audacieux"],
  },
  F: {
    id: "F", label: "L'Optimiste Solaire", emoji: "😄", color: "#e8c468",
    tagline: "Joyeux, énergique, lumineux.",
    desc: "Vous rayonnez d'énergie positive. Vous aimez les plantes vigoureuses qui poussent vite et remplissent l'espace de vie. Votre jardin est une fête, et chaque nouvelle pousse une bonne nouvelle de plus.",
    strengths: ["Énergie", "Optimisme", "Enthousiasme communicatif"],
    prefs: ["Croissance rapide", "Plein soleil", "Plantes joyeuses"],
    traits: ["Solaire", "Énergique", "Positif"],
  },
};
const TYPE_ORDER = ["A", "B", "C", "D", "E", "F"];

/* Répartition des points de personnalité par espèce (total libre).
   A=Gardien, B=Esthète, C=Explorateur, D=Sensible, E=Rebelle, F=Optimiste. */
const PLANT_POINTS = {
  monstera: { C: 2, F: 1 },          // exploratrice luxuriante, joyeuse
  cactus:   { A: 2, E: 1 },          // gardien serein + un brin rebelle
  orchid:   { B: 2, D: 1 },          // esthète raffinée, sensible
  pothos:   { E: 2, C: 1 },          // rebelle increvable, explorateur
  snake:    { A: 2, E: 1 },          // gardien stoïque, indépendant
  fern:     { D: 2, C: 1 },          // âme sensible, un peu jungle
  aloe:     { F: 2, A: 1 },          // optimiste solaire, fiable
  calathea: { D: 1, B: 2 },          // dramatique raffinée + sensible
  lavande:    { A: 2, D: 1 },        // sereine, apaisante
  tournesol:  { F: 3 },              // pur optimiste solaire
  jasmin:     { B: 2, D: 1 },        // raffiné, délicat
  bambou:     { E: 2, A: 1 },        // libre, mais zen
  ficus:      { A: 2, C: 1 },        // robuste gardien, un peu jungle
  pilea:      { F: 2, C: 1 },        // joyeux, sociable
  hibiscus:   { B: 2, F: 1 },        // exubérant raffiné, solaire
  bonsai:     { B: 3 },              // pur esthète exigeant
  eucalyptus: { E: 2, A: 1 },        // libre, increvable
  menthe:     { E: 2, C: 1 },        // envahissante rebelle, curieuse
  magnolia:      { B: 2, D: 1 },     // noble esthète, délicat
  prunier:       { A: 2, B: 1 },     // résilient stoïque, raffiné
  bonsai_rouge:  { B: 3 },           // pur esthète exigeant
  chrysantheme:  { B: 2, D: 1 },     // raffiné, longévité
  tournesol_nain:{ F: 3 },           // (remplacé) — conservé pour compat
  fleur_lune:    { D: 2, A: 1 },     // âme sensible, sereine et apaisante
  cerisier:      { B: 2, D: 1 },     // beauté éphémère, esthète sensible
};
const REVEAL_THRESHOLD = 3;

/* Calcule le profil agrégé à partir des instances du jardin. */
function computeProfile(garden) {
  const scores = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0 };
  garden.forEach((inst) => {
    const pts = PLANT_POINTS[inst.speciesId] || {};
    Object.entries(pts).forEach(([k, v]) => { scores[k] += v; });
  });
  // type dominant (en cas d'égalité : ordre alphabétique A→F)
  let dominant = null, best = -1;
  TYPE_ORDER.forEach((k) => { if (scores[k] > best) { best = scores[k]; dominant = k; } });
  const total = TYPE_ORDER.reduce((s, k) => s + scores[k], 0);
  return { scores, dominant, total };
}

/* Rang du jardinier selon le nombre de plantes possédées. */
const RANKS = [
  { min: 0, name: "Graine", emoji: "🌰" },
  { min: 1, name: "Pousse", emoji: "🌱" },
  { min: 3, name: "Jardinier en herbe", emoji: "🪴" },
  { min: 6, name: "Jardinier confirmé", emoji: "🌿" },
  { min: 10, name: "Maître botaniste", emoji: "🌳" },
  { min: 16, name: "Légende verte", emoji: "🏆" },
];
function rankOf(count) {
  let r = RANKS[0], lvl = 1;
  RANKS.forEach((x, i) => { if (count >= x.min) { r = x; lvl = i + 1; } });
  const next = RANKS.find((x) => x.min > count) || null;
  return { ...r, level: lvl, next };
}
const fmtDate = (ts) =>
  new Date(ts).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });

/* ----------------------------- Plant dataset ------------------------------ */
/* Catalogue d'espèces (le "modèle"). Les plantes possédées sont des instances. */
const PLANTS = [
  {
    id: "monstera", name: "Monstera Deliciosa", common: "Plante gruyère",
    emoji: "🌿", origin: "Forêts tropicales d'Amérique centrale", regions: ["Mexique", "Panama", "Costa Rica"],
    coords: [{ x: 26, y: 52 }], difficulty: 2, water: 350, freq: 7, soil: "Terreau drainant riche",
    light: "Lumière indirecte vive", temp: "18–27°C", personality: "joyeux", tropical: true,
    desc: "Une grimpante spectaculaire dont les jeunes feuilles entières se découpent en grandissant, formant ses célèbres fenestrations. Dans la nature, elle s'accroche aux troncs et peut grimper sur plus de 20 mètres à la recherche de lumière.",
    fact: "Ses trous (fenestrations) lui permettent de laisser passer le vent et la lumière vers ses feuilles inférieures.",
    anecdotes: [
      "Son nom « deliciosa » vient de son fruit comestible au goût de mélange ananas-banane — mais il met plus d'un an à mûrir et est toxique avant maturité.",
      "Devenue icône du design des années 1970, elle orne tissus, papiers peints et affiches du monde entier.",
    ],
    characteristics: ["Grimpante à racines aériennes", "Feuilles fenestrées jusqu'à 90 cm", "Croissance rapide", "Dépolluante d'intérieur"],
    medicinal: "Aucun usage médicinal : le feuillage contient des cristaux d'oxalate de calcium, irritants pour l'homme et les animaux. À tenir hors de portée.",
    habitat: "Sous-bois humides et ombragés des forêts tropicales, où elle grimpe le long des arbres.",
    tags: ["tropical"],
  },
  {
    id: "cactus", name: "Echinocactus grusonii", common: "Coussin de belle-mère",
    emoji: "🌵", origin: "Déserts du centre du Mexique", regions: ["Mexique central"],
    coords: [{ x: 24, y: 50 }], difficulty: 1, water: 80, freq: 21, soil: "Substrat spécial cactées",
    light: "Plein soleil", temp: "15–30°C", personality: "stoique", cactus: true,
    desc: "Un cactus globulaire d'un vert lumineux, hérissé d'épines dorées, qui stocke l'eau dans son corps charnu pour traverser les longues sécheresses. C'est l'une des plantes les plus faciles à vivre qui soit.",
    fact: "Il peut vivre plus de 100 ans et atteindre 1 mètre de diamètre, mais grandit extrêmement lentement.",
    anecdotes: [
      "Surnommé « siège de belle-mère » en raison de sa forme ronde et de ses épines redoutables.",
      "Paradoxalement, il est très rare à l'état sauvage et figure parmi les espèces protégées dans son habitat d'origine.",
    ],
    characteristics: ["Tige globulaire côtelée", "Épines dorées robustes", "Réserve d'eau interne", "Croissance très lente"],
    medicinal: "Pas d'usage médicinal documenté. D'autres cactées mexicaines sont traditionnellement utilisées, mais pas celui-ci.",
    habitat: "Pentes rocheuses volcaniques arides, en plein soleil, avec très peu de pluie.",
    tags: ["cactus"],
  },
  {
    id: "orchid", name: "Phalaenopsis", common: "Orchidée papillon",
    emoji: "🌸", origin: "Forêts humides d'Asie du Sud-Est", regions: ["Indonésie", "Philippines", "Taïwan"],
    coords: [{ x: 78, y: 60 }], difficulty: 3, water: 120, freq: 7, soil: "Écorce de pin (substrat orchidée)",
    light: "Lumière tamisée", temp: "18–25°C", personality: "royal", orchid: true,
    desc: "L'orchidée la plus cultivée au monde, reconnaissable à ses fleurs en forme de papillon qui tiennent plusieurs mois. Épiphyte, elle vit accrochée aux arbres et non dans la terre, ses racines charnues captant l'humidité de l'air.",
    fact: "Ses racines vertes aériennes contiennent de la chlorophylle et font de la photosynthèse, tout comme ses feuilles.",
    anecdotes: [
      "Une même hampe florale peut refleurir : il suffit de couper au-dessus d'un œil dormant après la floraison.",
      "Le nom « Phalaenopsis » signifie littéralement « qui ressemble à un papillon de nuit » en grec.",
    ],
    characteristics: ["Plante épiphyte", "Floraison de 2 à 6 mois", "Racines photosynthétiques", "Sans véritable tige"],
    medicinal: "Certaines orchidées asiatiques (genre Dendrobium) sont utilisées en médecine traditionnelle chinoise ; la Phalaenopsis, elle, est purement ornementale.",
    habitat: "Accrochée aux troncs et branches des forêts tropicales humides, à l'ombre de la canopée.",
    tags: ["orchid"],
  },
  {
    id: "pothos", name: "Epipremnum aureum", common: "Lierre du diable",
    emoji: "🍃", origin: "Îles de Polynésie", regions: ["Îles Salomon", "Polynésie"],
    coords: [{ x: 88, y: 64 }], difficulty: 1, water: 200, freq: 7, soil: "Terreau universel",
    light: "Faible à moyenne", temp: "17–27°C", personality: "rebelle", tropical: true,
    desc: "Une plante retombante d'une robustesse légendaire, au feuillage en cœur souvent panaché de jaune ou de blanc. Elle pousse aussi bien en pot suspendu qu'en simple bocal d'eau, et tolère presque toutes les conditions.",
    fact: "Surnommée « plante incassable », elle continue de pousser même dans la pénombre et l'oubli total.",
    anecdotes: [
      "En milieu tropical, ses feuilles peuvent atteindre 1 mètre de long, alors qu'en intérieur elles dépassent rarement 15 cm.",
      "Elle est si vigoureuse qu'elle est considérée comme une plante envahissante dans certaines régions tropicales.",
    ],
    characteristics: ["Tiges retombantes ou grimpantes", "Bouturage très facile dans l'eau", "Tolère la pénombre", "Excellente dépolluante"],
    medicinal: "Aucun usage médicinal : la plante est toxique en cas d'ingestion (oxalates de calcium). À éloigner des enfants et animaux.",
    habitat: "Forêts tropicales humides où elle grimpe le long des troncs en s'accrochant par ses racines.",
    tags: ["tropical"],
  },
  {
    id: "snake", name: "Sansevieria trifasciata", common: "Langue de belle-mère",
    emoji: "🌱", origin: "Afrique de l'Ouest tropicale", regions: ["Nigéria", "Congo"],
    coords: [{ x: 50, y: 58 }], difficulty: 1, water: 100, freq: 18, soil: "Substrat drainant",
    light: "Tolère l'ombre comme le soleil", temp: "16–28°C", personality: "stoique",
    desc: "Une plante architecturale aux feuilles dressées, rigides et marbrées, quasiment indestructible. Elle stocke l'eau dans ses feuilles épaisses et supporte aussi bien l'ombre que de longues périodes sans arrosage.",
    fact: "Elle réalise une photosynthèse particulière (CAM) qui lui permet de libérer de l'oxygène la nuit.",
    anecdotes: [
      "La NASA l'a retenue dans ses études sur la dépollution de l'air intérieur pour sa capacité à filtrer certains polluants.",
      "Ses fibres étaient traditionnellement utilisées pour fabriquer cordes et tissus, d'où son autre nom de « chanvre d'arc ».",
    ],
    characteristics: ["Feuilles dressées et rigides", "Réserve d'eau foliaire", "Photosynthèse nocturne (CAM)", "Quasi indestructible"],
    medicinal: "Utilisée en médecine traditionnelle africaine pour de petits soins (maux d'oreille, plaies), mais toxique en cas d'ingestion. Usage strictement traditionnel et non recommandé.",
    habitat: "Zones arides et rocailleuses d'Afrique tropicale, sous un fort ensoleillement.",
    tags: [],
  },
  {
    id: "fern", name: "Nephrolepis exaltata", common: "Fougère de Boston",
    emoji: "🌾", origin: "Régions tropicales humides", regions: ["Amérique du Sud", "Afrique", "Asie"],
    coords: [{ x: 32, y: 66 }], difficulty: 3, water: 280, freq: 4, soil: "Terreau humifère léger",
    light: "Lumière indirecte douce", temp: "18–24°C", personality: "timide", tropical: true,
    desc: "Une fougère gracieuse aux longues frondes plumeuses retombantes, qui réclame une atmosphère humide constante. Très sensible au dessèchement de l'air, elle s'épanouit dans les salles de bain lumineuses.",
    fact: "C'est l'une des plantes les plus efficaces pour humidifier et purifier l'air d'une pièce.",
    anecdotes: [
      "Les fougères existent depuis plus de 300 millions d'années — elles ont côtoyé les dinosaures avant l'apparition des plantes à fleurs.",
      "Elle ne produit ni fleur ni graine : elle se reproduit par spores, visibles sous ses frondes.",
    ],
    characteristics: ["Frondes plumeuses retombantes", "Reproduction par spores", "Forte exigence en humidité", "Excellente humidificatrice"],
    medicinal: "Pas d'usage médicinal courant ; elle est surtout réputée pour son rôle dépolluant et humidifiant en intérieur.",
    habitat: "Sous-bois tropicaux très humides, en lisière de cours d'eau et de cascades.",
    tags: ["tropical"],
  },
  {
    id: "aloe", name: "Aloe vera", common: "Aloès",
    emoji: "🪴", origin: "Péninsule arabique", regions: ["Oman", "Yémen", "Afrique du Nord"],
    coords: [{ x: 58, y: 50 }], difficulty: 1, water: 90, freq: 16, soil: "Substrat spécial cactées",
    light: "Soleil vif", temp: "15–30°C", personality: "joyeux", cactus: true,
    desc: "Une succulente en rosette aux feuilles charnues remplies d'un gel translucide aux multiples vertus. Sobre en eau et généreuse en bienfaits, c'est l'une des plantes médicinales les plus anciennes et les plus utilisées au monde.",
    fact: "Son gel apaise brûlures et coups de soleil ; on l'utilise depuis l'Égypte ancienne.",
    anecdotes: [
      "Cléopâtre l'aurait intégrée à ses soins de beauté ; les Égyptiens la nommaient « plante de l'immortalité ».",
      "Une feuille coupée peut se conserver plusieurs semaines au réfrigérateur tout en gardant ses propriétés.",
    ],
    characteristics: ["Rosette de feuilles charnues", "Gel cicatrisant interne", "Très sobre en eau", "Produit des rejets faciles à replanter"],
    medicinal: "Le gel est traditionnellement appliqué sur brûlures, coups de soleil et petites irritations cutanées pour son effet apaisant et hydratant. À usage externe : le latex jaune sous la peau est irritant et déconseillé par voie interne.",
    habitat: "Zones désertiques et semi-arides, sols sableux bien drainés en plein soleil.",
    tags: ["cactus"],
  },
  {
    id: "calathea", name: "Calathea orbifolia", common: "Plante paon",
    emoji: "🍀", origin: "Forêts humides de Bolivie", regions: ["Bolivie", "Brésil"],
    coords: [{ x: 30, y: 70 }], difficulty: 3, water: 240, freq: 5, soil: "Terreau léger non calcaire",
    light: "Lumière indirecte tamisée", temp: "18–24°C", personality: "dramatique", tropical: true,
    desc: "Une plante au feuillage hypnotique, large et strié d'argent, qui se replie le soir comme deux mains en prière. Magnifique mais capricieuse, elle déteste l'eau calcaire, l'air sec et les courants d'air.",
    fact: "Ses feuilles bougent au rythme du jour : on parle de plante « qui prie » (mouvement appelé nyctinastie).",
    anecdotes: [
      "Le bruissement de ses feuilles qui se déplient le matin lui a valu, chez certaines tribus, le surnom de « plante qui chuchote ».",
      "Ses larges feuilles étaient autrefois utilisées comme emballage naturel pour transporter aliments et petits objets.",
    ],
    characteristics: ["Feuilles striées d'argent", "Mouvement jour/nuit (nyctinastie)", "Non toxique pour les animaux", "Très sensible à l'eau calcaire"],
    medicinal: "Aucun usage médicinal, mais elle a l'avantage d'être totalement non toxique pour les chats et les chiens.",
    habitat: "Sol des forêts tropicales humides, à l'ombre dense de la canopée.",
    tags: ["tropical"],
  },
  {
    id: "lavande", name: "Lavandula angustifolia", common: "Lavande",
    emoji: "🪻", origin: "Bassin méditerranéen", regions: ["France", "Espagne", "Italie"],
    coords: [{ x: 52, y: 28 }], difficulty: 1, water: 90, freq: 14, soil: "Sol sec, caillouteux et drainant",
    light: "Plein soleil", temp: "10–30°C", personality: "stoique", tags: [],
    desc: "Un arbrisseau aromatique aux épis violets et au parfum inimitable, emblème de la Provence. Rustique et résistante à la sécheresse, elle attire les abeilles et embaume tout l'été. Elle préfère les sols pauvres et le plein soleil aux terres trop riches.",
    fact: "Son nom vient du latin « lavare » (laver) : les Romains en parfumaient déjà leurs bains.",
    anecdotes: [
      "Un sachet de fleurs séchées glissé dans une armoire éloigne naturellement les mites.",
      "Il faut près de 130 kg de fleurs pour distiller un seul litre d'huile essentielle de lavande fine.",
    ],
    characteristics: ["Arbrisseau aromatique", "Très mellifère", "Résiste à la sécheresse", "Fleurs séchables"],
    medicinal: "Traditionnellement utilisée en infusion ou en huile essentielle pour favoriser la détente et le sommeil, et apaiser petites irritations et piqûres. L'huile essentielle doit toujours être diluée.",
    habitat: "Coteaux secs et ensoleillés du pourtour méditerranéen, sur sols calcaires.",
  },
  {
    id: "tournesol", name: "Helianthus annuus", common: "Tournesol",
    emoji: "🌻", origin: "Amérique du Nord", regions: ["États-Unis", "Mexique"],
    coords: [{ x: 26, y: 40 }], difficulty: 1, water: 300, freq: 3, soil: "Terreau riche et profond",
    light: "Plein soleil", temp: "18–30°C", personality: "joyeux", tags: [],
    desc: "Une plante annuelle géante coiffée d'une immense fleur dorée qui suit la course du soleil. Facile et spectaculaire, elle peut dépasser deux mètres en une seule saison et produit des graines appréciées des oiseaux comme des humains.",
    fact: "Les jeunes tournesols pratiquent l'héliotropisme : leur tête suit le soleil d'est en ouest dans la journée.",
    anecdotes: [
      "Ce que l'on prend pour une seule fleur est en réalité un capitule réunissant des centaines de minuscules fleurs.",
      "La disposition de ses graines suit la célèbre suite de Fibonacci, un motif spiralé d'une régularité mathématique parfaite.",
    ],
    characteristics: ["Plante annuelle géante", "Héliotropisme", "Graines comestibles", "Très attractive pour les pollinisateurs"],
    medicinal: "Ses graines fournissent une huile riche en vitamine E ; en usage traditionnel, on les consommait pour leur apport nutritif. Pas de propriété médicinale forte avérée.",
    habitat: "Prairies et plaines ensoleillées d'Amérique du Nord, sur sols dégagés.",
  },
  {
    id: "jasmin", name: "Jasminum officinale", common: "Jasmin",
    emoji: "💮", origin: "Asie du Sud et Moyen-Orient", regions: ["Iran", "Inde", "Chine"],
    coords: [{ x: 64, y: 44 }], difficulty: 2, water: 220, freq: 5, soil: "Terreau riche et drainant",
    light: "Soleil à mi-ombre", temp: "15–28°C", personality: "royal", tags: [],
    desc: "Une grimpante volubile aux petites fleurs blanches étoilées dont le parfum sucré se libère surtout le soir. Très prisée en parfumerie, elle habille treillages et pergolas et peut fleurir abondamment du printemps à l'automne.",
    fact: "Il faut récolter ses fleurs à l'aube, car c'est à ce moment que leur concentration en parfum est la plus forte.",
    anecdotes: [
      "Le thé au jasmin se parfume en laissant les fleurs fraîches reposer au contact des feuilles de thé, nuit après nuit.",
      "Son nom vient du persan « yasmin », signifiant « don de Dieu ».",
    ],
    characteristics: ["Grimpante volubile", "Floraison très parfumée", "Fleurs nocturnes", "Usage en parfumerie"],
    medicinal: "En infusion, les fleurs sont traditionnellement réputées apaisantes et relaxantes. Le jasmin officinal est sans danger, contrairement à certaines plantes appelées « jasmin » qui ne le sont pas.",
    habitat: "Lisières et coteaux chauds d'Asie tempérée, grimpant sur arbustes et rochers.",
  },
  {
    id: "bambou", name: "Bambusa", common: "Bambou",
    emoji: "🎋", origin: "Asie de l'Est", regions: ["Chine", "Japon", "Vietnam"],
    coords: [{ x: 80, y: 42 }], difficulty: 2, water: 320, freq: 4, soil: "Terreau humide et riche",
    light: "Lumière vive à mi-ombre", temp: "16–30°C", personality: "rebelle", tags: [],
    desc: "Une graminée géante aux cannes ligneuses et au feuillage léger, symbole de souplesse et de longévité en Asie. Sa croissance est l'une des plus rapides du règne végétal, et certaines espèces forment des haies denses en quelques saisons.",
    fact: "Certains bambous peuvent pousser de près d'un mètre par jour dans des conditions idéales.",
    anecdotes: [
      "Le bambou n'est pas un arbre mais une herbe : ses cannes sortent du sol déjà à leur diamètre définitif.",
      "De nombreuses espèces ne fleurissent qu'une fois tous les plusieurs dizaines d'années, toutes en même temps à travers le monde.",
    ],
    characteristics: ["Graminée géante ligneuse", "Croissance ultra-rapide", "Cannes creuses solides", "Très bonne dépolluante"],
    medicinal: "Les jeunes pousses sont comestibles une fois cuites ; en médecine traditionnelle asiatique, certains extraits sont utilisés pour leur richesse en silice.",
    habitat: "Forêts humides et bords de cours d'eau d'Asie subtropicale et tempérée.",
  },
  {
    id: "ficus", name: "Ficus elastica", common: "Caoutchouc",
    emoji: "🌳", origin: "Asie du Sud-Est", regions: ["Inde", "Malaisie", "Indonésie"],
    coords: [{ x: 72, y: 50 }], difficulty: 1, water: 200, freq: 9, soil: "Terreau drainant",
    light: "Lumière indirecte vive", temp: "16–28°C", personality: "stoique", tropical: true,
    desc: "Un arbre d'intérieur au feuillage épais, brillant et coriace, qui apporte une présence graphique immédiate. Robuste et tolérant, il peut atteindre plusieurs mètres en pot et purifie efficacement l'air ambiant.",
    fact: "Sa sève laiteuse contient du latex : c'est elle qui lui a valu son nom d'« arbre à caoutchouc ».",
    anecdotes: [
      "En Inde, on guide les racines aériennes de ficus géants pour former de véritables ponts vivants au-dessus des rivières.",
      "Ses feuilles brillantes se nettoient à l'éponge humide pour qu'elles continuent de capter la lumière.",
    ],
    characteristics: ["Feuillage épais et lustré", "Croissance en arbre", "Sève à latex", "Excellente dépolluante"],
    medicinal: "Pas d'usage médicinal : la sève est irritante pour la peau et toxique en cas d'ingestion. À tenir hors de portée des animaux.",
    habitat: "Forêts tropicales humides d'Asie, où il devient un arbre imposant.",
    tags: ["tropical"],
  },
  {
    id: "pilea", name: "Pilea peperomioides", common: "Plante à monnaie chinoise",
    emoji: "🪙", origin: "Sud-ouest de la Chine", regions: ["Chine (Yunnan)"],
    coords: [{ x: 78, y: 44 }], difficulty: 1, water: 150, freq: 8, soil: "Terreau léger et drainant",
    light: "Lumière indirecte vive", temp: "16–26°C", personality: "joyeux", tags: [],
    desc: "Une petite plante au charme graphique, reconnaissable à ses feuilles rondes portées par de fins pétioles centraux. Facile à vivre et très généreuse en rejets, elle se partage de bouture en bouture entre amateurs.",
    fact: "Longtemps diffusée uniquement de main en main entre passionnés, elle est restée quasi inconnue des botanistes occidentaux jusqu'aux années 1980.",
    anecdotes: [
      "Ses surnoms — plante à monnaie, plante de l'amitié — viennent de la facilité avec laquelle on offre ses rejets.",
      "Elle a tendance à orienter toutes ses feuilles vers la lumière : un quart de tour régulier la garde symétrique.",
    ],
    characteristics: ["Feuilles rondes en bouclier", "Produit de nombreux rejets", "Compacte", "Idéale à bouturer"],
    medicinal: "Aucun usage médicinal connu, mais elle a l'avantage d'être réputée non toxique pour les animaux domestiques.",
    habitat: "Rochers ombragés et humides des forêts de montagne du Yunnan.",
  },
  {
    id: "hibiscus", name: "Hibiscus rosa-sinensis", common: "Hibiscus",
    emoji: "🌺", origin: "Asie de l'Est tropicale", regions: ["Chine", "Asie du Sud-Est"],
    coords: [{ x: 80, y: 52 }], difficulty: 2, water: 260, freq: 4, soil: "Terreau riche et drainant",
    light: "Plein soleil à lumière vive", temp: "16–30°C", personality: "royal", tropical: true,
    desc: "Un arbuste exubérant couvert de grandes fleurs colorées en trompette, emblème des régions tropicales. Chaque fleur ne dure qu'un jour ou deux, mais la plante en produit sans relâche tout l'été pour un spectacle continu.",
    fact: "L'hibiscus est la fleur nationale de la Malaisie et orne de nombreuses traditions florales du Pacifique.",
    anecdotes: [
      "Séchées, les fleurs d'hibiscus (variété sabdariffa) donnent une boisson rouge acidulée, le bissap ou karkadé.",
      "Dans certaines îles du Pacifique, porter une fleur d'hibiscus à l'oreille indique son statut amoureux.",
    ],
    characteristics: ["Grandes fleurs en trompette", "Floraison continue l'été", "Fleurs éphémères", "Très ornemental"],
    medicinal: "L'infusion de fleurs séchées (karkadé) est traditionnellement consommée pour sa richesse en antioxydants et son effet rafraîchissant ; elle est aussi réputée soutenir le confort circulatoire.",
    habitat: "Régions tropicales et subtropicales humides, en plein soleil.",
    tags: ["tropical"],
  },
  {
    id: "bonsai", name: "Bonsaï (Ficus / Érable)", common: "Bonsaï",
    emoji: "🎍", origin: "Chine et Japon", regions: ["Chine", "Japon"],
    coords: [{ x: 82, y: 40 }], difficulty: 3, water: 140, freq: 3, soil: "Substrat akadama drainant",
    light: "Lumière vive", temp: "15–25°C", personality: "royal", tags: [],
    desc: "Moins une espèce qu'un art : le bonsaï est un arbre miniaturisé par la taille des racines et des branches, cultivé pour évoquer un arbre centenaire en réduction. Il demande patience, observation et gestes réguliers, et peut se transmettre sur plusieurs générations.",
    fact: "L'art du bonsaï est né en Chine (« penjing ») avant d'être raffiné au Japon il y a plus de mille ans.",
    anecdotes: [
      "Certains bonsaïs vénérables ont plusieurs centaines d'années et passent de maître en maître comme un héritage vivant.",
      "Le mot « bonsaï » signifie littéralement « planté dans un plateau ».",
    ],
    characteristics: ["Arbre miniaturisé", "Taille et ligature régulières", "Très grande longevité", "Discipline d'observation"],
    medicinal: "Aucun usage médicinal : c'est une pratique esthétique et méditative. Les propriétés dépendent de l'essence d'arbre choisie.",
    habitat: "Cultivé en pot ; les essences utilisées proviennent de forêts tempérées ou subtropicales.",
  },
  {
    id: "eucalyptus", name: "Eucalyptus gunnii", common: "Eucalyptus",
    emoji: "🌬️", origin: "Australie", regions: ["Australie", "Tasmanie"],
    coords: [{ x: 86, y: 72 }], difficulty: 2, water: 240, freq: 5, soil: "Terreau drainant",
    light: "Plein soleil", temp: "5–28°C", personality: "rebelle", tags: [],
    desc: "Un arbre au feuillage bleuté et au parfum frais et camphré, originaire d'Australie. À croissance rapide, il est apprécié pour ses rameaux décoratifs en bouquet et son odeur tonique. Certaines variétés se cultivent en pot ou se taillent en arbuste.",
    fact: "Les feuilles d'eucalyptus constituent la quasi-totalité de l'alimentation du koala.",
    anecdotes: [
      "Plantés en zones marécageuses, les eucalyptus absorbent d'énormes quantités d'eau et ont servi à assainir des terrains.",
      "Leurs rameaux séchés gardent longtemps leur parfum et décorent volontiers les bouquets d'intérieur.",
    ],
    characteristics: ["Feuillage bleuté aromatique", "Croissance rapide", "Rameaux décoratifs", "Odeur camphrée"],
    medicinal: "L'huile essentielle et les infusions de feuilles sont traditionnellement utilisées pour dégager les voies respiratoires lors des refroidissements. L'huile essentielle ne s'utilise jamais pure ni chez les jeunes enfants.",
    habitat: "Forêts et plaines australiennes, du climat tempéré frais au subtropical.",
  },
  {
    id: "menthe", name: "Mentha", common: "Menthe",
    emoji: "☘️", origin: "Europe et Asie", regions: ["Europe", "Asie", "Afrique du Nord"],
    coords: [{ x: 54, y: 36 }], difficulty: 1, water: 300, freq: 3, soil: "Terreau frais et humide",
    light: "Soleil à mi-ombre", temp: "12–28°C", personality: "rebelle", tags: [],
    desc: "Une herbe aromatique vivace au parfum frais et envahissant, qui pousse presque sans effort. Si vigoureuse qu'elle colonise tout l'espace disponible, on la cultive souvent en pot pour la contenir. Idéale pour débuter avec les plantes comestibles.",
    fact: "La menthe se multiplie par stolons souterrains : un seul plant peut envahir tout un massif en une saison.",
    anecdotes: [
      "Cultivée en pot isolé, on évite qu'elle n'étouffe les autres herbes du jardin.",
      "Son nom vient de la nymphe Minthê de la mythologie grecque, métamorphosée en plante parfumée.",
    ],
    characteristics: ["Aromatique vivace", "Croissance envahissante", "Feuilles comestibles", "Multiplication par stolons"],
    medicinal: "En infusion, les feuilles sont traditionnellement réputées faciliter la digestion et rafraîchir l'haleine. La menthe poivrée est aussi utilisée pour son effet apaisant sur les ballonnements.",
    habitat: "Bords de cours d'eau et sols frais et humides d'Europe et d'Asie.",
  },
  {
    id: "magnolia", name: "Magnolia", common: "Branches de magnolia",
    emoji: "🪷", origin: "Asie de l'Est & Amérique", regions: ["Chine", "Japon", "États-Unis"],
    coords: [{ x: 80, y: 40 }], difficulty: 2, water: 240, freq: 6, soil: "Terre acide, riche et drainante",
    light: "Soleil à mi-ombre", temp: "5–28°C", personality: "royal", tags: [],
    desc: "Un arbre ornemental majestueux dont les grandes fleurs nacrées s'épanouissent souvent avant même l'apparition des feuilles, couvrant les branches nues d'un nuage rose et blanc. Symbole de noblesse et de dignité, c'est l'un des plus anciens arbres à fleurs du monde.",
    fact: "Le magnolia existait déjà il y a près de 100 millions d'années ; ses fleurs étaient pollinisées par des coléoptères avant l'apparition des abeilles.",
    anecdotes: [
      "Comme il est apparu avant les abeilles, ses fleurs robustes sont conçues pour résister au passage des scarabées pollinisateurs.",
      "Les boutons floraux séchés sont utilisés depuis des siècles en médecine traditionnelle chinoise.",
    ],
    characteristics: ["Grandes fleurs précoces", "Arbre ornemental", "Floraison avant le feuillage", "Espèce très ancienne"],
    medicinal: "L'écorce et les boutons (« Xin Yi Hua ») sont employés en médecine traditionnelle chinoise pour dégager le nez et soulager les congestions. Usage traditionnel uniquement.",
    habitat: "Forêts tempérées et lisières d'Asie de l'Est et du sud-est des États-Unis.",
  },
  {
    id: "prunier", name: "Prunus mume", common: "Fleurs de prunier",
    emoji: "🌼", origin: "Asie de l'Est", regions: ["Chine", "Japon", "Corée"],
    coords: [{ x: 82, y: 41 }], difficulty: 2, water: 220, freq: 6, soil: "Sol drainant et fertile",
    light: "Plein soleil", temp: "0–26°C", personality: "stoique", tags: [],
    desc: "L'abricotier du Japon, célèbre pour ses délicates fleurs roses et blanches qui éclosent en plein hiver, parfois sur la neige. Symbole de résilience et d'espoir en Asie, il annonce le retour du printemps avant toutes les autres floraisons.",
    fact: "Ses fleurs s'ouvrent dès la fin de l'hiver, bravant le froid et la neige — d'où son symbole de courage et de persévérance.",
    anecdotes: [
      "En Chine, le prunier en fleurs (méihuā) fait partie des « Trois amis de l'hiver » avec le pin et le bambou.",
      "Ses fruits servent à préparer l'umeboshi japonais et des liqueurs traditionnelles.",
    ],
    characteristics: ["Floraison hivernale", "Fleurs parfumées", "Symbole de résilience", "Fruits transformables"],
    medicinal: "Le fruit fermenté (umeboshi) est traditionnellement consommé en Asie pour soutenir la digestion et comme tonique. Usage culinaire et traditionnel.",
    habitat: "Collines et vergers tempérés d'Asie de l'Est, supportant le froid hivernal.",
  },
  {
    id: "bonsai_rouge", name: "Bonsaï (érable rouge)", common: "Bonsaï rouge",
    emoji: "🍁", origin: "Japon", regions: ["Japon", "Chine"],
    coords: [{ x: 84, y: 40 }], difficulty: 3, water: 150, freq: 3, soil: "Substrat akadama drainant",
    light: "Lumière vive sans soleil direct brûlant", temp: "10–24°C", personality: "royal", tags: [],
    desc: "Un érable du Japon miniaturisé dont le feuillage flamboie d'un rouge profond, surtout en automne. Plus exigeant qu'un bonsaï classique, il demande une humidité régulière et une lumière maîtrisée, mais offre en récompense un spectacle de couleurs incomparable.",
    fact: "La couleur rouge intense de ses feuilles provient des anthocyanes, des pigments qui protègent l'arbre de la lumière forte.",
    anecdotes: [
      "Au Japon, admirer les érables rouges en automne porte un nom : le « momijigari », la chasse aux feuilles d'automne.",
      "Un érable bonsaï peut changer de teinte au fil des saisons, du vert tendre au rouge écarlate.",
    ],
    characteristics: ["Feuillage rouge flamboyant", "Arbre miniaturisé", "Couleurs saisonnières", "Entretien exigeant"],
    medicinal: "Aucun usage médicinal : c'est un art ornemental et méditatif, apprécié pour la beauté de ses couleurs.",
    habitat: "Cultivé en pot ; l'espèce d'origine pousse dans les forêts tempérées du Japon.",
  },
  {
    id: "chrysantheme", name: "Chrysanthemum", common: "Chrysanthème",
    emoji: "🏵️", origin: "Asie de l'Est", regions: ["Chine", "Japon"],
    coords: [{ x: 81, y: 42 }], difficulty: 2, water: 220, freq: 5, soil: "Terreau riche et drainant",
    light: "Plein soleil", temp: "10–26°C", personality: "royal", tags: [],
    desc: "Une plante à floraison automnale aux fleurs denses et généreuses, déclinées dans une immense palette de couleurs. Très cultivée en Asie où elle symbolise la longévité, elle illumine les jardins quand la plupart des autres fleurs se fanent.",
    fact: "Au Japon, le chrysanthème est l'emblème impérial : le trône du pays est appelé « le Trône du Chrysanthème ».",
    anecdotes: [
      "En Chine, le thé de chrysanthème est une boisson traditionnelle rafraîchissante très répandue.",
      "Il existe des milliers de variétés, des petites marguerites aux énormes pompons.",
    ],
    characteristics: ["Floraison automnale", "Très grande variété", "Fleurs durables", "Symbole de longévité"],
    medicinal: "Le thé de fleurs de chrysanthème est traditionnellement bu en Asie pour rafraîchir, apaiser les yeux fatigués et soutenir la détente. Usage traditionnel.",
    habitat: "Cultivé dans les jardins tempérés ; originaire des prairies d'Asie de l'Est.",
  },
  {
    id: "fleur_lune", name: "Spathiphyllum", common: "Fleur de lune",
    emoji: "🤍", origin: "Amériques tropicales", regions: ["Colombie", "Venezuela", "Brésil"],
    coords: [{ x: 28, y: 56 }], difficulty: 1, water: 220, freq: 6, soil: "Terreau léger et drainant",
    light: "Lumière indirecte à faible", temp: "18–27°C", personality: "timide", tropical: true,
    desc: "Une élégante plante d'intérieur au feuillage vert brillant, couronnée de spathes d'un blanc pur qui évoquent un croissant de lune. Très tolérante à l'ombre et excellente dépolluante, elle « baisse la tête » quand elle a soif puis se redresse aussitôt arrosée — une compagne expressive et facile à comprendre.",
    fact: "Sa « fleur » blanche n'est pas une vraie fleur mais une spathe, une feuille modifiée qui protège l'épi central (le spadice).",
    anecdotes: [
      "Elle figure parmi les plantes les plus efficaces pour purifier l'air intérieur selon les études de la NASA.",
      "Quand ses feuilles s'affaissent, c'est son signal qu'elle a soif : un arrosage et elle se redresse en quelques heures.",
    ],
    characteristics: ["Spathe blanche élégante", "Tolère l'ombre", "Excellente dépolluante", "Signale visiblement la soif"],
    medicinal: "Aucun usage médicinal : la plante est toxique en cas d'ingestion (oxalates de calcium). À tenir hors de portée des enfants et animaux.",
    habitat: "Sous-bois humides et ombragés des forêts tropicales d'Amérique centrale et du Sud.",
    tags: ["tropical"],
  },
  {
    id: "cerisier", name: "Prunus serrulata", common: "Cerisier du Japon",
    emoji: "🌷", origin: "Japon", regions: ["Japon", "Chine", "Corée"],
    coords: [{ x: 83, y: 40 }], difficulty: 2, water: 240, freq: 6, soil: "Sol fertile et bien drainé",
    light: "Plein soleil", temp: "2–26°C", personality: "royal", tags: [],
    desc: "Le célèbre cerisier ornemental japonais (sakura), dont les nuées de fleurs roses au printemps offrent l'un des spectacles les plus admirés au monde. Sa floraison, aussi brève qu'éblouissante, symbolise la beauté éphémère de la vie.",
    fact: "La floraison des sakura ne dure qu'une à deux semaines : sa brièveté en a fait, au Japon, le symbole de l'impermanence des choses.",
    anecdotes: [
      "Le « hanami », la contemplation des cerisiers en fleurs, est une tradition japonaise vieille de plus de mille ans.",
      "Les prévisions de floraison des sakura sont annoncées chaque année à la télévision japonaise, région par région.",
    ],
    characteristics: ["Floraison printanière spectaculaire", "Fleurs roses en nuage", "Beauté éphémère", "Arbre ornemental"],
    medicinal: "Les fleurs et feuilles salées sont utilisées dans la cuisine japonaise traditionnelle ; pas d'usage médicinal majeur, surtout une valeur culturelle et esthétique.",
    habitat: "Forêts et parcs tempérés du Japon et d'Asie de l'Est.",
  },
];

/* ------------------------------- Helpers ---------------------------------- */
const urgency = (last, freq) => Math.min(1, last / freq);
const urgencyColor = (u) => (u >= 1 ? C.clay : u >= 0.7 ? C.sun : C.leaf);
const byId = (id) => PLANTS.find((p) => p.id === id);

const DAY = 86400000;
/* Jours entiers écoulés depuis un timestamp (basé sur le temps réel). */
const daysSince = (ts) => Math.max(0, Math.floor((Date.now() - ts) / DAY));
/* Clé du jour (AAAA-MM-JJ) pour calculer les séries d'entretien. */
const dayKey = (ts = Date.now()) => new Date(ts).toISOString().slice(0, 10);

/* Persistance locale (fonctionne dans le vrai projet ; sans effet en aperçu). */
const STORE_KEY = "greenpath_state_v1";
function loadState() {
  try {
    const raw = typeof localStorage !== "undefined" && localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
function saveState(state) {
  try {
    if (typeof localStorage !== "undefined") localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch { /* indisponible (aperçu) */ }
}

/* Début du jour (minuit) pour un timestamp. */
const startOfDay = (ts) => { const d = new Date(ts); d.setHours(0, 0, 0, 0); return d.getTime(); };

/* Jour d'échéance d'arrosage d'une plante (timestamp minuit).
   = dernier arrosage + fréquence, décalé si un report d'un jour est actif. */
function dueDayTs(inst, sp) {
  const base = startOfDay(inst.lastWatered) + sp.freq * DAY;
  const defer = inst.deferDay === dayKey(base) ? DAY : 0; // report valable pour cette échéance
  return base + defer;
}
/* Une plante est "en retard" si aujourd'hui dépasse son jour d'échéance. */
function isOverdue(inst, sp) {
  if (inst.raining) return false; // la pluie reporte naturellement
  return startOfDay(Date.now()) > dueDayTs(inst, sp);
}
/* Y a-t-il au moins une plante en retard aujourd'hui ? */
function anyOverdue(garden) {
  return garden.some((inst) => isOverdue(inst, byId(inst.speciesId)));
}

/* Prochaines dates d'arrosage d'une plante (clés AAAA-MM-JJ), projetées sur N jours.
   Basé sur le dernier arrosage réel + la fréquence de l'espèce. */
function wateringDays(inst, sp, horizon = 62) {
  const out = [];
  const today0 = startOfDay(Date.now());
  const horizonEnd = today0 + horizon * DAY;
  let next = startOfDay(inst.lastWatered) + sp.freq * DAY;
  // si la plante est déjà en retard, le prochain arrosage est aujourd'hui
  if (next < today0) next = today0;
  while (next <= horizonEnd) {
    out.push(dayKey(next));
    next += sp.freq * DAY;
  }
  return out;
}

/* Météo simulée mais stable : ensemble des jours de pluie (clés AAAA-MM-JJ).
   Déterministe via une graine basée sur la date — pas de scintillement. */
function isRainyDay(ts) {
  const d = new Date(ts);
  const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const r = seeded(seed)();
  return r > 0.72; // ~28% des jours pluvieux
}

/* Température simulée du jour (°C), stable et saisonnière. */
function dayTemp(ts) {
  const d = new Date(ts);
  const seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  // base saisonnière : ~5°C en hiver, ~25°C en été (hémisphère nord)
  const doy = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
  const seasonal = 15 - 12 * Math.cos((doy / 365) * 2 * Math.PI);
  const variation = (seeded(seed + 7)() - 0.5) * 10; // ±5°C
  const rainCool = isRainyDay(ts) ? -4 : 0; // un peu plus frais s'il pleut
  return Math.round(seasonal + variation + rainCool);
}
/* Jour ensoleillé : pas de pluie ET plus de 20°C. */
const isSunnyDay = (ts) => !isRainyDay(ts) && dayTemp(ts) > 20;

/* Coordonnées [longitude, latitude] de chaque région pour le globe. */
const GEO = {
  "Mexique": [-102, 23], "Mexique central": [-100, 21], "Panama": [-80, 9],
  "Costa Rica": [-84, 10], "États-Unis": [-98, 39], "Amérique du Sud": [-58, -10],
  "Brésil": [-51, -10], "Bolivie": [-64, -17], "Colombie": [-73, 4], "Venezuela": [-66, 7],
  "France": [2, 47], "Espagne": [-4, 40], "Italie": [12, 43], "Europe": [10, 50],
  "Afrique": [20, 2], "Afrique du Nord": [10, 28], "Nigéria": [8, 9], "Congo": [22, -1],
  "Oman": [56, 21], "Yémen": [48, 15], "Iran": [53, 32],
  "Inde": [79, 22], "Chine": [104, 35], "Chine (Yunnan)": [101, 25], "Taïwan": [121, 24],
  "Japon": [138, 37], "Corée": [127, 37], "Asie": [100, 45], "Asie du Sud-Est": [108, 5],
  "Malaisie": [102, 4], "Indonésie": [113, -2], "Vietnam": [106, 16],
  "Philippines": [122, 13], "Polynésie": [-150, -17], "Îles Salomon": [160, -9],
  "Australie": [134, -25], "Tasmanie": [147, -42],
};
const regionLatLon = (name) => GEO[name] || null;

/* Illustrations SVG sur-mesure pour certaines plantes (sinon emoji). */
const PLANT_SVG = {
  // Monstera : grande feuille fenestrée (trous + découpes).
  monstera: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Monstera">
      {/* pétiole */}
      <path d="M30 62 C 31 52, 32 46, 32 42" stroke="#3f6b3a" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      {/* ombre de la feuille */}
      <path d="M34 8 C 55 14, 59 38, 41 55 C 37 58, 29 58, 25 55 C 9 39, 13 15, 34 8 Z"
        fill="#23491f" transform="translate(1.5 2)" opacity="0.5" />
      {/* feuille principale */}
      <path d="M32 7 C 53 13, 57 37, 40 54 C 36 57, 28 57, 24 54 C 7 37, 11 13, 32 7 Z"
        fill="#3f8447" stroke="#2c5e34" strokeWidth="1.2" strokeLinejoin="round" />
      {/* reflet supérieur */}
      <path d="M32 9 C 46 13, 51 28, 44 42 C 40 33, 34 24, 30 13 C 30 11, 31 10, 32 9 Z"
        fill="#5aa85f" opacity="0.55" />
      {/* nervure centrale + latérales */}
      <path d="M32 12 L32 50" stroke="#274f2c" strokeWidth="1.4" />
      <g stroke="#274f2c" strokeWidth="1" opacity="0.8" fill="none">
        <path d="M32 20 L20 18 M32 20 L44 18" />
        <path d="M32 30 L18 30 M32 30 L46 30" />
        <path d="M32 40 L21 43 M32 40 L43 43" />
      </g>
      {/* découpes latérales (entre les nervures) */}
      <g fill="#0f1611">
        <path d="M12 24 q 8 1 12 6 q -8 2 -13 0 Z" opacity="0.9" />
        <path d="M52 24 q -8 1 -12 6 q 8 2 13 0 Z" opacity="0.9" />
        <path d="M15 36 q 8 0 12 4 q -8 3 -13 1 Z" opacity="0.9" />
        <path d="M49 36 q -8 0 -12 4 q 8 3 13 1 Z" opacity="0.9" />
      </g>
      {/* fenestrations (trous typiques) */}
      <g fill="#0f1611" opacity="0.85">
        <ellipse cx="26" cy="24" rx="2.2" ry="3.4" /><ellipse cx="38" cy="24" rx="2.2" ry="3.4" />
        <ellipse cx="27" cy="36" rx="2" ry="3" /><ellipse cx="37" cy="36" rx="2" ry="3" />
      </g>
    </svg>
  ),
  // Cactus : silhouette classique en pot.
  cactus: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Cactus">
      {/* pot */}
      <path d="M44 50 L20 50 L22 61 L42 61 Z" fill="#b06a3a" />
      <path d="M44 50 L20 50 L21.4 54 L42.6 54 Z" fill="#9a572e" />
      <rect x="17" y="46" width="30" height="6" rx="2" fill="#cf7f47" />
      {/* corps + bras : base, ombre à droite, reflet à gauche */}
      <g>
        <rect x="27" y="10" width="10" height="40" rx="5" fill="#4f9a52" />
        <rect x="33" y="10" width="4" height="40" rx="2" fill="#3a7a42" opacity="0.6" />
        <rect x="27.5" y="11" width="2" height="38" rx="1" fill="#76c07a" opacity="0.7" />
        <path d="M27 30 q -10 0 -11 -10 q 0 -5 4 -5 q 4 0 4 6 l 0 9" fill="#4f9a52" />
        <path d="M37 26 q 10 0 11 -9 q 0 -5 -4 -5 q -4 0 -4 6 l 0 8" fill="#4f9a52" />
        <path d="M37 26 q 10 0 11 -9 q 0 -2 -1 -3" fill="#3a7a42" opacity="0.5" />
      </g>
      {/* côtes (lignes verticales) */}
      <g stroke="#2f6e38" strokeWidth="0.7" opacity="0.5">
        <line x1="30" y1="13" x2="30" y2="47" /><line x1="34" y1="13" x2="34" y2="47" />
      </g>
      {/* aréoles / épines */}
      <g stroke="#dff2d8" strokeWidth="0.8" opacity="0.7">
        {[16,24,32,40].map((y,i)=>(<g key={i}><line x1="30" y1={y} x2="28.5" y2={y-1.5} /><line x1="34" y1={y} x2="35.5" y2={y-1.5} /></g>))}
      </g>
      {/* fleur */}
      <circle cx="32" cy="11" r="3" fill="#ff8aa0" stroke="#e0607a" strokeWidth="0.5" />
      <circle cx="32" cy="11" r="1.2" fill="#ffd36b" />
    </svg>
  ),
  // Plante serpent (sansevieria) : feuilles dressées rigides en pot.
  snake: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Langue de belle-mère">
      {/* pot */}
      <path d="M24 50 L40 50 L38 61 L26 61 Z" fill="#c07a45" />
      <rect x="22" y="46" width="20" height="6" rx="2" fill="#d98f57" />
      {/* 3 feuilles épée pleines, dressées */}
      {[
        { x: 32, w: 7,  topY: 8,  rot: 0 },
        { x: 26, w: 6,  topY: 14, rot: -10 },
        { x: 38, w: 6,  topY: 14, rot: 10 },
      ].map((l, i) => (
        <g key={i} transform={`rotate(${l.rot} 32 50)`}>
          {/* liseré jaune (feuille un peu plus large dessous) */}
          <path d={`M${l.x} 50
                    C ${l.x - l.w - 1.5} 38, ${l.x - l.w + 1} 22, ${l.x} ${l.topY - 2}
                    C ${l.x + l.w - 1} 22, ${l.x + l.w + 1.5} 38, ${l.x} 50 Z`}
            fill="#dcc24a" />
          {/* corps vert */}
          <path d={`M${l.x} 50
                    C ${l.x - l.w + 0.6} 38, ${l.x - l.w + 2.4} 23, ${l.x} ${l.topY}
                    C ${l.x + l.w - 0.6} 23, ${l.x + l.w - 2.4} 38, ${l.x} 50 Z`}
            fill="#4f9a52" stroke="#2f6336" strokeWidth="0.8" />
          {/* chevrons clairs caractéristiques */}
          <g stroke="#9bd08f" strokeWidth="1" opacity="0.55" fill="none">
            <path d={`M${l.x - 2.4} 43 L ${l.x} 41 L ${l.x + 2.4} 43`} />
            <path d={`M${l.x - 2.1} 35 L ${l.x} 33 L ${l.x + 2.1} 35`} />
            <path d={`M${l.x - 1.7} 27 L ${l.x} 25.5 L ${l.x + 1.7} 27`} />
          </g>
        </g>
      ))}
    </svg>
  ),
  // Aloe vera : rosette de feuilles charnues dentelées.
  aloe: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Aloe vera">
      {/* pot */}
      <path d="M22 47 L42 47 L40 60 L24 60 Z" fill="#b06a3a" />
      <path d="M22 47 L42 47 L41.4 51 L22.6 51 Z" fill="#9a572e" />
      <rect x="20" y="43" width="24" height="6" rx="2" fill="#cf7f47" />
      {/* feuilles charnues étagées : ombre + base + reflet */}
      {[-34,-18,0,18,34].map((rot,i)=>{
        const front = Math.abs(rot) < 20;
        return (
          <g key={i} transform={`rotate(${rot} 32 47)`}>
            <path d="M32 47 C 27.5 31, 28.5 14, 32 6 C 35.5 14, 36.5 31, 32 47 Z"
              fill="#3f7a48" />
            <path d="M32 45 C 29 31, 30 16, 32 9 C 33.4 16, 33.6 30, 32 45 Z"
              fill={front ? "#5a9e63" : "#4f8e57"} />
            <path d="M32 42 C 31 30, 31.4 18, 32 12" stroke="#a9d8a0" strokeWidth="0.9" opacity="0.5" fill="none" />
          </g>
        );
      })}
    </svg>
  ),
  // Fougère de Boston : frondes arquées retombantes (nephrolepis).
  fern: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Fougère de Boston">
      {/* pot suspendu suggéré par la base */}
      {/* frondes : arquées, partant du centre-bas et retombant en éventail */}
      {[
        { dir: 0,  bend: 0,   up: true },
        { dir: -1, bend: -22, up: true },
        { dir: 1,  bend: 22,  up: true },
        { dir: -1, bend: -44, up: false },
        { dir: 1,  bend: 44,  up: false },
        { dir: -1, bend: -66, up: false },
        { dir: 1,  bend: 66,  up: false },
      ].map((fr, i) => {
        const tip = fr.up ? -2 : 18;     // hauteur de la pointe
        const reach = fr.up ? 4 : 30;    // extension horizontale
        const len = fr.up ? 11 : 9;      // nb de folioles
        // rachis arqué : du point bas (32,54) vers la pointe
        const ex = 32 + fr.dir * reach;
        const ey = tip;
        const cx1 = 32 + fr.dir * (reach * 0.3);
        const cy1 = fr.up ? 26 : 34;
        return (
          <g key={i}>
            <path d={`M32 54 Q ${cx1} ${cy1} ${ex} ${ey}`} stroke="#4d8a52" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            {Array.from({ length: len }).map((_, j) => {
              const t = (j + 1) / (len + 1);
              // point sur la courbe quadratique
              const px = (1 - t) * (1 - t) * 32 + 2 * (1 - t) * t * cx1 + t * t * ex;
              const py = (1 - t) * (1 - t) * 54 + 2 * (1 - t) * t * cy1 + t * t * ey;
              const plen = 5.5 * (1 - t * 0.5);
              const perp = fr.up ? 0 : fr.dir; // inclinaison des folioles
              return (
                <g key={j}>
                  <path d={`M${px} ${py} q ${-3 - perp} -2 ${-plen} -1`} stroke="#62b264" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d={`M${px} ${py} q ${3 - perp} -2 ${plen} -1`} stroke="#62b264" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  ),
  // Lavande : tiges fines surmontées d'épis violets.
  lavande: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Lavande">
      {[[24,-13],[32,0],[40,13]].map(([x,rot],i)=>(
        <g key={i} transform={`rotate(${rot} 32 60)`}>
          <path d={`M${x} 60 L ${x} 28`} stroke="#5a8a52" strokeWidth="2" strokeLinecap="round" />
          {/* épi : petites fleurs étagées avec ombre et reflet */}
          {Array.from({length:7}).map((_,j)=>{
            const cy=8+j*3.2, rx=2.4+ (j*0.35);
            return (
              <g key={j}>
                <ellipse cx={x+1} cy={cy+0.8} rx={rx} ry="2.4" fill="#6e58a8" opacity="0.6" />
                <ellipse cx={x} cy={cy} rx={rx} ry="2.4" fill="#9b7fd4" />
                <ellipse cx={x-0.8} cy={cy-0.6} rx={rx*0.5} ry="1.2" fill="#c9b4ee" opacity="0.8" />
              </g>
            );
          })}
        </g>
      ))}
      {/* feuilles fines à la base */}
      <path d="M32 60 q -9 -5 -11 -14" stroke="#5a8a52" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M32 60 q 9 -5 11 -14" stroke="#5a8a52" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M32 60 q -3 -8 -3 -16" stroke="#5a8a52" strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </svg>
  ),
  // Tournesol : grande fleur jaune à cœur sombre.
  tournesol: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Tournesol">
      {/* tige + feuilles */}
      <path d="M32 62 L32 34" stroke="#4d8a45" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M32 50 C 23 49, 19 44, 18 38 C 25 38, 30 42, 32 50 Z" fill="#5fa852" stroke="#3f7a3f" strokeWidth="0.5" />
      <path d="M32 45 C 41 44, 45 39, 46 33 C 39 33, 34 37, 32 45 Z" fill="#6fb85f" stroke="#3f7a3f" strokeWidth="0.5" />
      {/* rangée arrière de pétales (décalée, plus sombre) */}
      {Array.from({length:12}).map((_,i)=>{
        const a=(i/12)*Math.PI*2 + Math.PI/12; return (
          <ellipse key={`b${i}`} cx={30+Math.cos(a)*14} cy={24+Math.sin(a)*14} rx="6" ry="3" fill="#d99a2a"
            transform={`rotate(${a*180/Math.PI} ${30+Math.cos(a)*14} ${24+Math.sin(a)*14})`} />
        );
      })}
      {/* rangée avant */}
      {Array.from({length:12}).map((_,i)=>{
        const a=(i/12)*Math.PI*2; return (
          <ellipse key={`f${i}`} cx={30+Math.cos(a)*13} cy={24+Math.sin(a)*13} rx="6.5" ry="3.2" fill="#f4c63e"
            stroke="#e0ad2c" strokeWidth="0.5" transform={`rotate(${a*180/Math.PI} ${30+Math.cos(a)*13} ${24+Math.sin(a)*13})`} />
        );
      })}
      {/* cœur avec grain */}
      <circle cx="30" cy="24" r="8.5" fill="#7a4a1a" />
      <circle cx="30" cy="24" r="8.5" fill="none" stroke="#5a3410" strokeWidth="1" />
      <g fill="#5a3410" opacity="0.6">
        {[-4,0,4].map((dx)=>[-4,0,4].map((dy)=>(
          Math.hypot(dx,dy)<7 ? <circle key={`${dx}-${dy}`} cx={30+dx} cy={24+dy} r="0.9" /> : null
        )))}
      </g>
    </svg>
  ),
  // Hibiscus : fleur à 5 pétales avec pistil saillant.
  hibiscus: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Hibiscus">
      {/* tige + feuille */}
      <path d="M32 62 L32 40" stroke="#4d8a45" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M32 50 C 41 49, 45 44, 46 38 C 39 38, 34 42, 32 50 Z" fill="#5fa852" stroke="#3f7a3f" strokeWidth="0.5" />
      {/* 5 pétales : ombre + base + nervures + gorge */}
      {Array.from({length:5}).map((_,i)=>{
        const a=(i/5)*Math.PI*2 - Math.PI/2;
        const px=31+Math.cos(a)*11, py=26+Math.sin(a)*11;
        const rotDeg=a*180/Math.PI+90;
        return (
          <g key={i}>
            <ellipse cx={px+0.8} cy={py+0.8} rx="9" ry="7" fill="#d6485f" transform={`rotate(${rotDeg} ${px+0.8} ${py+0.8})`} />
            <ellipse cx={px} cy={py} rx="9" ry="7" fill="#ff6b8a" transform={`rotate(${rotDeg} ${px} ${py})`} />
            {/* nervures */}
            <g stroke="#e0506e" strokeWidth="0.6" opacity="0.6">
              <path d={`M31 26 L ${px} ${py}`} />
            </g>
          </g>
        );
      })}
      {/* gorge plus foncée + cœur jaune */}
      <circle cx="31" cy="26" r="6" fill="#d23b78" opacity="0.55" />
      <circle cx="31" cy="26" r="4" fill="#ffd36b" />
      {/* pistil saillant */}
      <path d="M31 26 L 40 13" stroke="#e0506e" strokeWidth="1.6" strokeLinecap="round" />
      {[[40,13],[38.5,15],[41.5,15]].map(([x,y],i)=>(
        <circle key={i} cx={x} cy={y} r="1.6" fill="#ffd36b" stroke="#e0a53a" strokeWidth="0.4" />
      ))}
    </svg>
  ),
  // Jasmin : petites fleurs blanches étoilées sur rameau.
  jasmin: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Jasmin">
      {/* rameau + ramilles */}
      <path d="M32 62 C 30 46, 34 32, 32 14" stroke="#557f4d" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M31 40 C 25 39, 21 36, 19 31 M33 32 C 39 31, 43 33, 46 38 M32 22 C 28 19, 26 16, 25 12"
        stroke="#557f4d" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {/* petites feuilles */}
      {[[22,44,-30],[42,36,30],[27,26,-20]].map(([x,y,r],i)=>(
        <path key={`l${i}`} transform={`rotate(${r} ${x} ${y})`}
          d={`M${x} ${y} q 5 -3 9 0 q -5 4 -9 1 Z`} fill="#5fa852" stroke="#3f7a3f" strokeWidth="0.4" />
      ))}
      {/* fleurs : ombre + 5 pétales + cœur, et un bouton */}
      {[[19,30],[46,38],[25,12],[40,18],[33,40]].map(([cx,cy],i)=>(
        <g key={i}>
          {Array.from({length:5}).map((_,j)=>{
            const a=(j/5)*Math.PI*2 - Math.PI/2;
            const ex=cx+Math.cos(a)*4, ey=cy+Math.sin(a)*4;
            return (
              <g key={j}>
                <ellipse cx={ex+0.5} cy={ey+0.6} rx="3" ry="2.1" fill="#dcd3bf" transform={`rotate(${a*180/Math.PI+90} ${ex} ${ey})`} />
                <ellipse cx={ex} cy={ey} rx="3" ry="2.1" fill="#fffdf6" transform={`rotate(${a*180/Math.PI+90} ${ex} ${ey})`} />
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r="2" fill="#f0d878" />
          <circle cx={cx} cy={cy} r="0.9" fill="#e0b840" />
        </g>
      ))}
      {/* bouton rose fermé */}
      <ellipse cx="29" cy="20" rx="2" ry="3" fill="#f3c4cf" stroke="#e0a7b6" strokeWidth="0.4" transform="rotate(20 29 20)" />
    </svg>
  ),
  // Bambou : cannes segmentées avec feuilles.
  bambou: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Bambou">
      {[26,38].map((x,i)=>(
        <g key={i}>
          {/* canne : corps + ombre latérale + reflet */}
          <rect x={x-3.5} y="8" width="7" height="52" rx="3.5" fill="#4f9a52" />
          <rect x={x+0.5} y="8" width="3" height="52" rx="1.5" fill="#3f7a3f" opacity="0.6" />
          <rect x={x-3} y="8" width="1.6" height="52" rx="0.8" fill="#8fce82" opacity="0.7" />
          {/* nœuds */}
          {[20,32,44].map((y,j)=>(
            <g key={j}>
              <rect x={x-3.5} y={y-1.2} width="7" height="2.4" rx="1.2" fill="#356b39" />
              <rect x={x-3.5} y={y-1.6} width="7" height="1" rx="0.5" fill="#9bd08f" opacity="0.6" />
            </g>
          ))}
        </g>
      ))}
      {/* feuilles lancéolées (ombre + base + nervure) */}
      {[[26,15,-42],[40,21,40],[24,33,-36],[42,39,34],[30,11,-12]].map(([x,y,rot],i)=>(
        <g key={i} transform={`rotate(${rot} ${x} ${y})`}>
          <path d={`M${x} ${y} q 13 -3 19 1 q -13 5 -19 2 Z`} fill="#3f7a3f" transform="translate(0.6 0.8)" opacity="0.5" />
          <path d={`M${x} ${y} q 13 -3 19 1 q -13 5 -19 2 Z`} fill="#62b264" stroke="#3f7a3f" strokeWidth="0.4" />
          <path d={`M${x} ${y+1.5} q 9 -2 16 0`} stroke="#2f6e36" strokeWidth="0.5" fill="none" opacity="0.6" />
        </g>
      ))}
    </svg>
  ),
  // Ficus / arbre touffu en pot.
  ficus: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Ficus">
      {/* pot */}
      <path d="M44 52 L20 52 L22 61 L42 61 Z" fill="#b06a3a" />
      <path d="M44 52 L20 52 L21.4 56 L42.6 56 Z" fill="#9a572e" />
      <rect x="18" y="48" width="28" height="5" rx="2" fill="#cf7f47" />
      {/* tronc */}
      <path d="M31 50 L31 28 M33 50 L33 28" stroke="#6b4a2e" strokeWidth="2" />
      <rect x="30" y="26" width="4" height="24" fill="#6b4a2e" />
      {/* houppier : masses sombres dessous, claires dessus */}
      <g>
        <ellipse cx="22" cy="25" rx="12" ry="11" fill="#3a7a42" />
        <ellipse cx="42" cy="23" rx="13" ry="12" fill="#3a7a42" />
        <ellipse cx="32" cy="17" rx="13" ry="12" fill="#3a7a42" />
        <ellipse cx="32" cy="29" rx="15" ry="10" fill="#3a7a42" />
        {/* reflets clairs */}
        <ellipse cx="20" cy="21" rx="7" ry="6" fill="#5fa55e" opacity="0.8" />
        <ellipse cx="40" cy="19" rx="8" ry="6.5" fill="#5fa55e" opacity="0.8" />
        <ellipse cx="30" cy="14" rx="8" ry="6.5" fill="#6fb368" opacity="0.8" />
      </g>
    </svg>
  ),
  // Pothos : feuilles en cœur retombantes.
  pothos: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Pothos">
      {/* lianes retombantes */}
      <path d="M30 14 C 24 30, 20 44, 18 58" stroke="#557f4d" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M34 14 C 40 30, 44 46, 46 60" stroke="#557f4d" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {/* feuilles en cœur : ombre + base + reflet + nervure */}
      {[[20,52,-22],[44,54,22],[22,40,-16],[42,38,16],[31,24,-4]].map(([cx,cy,rot],i)=>(
        <g key={i} transform={`rotate(${rot} ${cx} ${cy})`}>
          <path d={`M${cx} ${cy-8} C ${cx+8} ${cy-6}, ${cx+7.5} ${cy+5}, ${cx} ${cy+8} C ${cx-7.5} ${cy+5}, ${cx-8} ${cy-6}, ${cx} ${cy-8} Z`}
            fill="#356b39" transform="translate(0.6 0.8)" opacity="0.5" />
          <path d={`M${cx} ${cy-8} C ${cx+8} ${cy-6}, ${cx+7.5} ${cy+5}, ${cx} ${cy+8} C ${cx-7.5} ${cy+5}, ${cx-8} ${cy-6}, ${cx} ${cy-8} Z`}
            fill={i%2?"#5fa55e":"#52985a"} stroke="#3f7a3f" strokeWidth="0.6" />
          <path d={`M${cx} ${cy-6} L ${cx} ${cy+6}`} stroke="#2f6e36" strokeWidth="0.6" opacity="0.6" />
          <path d={`M${cx-3} ${cy-4} q 3 1 3 4`} stroke="#9bd08f" strokeWidth="0.7" fill="none" opacity="0.5" />
        </g>
      ))}
    </svg>
  ),
  // Calathea : feuille ovale à motifs.
  calathea: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Calathea">
      {/* pétiole */}
      <path d="M32 60 L32 46" stroke="#3f6b3a" strokeWidth="2.6" strokeLinecap="round" />
      {/* ombre portée */}
      <path d="M32 7 C 49 17, 49 41, 32 53 C 15 41, 15 17, 32 7 Z" fill="#23491f" transform="translate(1.2 1.6)" opacity="0.5" />
      {/* feuille */}
      <path d="M32 6 C 48 16, 48 40, 32 52 C 16 40, 16 16, 32 6 Z" fill="#3f7a45" stroke="#2c5e34" strokeWidth="1.1" />
      {/* moitié claire (haut) */}
      <path d="M32 8 C 45 17, 45 30, 38 42 C 35 32, 33 20, 32 10 Z" fill="#5fa55e" opacity="0.55" />
      {/* nervure centrale */}
      <path d="M32 10 L32 50" stroke="#dff0d0" strokeWidth="1.2" opacity="0.7" />
      {/* motifs feather (chevrons clairs le long de la nervure) */}
      <g stroke="#bfe8a0" strokeWidth="1.2" opacity="0.6" fill="none">
        {[16,24,32,40].map((y,i)=>(<g key={i}>
          <path d={`M32 ${y} L ${32-8} ${y-3}`} /><path d={`M32 ${y} L ${32+8} ${y-3}`} />
        </g>))}
      </g>
      {/* bord pourpre suggéré */}
      <path d="M32 6 C 16 16, 16 40, 32 52" stroke="#7a4060" strokeWidth="0.8" fill="none" opacity="0.4" />
      <path d="M32 6 C 48 16, 48 40, 32 52" stroke="#7a4060" strokeWidth="0.8" fill="none" opacity="0.4" />
    </svg>
  ),
  // Pilea : feuilles rondes sur fines tiges (plante à monnaie).
  pilea: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Pilea">
      {/* pot */}
      <path d="M40 50 L20 50 L22 61 L38 61 Z" fill="#b06a3a" />
      <path d="M40 50 L20 50 L21.4 54 L38.6 54 Z" fill="#9a572e" />
      <rect x="18" y="46" width="24" height="5" rx="2" fill="#cf7f47" />
      {/* feuilles rondes (pétiole central typique) avec ombre + reflet */}
      {[[32,11],[20,19],[44,19],[24,33],[40,33],[32,26]].map(([cx,cy],i)=>(
        <g key={i}>
          <path d={`M31 48 Q ${cx} ${(cy+48)/2} ${cx} ${cy}`} stroke="#557f4d" strokeWidth="1.3" fill="none" />
          <circle cx={cx+0.5} cy={cy+0.6} r="6.6" fill="#356b39" opacity="0.5" />
          <circle cx={cx} cy={cy} r="6.6" fill={i%2?"#5fa55e":"#52985a"} stroke="#3f7a3f" strokeWidth="0.6" />
          <circle cx={cx-1.6} cy={cy-1.6} r="2.2" fill="#9bd08f" opacity="0.6" />
          <circle cx={cx} cy={cy} r="1.4" fill="#dff0d0" />
        </g>
      ))}
    </svg>
  ),
  // Menthe : tige avec paires de feuilles dentelées.
  menthe: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Menthe">
      <path d="M32 62 L32 8" stroke="#4d8a45" strokeWidth="2.2" strokeLinecap="round" />
      {[18,30,42].map((y,i)=>{
        const sc=1+(i*0.14);
        const leaf=(dir)=>{
          const ex=32+dir*13*sc;
          return (
            <g>
              <path d={`M32 ${y} C ${32+dir*12*sc} ${y-7}, ${32+dir*13*sc} ${y+3}, 32 ${y+6} C ${32-dir*2} ${y+2}, ${32+dir*2} ${y-2}, 32 ${y} Z`}
                fill="#356b39" transform="translate(0.5 0.7)" opacity="0.45" />
              <path d={`M32 ${y} C ${32+dir*12*sc} ${y-7}, ${32+dir*13*sc} ${y+3}, 32 ${y+6} C ${32-dir*2} ${y+2}, ${32+dir*2} ${y-2}, 32 ${y} Z`}
                fill={dir>0?"#62b35c":"#56a052"} stroke="#3f7a3f" strokeWidth="0.7" />
              {/* nervures */}
              <path d={`M32 ${y+1} q ${dir*7*sc} -1 ${dir*11*sc} 1`} stroke="#2f6e36" strokeWidth="0.5" fill="none" opacity="0.6" />
            </g>
          );
        };
        return (<g key={i}>{leaf(1)}{leaf(-1)}</g>);
      })}
      {/* petite pousse au sommet */}
      <ellipse cx="32" cy="9" rx="2.4" ry="3.4" fill="#6fb85f" stroke="#3f7a3f" strokeWidth="0.5" />
    </svg>
  ),
  // Arbre en fleurs (cerisier).
  cerisier: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Cerisier">
      {/* tronc + branches */}
      <path d="M32 61 C 30 48, 34 40, 32 30" stroke="#4a2e22" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M32 38 q -10 -4 -15 -11 M32 33 q 11 -4 15 -12 M32 44 q -7 -2 -11 -7" stroke="#4a2e22" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* grappes de fleurs : ombre douce derrière */}
      {[[17,18],[47,15],[32,11],[23,27],[43,28],[33,21]].map(([cx,cy],i)=>(
        <circle key={`s${i}`} cx={cx} cy={cy+1} r="6.5" fill="#e89ab8" opacity="0.35" />
      ))}
      {/* fleurs à 5 pétales + cœur */}
      {[[17,18],[47,15],[32,11],[23,27],[43,28],[33,21]].map(([cx,cy],i)=>(
        <g key={i}>
          {Array.from({length:5}).map((_,j)=>{
            const a=(j/5)*Math.PI*2 - Math.PI/2;
            const ex=cx+Math.cos(a)*3.6, ey=cy+Math.sin(a)*3.6;
            return (
              <g key={j}>
                <ellipse cx={ex} cy={ey} rx="3.2" ry="2.4" fill="#fbd6e4" transform={`rotate(${a*180/Math.PI+90} ${ex} ${ey})`} />
                <ellipse cx={ex} cy={ey-0.4} rx="1.6" ry="1.1" fill="#fff0f6" transform={`rotate(${a*180/Math.PI+90} ${ex} ${ey})`} opacity="0.8" />
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r="1.6" fill="#e0608e" />
        </g>
      ))}
    </svg>
  ),
  // Branche de prunier (fleurs blanc-rosé sur rameau sombre).
  prunier: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Prunier">
      {/* rameau diagonal sombre */}
      <path d="M12 57 C 23 45, 31 31, 50 11" stroke="#3a241c" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      <path d="M31 31 q 8 -2 13 -8 M23 43 q -6 -4 -9 -10 M40 19 q 5 0 9 -4" stroke="#3a241c" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {[[50,11],[41,20],[30,31],[21,43],[45,28],[34,25]].map(([cx,cy],i)=>(
        <circle key={`s${i}`} cx={cx} cy={cy+1} r="6" fill="#e8b8cc" opacity="0.3" />
      ))}
      {[[50,11],[41,20],[30,31],[21,43],[45,28],[34,25]].map(([cx,cy],i)=>(
        <g key={i}>
          {Array.from({length:5}).map((_,j)=>{
            const a=(j/5)*Math.PI*2 - Math.PI/2;
            const ex=cx+Math.cos(a)*3.2, ey=cy+Math.sin(a)*3.2;
            return (
              <g key={j}>
                <ellipse cx={ex} cy={ey} rx="2.9" ry="2.1" fill="#fdeef4" transform={`rotate(${a*180/Math.PI+90} ${ex} ${ey})`} />
                <ellipse cx={ex} cy={ey-0.3} rx="1.4" ry="1" fill="#ffffff" transform={`rotate(${a*180/Math.PI+90} ${ex} ${ey})`} opacity="0.7" />
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r="1.5" fill="#d98ab0" />
        </g>
      ))}
    </svg>
  ),
  // Magnolia : grande fleur en coupe.
  magnolia: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Magnolia">
      <path d="M32 61 L32 40" stroke="#5a3a2a" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M32 48 C 40 47, 44 43, 45 38 C 39 38, 35 41, 32 48 Z" fill="#5fa852" stroke="#3f7a3f" strokeWidth="0.5" />
      {/* pétales arrière (ombrés) */}
      {Array.from({length:6}).map((_,i)=>{
        const a=(i/6)*Math.PI*2 - Math.PI/2;
        const px=32+Math.cos(a)*9, py=25+Math.sin(a)*9;
        return (
          <g key={i}>
            <ellipse cx={px+0.6} cy={py+0.8} rx="6.5" ry="10" fill="#dcbcce" transform={`rotate(${a*180/Math.PI+90} ${px} ${py})`} />
            <ellipse cx={px} cy={py} rx="6.5" ry="10" fill="#f3dce6" transform={`rotate(${a*180/Math.PI+90} ${px} ${py})`} />
          </g>
        );
      })}
      {/* pétales avant (clairs) */}
      {Array.from({length:3}).map((_,i)=>{
        const a=(i/3)*Math.PI*2 - Math.PI/2;
        const px=32+Math.cos(a)*5, py=23+Math.sin(a)*5;
        return (
          <g key={i}>
            <ellipse cx={px} cy={py} rx="5" ry="8.5" fill="#fdf2f7" stroke="#e8cede" strokeWidth="0.5" transform={`rotate(${a*180/Math.PI+90} ${px} ${py})`} />
            <ellipse cx={px} cy={py-1} rx="2.2" ry="4" fill="#ffffff" transform={`rotate(${a*180/Math.PI+90} ${px} ${py})`} opacity="0.7" />
          </g>
        );
      })}
      <circle cx="32" cy="23" r="3.2" fill="#e0a23a" />
      <circle cx="32" cy="23" r="1.4" fill="#fcd980" />
    </svg>
  ),
  // Chrysanthème : fleur dense à nombreux pétales.
  chrysantheme: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Chrysanthème">
      {/* tige */}
      <path d="M32 62 L32 34" stroke="#4d8a45" strokeWidth="2.4" strokeLinecap="round" />
      {/* feuilles */}
      <path d="M32 52 C 23 51, 19 46, 18 40 C 25 40, 30 44, 32 52 Z" fill="#5fa852" stroke="#3f7a3f" strokeWidth="0.6" />
      <path d="M32 47 C 41 46, 45 41, 46 35 C 39 35, 34 39, 32 47 Z" fill="#6fb85f" stroke="#3f7a3f" strokeWidth="0.6" />
      {/* calice (base verte de la fleur) */}
      <path d="M24 34 Q 32 40 40 34 Q 36 30 32 30 Q 28 30 24 34 Z" fill="#5a9e58" stroke="#3f7a3f" strokeWidth="0.6" />
      {(() => {
        const cx = 32, baseY = 32;
        // pétale orienté à l'angle a (mesuré depuis le haut), s'ouvrant vers le haut.
        const petal = (ang, len, wid, fill, stroke, key) => {
          const a = -Math.PI / 2 + ang; // 0 = vers le haut
          const bx = cx, by = baseY;
          const tx = cx + Math.cos(a) * len;
          const ty = baseY + Math.sin(a) * len;
          const ox = Math.cos(a + Math.PI / 2), oy = Math.sin(a + Math.PI / 2);
          const mx = (bx + tx) / 2, my = (by + ty) / 2;
          return (
            <path key={key}
              d={`M${bx} ${by}
                  C ${mx + ox * wid} ${my + oy * wid}, ${tx + ox * wid * 0.4} ${ty + oy * wid * 0.4}, ${tx} ${ty}
                  C ${tx - ox * wid * 0.4} ${ty - oy * wid * 0.4}, ${mx - ox * wid} ${my - oy * wid}, ${bx} ${by} Z`}
              fill={fill} stroke={stroke} strokeWidth="0.6" strokeLinejoin="round" />
          );
        };
        // demi-couronnes ouvertes vers le haut (de -100° à +100° autour de la verticale)
        const rings = [
          { spread: 2.5, len: 17, wid: 3.4, n: 9, fill: "#df8a1e", stroke: "#c0701c" },
          { spread: 2.0, len: 14, wid: 3.2, n: 8, fill: "#f0a52f", stroke: "#d4861f" },
          { spread: 1.5, len: 11, wid: 3.0, n: 7, fill: "#f7bb4c", stroke: "#e09a2e" },
          { spread: 1.0, len: 8,  wid: 2.7, n: 6, fill: "#fcce6c", stroke: "#eaad42" },
          { spread: 0.5, len: 5,  wid: 2.3, n: 4, fill: "#ffe08c", stroke: "#f2c25a" },
        ];
        return (
          <>
            {rings.map((ring, ri) =>
              Array.from({ length: ring.n }).map((_, i) => {
                // répartit les pétales symétriquement de -spread à +spread
                const t = ring.n === 1 ? 0 : (i / (ring.n - 1)) * 2 - 1; // -1..1
                const ang = t * ring.spread;
                return petal(ang, ring.len, ring.wid, ring.fill, ring.stroke, `${ri}-${i}`);
              })
            )}
            {/* cœur à la base des pétales */}
            <ellipse cx={cx} cy={baseY} rx="4" ry="3" fill="#c0701c" />
            <ellipse cx={cx} cy={baseY - 0.5} rx="2" ry="1.4" fill="#ffe08c" />
          </>
        );
      })()}
    </svg>
  ),
  // Orchidée : tige élégante avec fleurs papillon.
  orchid: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Orchidée">
      {/* pot + substrat */}
      <path d="M44 52 L30 52 L31 61 L43 61 Z" fill="#b06a3a" />
      <path d="M44 52 L30 52 L30.6 55.5 L43.4 55.5 Z" fill="#9a572e" />
      <rect x="28" y="49" width="18" height="4.5" rx="1.5" fill="#cf7f47" />
      {/* feuilles basses larges */}
      <path d="M37 50 C 28 49, 24 46, 23 41 C 30 41, 35 44, 37 50 Z" fill="#3f7a45" stroke="#2c5e34" strokeWidth="0.5" />
      <path d="M37 50 C 45 49, 49 46, 50 41 C 43 41, 39 44, 37 50 Z" fill="#4f8e57" stroke="#2c5e34" strokeWidth="0.5" />
      {/* hampe arquée */}
      <path d="M37 50 C 35 40, 33 30, 28 16" stroke="#557f4d" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* fleurs papillon : 5 tépales + labelle + ombre */}
      {[[28,15],[23,25],[33,33]].map(([cx,cy],i)=>(
        <g key={i}>
          {Array.from({length:5}).map((_,j)=>{
            const a=(j/5)*Math.PI*2 - Math.PI/2;
            const ex=cx+Math.cos(a)*5, ey=cy+Math.sin(a)*5;
            return (
              <g key={j}>
                <ellipse cx={ex+0.5} cy={ey+0.6} rx="4.6" ry="3.1" fill="#b06f96" transform={`rotate(${a*180/Math.PI+90} ${ex} ${ey})`} opacity="0.5" />
                <ellipse cx={ex} cy={ey} rx="4.6" ry="3.1" fill={i===0?"#e6a7cf":"#d98ab8"} stroke="#c070a0" strokeWidth="0.4" transform={`rotate(${a*180/Math.PI+90} ${ex} ${ey})`} />
              </g>
            );
          })}
          {/* labelle central plus foncé */}
          <ellipse cx={cx} cy={cy+1} rx="2.6" ry="3.2" fill="#8a3f6a" />
          <circle cx={cx} cy={cy} r="2" fill="#ffe08c" />
          <circle cx={cx} cy={cy} r="0.9" fill="#e0a53a" />
        </g>
      ))}
    </svg>
  ),
  // Feuille d'eucalyptus : lancéolée, droite, avec nervure centrale et pétiole.
  eucalyptus: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Feuille d'eucalyptus">
      <defs>
        <linearGradient id="euc-g" x1="20" y1="6" x2="44" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#acd9a0" />
          <stop offset="0.55" stopColor="#6fae74" />
          <stop offset="1" stopColor="#4d8a5c" />
        </linearGradient>
      </defs>
      {/* pétiole */}
      <path d="M32 54 L32 61" stroke="#5a7a52" strokeWidth="2.4" strokeLinecap="round" />
      {/* limbe lancéolé droit */}
      <path d="M32 4
               C 42 16, 44 34, 32 54
               C 20 34, 22 16, 32 4 Z"
            fill="url(#euc-g)" stroke="#3f6b4a" strokeWidth="1.4" strokeLinejoin="round" />
      {/* nervure centrale */}
      <path d="M32 8 L32 52" stroke="#daf0d2" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
      {/* nervures secondaires */}
      <g stroke="#cdeac4" strokeWidth="1" strokeLinecap="round" opacity="0.7">
        <path d="M32 18 C 36 19, 38 22, 39 25" />
        <path d="M32 18 C 28 19, 26 22, 25 25" />
        <path d="M32 30 C 36 31, 38 34, 39 37" />
        <path d="M32 30 C 28 31, 26 34, 25 37" />
        <path d="M32 42 C 35 43, 36 45, 37 47" />
        <path d="M32 42 C 29 43, 28 45, 27 47" />
      </g>
    </svg>
  ),

  // Fleur de lune : même feuille lancéolée que l'eucalyptus, mais blanche/nacrée.
  fleur_lune: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Fleur de lune">
      <defs>
        <linearGradient id="lune-g" x1="20" y1="6" x2="44" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.55" stopColor="#eef3f0" />
          <stop offset="1" stopColor="#d4ded8" />
        </linearGradient>
      </defs>
      {/* pétiole */}
      <path d="M32 54 L32 61" stroke="#b9c6bd" strokeWidth="2.4" strokeLinecap="round" />
      {/* limbe lancéolé droit */}
      <path d="M32 4
               C 42 16, 44 34, 32 54
               C 20 34, 22 16, 32 4 Z"
            fill="url(#lune-g)" stroke="#c2cec6" strokeWidth="1.4" strokeLinejoin="round" />
      {/* nervure centrale */}
      <path d="M32 8 L32 52" stroke="#c8d2cb" strokeWidth="1.6" strokeLinecap="round" opacity="0.85" />
      {/* nervures secondaires */}
      <g stroke="#d8e0da" strokeWidth="1" strokeLinecap="round" opacity="0.8">
        <path d="M32 18 C 36 19, 38 22, 39 25" />
        <path d="M32 18 C 28 19, 26 22, 25 25" />
        <path d="M32 30 C 36 31, 38 34, 39 37" />
        <path d="M32 30 C 28 31, 26 34, 25 37" />
        <path d="M32 42 C 35 43, 36 45, 37 47" />
        <path d="M32 42 C 29 43, 28 45, 27 47" />
      </g>
    </svg>
  ),

  // Bonsaï rouge : vrai petit arbre en pot, tronc sinueux et houppiers rouges.
  bonsai_rouge: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Bonsaï rouge">
      <defs>
        <radialGradient id="bon-foliage" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#ff8a5c" />
          <stop offset="0.55" stopColor="#e0552f" />
          <stop offset="1" stopColor="#a8341d" />
        </radialGradient>
        <linearGradient id="bon-pot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b4636" />
          <stop offset="1" stopColor="#46291f" />
        </linearGradient>
      </defs>

      {/* houppiers (masses de feuillage rouge) */}
      <g>
        <ellipse cx="22" cy="20" rx="13" ry="9" fill="#cf5a30" />
        <ellipse cx="42" cy="16" rx="14" ry="9.5" fill="#cf5a30" />
        <ellipse cx="33" cy="26" rx="16" ry="9" fill="#cf5a30" />
        <ellipse cx="48" cy="27" rx="10" ry="7" fill="#cf5a30" />
        <ellipse cx="16" cy="27" rx="8" ry="6" fill="#cf5a30" />
        {/* quelques feuilles ponctuelles plus claires */}
        <circle cx="20" cy="17" r="1.6" fill="#ffb088" opacity="0.8" />
        <circle cx="40" cy="13" r="1.6" fill="#ffb088" opacity="0.8" />
        <circle cx="50" cy="25" r="1.4" fill="#ffb088" opacity="0.8" />
      </g>

      {/* tronc sinueux + branches */}
      <path d="M31 50 C 29 42, 35 40, 33 33 C 32 30, 30 28, 31 25"
            stroke="#5a3a2a" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <path d="M33 36 C 38 34, 43 31, 46 27"
            stroke="#5a3a2a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M32 32 C 27 31, 22 29, 19 26"
            stroke="#5a3a2a" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* pot rectangulaire de bonsaï */}
      <path d="M18 50 L46 50 L43 58 L21 58 Z" fill="#5a3a2a" stroke="#3a2018" strokeWidth="1" strokeLinejoin="round" />
      <rect x="16" y="47" width="32" height="4.5" rx="1.5" fill="#7a5240" stroke="#3a2018" strokeWidth="0.8" />
      {/* terre / mousse */}
      <ellipse cx="32" cy="49" rx="13" ry="1.8" fill="#3c5a3a" opacity="0.7" />
    </svg>
  ),

  // Bonsaï classique : petit arbre en pot, feuillage vert dense.
  bonsai: (s) => (
    <svg width={s} height={s} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Bonsaï">
      <defs>
        <radialGradient id="bong-foliage" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#8fd08a" />
          <stop offset="0.55" stopColor="#5a9e63" />
          <stop offset="1" stopColor="#3c6b46" />
        </radialGradient>
        <linearGradient id="bong-pot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5a6e8a" />
          <stop offset="1" stopColor="#36465e" />
        </linearGradient>
      </defs>

      {/* houppiers (masses de feuillage vert, en plateaux) */}
      <g>
        <ellipse cx="22" cy="20" rx="13" ry="8.5" fill="#5a9e5f" />
        <ellipse cx="43" cy="17" rx="13" ry="8.5" fill="#5a9e5f" />
        <ellipse cx="33" cy="26" rx="16" ry="8.5" fill="#5a9e5f" />
        <ellipse cx="48" cy="28" rx="9" ry="6" fill="#5a9e5f" />
        <ellipse cx="16" cy="27" rx="8" ry="6" fill="#5a9e5f" />
        <circle cx="20" cy="17" r="1.5" fill="#bdebb4" opacity="0.85" />
        <circle cx="41" cy="14" r="1.5" fill="#bdebb4" opacity="0.85" />
        <circle cx="50" cy="26" r="1.3" fill="#bdebb4" opacity="0.85" />
      </g>

      {/* tronc sinueux + branches */}
      <path d="M31 50 C 29 42, 35 40, 33 33 C 32 30, 30 28, 31 25"
            stroke="#6b4a34" strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <path d="M33 36 C 38 34, 43 31, 46 28"
            stroke="#6b4a34" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M32 32 C 27 31, 22 29, 19 27"
            stroke="#6b4a34" strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* pot rectangulaire de bonsaï (bleu ardoise) */}
      <path d="M18 50 L46 50 L43 58 L21 58 Z" fill="#46586e" stroke="#2a3344" strokeWidth="1" strokeLinejoin="round" />
      <rect x="16" y="47" width="32" height="4.5" rx="1.5" fill="#6a7e9a" stroke="#2a3344" strokeWidth="0.8" />
      <ellipse cx="32" cy="49" rx="13" ry="1.8" fill="#3c5a3a" opacity="0.7" />
    </svg>
  ),
};

/* Affiche l'icône d'une plante : illustration SVG si disponible, sinon emoji. */
function PlantGlyph({ sp, size = 30, style }) {
  const svg = PLANT_SVG[sp.id];
  if (svg) {
    return (
      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", lineHeight: 0, ...style }}>
        {svg(Math.round(size * 1.05))}
      </span>
    );
  }
  return <span style={{ fontSize: size, lineHeight: 1, ...style }}>{sp.emoji}</span>;
}


/* Filtres partagés (Herbier + écran d'ajout). Catégories dérivées des
   champs existants pour couvrir toutes les espèces. */
const FILTERS = [
  { id: "all", label: "Toutes" },
  { id: "tropical", label: "🌿 Tropical" },
  { id: "fleurie", label: "🌸 Fleuries" },
  { id: "aromatique", label: "🌱 Aromatiques" },
  { id: "desert", label: "🌵 Désert" },
  { id: "facile", label: "✅ Faciles" },
  { id: "moyen", label: "🟡 Moyen" },
  { id: "exigeant", label: "🔴 Exigeant" },
];
const FLOWERING = ["orchid", "lavande", "tournesol", "jasmin", "hibiscus", "calathea"];
const AROMATIC = ["lavande", "jasmin", "menthe", "eucalyptus"];
const DESERT = ["cactus", "aloe"];
function matchFilter(p, filter) {
  if (filter === "all") return true;
  if (filter === "tropical") return p.tropical || p.tags.includes("tropical");
  if (filter === "fleurie") return FLOWERING.includes(p.id);
  if (filter === "aromatique") return AROMATIC.includes(p.id);
  if (filter === "desert") return DESERT.includes(p.id) || p.cactus;
  if (filter === "facile") return p.difficulty === 1;
  if (filter === "moyen") return p.difficulty === 2;
  if (filter === "exigeant") return p.difficulty === 3;
  return true;
}
function FilterBar({ filter, setFilter }) {
  const ref = useRef(null);
  const drag = useRef({ down: false, startX: 0, startScroll: 0, moved: false });

  const onDown = (e) => {
    const el = ref.current;
    drag.current = { down: true, startX: e.clientX, startScroll: el.scrollLeft, moved: false };
  };
  const onMove = (e) => {
    if (!drag.current.down) return;
    const dx = e.clientX - drag.current.startX;
    if (Math.abs(dx) > 3) drag.current.moved = true;
    ref.current.scrollLeft = drag.current.startScroll - dx;
  };
  const endDrag = () => { drag.current.down = false; };

  return (
    <div style={{ position: "relative", marginBottom: 16 }}>
      <div
        ref={ref}
        onMouseDown={onDown}
        onMouseMove={onMove}
        onMouseUp={endDrag}
        onMouseLeave={endDrag}
        className="filterbar"
        style={{
          display: "flex", gap: 8, overflowX: "auto", paddingBottom: 4,
          scrollbarWidth: "none", WebkitOverflowScrolling: "touch",
          cursor: drag.current.down ? "grabbing" : "grab",
        }}>
        {FILTERS.map((f) => (
          <button key={f.id}
            onClick={() => { if (!drag.current.moved) setFilter(f.id); }}
            style={{
              flex: "0 0 auto", whiteSpace: "nowrap", padding: "8px 15px", borderRadius: 20,
              cursor: "pointer", fontSize: 12.5, fontWeight: 500, userSelect: "none",
              border: `1px solid ${filter === f.id ? C.leaf : C.line}`,
              background: filter === f.id ? "rgba(124,199,124,.12)" : C.panel,
              color: filter === f.id ? C.spring : C.mute, transition: "background .2s, border-color .2s",
            }}>{f.label}</button>
        ))}
        <span style={{ flex: "0 0 4px" }} />
      </div>
      {/* dégradé indiquant qu'on peut faire défiler */}
      <div style={{
        position: "absolute", right: 0, top: 0, bottom: 4, width: 28, pointerEvents: "none",
        background: `linear-gradient(to right, transparent, ${C.bg})`,
      }} />
    </div>
  );
}

/* Instances : chaque plante possédée est unique (uid, surnom, suivi propre). */
const makeInstance = (speciesId, nickname) => {
  const sp = byId(speciesId);
  const now = Date.now();
  return {
    uid: `pl_${now}_${Math.random().toString(36).slice(2, 7)}`,
    speciesId,
    nickname: nickname?.trim() || sp.common,
    lastWatered: now,   // horodatage réel du dernier arrosage
    raining: false,
    addedAt: now,
    room: null,         // pièce / emplacement
    care: {},           // { fertilize: ts, mist: ts, repot: ts } derniers soins
    history: [{ t: now, type: "added" }],
  };
};
/* Jours depuis le dernier arrosage (temps réel). */
const instDays = (inst) => daysSince(inst.lastWatered);

/* Types de soins (au-delà de l'arrosage). Fréquence en jours, dérivée de l'espèce. */
const CARE_TYPES = {
  fertilize: { label: "Fertiliser", emoji: "🌱", color: "#9be29b",
    freq: (sp) => (sp.difficulty >= 3 ? 45 : 30) },                 // ~1×/mois (saison)
  mist: { label: "Brumiser", emoji: "💦", color: "#6db5e8",
    freq: (sp) => ((sp.tags || []).includes("tropical") ? 3 : 7) }, // tropicales plus souvent
  repot: { label: "Rempoter", emoji: "🪴", color: "#c97b5a",
    freq: () => 365 },                                              // ~1×/an
  rotate: { label: "Tourner", emoji: "🔄", color: "#e8c468",
    freq: () => 14 },                                               // vers la lumière
};
const careLast = (inst, type) => (inst.care && inst.care[type]) || inst.addedAt || Date.now();
const careDaysSince = (inst, type) => daysSince(careLast(inst, type));
const careDue = (inst, sp, type) => careDaysSince(inst, type) >= CARE_TYPES[type].freq(sp);

/* Emplacements / pièces par défaut. */
const ROOMS = [
  { id: "salon", label: "Salon", emoji: "🛋️" },
  { id: "chambre", label: "Chambre", emoji: "🛏️" },
  { id: "cuisine", label: "Cuisine", emoji: "🍳" },
  { id: "bureau", label: "Bureau", emoji: "💻" },
  { id: "salle_bain", label: "Salle de bain", emoji: "🛁" },
  { id: "balcon", label: "Balcon", emoji: "🌤️" },
  { id: "entree", label: "Entrée", emoji: "🚪" },
  { id: "exterieur", label: "Extérieur", emoji: "🌳" },
];
const roomOf = (id) => ROOMS.find((r) => r.id === id);

/* Prochain arrosage d'une plante : jours restants, libellé et code couleur.
   - watered : arrosée aujourd'hui (vert + coche)
   - days <= 0 : à arroser aujourd'hui (rouge)
   - 1..3 jours : bientôt (orange)
   - > 3 jours : normal */
function nextWatering(inst, sp) {
  const since = instDays(inst);
  const remaining = sp.freq - since; // jours restants avant le prochain arrosage
  const watered = since === 0;       // arrosée aujourd'hui

  let label, color, state;
  if (remaining <= 0) {
    label = "Arrosage aujourd'hui"; color = C.clay; state = "today";
  } else if (remaining === 1) {
    label = "Arrosage demain"; color = C.sun; state = "soon";
  } else if (remaining <= 3) {
    label = `Arrosage dans ${remaining} jours`; color = C.sun; state = "soon";
  } else {
    label = `Arrosage dans ${remaining} jours`; color = C.mute; state = "ok";
  }
  // "arrosée aujourd'hui" prime visuellement (vert + coche)
  if (watered) { label = "Arrosée aujourd'hui"; color = C.spring; state = "done"; }
  return { remaining, label, color, state, watered };
}

/* =============================== APP ROOT ================================= */
export default function GreenPath() {
  const persisted = useMemo(() => loadState(), []);

  const [tab, setTab] = useState("home");
  const [garden, setGarden] = useState(() => persisted?.garden || []);
  const [selected, setSelected] = useState(null); // uid d'une instance OU {species:id}
  const [showPersona, setShowPersona] = useState(false); // page détail personnalité
  const [showOptions, setShowOptions] = useState(false);  // menu Options
  const [showVacation, setShowVacation] = useState(false); // mode vacances
  const [showDiagnostic, setShowDiagnostic] = useState(false); // diagnostic plante

  // Préférences (Options) — restaurées si disponibles
  const [settings, setSettings] = useState(() => ({
    theme: "printemps",
    rainOverlay: false,
    animate: true,
    blur: 14,
    glassEnabled: true,
    globeSpeed: 0.45,
    reduceMotion: false,
    notifications: false,
    showSun: true,        // icône soleil sur les jours ensoleillés du calendrier
    ...(persisted?.settings || {}),
  }));
  const setSetting = (k, v) => setSettings((s) => ({ ...s, [k]: v }));

  // Stats persistées
  const [waterCount, setWaterCount] = useState(() => persisted?.waterCount || 0);
  const [joinedAt, setJoinedAt] = useState(() => persisted?.joinedAt || Date.now());
  // Série : compteur + dernier jour évalué
  const [streakState, setStreakState] = useState(() => persisted?.streakState || { count: 0, day: null });
  // Mode Vacances : { active, start, end } (dates AAAA-MM-JJ incluses)
  const [vacation, setVacation] = useState(() => persisted?.vacation || { active: false, start: null, end: null });

  // Le mode vacances est-il actif aujourd'hui ?
  const vacationActive = useMemo(() => {
    if (!vacation.active || !vacation.start || !vacation.end) return false;
    const today = dayKey();
    return today >= vacation.start && today <= vacation.end;
  }, [vacation]);

  // Tick : force un recalcul quotidien de l'urgence (temps réel)
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 60000); // chaque minute
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    GLOBE.speed = settings.reduceMotion ? 0.12 : settings.globeSpeed;
  }, [settings.globeSpeed, settings.reduceMotion]);

  // Évalue la série chaque jour : +1 si aucune plante n'est en retard, sinon 0.
  // En Mode Vacances, la série est gelée (l'absence ne la casse pas).
  useEffect(() => {
    const today = dayKey();
    if (vacationActive) {
      // on fige la série : on marque le jour comme évalué sans rien casser
      setStreakState((s) => (s.day === today ? s : { ...s, day: today }));
      return;
    }
    setStreakState((s) => {
      if (s.day === today) {
        if (garden.length > 0 && anyOverdue(garden)) return { count: 0, day: today };
        return s;
      }
      if (garden.length === 0) return { count: 0, day: today };
      if (anyOverdue(garden)) return { count: 0, day: today };
      const yesterday = dayKey(Date.now() - DAY);
      const next = s.day === yesterday ? s.count + 1 : 1;
      return { count: next, day: today };
    });
  }, [garden, vacationActive]);

  const streak = streakState.count;

  // Persistance automatique
  useEffect(() => {
    saveState({ garden, settings, waterCount, joinedAt, streakState, vacation });
  }, [garden, settings, waterCount, joinedAt, streakState, vacation]);

  const addPlant = (speciesId, nickname) => {
    setGarden((g) => [...g, makeInstance(speciesId, nickname)]);
  };

  const removePlant = (uid) =>
    setGarden((g) => g.filter((p) => p.uid !== uid));

  const waterPlant = (uid) => {
    const now = Date.now();
    setGarden((g) => g.map((p) => {
      if (p.uid !== uid) return p;
      return {
        ...p,
        lastWatered: now,
        deferDay: null, // l'arrosage annule un éventuel report
        history: [...(p.history || []), { t: now, type: "watered" }].slice(-60),
      };
    }));
    setWaterCount((c) => c + 1);
  };

  // Report d'arrosage d'un jour : décale l'échéance courante de la plante de +1 jour.
  const deferPlant = (uid) =>
    setGarden((g) => g.map((p) => {
      if (p.uid !== uid) return p;
      const sp = byId(p.speciesId);
      const baseDue = dayKey(startOfDay(p.lastWatered) + sp.freq * DAY);
      return { ...p, deferDay: baseDue };
    }));

  const renamePlant = (uid, nickname) =>
    setGarden((g) => g.map((p) => (p.uid === uid ? { ...p, nickname: nickname.trim() || byId(p.speciesId).common } : p)));

  // Enregistre un soin (fertilize, mist, repot, rotate).
  const doCare = (uid, type) => {
    const now = Date.now();
    setGarden((g) => g.map((p) => {
      if (p.uid !== uid) return p;
      return {
        ...p,
        care: { ...(p.care || {}), [type]: now },
        history: [...(p.history || []), { t: now, type }].slice(-60),
      };
    }));
  };

  // Définit la pièce / l'emplacement d'une plante.
  const setRoom = (uid, room) =>
    setGarden((g) => g.map((p) => (p.uid === uid ? { ...p, room } : p)));

  // Réinitialisation complète (pour démo) : efface tout et repart à zéro.
  const resetAll = () => {
    setGarden([]);
    setWaterCount(0);
    setStreakState({ count: 0, day: null });
    setVacation({ active: false, start: null, end: null });
    setJoinedAt(Date.now());
    setSelected(null);
    setShowPersona(false);
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.removeItem(STORE_KEY);
        localStorage.removeItem("gp_last_notif");
      }
    } catch { /* ignore */ }
  };

  // Notifications : alerte pour les plantes qui ont soif
  const askNotifications = async () => {
    if (typeof Notification === "undefined") {
      setSetting("notifications", false);
      return;
    }
    const perm = await Notification.requestPermission();
    setSetting("notifications", perm === "granted");
  };
  useEffect(() => {
    if (vacationActive) return; // Mode Vacances : on laisse l'utilisateur tranquille
    if (!settings.notifications || typeof Notification === "undefined") return;
    if (Notification.permission !== "granted") return;
    const check = () => {
      const thirsty = garden.filter((inst) => {
        const sp = byId(inst.speciesId);
        return !inst.raining && urgency(instDays(inst), sp.freq) >= 1;
      });
      if (thirsty.length > 0) {
        const lastNotif = Number(localStorage.getItem("gp_last_notif") || 0);
        if (Date.now() - lastNotif > 6 * 3600000) { // au plus une fois / 6h
          try {
            new Notification("🌿 GreenPath", {
              body: thirsty.length === 1
                ? `${thirsty[0].nickname} a besoin d'eau.`
                : `${thirsty.length} plantes ont besoin d'eau.`,
            });
            localStorage.setItem("gp_last_notif", String(Date.now()));
          } catch { /* ignore */ }
        }
      }
    };
    check();
    const id = setInterval(check, 3600000); // toutes les heures
    return () => clearInterval(id);
  }, [settings.notifications, garden, vacationActive]);

  const stats = { waterCount, joinedAt, streak };

  const tabs = [
    { id: "home", label: "Jardin", icon: Home },
    { id: "calendar", label: "Calendrier", icon: Calendar },
    { id: "add", label: "Ajouter", icon: Plus, center: true },
    { id: "dex", label: "Herbier", icon: BookOpen },
    { id: "profile", label: "Profil", icon: Sparkles },
  ];

  const selInstance = typeof selected === "string" ? garden.find((p) => p.uid === selected) : null;
  const selSpecies = selected && selected.species ? byId(selected.species) : null;

  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.ink, fontFamily: SANS }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600;9..144,900&family=Outfit:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { width: 0; height: 0; }
        @keyframes rise { from { opacity:0; transform: translateY(14px); } to { opacity:1; transform:none; } }
        @keyframes pop { 0%{transform:scale(.85);opacity:0} 60%{transform:scale(1.04)} 100%{transform:scale(1);opacity:1} }
        @keyframes drift { from { background-position:0 0 } to { background-position:0 -2400px } }
        @keyframes spin360 { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:.5} 50%{opacity:1} }
        .rise { animation: rise .5s cubic-bezier(.2,.7,.3,1) both; }
        .card { transition: transform .25s cubic-bezier(.2,.7,.3,1), border-color .25s; }
        .card:active { transform: scale(.98); }
        .nav-btn { transition: color .2s, transform .2s; }
        .nav-btn:active { transform: scale(.9); }
        @keyframes sway1 { 0%,100%{ transform: rotate(-3deg) translateY(0); } 50%{ transform: rotate(3deg) translateY(-8px); } }
        @keyframes sway2 { 0%,100%{ transform: rotate(2deg) translateX(0); } 50%{ transform: rotate(-2.5deg) translateX(10px); } }
        @keyframes sway3 { 0%,100%{ transform: rotate(1deg) translateY(0); } 50%{ transform: rotate(-2deg) translateY(7px); } }
        @keyframes floaty { 0%,100%{ transform: translateY(0) rotate(0); } 50%{ transform: translateY(-14px) rotate(6deg); } }
        @keyframes drift2 { 0%{ transform: translate(0,0); } 50%{ transform: translate(14px,-10px);} 100%{ transform: translate(0,0);} }
        @keyframes raindrop { 0%{ transform: translateY(-20px); opacity:0; } 8%{ opacity:.9; } 100%{ transform: translateY(860px); opacity:.9; } }
        @keyframes rainstreak { 0%{ transform: translateY(-40px) scaleY(.6); opacity:0; } 10%{ opacity:.7; } 100%{ transform: translateY(900px) scaleY(1); opacity:.5; } }
        @keyframes snowfall { 0%{ transform: translateY(-20px) translateX(0); opacity:0; } 10%{ opacity:.95; } 50%{ transform: translateY(420px) translateX(18px);} 100%{ transform: translateY(880px) translateX(-10px); opacity:.85; } }
        @keyframes petalfall { 0%{ transform: translateY(-20px) translateX(0) rotate(0); opacity:0; } 10%{ opacity:.95; } 50%{ transform: translateY(420px) translateX(34px) rotate(180deg);} 100%{ transform: translateY(880px) translateX(-20px) rotate(360deg); opacity:.85; } }
        @keyframes twinkle { 0%,100%{ opacity:.25; } 50%{ opacity:1; } }
        @keyframes firefly { 0%{ transform: translate(0,0); opacity:.2;} 25%{ opacity:1;} 50%{ transform: translate(24px,-30px); opacity:.5;} 75%{ opacity:1;} 100%{ transform: translate(-10px,10px); opacity:.2;} }
      `}</style>

      <style>{`
        .leafbg { position:absolute; inset:0; pointer-events:none; overflow:hidden; }
        .leafbg .layer { position:absolute; transform-origin:center; }
      `}</style>

      <Phone base={themeOf(settings.theme).base}>
        {/* Fond animé : branches & feuilles qui bougent derrière une vitre dépolie */}
        <LeafBackdrop theme={settings.theme} animate={settings.animate && !settings.reduceMotion} rainOverlay={settings.rainOverlay} />
        {settings.glassEnabled && (
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1,
            backdropFilter: `blur(${settings.blur}px) saturate(115%)`,
            WebkitBackdropFilter: `blur(${settings.blur}px) saturate(115%)`,
            background: "rgba(15,22,17,.55)",
          }} />
        )}

        {/* Gouttes d'eau sur la vitre quand la pluie est active */}
        {(settings.rainOverlay || themeOf(settings.theme).particle === "rain") && (
          <GlassDroplets animate={settings.animate && !settings.reduceMotion} />
        )}

        {/* atmospheric top grain */}
        <div style={{
          position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.5, zIndex: 1,
          background:
            "radial-gradient(120% 60% at 80% -10%, rgba(124,199,124,.14), transparent 55%), radial-gradient(100% 50% at 0% 0%, rgba(109,181,232,.08), transparent 50%)",
        }} />
        <div style={{ position: "relative", zIndex: 2, height: "100%", overflowY: "auto", paddingBottom: 100 }}>
          {tab === "home" && <Garden garden={garden} onOpen={setSelected} goAdd={() => setTab("add")} vacationActive={vacationActive} vacationEnd={vacation.end} onOpenVacation={() => setShowVacation(true)} />}
          {tab === "calendar" && <CalendarView garden={garden} onOpen={setSelected} onWater={waterPlant} onDefer={deferPlant} showSun={settings.showSun} vacationActive={vacationActive} vacationStart={vacation.start} vacationEnd={vacation.end} onOpenVacation={() => setShowVacation(true)} />}
          {tab === "add" && <AddScreen garden={garden} onAdd={addPlant} onOpenSpecies={(id) => setSelected({ species: id })} />}
          {tab === "dex" && <Herbier onOpen={(id) => setSelected({ species: id })} />}
          {tab === "profile" && <Profile garden={garden} stats={stats} onOpenPersona={() => setShowPersona(true)} onOpenOptions={() => setShowOptions(true)} onOpenVacation={() => setShowVacation(true)} onOpenDiagnostic={() => setShowDiagnostic(true)} />}
        </div>

        <NavBar tabs={tabs} tab={tab} setTab={setTab} />

        {showOptions && (
          <OptionsSheet settings={settings} setSetting={setSetting} askNotifications={askNotifications} onReset={resetAll} onClose={() => setShowOptions(false)} />
        )}

        {showVacation && (
          <VacationMode garden={garden} vacation={vacation} setVacation={setVacation} vacationActive={vacationActive} onClose={() => setShowVacation(false)} />
        )}

        {showDiagnostic && (
          <DiagnosticScreen onClose={() => setShowDiagnostic(false)} />
        )}

        {showPersona && (
          <PersonaDetail garden={garden} onClose={() => setShowPersona(false)} />
        )}

        {selInstance && (
          <PlantSheet
            instance={selInstance}
            onWater={() => waterPlant(selInstance.uid)}
            onDefer={() => deferPlant(selInstance.uid)}
            onCare={(type) => doCare(selInstance.uid, type)}
            onSetRoom={(room) => setRoom(selInstance.uid, room)}
            onRemove={() => { removePlant(selInstance.uid); setSelected(null); }}
            onRename={(name) => renamePlant(selInstance.uid, name)}
            onClose={() => setSelected(null)}
          />
        )}
        {selSpecies && (
          <PlantSheet
            species={selSpecies}
            onClose={() => setSelected(null)}
          />
        )}
      </Phone>
    </div>
  );
}

/* ------------------------- Animated nature backdrop ----------------------- */
/* Petit générateur pseudo-aléatoire déterministe (positions stables). */
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function LeafBackdrop({ theme = "printemps", animate = true, rainOverlay = false }) {
  const th = themeOf(theme);
  const anim = (a) => (animate ? a : "none");
  const particle = rainOverlay ? "rain" : th.particle;

  // Silhouette de colline (courbe douce) en SVG path.
  const hill = (y, amp) =>
    `M0 ${y} C 90 ${y - amp}, 170 ${y + amp * 0.6}, 260 ${y - amp * 0.4} C 340 ${y - amp}, 400 ${y + amp * 0.5}, 420 ${y} L420 600 L0 600 Z`;

  // Arbre stylisé (tronc + houppier).
  const Tree = ({ x, scale, color, op }) => (
    <g transform={`translate(${x} 0) scale(${scale})`} opacity={op}>
      <rect x={-3} y={-46} width={6} height={48} fill={color} />
      <circle cx={0} cy={-58} r={26} fill={color} />
      <circle cx={-18} cy={-44} r={18} fill={color} />
      <circle cx={18} cy={-44} r={18} fill={color} />
      <circle cx={0} cy={-30} r={16} fill={color} />
    </g>
  );

  // Particules (déterministes).
  const particles = useMemo(() => {
    if (particle === "none") return [];
    const rnd = seeded(theme.length * 97 + particle.length * 13 + 7);
    const n = particle === "rain" ? 46 : particle === "snow" ? 40
            : particle === "stars" ? 50 : particle === "fireflies" ? 22 : 30;
    return Array.from({ length: n }, () => ({
      left: rnd() * 100,
      top: rnd() * 100,
      delay: rnd() * 6,
      dur: 3 + rnd() * 5,
      size: 0.6 + rnd() * 1,
      drift: rnd(),
    }));
  }, [theme, particle]);

  const renderParticle = (p, i) => {
    const baseStyle = { position: "absolute", left: `${p.left}%`, top: `-6%` };
    if (particle === "rain") {
      const h = 16 + p.size * 16;
      return (
        <div key={i} style={{
          ...baseStyle, width: 1.6, height: h, borderRadius: 2,
          background: `linear-gradient(${th.particleColor}, transparent)`,
          animation: anim(`rainstreak ${1 + p.dur * 0.3}s linear ${p.delay}s infinite`),
        }} />
      );
    }
    if (particle === "snow") {
      return (
        <div key={i} style={{
          ...baseStyle, width: 4 + p.size * 4, height: 4 + p.size * 4, borderRadius: "50%",
          background: th.particleColor, boxShadow: "0 0 4px rgba(255,255,255,.6)",
          animation: anim(`snowfall ${6 + p.dur}s linear ${p.delay}s infinite`),
        }} />
      );
    }
    if (particle === "petals" || particle === "leaves") {
      const c = th.leaves[i % th.leaves.length] || th.particleColor;
      return (
        <div key={i} style={{
          ...baseStyle, width: 9 + p.size * 5, height: 6 + p.size * 4,
          background: c, borderRadius: particle === "petals" ? "60% 0 60% 0" : "0 60% 0 60%",
          opacity: 0.85, animation: anim(`petalfall ${6 + p.dur}s linear ${p.delay}s infinite`),
        }} />
      );
    }
    if (particle === "stars") {
      return (
        <div key={i} style={{
          position: "absolute", left: `${p.left}%`, top: `${p.top * 0.7}%`,
          width: 2 + p.size * 1.6, height: 2 + p.size * 1.6, borderRadius: "50%",
          background: th.particleColor, boxShadow: "0 0 5px rgba(223,230,255,.8)",
          animation: anim(`twinkle ${2 + p.dur}s ease-in-out ${p.delay}s infinite`),
        }} />
      );
    }
    if (particle === "fireflies") {
      return (
        <div key={i} style={{
          position: "absolute", left: `${p.left}%`, top: `${20 + p.top * 0.7}%`,
          width: 4, height: 4, borderRadius: "50%",
          background: th.particleColor, boxShadow: `0 0 8px 2px ${th.particleColor}`,
          animation: anim(`firefly ${6 + p.dur}s ease-in-out ${p.delay}s infinite`),
        }} />
      );
    }
    return null;
  };

  return (
    <div className="leafbg" aria-hidden="true">
      {/* Ciel dégradé */}
      <div style={{
        position: "absolute", inset: 0,
        background: `linear-gradient(180deg, ${th.sky[0]} 0%, ${th.sky[1]} 45%, ${th.sky[2]} 100%)`,
      }} />

      {/* Soleil / lune (selon thème) */}
      {(theme === "ete" || theme === "automne") && (
        <div style={{
          position: "absolute", top: "12%", right: "18%", width: 90, height: 90, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,214,120,.9), rgba(255,170,80,.25) 60%, transparent 72%)",
          filter: "blur(2px)",
        }} />
      )}
      {theme === "nuit" && (
        <div style={{
          position: "absolute", top: "10%", right: "16%", width: 64, height: 64, borderRadius: "50%",
          background: "radial-gradient(circle at 38% 38%, #f4f6ff, #c7d0f0 60%, transparent 72%)",
          boxShadow: "0 0 40px 8px rgba(200,212,255,.25)",
        }} />
      )}
      {theme === "sakura" && (
        <div style={{
          position: "absolute", top: "14%", left: "16%", width: 80, height: 80, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,228,240,.7), rgba(248,196,224,.2) 60%, transparent 72%)",
          filter: "blur(3px)",
        }} />
      )}

      {/* Décor : skyline urbaine (thème crépuscule) ou collines + arbres */}
      {th.urban ? (
        <svg viewBox="0 0 420 600" preserveAspectRatio="xMidYMax slice"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {/* Skyline de barres préfabriquées (panelki) — style post-soviétique */}
          {(() => {
            const rnd = seeded(48823);
            // Barres lointaines (brume) puis barres principales alignées.
            const farBlocks = [
              { x: -10, w: 80, y: 285 },
              { x: 350, w: 90, y: 265 },
            ];
            // Barres principales : larges, basses, identiques — l'alignement monotone des grands ensembles.
            const blocks = [
              { x: 6,   w: 118, y: 200, floors: 9,  cols: 4 },
              { x: 132, w: 150, y: 150, floors: 11, cols: 5 },
              { x: 290, w: 124, y: 185, floors: 10, cols: 4 },
            ];
            const litWindow = (bi, r, c) => {
              const v = seeded(bi * 911 + r * 37 + c * 7)();
              if (v > 0.92) return "warm";
              if (v > 0.84) return "cold";
              return null;
            };
            return (
              <>
                {/* barres lointaines */}
                <g opacity="0.7">
                  {farBlocks.map((b, i) => (
                    <rect key={i} x={b.x} y={b.y} width={b.w} height={600 - b.y} fill={th.hills[2]} />
                  ))}
                </g>

                {/* barres principales */}
                {blocks.map((b, bi) => {
                  const fh = (600 - b.y) / b.floors;     // hauteur d'étage
                  const cw = b.w / b.cols;               // largeur de travée
                  const winW = cw * 0.52, winH = fh * 0.5;
                  return (
                    <g key={bi}>
                      {/* corps en béton */}
                      <rect x={b.x} y={b.y} width={b.w} height={600 - b.y} fill={th.hills[bi % 2]} />
                      {/* joints de panneaux préfabriqués (lignes horizontales + verticales) */}
                      {Array.from({ length: b.floors + 1 }).map((_, r) => (
                        <line key={`h${r}`} x1={b.x} y1={b.y + r * fh} x2={b.x + b.w} y2={b.y + r * fh}
                          stroke={th.concrete} strokeWidth="0.6" opacity="0.4" />
                      ))}
                      {Array.from({ length: b.cols + 1 }).map((_, c) => (
                        <line key={`v${c}`} x1={b.x + c * cw} y1={b.y} x2={b.x + c * cw} y2={600}
                          stroke={th.concrete} strokeWidth="0.6" opacity="0.25" />
                      ))}
                      {/* fenêtres */}
                      {Array.from({ length: b.floors }).map((_, r) =>
                        Array.from({ length: b.cols }).map((_, c) => {
                          const wx = b.x + c * cw + (cw - winW) / 2;
                          const wy = b.y + r * fh + (fh - winH) / 2;
                          const lit = litWindow(bi, r, c);
                          const fill = lit === "warm" ? th.window : lit === "cold" ? "#5a6a82" : "#11151c";
                          return (
                            <rect key={`${r}-${c}`} x={wx} y={wy} width={winW} height={winH} rx="0.5"
                              fill={fill} stroke="#0a0d12" strokeWidth="0.5">
                              {lit === "warm" && animate && (
                                <animate attributeName="opacity" values="0.8;1;0.8" dur={`${4 + (r % 3)}s`} repeatCount="indefinite" />
                              )}
                            </rect>
                          );
                        })
                      )}
                      {/* halo chaud autour des fenêtres éclairées principales */}
                      {Array.from({ length: b.floors }).map((_, r) =>
                        Array.from({ length: b.cols }).map((_, c) => {
                          if (litWindow(bi, r, c) !== "warm") return null;
                          return (
                            <circle key={`g${r}-${c}`} cx={b.x + c * cw + cw / 2} cy={b.y + r * fh + fh / 2}
                              r={cw * 0.7} fill="rgba(255,154,77,.16)" />
                          );
                        })
                      )}
                    </g>
                  );
                })}

                {/* lampadaire isolé (cône de lumière jaunâtre) */}
                <g>
                  <rect x="78" y="430" width="3" height="170" fill="#1a1d22" />
                  <rect x="68" y="428" width="22" height="5" rx="2" fill="#23262c" />
                  <circle cx="79" cy="431" r="4" fill="#ffd98a" opacity="0.9" />
                  <path d="M79 433 L60 600 L98 600 Z" fill="rgba(255,210,120,.10)" />
                </g>

                {/* kiosque « Цветы » au pied de la barre */}
                <g>
                  <rect x="160" y="544" width="150" height="56" fill="#6b3f1c" />
                  <rect x="160" y="544" width="150" height="12" fill="#8a5226" />
                  <rect x="170" y="560" width="40" height="34" fill="#11151c" />
                  <rect x="216" y="560" width="40" height="34" fill="#2a3850" opacity="0.75" />
                  <text x="235" y="555" fill="#e85a6a" fontSize="10" fontWeight="700" textAnchor="middle" style={{ fontFamily: SANS }}>Цветы</text>
                </g>

                {/* arbres sombres au premier plan */}
                <g style={{ transformOrigin: "center", animation: anim("sway1 12s ease-in-out infinite") }}>
                  {[24, 64, 366, 408].map((x, i) => (
                    <Tree key={i} x={x} scale={1.15 + (i % 2) * 0.35} color={th.foliage} op={0.97} />
                  ))}
                </g>
                <g transform="translate(0 26)" style={{ transformOrigin: "center", animation: anim("sway2 15s ease-in-out infinite") }}>
                  {[46, 392].map((x, i) => (
                    <Tree key={i} x={x} scale={1.55} color={th.canopy} op={0.99} />
                  ))}
                </g>
              </>
            );
          })()}
        </svg>
      ) : (
      <svg viewBox="0 0 420 600" preserveAspectRatio="xMidYMax slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <g style={{ transformOrigin: "center", animation: anim("sway3 16s ease-in-out infinite") }}>
          <path d={hill(330, 46)} fill={th.hills[0]} opacity="0.9" />
        </g>
        <g style={{ transformOrigin: "center", animation: anim("sway2 13s ease-in-out infinite") }}>
          <path d={hill(400, 60)} fill={th.hills[1]} />
          {/* arbres lointains sur la crête */}
          {[60, 130, 250, 330].map((x, i) => (
            <Tree key={i} x={x} scale={0.7 + (i % 2) * 0.2} color={th.canopy} op={0.7}
            />
          ))}
          <g transform="translate(0 400)" />
        </g>
        <g style={{ transformOrigin: "center", animation: anim("sway1 11s ease-in-out infinite") }}>
          <path d={hill(470, 70)} fill={th.hills[2]} />
        </g>
        {/* arbres au premier plan */}
        <g transform="translate(0 470)">
          {[30, 100, 200, 300, 390].map((x, i) => (
            <Tree key={i} x={x} scale={1 + (i % 3) * 0.25} color={th.foliage} op={0.92} />
          ))}
        </g>
      </svg>
      )}

      {/* halo de lumière d'ambiance */}
      {th.glow !== "none" && <div style={{ position: "absolute", inset: 0, background: th.glow }} />}

      {/* Branche au premier plan, en haut (cadre la fenêtre) */}
      {th.foliage && (
        <>
          <svg width="240" height="200" viewBox="0 0 240 200"
            style={{ position: "absolute", top: -30, left: -40, opacity: 0.85,
                     animation: anim("sway1 10s ease-in-out infinite"), transformOrigin: "top left" }}>
            <path d="M-10 10 C 60 30, 110 50, 170 110 C 190 130, 205 150, 215 175"
              stroke={th.canopy} strokeWidth="6" fill="none" strokeLinecap="round" />
            {[[60,30],[100,46],[140,72],[170,100],[120,58],[150,86]].map(([x,y],i)=>(
              <ellipse key={i} cx={x} cy={y} rx="16" ry="9" fill={th.leaves[i % (th.leaves.length||1)] || th.foliage}
                transform={`rotate(${-30 + i*12} ${x} ${y})`} opacity="0.9" />
            ))}
          </svg>
          <svg width="220" height="190" viewBox="0 0 220 190"
            style={{ position: "absolute", top: -24, right: -36, opacity: 0.8,
                     transform: "scaleX(-1)", animation: anim("sway2 12s ease-in-out infinite"), transformOrigin: "top right" }}>
            <path d="M-10 10 C 60 30, 110 50, 160 110 C 180 130, 195 150, 205 175"
              stroke={th.canopy} strokeWidth="6" fill="none" strokeLinecap="round" />
            {[[60,30],[100,46],[140,72],[120,58]].map(([x,y],i)=>(
              <ellipse key={i} cx={x} cy={y} rx="15" ry="8" fill={th.leaves[(i+1) % (th.leaves.length||1)] || th.foliage}
                transform={`rotate(${-30 + i*12} ${x} ${y})`} opacity="0.88" />
            ))}
          </svg>
        </>
      )}

      {/* Particules (pluie, neige, pétales, feuilles, étoiles, lucioles) */}
      <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
        {particles.map(renderParticle)}
      </div>
    </div>
  );
}

/* ------------------- Gouttes d'eau sur la vitre (pluie) ------------------- */
function GlassDroplets({ animate = true }) {
  const beads = useMemo(() => {
    const rnd = seeded(20240607);
    return Array.from({ length: 64 }, () => ({
      left: rnd() * 100, top: rnd() * 100, r: 1.5 + rnd() * 6.5,
      blur: rnd() > 0.7, squish: 0.9 + rnd() * 0.5,
    }));
  }, []);
  const trails = useMemo(() => {
    const rnd = seeded(99173);
    return Array.from({ length: 12 }, () => ({
      left: rnd() * 100, delay: rnd() * 6, dur: 3.5 + rnd() * 6,
      w: 1.5 + rnd() * 2.5, h: 36 + rnd() * 90,
    }));
  }, []);

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none", overflow: "hidden" }}>
      {/* gouttes perlées immobiles, avec reflet et réfraction */}
      {beads.map((b, i) => (
        <div key={i} style={{
          position: "absolute", left: `${b.left}%`, top: `${b.top}%`,
          width: b.r * 2, height: b.r * 2 * b.squish * 1.15,
          borderRadius: "50% 50% 50% 50% / 42% 42% 58% 58%",
          background: "radial-gradient(circle at 34% 28%, rgba(255,255,255,.6), rgba(190,220,220,.2) 52%, rgba(110,140,140,.12) 80%)",
          boxShadow: "inset 0 -1.5px 2px rgba(255,255,255,.5), inset 0 1px 1px rgba(0,0,0,.15), 0 1px 3px rgba(0,0,0,.28)",
          backdropFilter: b.r > 4 ? "blur(0.5px) brightness(1.08)" : "none",
          WebkitBackdropFilter: b.r > 4 ? "blur(0.5px) brightness(1.08)" : "none",
          filter: b.blur ? "blur(0.6px)" : "none",
        }} />
      ))}
      {/* traînées qui glissent et laissent une trace humide */}
      {trails.map((t, i) => (
        <div key={`t${i}`} style={{
          position: "absolute", left: `${t.left}%`, top: "-14%",
          width: t.w, height: t.h, borderRadius: 6,
          background: "linear-gradient(rgba(255,255,255,.04), rgba(210,230,230,.4))",
          boxShadow: "0 0 4px rgba(255,255,255,.3)",
          animation: animate ? `raindrop ${t.dur}s linear ${t.delay}s infinite` : "none",
        }}>
          {/* tête de goutte plus marquée en bas de la traînée */}
          <div style={{
            position: "absolute", bottom: -3, left: "50%", transform: "translateX(-50%)",
            width: t.w * 2.4, height: t.w * 2.8, borderRadius: "50%",
            background: "radial-gradient(circle at 35% 30%, rgba(255,255,255,.6), rgba(190,220,220,.25) 60%, transparent)",
          }} />
        </div>
      ))}
    </div>
  );
}

/* ------------------------------- Phone shell ------------------------------ */
function Phone({ children, base = C.bg }) {
  return (
    <div style={{ display: "grid", placeItems: "center", padding: "28px 16px 40px" }}>
      <div style={{
        width: 390, maxWidth: "100%", height: 800, maxHeight: "90vh", position: "relative",
        borderRadius: 44, overflow: "hidden", background: base,
        border: `1px solid ${C.line}`,
        boxShadow: "0 40px 90px -30px rgba(0,0,0,.8), inset 0 0 0 6px #0a0f0b",
        transition: "background .5s ease",
      }}>
        <div style={{
          position: "absolute", top: 12, left: "50%", transform: "translateX(-50%)",
          width: 120, height: 26, background: "#0a0f0b", borderRadius: 20, zIndex: 50,
        }} />
        {children}
      </div>
    </div>
  );
}

/* --------------------------------- NavBar --------------------------------- */
function NavBar({ tabs, tab, setTab }) {
  return (
    <div style={{
      position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 40,
      padding: "10px 14px 22px",
      background: "linear-gradient(to top, rgba(15,22,17,.96) 60%, transparent)",
    }}>
      <div style={{
        display: "flex", justifyContent: "space-around", alignItems: "center",
        background: C.panel, border: `1px solid ${C.line}`, borderRadius: 26, padding: "10px 6px",
        backdropFilter: "blur(8px)",
      }}>
        {tabs.map((t) => {
          const Icon = t.icon;
          const on = tab === t.id;
          if (t.center) {
            return (
              <button key={t.id} onClick={() => setTab(t.id)} className="nav-btn"
                aria-label="Ajouter une plante"
                style={{
                  background: "none", border: "none", cursor: "pointer",
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                  padding: "4px 10px", color: on ? "#0a0f0b" : "#0a0f0b",
                }}>
                <span style={{
                  width: 34, height: 34, borderRadius: 12,
                  background: `linear-gradient(135deg, ${C.moss}, ${C.spring})`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  boxShadow: on
                    ? "0 0 0 3px rgba(124,199,124,.28)"
                    : "0 6px 14px -6px rgba(124,199,124,.6)",
                  transition: "box-shadow .2s, transform .2s",
                }}>
                  <Plus size={22} strokeWidth={2.8} color="#0a0f0b" />
                </span>
                <span style={{ fontSize: 10, fontWeight: on ? 600 : 500, color: on ? C.spring : C.mute }}>{t.label}</span>
              </button>
            );
          }
          return (
            <button key={t.id} onClick={() => setTab(t.id)} className="nav-btn"
              style={{
                background: "none", border: "none", cursor: "pointer",
                display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                color: on ? C.spring : C.faint, padding: "4px 10px",
              }}>
              <Icon size={21} strokeWidth={on ? 2.4 : 1.8} />
              <span style={{ fontSize: 10, fontWeight: on ? 600 : 400 }}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* --------------------------- Section header bits -------------------------- */
function Header({ kicker, title, sub }) {
  return (
    <div style={{ padding: "56px 22px 14px" }}>
      <div style={{ color: C.leaf, fontSize: 12, letterSpacing: 3, textTransform: "uppercase", fontWeight: 600 }}>
        {kicker}
      </div>
      <h1 style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 34, lineHeight: 1.02, margin: "6px 0 0", letterSpacing: -0.5 }}>
        {title}
      </h1>
      {sub && <p style={{ color: C.mute, fontSize: 13.5, margin: "8px 0 0", maxWidth: 300 }}>{sub}</p>}
    </div>
  );
}

/* ================================ GARDEN ================================== */
function Garden({ garden, onOpen, goAdd, vacationActive, vacationEnd, onOpenVacation }) {
  const needWater = garden.filter((inst) => {
    const sp = byId(inst.speciesId);
    return !inst.raining && urgency(instDays(inst), sp.freq) >= 0.7;
  }).length;

  return (
    <div className="rise">
      <Header
        kicker="Bonjour 🌤"
        title="Mon jardin"
        sub={
          garden.length === 0
            ? "Votre jardin est vide — appuyez sur le bouton + pour ajouter votre première plante."
            : `${garden.length} plante${garden.length > 1 ? "s" : ""} · ${needWater} à arroser bientôt`
        }
      />
      <div style={{ padding: "0 22px" }}>
        {vacationActive && (
          <div onClick={onOpenVacation} role="button" style={{
            cursor: "pointer", display: "flex", alignItems: "center", gap: 10, marginBottom: 14,
            padding: "12px 14px", borderRadius: 16,
            background: "rgba(109,181,232,.12)", border: `1px solid ${C.water}`,
          }}>
            <div style={{
              width: 34, height: 34, borderRadius: 11, flexShrink: 0,
              background: "rgba(109,181,232,.18)", display: "grid", placeItems: "center",
            }}><Plane size={17} color={C.water} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.water }}>Mode Vacances actif</div>
              <div style={{ color: C.mute, fontSize: 11.5, marginTop: 1 }}>
                Rappels en pause · série préservée{vacationEnd ? ` · retour le ${fmtDate(new Date(vacationEnd).getTime())}` : ""}
              </div>
            </div>
            <ChevronRight size={18} color={C.faint} />
          </div>
        )}
        {garden.length === 0 ? (
          <EmptyGarden goAdd={goAdd} />
        ) : (
          <>
            <HealthBanner needWater={needWater} total={garden.length} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 18 }}>
              {garden.map((inst, i) => {
                const sp = byId(inst.speciesId);
                const u = urgency(instDays(inst), sp.freq);
                return <PlantCard key={inst.uid} inst={inst} sp={sp} u={u} delay={i * 70} onOpen={onOpen} />;
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function EmptyGarden({ goAdd }) {
  return (
    <div style={{
      marginTop: 30, padding: "40px 24px", textAlign: "center",
      background: `linear-gradient(135deg, ${C.panel2}, ${C.panel})`,
      border: `1px dashed ${C.line}`, borderRadius: 24,
    }}>
      <div style={{ fontSize: 54, opacity: 0.5 }}>🪴</div>
      <div style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 19, marginTop: 12 }}>
        Aucune plante pour l'instant
      </div>
      <p style={{ color: C.mute, fontSize: 13.5, lineHeight: 1.5, margin: "8px auto 16px", maxWidth: 260 }}>
        Ajoutez votre première plante pour commencer votre jardin.
      </p>
      <button onClick={goAdd} style={{
        display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 20px", borderRadius: 16,
        border: "none", cursor: "pointer", fontFamily: SANS, fontWeight: 700, fontSize: 14,
        background: `linear-gradient(90deg, ${C.moss}, ${C.spring})`, color: "#0a0f0b",
        boxShadow: "0 10px 24px -8px rgba(124,199,124,.5)",
      }}>
        <Plus size={18} /> Ajouter une plante
      </button>
    </div>
  );
}

function HealthBanner({ needWater, total }) {
  const ok = total - needWater;
  return (
    <div style={{
      background: `linear-gradient(135deg, ${C.panel2}, ${C.panel})`,
      border: `1px solid ${C.line}`, borderRadius: 22, padding: 18,
      display: "flex", alignItems: "center", gap: 16,
    }}>
      <div style={{ position: "relative", width: 56, height: 56 }}>
        <Ring value={ok / total} color={C.leaf} />
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontFamily: SERIF, fontWeight: 900, fontSize: 18 }}>
          {ok}/{total}
        </div>
      </div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 15 }}>État du jardin</div>
        <div style={{ color: C.mute, fontSize: 12.5, marginTop: 2 }}>
          {needWater === 0 ? "Tout va bien aujourd'hui 🌿" : `${needWater} plante${needWater > 1 ? "s" : ""} réclame${needWater > 1 ? "nt" : ""} de l'eau`}
        </div>
      </div>
    </div>
  );
}

function Ring({ value, color, size = 56, stroke = 5 }) {
  const v = Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={C.line} strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - v)}
        style={{ transition: "stroke-dashoffset 1s ease" }} />
    </svg>
  );
}

function PlantCard({ inst, sp, u, delay, onOpen }) {
  const col = urgencyColor(u);
  const raining = inst.raining;
  const pers = personaOf(sp.personality);
  const showSpecies = inst.nickname !== sp.common;
  const nw = nextWatering(inst, sp);
  return (
    <div className="card rise" onClick={() => onOpen(inst.uid)}
      style={{
        animationDelay: `${delay}ms`, cursor: "pointer",
        background: C.panel, border: `1px solid ${C.line}`, borderRadius: 20, padding: 14,
        overflow: "hidden", position: "relative",
      }}>
      <div style={{
        position: "absolute", top: -20, right: -16, fontSize: 76, opacity: 0.16,
        transform: "rotate(-12deg)",
      }}><PlantGlyph sp={sp} size={76} /></div>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <PlantGlyph sp={sp} size={30} />
        <span title={pers.label} style={{ fontSize: 15 }}>{pers.emoji}</span>
        {nw.state === "done" && !raining && (
          <span title="Arrosée récemment" style={{
            marginLeft: "auto", width: 22, height: 22, borderRadius: "50%",
            background: "rgba(124,199,124,.18)", border: `1px solid ${C.spring}`,
            display: "grid", placeItems: "center", color: C.spring,
          }}>
            <Check size={13} />
          </span>
        )}
      </div>
      <div style={{ fontWeight: 600, fontSize: 14, marginTop: 8, lineHeight: 1.1 }}>{inst.nickname}</div>
      <div style={{ color: C.faint, fontSize: 11, fontStyle: "italic" }}>
        {showSpecies ? sp.common : sp.name}
      </div>
      {inst.room && roomOf(inst.room) && (
        <div style={{ display: "inline-flex", alignItems: "center", gap: 3, marginTop: 5,
          fontSize: 10, color: C.mute, background: C.panel2, border: `1px solid ${C.line}`,
          borderRadius: 8, padding: "2px 7px" }}>
          {roomOf(inst.room).emoji} {roomOf(inst.room).label}
        </div>
      )}

      <div style={{ marginTop: 12 }}>
        {/* Compte à rebours avant le prochain arrosage */}
        <div style={{
          display: "flex", alignItems: "center", gap: 5, fontSize: 11.5, fontWeight: 700,
          color: raining ? C.water : nw.color, marginBottom: 6,
        }}>
          {raining ? <CloudRain size={13} />
            : nw.state === "done" ? <Clock size={13} />
            : <Droplet size={13} />}
          {raining
            ? "Pluie — reporté"
            : nw.state === "done"
              ? `Prochain arrosage dans ${nw.remaining} jour${nw.remaining > 1 ? "s" : ""}`
              : nw.label}
        </div>
        <div style={{ height: 6, background: C.line, borderRadius: 6, overflow: "hidden" }}>
          <div style={{
            width: `${Math.round((raining ? 0.3 : u) * 100)}%`, height: "100%",
            background: raining ? C.water : nw.state === "done" ? C.spring : nw.color, borderRadius: 6, transition: "width .8s ease",
          }} />
        </div>
      </div>
    </div>
  );
}

/* =============================== CALENDAR ================================= */
function CalendarView({ garden, onOpen, onWater, onDefer, showSun = true, vacationActive, vacationStart, vacationEnd, onOpenVacation }) {
  const [view, setView] = useState("day");
  const views = [
    { id: "day", label: "Jour" },
    { id: "week", label: "Semaine" },
    { id: "month", label: "Mois" },
  ];

  return (
    <div className="rise">
      <Header kicker="Entretien intelligent" title="Calendrier" sub="Tâches et rappels ajustés selon l'espèce, la saison et la météo locale." />
      <div style={{ padding: "0 22px" }}>
        {vacationActive && (
          <div onClick={onOpenVacation} role="button" style={{
            cursor: "pointer", display: "flex", alignItems: "center", gap: 10, marginBottom: 14,
            padding: "12px 14px", borderRadius: 16,
            background: "rgba(109,181,232,.12)", border: `1px solid ${C.water}`,
          }}>
            <div style={{
              width: 34, height: 34, borderRadius: 11, flexShrink: 0,
              background: "rgba(109,181,232,.18)", display: "grid", placeItems: "center",
            }}><Plane size={17} color={C.water} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: C.water }}>Mode Vacances actif</div>
              <div style={{ color: C.mute, fontSize: 11.5, marginTop: 1 }}>
                Rappels en pause · série préservée{vacationEnd ? ` · retour le ${fmtDate(new Date(vacationEnd).getTime())}` : ""}
              </div>
            </div>
            <ChevronRight size={18} color={C.faint} />
          </div>
        )}
        <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
          {views.map((v) => (
            <button key={v.id} onClick={() => setView(v.id)}
              style={{
                flex: 1, padding: "9px 0", borderRadius: 14, cursor: "pointer", fontSize: 13, fontWeight: 600,
                border: `1px solid ${view === v.id ? C.leaf : C.line}`,
                background: view === v.id ? "rgba(124,199,124,.12)" : C.panel,
                color: view === v.id ? C.spring : C.mute, transition: "all .2s",
              }}>{v.label}</button>
          ))}
        </div>

        <WeatherStrip show={garden.length > 0} />

        {view === "day" && <DayView garden={garden} onOpen={onOpen} onWater={onWater} />}
        {view === "week" && <WeekView garden={garden} onOpen={onOpen} onDefer={onDefer} showSun={showSun} vac={vacationActive ? { start: vacationStart, end: vacationEnd } : null} />}
        {view === "month" && <MonthView garden={garden} onOpen={onOpen} onDefer={onDefer} showSun={showSun} vac={vacationActive ? { start: vacationStart, end: vacationEnd } : null} />}
      </div>
    </div>
  );
}

function WeatherStrip({ show = true }) {
  if (!show) return null;
  const rainy = isRainyDay(Date.now());
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", marginBottom: 16,
      background: rainy
        ? "linear-gradient(135deg, rgba(109,181,232,.14), rgba(109,181,232,.04))"
        : "linear-gradient(135deg, rgba(232,196,104,.12), rgba(232,196,104,.03))",
      border: `1px solid ${C.line}`, borderRadius: 18,
    }}>
      {rainy ? <CloudRain size={26} color={C.water} /> : <Sun size={26} color={C.sun} />}
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>
          {rainy ? "Pluie prévue aujourd'hui" : "Temps sec aujourd'hui"}
        </div>
        <div style={{ color: C.mute, fontSize: 11.5 }}>
          {rainy
            ? "Vous pouvez reporter l'arrosage des plantes d'extérieur."
            : "Pensez à arroser vos plantes qui en ont besoin."}
        </div>
      </div>
    </div>
  );
}

function DayView({ garden, onOpen, onWater }) {
  const items = garden
    .map((inst) => ({ inst, sp: byId(inst.speciesId) }))
    .sort((a, b) => urgency(instDays(b.inst), b.sp.freq) - urgency(instDays(a.inst), a.sp.freq));

  if (items.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "30px 20px", color: C.mute, fontSize: 13.5 }}>
        Aucune tâche prévue — ajoutez des plantes à votre jardin pour les voir ici. 🌱
      </div>
    );
  }

  return (
    <div>
      <div style={{ color: C.faint, fontSize: 12, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 10 }}>
        Aujourd'hui
      </div>
      {items.map(({ inst, sp }, i) => {
        const u = urgency(instDays(inst), sp.freq);
        const col = urgencyColor(u);
        const done = instDays(inst) === 0;
        return (
          <div key={inst.uid} className="card rise" onClick={() => onOpen(inst.uid)}
            style={{
              animationDelay: `${i * 60}ms`, cursor: "pointer", marginBottom: 10,
              display: "flex", alignItems: "center", gap: 14, padding: 14,
              background: C.panel, border: `1px solid ${C.line}`, borderRadius: 18,
              borderLeft: `3px solid ${inst.raining ? C.water : done ? C.leaf : col}`,
            }}>
            <div style={{ fontSize: 30 }}><PlantGlyph sp={sp} size={30} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>{inst.nickname}</div>
              <div style={{ color: C.mute, fontSize: 11.5 }}>{sp.water} ml · {sp.soil}</div>
            </div>
            {inst.raining ? (
              <span style={{ fontSize: 11, color: C.water, display: "flex", alignItems: "center", gap: 4 }}>
                <CloudRain size={13} /> Reporté
              </span>
            ) : (
              <DropButton color={col} done={done} onWater={() => onWater(inst.uid)} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function DropButton({ color, done, onWater }) {
  return (
    <button onClick={(e) => { e.stopPropagation(); onWater(); }}
      style={{
        width: 42, height: 42, borderRadius: 14, cursor: "pointer",
        border: `1px solid ${done ? C.leaf : color}`,
        background: done ? "rgba(124,199,124,.18)" : "rgba(255,255,255,.02)",
        display: "grid", placeItems: "center", color: done ? C.spring : color,
        transition: "all .25s",
      }}>
      {done ? <Check size={18} /> : <Droplet size={18} />}
    </button>
  );
}

/* Construit la carte des tâches d'arrosage par jour à partir du jardin réel.
   → { 'AAAA-MM-JJ': [{inst, sp}], ... } */
function buildSchedule(garden, horizon = 62) {
  const map = {};
  garden.forEach((inst) => {
    const sp = byId(inst.speciesId);
    wateringDays(inst, sp, horizon).forEach((k) => {
      (map[k] = map[k] || []).push({ inst, sp });
    });
  });
  return map;
}

const FR_DAYS = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

/* Un timestamp tombe-t-il dans la période de vacances ? (bornes incluses) */
function inVacation(ts, vac) {
  if (!vac || !vac.start || !vac.end) return false;
  const k = dayKey(ts);
  return k >= vac.start && k <= vac.end;
}
const FR_MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];

/* Petit panneau de détail des tâches d'un jour. */
function DayDetail({ dateTs, tasks, rainy, onOpen, onDefer, onClose }) {
  const d = new Date(dateTs);
  const isToday = dayKey(dateTs) === dayKey();
  return (
    <div style={{
      marginTop: 14, padding: 16, borderRadius: 18, background: C.panel, border: `1px solid ${C.leaf}`,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 15 }}>
            {d.getDate()} {FR_MONTHS[d.getMonth()]}
          </div>
          <span style={{ display: "flex", alignItems: "center", gap: 4, color: C.mute, fontSize: 12 }}>
            {rainy ? <CloudRain size={13} color={C.water} /> : isSunnyDay(dateTs) ? <Sun size={13} color={C.sun} /> : null}
            {dayTemp(dateTs)}°C
          </span>
        </div>
        <button onClick={onClose} style={{
          width: 26, height: 26, borderRadius: 9, background: C.panel2, border: `1px solid ${C.line}`,
          color: C.mute, cursor: "pointer", display: "grid", placeItems: "center",
        }}><X size={13} /></button>
      </div>

      {rainy && (
        <div style={{
          display: "flex", alignItems: "center", gap: 8, padding: "9px 12px", marginBottom: 10,
          background: "rgba(109,181,232,.12)", border: `1px solid ${C.line}`, borderRadius: 12,
          color: C.water, fontSize: 12.5, fontWeight: 600,
        }}>
          <CloudRain size={15} /> Pluie prévue — arrosage extérieur reportable
        </div>
      )}

      {tasks.length === 0 ? (
        <div style={{ color: C.mute, fontSize: 12.5 }}>Aucune tâche d'entretien ce jour-là.</div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {tasks.map(({ inst, sp }) => {
            const nw = nextWatering(inst, sp);
            const urgent = nw.state === "today"; // arrosage immédiat
            const baseDue = dayKey(startOfDay(inst.lastWatered) + sp.freq * DAY);
            const deferred = inst.deferDay === baseDue;
            // report possible seulement le jour de l'échéance (ou en retard), pas déjà reporté
            const canDefer = onDefer && !inst.raining && !deferred && (nw.state === "today" || nw.state === "soon");
            return (
              <div key={inst.uid} onClick={() => onOpen(inst.uid)} className="card"
                style={{
                  cursor: "pointer", display: "flex", alignItems: "center", gap: 12, padding: "10px 12px",
                  background: urgent ? "rgba(201,123,90,.12)" : C.panel2,
                  border: `1px solid ${urgent ? C.clay : C.line}`, borderRadius: 12,
                  borderLeft: `3px solid ${nw.color}`,
                }}>
                <PlantGlyph sp={sp} size={24} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{inst.nickname}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 700, color: nw.color, marginTop: 1 }}>
                    {nw.state === "done" ? <Clock size={11} /> : <Droplet size={11} />}
                    {deferred ? "Reporté à demain"
                      : nw.state === "done"
                        ? `Déjà arrosée · prochain dans ${nw.remaining} jour${nw.remaining > 1 ? "s" : ""}`
                        : nw.label}
                  </div>
                </div>
                {canDefer ? (
                  <button onClick={(e) => { e.stopPropagation(); onDefer(inst.uid); }}
                    title="Reporter d'un jour" style={{
                      padding: "7px 10px", borderRadius: 10, cursor: "pointer",
                      border: `1px solid ${C.line}`, background: C.panel, color: C.mute,
                      fontFamily: SANS, fontWeight: 600, fontSize: 11, display: "flex", alignItems: "center", gap: 4,
                    }}>
                    <Clock size={12} /> +1 j
                  </button>
                ) : (
                  <span style={{ color: C.faint, fontSize: 10.5 }}>{sp.water} ml</span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function WeekView({ garden, onOpen, onDefer, showSun = true, vac = null }) {
  const [sel, setSel] = useState(null); // ts du jour sélectionné
  const schedule = useMemo(() => buildSchedule(garden), [garden]);

  // 7 jours à partir du lundi de la semaine courante
  const today0 = startOfDay(Date.now());
  const dow = (new Date(today0).getDay() + 6) % 7; // 0 = lundi
  const monday = today0 - dow * DAY;
  const week = Array.from({ length: 7 }, (_, i) => monday + i * DAY);

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6 }}>
        {week.map((ts, i) => {
          const k = dayKey(ts);
          const tasks = schedule[k] || [];
          const rainy = isRainyDay(ts);
          const isToday = ts === today0;
          const active = sel === ts;
          const vacay = inVacation(ts, vac);
          return (
            <div key={ts} className="rise" style={{ animationDelay: `${i * 40}ms` }}>
              <div style={{ textAlign: "center", fontSize: 11, color: C.mute, marginBottom: 6 }}>{FR_DAYS[i]}</div>
              <button onClick={() => setSel(active ? null : ts)}
                style={{
                  width: "100%", height: 78, borderRadius: 14, cursor: "pointer",
                  background: active ? "rgba(124,199,124,.12)" : vacay ? "rgba(109,181,232,.16)" : C.panel,
                  border: `1px solid ${active || isToday ? C.leaf : vacay ? C.water : C.line}`,
                  display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start",
                  padding: "7px 2px", gap: 4, position: "relative",
                }}>
                {vacay && (
                  <Plane size={11} color={C.water}
                    style={{ position: "absolute", top: 5, right: 5, opacity: 0.9 }} />
                )}
                <span style={{ fontSize: 12, fontWeight: isToday ? 800 : 500, color: isToday ? C.spring : vacay ? C.water : C.ink }}>
                  {new Date(ts).getDate()}
                </span>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                  {tasks.length > 0 && (
                    <span style={{ display: "flex", alignItems: "center", gap: 2, color: C.leaf, fontSize: 10, fontWeight: 700 }}>
                      <Droplet size={12} />{tasks.length > 1 ? tasks.length : ""}
                    </span>
                  )}
                  {rainy && <CloudRain size={12} color={C.water} />}
                  {showSun && isSunnyDay(ts) && <Sun size={12} color={C.sun} />}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      {sel !== null && (
        <DayDetail dateTs={sel} tasks={schedule[dayKey(sel)] || []} rainy={isRainyDay(sel)}
          onOpen={onOpen} onDefer={onDefer} onClose={() => setSel(null)} />
      )}
    </div>
  );
}

function MonthView({ garden, onOpen, onDefer, showSun = true, vac = null }) {
  const [sel, setSel] = useState(null);
  const schedule = useMemo(() => buildSchedule(garden), [garden]);

  const now = new Date();
  const year = now.getFullYear(), month = now.getMonth();
  const today0 = startOfDay(Date.now());
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDow = (new Date(year, month, 1).getDay() + 6) % 7; // 0 = lundi

  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d).getTime());

  return (
    <div>
      <div style={{ textAlign: "center", fontSize: 13, fontWeight: 600, color: C.mute, marginBottom: 10 }}>
        {FR_MONTHS[month]} {year}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3, marginBottom: 6 }}>
        {FR_DAYS.map((d) => (
          <div key={d} style={{ textAlign: "center", fontSize: 9.5, color: C.faint, fontWeight: 600 }}>{d}</div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4 }}>
        {cells.map((ts, i) => {
          if (ts === null) return <div key={`e${i}`} />;
          const k = dayKey(ts);
          const tasks = schedule[k] || [];
          const rainy = isRainyDay(ts);
          const isToday = ts === today0;
          const active = sel === ts;
          const vacay = inVacation(ts, vac);
          return (
            <button key={ts} onClick={() => setSel(active ? null : ts)}
              style={{
                aspectRatio: "1", borderRadius: 10, cursor: "pointer",
                background: active ? "rgba(124,199,124,.14)" : vacay ? "rgba(109,181,232,.16)" : C.panel,
                border: `1px solid ${active || isToday ? C.leaf : vacay ? C.water : C.line}`,
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2,
                position: "relative", padding: 0,
              }}>
              <span style={{ fontSize: 10.5, color: isToday ? C.spring : vacay ? C.water : C.mute, fontWeight: isToday ? 800 : 400 }}>
                {new Date(ts).getDate()}
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 2, height: 13 }}>
                {tasks.length > 0 && <Droplet size={11} color={C.leaf} />}
                {rainy && <CloudRain size={11} color={C.water} />}
                {showSun && isSunnyDay(ts) && <Sun size={11} color={C.sun} />}
              </div>
            </button>
          );
        })}
      </div>

      {sel !== null && (
        <DayDetail dateTs={sel} tasks={schedule[dayKey(sel)] || []} rainy={isRainyDay(sel)}
          onOpen={onOpen} onDefer={onDefer} onClose={() => setSel(null)} />
      )}
    </div>
  );
}

/* ================================ HERBIER ================================= */
function Herbier({ onOpen }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const list = useMemo(() => PLANTS.filter((p) => {
    const mq = (p.name + p.common).toLowerCase().includes(q.toLowerCase());
    return mq && matchFilter(p, filter);
  }), [q, filter]);

  return (
    <div className="rise">
      <Header kicker="Encyclopédie botanique" title="Herbier" sub="Le catalogue de toutes les espèces et leurs fiches détaillées." />
      <div style={{ padding: "0 22px" }}>
        <div style={{
          display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", marginBottom: 12,
          background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16,
        }}>
          <Search size={17} color={C.faint} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher une espèce…"
            style={{ flex: 1, background: "none", border: "none", outline: "none", color: C.ink, fontSize: 14, fontFamily: SANS }} />
        </div>

        <FilterBar filter={filter} setFilter={setFilter} />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {list.map((p, i) => {
            const pers = personaOf(p.personality);
            return (
              <div key={p.id} className="card rise" onClick={() => onOpen(p.id)}
                style={{
                  animationDelay: `${i * 50}ms`, cursor: "pointer", aspectRatio: "1",
                  background: C.panel, border: `1px solid ${C.line}`,
                  borderRadius: 18, padding: 14, display: "flex", flexDirection: "column",
                  justifyContent: "space-between", position: "relative", overflow: "hidden",
                }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 10, color: C.faint, fontFamily: SERIF }}>
                    №{String(PLANTS.indexOf(p) + 1).padStart(3, "0")}
                  </span>
                  <span title={pers.label} style={{ fontSize: 14 }}>{pers.emoji}</span>
                </div>
                <div style={{ fontSize: 46, textAlign: "center" }}><PlantGlyph sp={p} size={46} /></div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 12.5, color: C.ink }}>{p.common}</div>
                  <Diff level={p.difficulty} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================== ADD SCREEN =============================== */
function AddScreen({ garden, onAdd, onOpenSpecies }) {
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState("all");
  const [picked, setPicked] = useState(null); // species id
  const [nickname, setNickname] = useState("");
  const [flash, setFlash] = useState(null);

  const list = useMemo(
    () => PLANTS.filter((p) =>
      (p.name + p.common).toLowerCase().includes(q.toLowerCase()) && matchFilter(p, filter)
    ),
    [q, filter]
  );
  const countOf = (id) => garden.filter((g) => g.speciesId === id).length;

  const confirm = () => {
    if (!picked) return;
    onAdd(picked, nickname);
    const sp = byId(picked);
    setFlash(`${nickname.trim() || sp.common} a rejoint votre jardin 🌱`);
    setPicked(null);
    setNickname("");
    setTimeout(() => setFlash(null), 2600);
  };

  return (
    <div className="rise">
      <Header kicker="Nouvelle pensionnaire" title="Ajouter une plante" sub="Choisissez une espèce, donnez-lui un nom, et accueillez-la dans votre jardin." />
      <div style={{ padding: "0 22px" }}>
        {flash && (
          <div className="rise" style={{
            display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", marginBottom: 14,
            background: "rgba(124,199,124,.12)", border: `1px solid ${C.leaf}`, borderRadius: 14,
            color: C.spring, fontSize: 13, fontWeight: 600,
          }}>
            <Check size={16} /> {flash}
          </div>
        )}

        <div style={{
          display: "flex", alignItems: "center", gap: 10, padding: "11px 14px", marginBottom: 16,
          background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16,
        }}>
          <Search size={17} color={C.faint} />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher une espèce à ajouter…"
            style={{ flex: 1, background: "none", border: "none", outline: "none", color: C.ink, fontSize: 14, fontFamily: SANS }} />
        </div>

        <FilterBar filter={filter} setFilter={setFilter} />

        {list.length === 0 && (
          <div style={{ textAlign: "center", padding: "28px 20px", color: C.mute, fontSize: 13 }}>
            Aucune plante ne correspond à ce filtre. 🌱
          </div>
        )}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {list.map((p, i) => {
            const n = countOf(p.id);
            const sel = picked === p.id;
            const pers = personaOf(p.personality);
            return (
              <React.Fragment key={p.id}>
                <div className="card rise"
                  onClick={() => { setPicked(sel ? null : p.id); setNickname(""); }}
                  style={{
                    animationDelay: `${i * 40}ms`, cursor: "pointer",
                    background: sel ? "rgba(124,199,124,.10)" : C.panel,
                    border: `1px solid ${sel ? C.leaf : C.line}`, borderRadius: 18, padding: 14,
                    position: "relative", overflow: "hidden",
                  }}>
                  {n > 0 && (
                    <span style={{
                      position: "absolute", top: 10, right: 10, fontSize: 10.5, fontWeight: 700,
                      background: C.panel2, color: C.spring, border: `1px solid ${C.line}`,
                      borderRadius: 20, padding: "2px 8px",
                    }}>×{n}</span>
                  )}
                  <div style={{ fontSize: 38, textAlign: "center" }}><PlantGlyph sp={p} size={38} /></div>
                  <div style={{ fontWeight: 600, fontSize: 13, marginTop: 6, textAlign: "center" }}>{p.common}</div>
                  <div style={{ color: C.faint, fontSize: 10.5, fontStyle: "italic", textAlign: "center" }}>{p.name}</div>
                  <div style={{ display: "flex", justifyContent: "center", marginTop: 6 }}>
                    <Diff level={p.difficulty} />
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); onOpenSpecies(p.id); }}
                    style={{
                      marginTop: 10, width: "100%", padding: "6px 0", borderRadius: 10, cursor: "pointer",
                      background: "none", border: `1px solid ${C.line}`, color: C.mute, fontSize: 11,
                      fontFamily: SANS, display: "flex", alignItems: "center", justifyContent: "center", gap: 5,
                    }}>
                    <Info size={12} /> Voir la fiche
                  </button>
                </div>

                {/* Panneau d'ajout INLINE — apparaît juste sous la plante choisie */}
                {sel && (
                  <div className="rise" style={{
                    gridColumn: "1 / -1",
                    background: `linear-gradient(135deg, ${pers.color}1f, ${C.panel})`,
                    border: `1px solid ${C.leaf}`, borderRadius: 18, padding: 16,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span style={{ fontSize: 34 }}><PlantGlyph sp={p} size={34} /></span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 17, lineHeight: 1.1 }}>{p.common}</div>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: 5, marginTop: 4, fontSize: 11.5, fontWeight: 600, color: pers.color }}>
                          {pers.emoji} {pers.label}
                        </div>
                      </div>
                      <button onClick={() => setPicked(null)} style={{
                        width: 28, height: 28, borderRadius: 10, background: C.panel,
                        border: `1px solid ${C.line}`, color: C.mute, cursor: "pointer",
                        display: "grid", placeItems: "center",
                      }}><X size={14} /></button>
                    </div>

                    <div style={{ color: C.mute, fontSize: 12, margin: "12px 0 6px" }}>
                      Donnez-lui un petit nom (optionnel)
                    </div>
                    <input value={nickname} autoFocus onChange={(e) => setNickname(e.target.value)}
                      placeholder={p.common}
                      onKeyDown={(e) => { if (e.key === "Enter") confirm(); }}
                      style={{
                        width: "100%", padding: "11px 14px", borderRadius: 13, color: C.ink, fontSize: 14,
                        background: C.panel, border: `1px solid ${C.line}`, outline: "none", fontFamily: SANS,
                      }} />

                    <button onClick={confirm} style={{
                      width: "100%", marginTop: 12, padding: "14px 0", borderRadius: 16, cursor: "pointer",
                      border: "none", fontFamily: SANS, fontWeight: 700, fontSize: 15,
                      background: `linear-gradient(90deg, ${C.moss}, ${C.spring})`, color: "#0a0f0b",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                      boxShadow: "0 10px 24px -8px rgba(124,199,124,.5)",
                    }}>
                      <Plus size={18} /> Ajouter à mon jardin
                    </button>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Diff({ level }) {
  return (
    <div style={{ display: "flex", gap: 3, marginTop: 5 }}>
      {[1, 2, 3].map((n) => (
        <span key={n} style={{ width: 13, height: 4, borderRadius: 4, background: n <= level ? (level === 3 ? C.clay : level === 2 ? C.sun : C.leaf) : C.line }} />
      ))}
    </div>
  );
}

/* ================================ PROFILE ================================= */
function Profile({ garden, stats, onOpenPersona, onOpenOptions, onOpenVacation, onOpenDiagnostic }) {
  const profile = useMemo(() => computeProfile(garden), [garden]);
  const revealed = garden.length >= REVEAL_THRESHOLD;
  const dom = revealed ? PERSO_TYPES[profile.dominant] : null;
  const missing = REVEAL_THRESHOLD - garden.length;

  const speciesCount = useMemo(() => new Set(garden.map((g) => g.speciesId)).size, [garden]);
  const completion = Math.round((speciesCount / PLANTS.length) * 100);
  const rank = rankOf(garden.length);

  const statCards = [
    { label: "Plantes", value: garden.length, icon: Leaf, c: C.leaf },
    { label: "Espèces", value: `${speciesCount}/${PLANTS.length}`, icon: BookOpen, c: C.spring },
    { label: "Série", value: `${stats.streak} j`, icon: Flame, c: C.clay },
    { label: "Arrosages", value: stats.waterCount, icon: Droplet, c: C.water },
  ];

  return (
    <div className="rise">
      <Header kicker="Votre parcours" title="Profil" />
      <div style={{ padding: "0 22px" }}>
        {/* Rang / niveau */}
        <div style={{
          background: `linear-gradient(135deg, ${C.panel2}, ${C.panel})`,
          border: `1px solid ${C.line}`, borderRadius: 22, padding: 18,
          display: "flex", alignItems: "center", gap: 16,
        }}>
          <div style={{ fontSize: 42 }}>{rank.emoji}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11.5, color: C.faint, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }}>
              Niveau {rank.level}
            </div>
            <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 20, lineHeight: 1.1 }}>{rank.name}</div>
            <div style={{ color: C.mute, fontSize: 11.5, marginTop: 3 }}>
              {rank.next
                ? `Encore ${rank.next.min - garden.length} plante${rank.next.min - garden.length > 1 ? "s" : ""} pour « ${rank.next.name} »`
                : "Rang maximal atteint 🏆"}
            </div>
          </div>
        </div>

        {/* Stats principales */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 14 }}>
          {statCards.map((s, i) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="rise" style={{
                animationDelay: `${i * 60}ms`,
                background: C.panel, border: `1px solid ${C.line}`, borderRadius: 18, padding: "15px 14px",
                display: "flex", alignItems: "center", gap: 12,
              }}>
                <Icon size={20} color={s.c} />
                <div>
                  <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 20, lineHeight: 1 }}>{s.value}</div>
                  <div style={{ color: C.mute, fontSize: 11, marginTop: 2 }}>{s.label}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Collection complétée */}
        <div style={{
          marginTop: 14, background: C.panel, border: `1px solid ${C.line}`, borderRadius: 18, padding: 16,
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
            <span style={{ fontSize: 13, color: C.mute }}>Collection complétée</span>
            <span style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 18 }}>{completion}%</span>
          </div>
          <div style={{ height: 8, background: C.line, borderRadius: 8, overflow: "hidden" }}>
            <div style={{ width: `${completion}%`, height: "100%", background: `linear-gradient(90deg, ${C.moss}, ${C.spring})`, borderRadius: 8, transition: "width .8s" }} />
          </div>
        </div>

        {/* Date d'inscription */}
        <div style={{
          marginTop: 14, display: "flex", alignItems: "center", gap: 10,
          color: C.mute, fontSize: 12.5, padding: "12px 16px",
          background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16,
        }}>
          <Calendar size={15} color={C.faint} /> Membre depuis le {fmtDate(stats.joinedAt)}
        </div>

        {/* Personnalité botanique — aperçu minimal, cliquable */}
        <SectionTitle icon={Sparkles} text="Personnalité botanique" />
        {!revealed ? (
          <LockedPersona missing={missing} count={garden.length} />
        ) : (
          <div className="card" onClick={onOpenPersona} role="button"
            style={{
              cursor: "pointer", borderRadius: 22, padding: 20, position: "relative", overflow: "hidden",
              background: `linear-gradient(150deg, ${dom.color}, ${dom.color}55)`,
            }}>
            <div style={{ position: "absolute", top: -24, right: -16, fontSize: 110, opacity: 0.22 }}>{dom.emoji}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 58, height: 58, borderRadius: 18, flexShrink: 0,
                background: "rgba(255,255,255,.18)", backdropFilter: "blur(4px)",
                display: "grid", placeItems: "center", fontSize: 30,
              }}>{dom.emoji}</div>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 22, margin: 0, color: "#fff", lineHeight: 1.05 }}>
                  {dom.label}
                </h2>
                <p style={{ color: "rgba(255,255,255,.9)", fontSize: 12.5, margin: "5px 0 0", fontStyle: "italic" }}>
                  {dom.tagline}
                </p>
              </div>
              <ChevronRight size={22} color="rgba(255,255,255,.85)" />
            </div>
            <div style={{ marginTop: 12, fontSize: 11.5, color: "rgba(255,255,255,.8)", display: "flex", alignItems: "center", gap: 6 }}>
              Appuyez pour explorer votre personnalité en détail
            </div>
          </div>
        )}

        {/* Réglages / Options */}
        <SectionTitle icon={Sparkles} text="Réglages" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div className="card" onClick={onOpenOptions} role="button"
            style={{
              cursor: "pointer", display: "flex", alignItems: "center", gap: 12, padding: "15px 16px",
              background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16,
            }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12, flexShrink: 0,
              background: "rgba(124,199,124,.12)", display: "grid", placeItems: "center",
            }}><Settings size={19} color={C.leaf} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Options</div>
              <div style={{ color: C.mute, fontSize: 11.5, marginTop: 1 }}>Thème, animations, affichage…</div>
            </div>
            <ChevronRight size={20} color={C.faint} />
          </div>

          <div className="card" onClick={onOpenVacation} role="button"
            style={{
              cursor: "pointer", display: "flex", alignItems: "center", gap: 12, padding: "15px 16px",
              background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16,
            }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12, flexShrink: 0,
              background: "rgba(109,181,232,.12)", display: "grid", placeItems: "center",
            }}><Plane size={19} color={C.water} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Mode Vacances</div>
              <div style={{ color: C.mute, fontSize: 11.5, marginTop: 1 }}>Préparez votre jardin avant de partir</div>
            </div>
            <ChevronRight size={20} color={C.faint} />
          </div>

          <div className="card" onClick={onOpenDiagnostic} role="button"
            style={{
              cursor: "pointer", display: "flex", alignItems: "center", gap: 12, padding: "15px 16px",
              background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16,
            }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12, flexShrink: 0,
              background: "rgba(232,196,104,.12)", display: "grid", placeItems: "center",
            }}><Stethoscope size={19} color={C.sun} /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, fontSize: 14 }}>Diagnostic</div>
              <div style={{ color: C.mute, fontSize: 11.5, marginTop: 1 }}>Ma plante a un problème — trouver la cause</div>
            </div>
            <ChevronRight size={20} color={C.faint} />
          </div>
        </div>

        <div style={{ height: 30 }} />
      </div>
    </div>
  );
}

/* ============================== OPTIONS SHEET ============================= */
/* ============================== MODE VACANCES ============================ */
/* Génère, pour une plante et une durée d'absence, un plan avant/pendant/retour. */
function vacationPlanFor(inst, sp, days) {
  const tags = sp.tags || [];
  const isDesert = tags.includes("desert") || sp.id === "cactus" || sp.id === "aloe" || /cactus|aloe|succulent/i.test(sp.common);
  const isTropical = tags.includes("tropical") || /tropic/i.test(sp.origin || "");
  const lightStr = (sp.light || "").toLowerCase();
  const needsBrightDirect = lightStr.includes("soleil") && !lightStr.includes("indirect") && !lightStr.includes("mi-ombre");

  // Marge de survie : combien de jours la plante tient sans eau ≈ fréquence × facteur.
  const factor = isDesert ? 3.2 : isTropical ? 1.15 : 1.6;
  const survival = Math.round(sp.freq * factor);

  // Niveau de risque selon le ratio absence / survie.
  const ratio = days / Math.max(1, survival);
  let risk, riskColor;
  if (ratio <= 0.8) { risk = "Faible"; riskColor = C.leaf; }
  else if (ratio <= 1.3) { risk = "Moyen"; riskColor = C.sun; }
  else { risk = "Élevé"; riskColor = C.clay; }

  // Avant le départ
  const before = [];
  before.push(isDesert
    ? "Arrosez légèrement la veille du départ (un excès est risqué pour cette plante)."
    : "Arrosez abondamment le matin du départ pour saturer le terreau.");
  before.push(needsBrightDirect
    ? "Éloignez-la du soleil direct : placez-la en lumière vive mais indirecte pour limiter l'évaporation."
    : "Placez-la dans une pièce lumineuse sans soleil direct, à température stable.");
  if (!isDesert) before.push("Regroupez-la avec vos autres plantes : l'humidité partagée crée un micro-climat qui ralentit le dessèchement.");
  else before.push("Laissez-la à l'écart des autres plantes : elle préfère un air sec et une bonne circulation.");
  // conseils selon l'espèce
  if (isTropical) before.push("Posez le pot sur un lit de billes d'argile humides ou une coupelle d'eau (sans immerger les racines) pour l'hygrométrie.");
  if (sp.id === "fleur_lune") before.push("Le Spathiphyllum boit beaucoup : un arrosage par mèche (cordon dans un réservoir) est idéal.");
  if (sp.freq <= 3) before.push("Plante gourmande en eau : envisagez un système d'arrosage automatique (goutte-à-goutte, oyas, bouteille renversée).");
  if (days > survival) before.push("Absence supérieure à sa réserve : un goutte-à-goutte ou l'aide d'un proche est vivement recommandé.");

  // Pendant l'absence
  const during = `Réserve estimée sans entretien : environ ${survival} jour${survival > 1 ? "s" : ""}. ` +
    (ratio <= 0.8 ? "Elle devrait traverser votre absence sans problème."
      : ratio <= 1.3 ? "Elle tiendra probablement, mais sera affaiblie en fin de période."
      : "Risque de stress hydrique important sans intervention.");

  // Au retour
  const after = [];
  after.push("Vérifiez l'humidité du terreau au doigt (2-3 cm) avant tout arrosage.");
  after.push(isDesert
    ? "Reprenez l'arrosage très progressivement : un excès après une période sèche fait pourrir les racines."
    : "Réhydratez en douceur : un premier arrosage modéré, puis un second le lendemain si le terreau reste sec.");
  after.push("Retirez les feuilles jaunies ou desséchées pour concentrer l'énergie sur la reprise.");
  after.push("Attendez 2 à 3 semaines de récupération avant de reprendre la fertilisation.");

  // Signes de stress à surveiller
  const signs = isDesert
    ? "Tiges molles, ridées ou translucides (manque d'eau) ; base brunâtre et molle (excès d'eau)."
    : "Feuilles flétries, sèches sur les bords (manque d'eau) ; feuilles jaunes et molles (excès d'eau).";

  return { survival, risk, riskColor, before, during, after, signs };
}

/* ============================== DIAGNOSTIC =============================== */
/* Symptômes observables → causes probables + solutions. */
const DIAGNOSTICS = [
  {
    id: "yellow", emoji: "🟡", label: "Feuilles jaunes",
    causes: [
      { cause: "Excès d'eau (cause la plus fréquente)", fix: "Laissez le terreau sécher sur 2-3 cm avant le prochain arrosage. Vérifiez que le pot draine bien et videz la soucoupe." },
      { cause: "Manque de lumière", fix: "Rapprochez la plante d'une fenêtre lumineuse, sans soleil direct brûlant." },
      { cause: "Carence en nutriments", fix: "Après la reprise, fertilisez à demi-dose pendant la saison de croissance." },
    ],
  },
  {
    id: "droopy", emoji: "🥀", label: "Feuilles tombantes / molles",
    causes: [
      { cause: "Manque d'eau", fix: "Arrosez généreusement ; pour un terreau très sec, trempez le pot 10-15 min puis égouttez." },
      { cause: "Excès d'eau / racines asphyxiées", fix: "Si le terreau est détrempé, laissez sécher et vérifiez le drainage ; retirez les racines noires et molles." },
      { cause: "Choc (courant d'air, changement brutal)", fix: "Éloignez des sources de chaleur/froid et des courants d'air, gardez une température stable." },
    ],
  },
  {
    id: "brown_tips", emoji: "🍂", label: "Pointes/bords bruns et secs",
    causes: [
      { cause: "Air trop sec", fix: "Augmentez l'humidité : brumisez, regroupez les plantes ou posez le pot sur des billes d'argile humides." },
      { cause: "Eau du robinet trop calcaire/chlorée", fix: "Utilisez de l'eau filtrée ou laissée reposer 24 h." },
      { cause: "Sous-arrosage chronique", fix: "Arrosez plus régulièrement, surtout en été." },
    ],
  },
  {
    id: "spots", emoji: "🔴", label: "Taches sur les feuilles",
    causes: [
      { cause: "Maladie fongique (humidité excessive)", fix: "Retirez les feuilles atteintes, espacez les arrosages, améliorez l'aération et évitez de mouiller le feuillage." },
      { cause: "Brûlure de soleil", fix: "Éloignez du soleil direct, surtout derrière une vitre aux heures chaudes." },
    ],
  },
  {
    id: "pests", emoji: "🐛", label: "Petites bêtes / toiles / cotonneux",
    causes: [
      { cause: "Nuisibles (araignées rouges, cochenilles, pucerons)", fix: "Isolez la plante, douchez le feuillage, puis traitez au savon noir ou à l'huile de neem ; répétez chaque semaine." },
      { cause: "Moucherons du terreau", fix: "Laissez sécher la surface du terreau entre deux arrosages ; des pièges jaunes aident." },
    ],
  },
  {
    id: "leggy", emoji: "📏", label: "Tiges étirées, plante dégarnie",
    causes: [
      { cause: "Manque de lumière (étiolement)", fix: "Donnez plus de lumière vive indirecte ; tournez la plante régulièrement pour une croissance équilibrée." },
      { cause: "Besoin de taille", fix: "Pincez les extrémités pour favoriser une croissance plus dense et ramifiée." },
    ],
  },
  {
    id: "no_growth", emoji: "😴", label: "Aucune croissance",
    causes: [
      { cause: "Repos hivernal (normal)", fix: "Beaucoup de plantes ralentissent en hiver : réduisez l'arrosage et stoppez l'engrais jusqu'au printemps." },
      { cause: "Pot trop petit / racines à l'étroit", fix: "Si les racines sortent par le fond, rempotez dans un contenant légèrement plus grand." },
    ],
  },
];

function DiagnosticScreen({ onClose }) {
  const [sel, setSel] = useState(null);

  return (
    <div style={{
      position: "absolute", inset: 0, zIndex: 60, background: C.bg, overflowY: "auto",
      animation: "rise .3s ease both",
    }}>
      <div style={{
        position: "sticky", top: 0, zIndex: 2, padding: "16px 20px 12px",
        background: `linear-gradient(180deg, ${C.bg}, ${C.bg}f0 70%, transparent)`,
        display: "flex", alignItems: "center", gap: 12,
      }}>
        <button onClick={onClose} style={{
          width: 34, height: 34, borderRadius: 12, background: C.panel, border: `1px solid ${C.line}`,
          color: C.ink, cursor: "pointer", display: "grid", placeItems: "center",
        }}><ChevronRight size={18} style={{ transform: "rotate(180deg)" }} /></button>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Stethoscope size={20} color={C.sun} />
          <h2 style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 22, margin: 0 }}>Diagnostic</h2>
        </div>
      </div>

      <div style={{ padding: "0 20px 40px" }}>
        <p style={{ color: C.mute, fontSize: 13.5, lineHeight: 1.55, marginTop: 4 }}>
          Quel symptôme observez-vous sur votre plante ? Sélectionnez-le pour obtenir les causes probables
          et les solutions adaptées.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
          {DIAGNOSTICS.map((d) => {
            const open = sel === d.id;
            return (
              <div key={d.id} style={{ background: C.panel, border: `1px solid ${open ? C.sun : C.line}`, borderRadius: 16, overflow: "hidden" }}>
                <div onClick={() => setSel(open ? null : d.id)} style={{
                  cursor: "pointer", display: "flex", alignItems: "center", gap: 12, padding: "14px 14px",
                }}>
                  <span style={{ fontSize: 22 }}>{d.emoji}</span>
                  <span style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>{d.label}</span>
                  <ChevronRight size={18} color={C.faint} style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform .2s" }} />
                </div>
                {open && (
                  <div style={{ padding: "0 14px 14px", borderTop: `1px solid ${C.line}` }}>
                    {d.causes.map((c, i) => (
                      <div key={i} style={{ marginTop: 12 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 700, color: C.sun, display: "flex", gap: 6 }}>
                          <span style={{ color: C.faint }}>{i + 1}.</span> {c.cause}
                        </div>
                        <p style={{ fontSize: 12.5, color: C.mute, lineHeight: 1.5, margin: "4px 0 0 16px" }}>{c.fix}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div style={{
          marginTop: 18, padding: "12px 16px", borderRadius: 14, background: C.panel2,
          border: `1px solid ${C.line}`, color: C.mute, fontSize: 12, lineHeight: 1.5,
        }}>
          💡 En cas de doute, agissez progressivement et observez la réaction sur quelques jours avant de changer autre chose.
        </div>
      </div>
    </div>
  );
}

function VacationMode({ garden, vacation, setVacation, vacationActive, onClose }) {
  const savedDays = (vacation?.start && vacation?.end)
    ? Math.max(1, Math.round((startOfDay(new Date(vacation.end).getTime()) - startOfDay(new Date(vacation.start).getTime())) / DAY) + 1)
    : 7;
  const [days, setDays] = useState(savedDays);
  const [start, setStart] = useState(() => vacation?.start || dayKey());
  const [end, setEnd] = useState(() => vacation?.end || dayKey(Date.now() + 6 * DAY));
  const [sitter, setSitter] = useState(false);
  const [openUid, setOpenUid] = useState(null);

  // jours = nombre de jours d'absence (inclus). end = start + (days-1).
  const setFromDays = (n) => {
    const nn = Math.max(1, Math.min(120, n));
    setDays(nn);
    setEnd(dayKey(startOfDay(new Date(start).getTime()) + (nn - 1) * DAY));
  };
  const setFromDates = (s, e) => {
    setStart(s); setEnd(e);
    const diff = Math.round((startOfDay(new Date(e).getTime()) - startOfDay(new Date(s).getTime())) / DAY) + 1;
    setDays(Math.max(1, diff));
  };

  const activate = () => {
    setVacation({ active: true, start, end });
  };
  const deactivate = () => {
    setVacation({ active: false, start: null, end: null });
  };

  const longTrip = days >= 14;

  return (
    <div style={{
      position: "absolute", inset: 0, zIndex: 60, background: C.bg, overflowY: "auto",
      animation: "rise .3s ease both",
    }}>
      {/* En-tête */}
      <div style={{
        position: "sticky", top: 0, zIndex: 2, padding: "16px 20px 12px",
        background: `linear-gradient(180deg, ${C.bg}, ${C.bg}f0 70%, transparent)`,
        display: "flex", alignItems: "center", gap: 12,
      }}>
        <button onClick={onClose} style={{
          width: 34, height: 34, borderRadius: 12, background: C.panel, border: `1px solid ${C.line}`,
          color: C.ink, cursor: "pointer", display: "grid", placeItems: "center",
        }}><ChevronRight size={18} style={{ transform: "rotate(180deg)" }} /></button>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Plane size={20} color={C.water} />
          <h2 style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 22, margin: 0 }}>Mode Vacances</h2>
        </div>
      </div>

      <div style={{ padding: "0 20px 40px" }}>
        {/* Bannière d'état si actif */}
        {vacationActive && (
          <div style={{
            display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", marginTop: 4, marginBottom: 4,
            background: "rgba(109,181,232,.12)", border: `1px solid ${C.water}`, borderRadius: 14,
          }}>
            <Plane size={18} color={C.water} />
            <div style={{ flex: 1, fontSize: 12.5 }}>
              <div style={{ fontWeight: 700, color: C.water }}>Mode Vacances actif</div>
              <div style={{ color: C.mute, marginTop: 1 }}>
                Notifications en pause · série maintenue jusqu'au {fmtDate(new Date(vacation.end).getTime())}
              </div>
            </div>
          </div>
        )}

        <p style={{ color: C.mute, fontSize: 13.5, lineHeight: 1.55, marginTop: 4 }}>
          Vous partez en vacances et ne pourrez pas vous occuper de vos plantes ? Activez le Mode Vacances
          pour suspendre les rappels, préserver votre série et recevoir des recommandations adaptées à votre absence.
        </p>

        {/* Durée de l'absence */}
        <SectionTitle icon={Calendar} text="Durée de l'absence" />
        <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 18, padding: 16 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <span style={{ fontSize: 13, color: C.mute }}>Nombre de jours</span>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button onClick={() => setFromDays(days - 1)} style={vacStepBtn}>−</button>
              <span style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 22, minWidth: 56, textAlign: "center" }}>{days} j</span>
              <button onClick={() => setFromDays(days + 1)} style={vacStepBtn}>+</button>
            </div>
          </div>
          <input type="range" min={1} max={60} value={Math.min(days, 60)} onChange={(e) => setFromDays(parseInt(e.target.value))}
            style={{ width: "100%", accentColor: C.water, cursor: "pointer" }} />
          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            <label style={{ flex: 1, fontSize: 11.5, color: C.mute }}>
              Départ
              <input type="date" value={start} onChange={(e) => setFromDates(e.target.value, end)}
                style={vacDateInput} />
            </label>
            <label style={{ flex: 1, fontSize: 11.5, color: C.mute }}>
              Retour
              <input type="date" value={end} min={start} onChange={(e) => setFromDates(start, e.target.value)}
                style={vacDateInput} />
            </label>
          </div>
        </div>

        {/* Activation du mode */}
        {vacationActive ? (
          <button onClick={deactivate} style={{
            marginTop: 14, width: "100%", padding: "14px 0", borderRadius: 16, cursor: "pointer",
            border: `1px solid ${C.line}`, background: C.panel, color: C.ink,
            fontFamily: SANS, fontWeight: 700, fontSize: 14,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            Désactiver le Mode Vacances
          </button>
        ) : (
          <button onClick={activate} style={{
            marginTop: 14, width: "100%", padding: "14px 0", borderRadius: 16, cursor: "pointer", border: "none",
            background: `linear-gradient(90deg, ${C.water}, #9bd0f0)`, color: "#0a141c",
            fontFamily: SANS, fontWeight: 800, fontSize: 14,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            boxShadow: "0 10px 24px -8px rgba(109,181,232,.5)",
          }}>
            <Plane size={17} /> Activer le Mode Vacances ({days} j)
          </button>
        )}
        <div style={{ fontSize: 11, color: C.faint, textAlign: "center", marginTop: 8, lineHeight: 1.4 }}>
          Une fois activé : rappels d'arrosage suspendus et série préservée pendant toute l'absence.
        </div>

        {/* Sitter */}
        <SectionTitle icon={Sprout} text="Garde des plantes" />
        <div onClick={() => setSitter((v) => !v)} style={{
          cursor: "pointer", display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
          background: C.panel, border: `1px solid ${sitter ? C.leaf : C.line}`, borderRadius: 16,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13.5, fontWeight: 600 }}>Quelqu'un va s'occuper de mes plantes</div>
            <div style={{ color: C.mute, fontSize: 11.5, marginTop: 1 }}>
              {sitter ? "Un proche prend le relais — conseils simplifiés" : "Personne : plan de survie complet généré"}
            </div>
          </div>
          <div style={{
            width: 44, height: 26, borderRadius: 20, flexShrink: 0, position: "relative",
            background: sitter ? C.moss : C.line, transition: "background .2s",
          }}>
            <div style={{ position: "absolute", top: 3, left: sitter ? 21 : 3, width: 20, height: 20, borderRadius: 20, background: "#fff", transition: "left .2s" }} />
          </div>
        </div>

        {garden.length === 0 ? (
          <div style={{ marginTop: 20, padding: "30px 20px", textAlign: "center", color: C.mute, fontSize: 13.5,
            background: C.panel, border: `1px dashed ${C.line}`, borderRadius: 18 }}>
            Ajoutez des plantes à votre jardin pour générer un plan de vacances personnalisé. 🌱
          </div>
        ) : sitter ? (
          <SitterAdvice />
        ) : (
          <>
            {/* Récapitulatif des risques */}
            <SectionTitle icon={TrendingUp} text="Plan de préparation par plante" />
            <p style={{ color: C.mute, fontSize: 12.5, marginTop: -4, marginBottom: 12 }}>
              Touchez une plante pour voir son plan détaillé : avant le départ, pendant l'absence et au retour.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {garden.map((inst) => {
                const sp = byId(inst.speciesId);
                const plan = vacationPlanFor(inst, sp, days);
                const open = openUid === inst.uid;
                return (
                  <div key={inst.uid} style={{ background: C.panel, border: `1px solid ${open ? C.leaf : C.line}`, borderRadius: 16, overflow: "hidden" }}>
                    <div onClick={() => setOpenUid(open ? null : inst.uid)} style={{
                      cursor: "pointer", display: "flex", alignItems: "center", gap: 12, padding: "13px 14px",
                    }}>
                      <PlantGlyph sp={sp} size={28} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 600 }}>{inst.nickname}</div>
                        <div style={{ color: C.mute, fontSize: 11, marginTop: 1 }}>Tient ~{plan.survival} j sans entretien</div>
                      </div>
                      <span style={{
                        fontSize: 11, fontWeight: 700, color: plan.riskColor,
                        padding: "4px 10px", borderRadius: 20, background: `${plan.riskColor}1f`,
                      }}>Risque {plan.risk}</span>
                      <ChevronRight size={18} color={C.faint} style={{ transform: open ? "rotate(90deg)" : "none", transition: "transform .2s" }} />
                    </div>

                    {open && (
                      <div style={{ padding: "0 14px 14px", borderTop: `1px solid ${C.line}` }}>
                        <VacBlock title="🧳 Avant le départ" items={plan.before} />
                        <div style={{ marginTop: 12 }}>
                          <div style={{ fontSize: 12, fontWeight: 700, color: C.spring, marginBottom: 5 }}>🌙 Pendant l'absence</div>
                          <p style={{ fontSize: 12.5, color: C.mute, lineHeight: 1.5, margin: 0 }}>{plan.during}</p>
                        </div>
                        <VacBlock title="🏡 Au retour" items={plan.after} />
                        <div style={{ marginTop: 12, padding: "10px 12px", borderRadius: 12, background: C.panel2, border: `1px solid ${C.line}` }}>
                          <div style={{ fontSize: 11.5, fontWeight: 700, color: C.sun, marginBottom: 3 }}>⚠️ Signes de stress à surveiller</div>
                          <p style={{ fontSize: 12, color: C.mute, lineHeight: 1.5, margin: 0 }}>{plan.signs}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Guide de réanimation pour longues absences */}
            {longTrip && <RevivalGuide />}
          </>
        )}
      </div>
    </div>
  );
}

const vacStepBtn = {
  width: 34, height: 34, borderRadius: 11, cursor: "pointer",
  border: `1px solid ${C.line}`, background: C.panel2, color: C.ink, fontSize: 20, lineHeight: 1,
};
const vacDateInput = {
  display: "block", marginTop: 5, width: "100%", padding: "9px 10px", borderRadius: 12,
  border: `1px solid ${C.line}`, background: C.panel2, color: C.ink, fontFamily: SANS, fontSize: 12.5,
  colorScheme: "dark",
};

function VacBlock({ title, items }) {
  return (
    <div style={{ marginTop: 12 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: C.spring, marginBottom: 6 }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        {items.map((it, i) => (
          <div key={i} style={{ display: "flex", gap: 8, fontSize: 12.5, color: C.mute, lineHeight: 1.45 }}>
            <span style={{ color: C.leaf, flexShrink: 0 }}>•</span> {it}
          </div>
        ))}
      </div>
    </div>
  );
}

function SitterAdvice() {
  const tips = [
    "Laissez une liste claire : nom de chaque plante, fréquence et quantité d'eau.",
    "Préparez des doses d'eau pré-mesurées ou indiquez le repère (« un verre », « jusqu'à ce que ça s'écoule »).",
    "Regroupez les plantes par besoin (souvent / rarement) pour simplifier la tâche.",
    "Montrez où placer chaque plante et lesquelles éviter d'exposer au soleil direct.",
    "Précisez quoi NE PAS faire : ne pas trop arroser, ne pas déplacer brusquement.",
  ];
  return (
    <>
      <SectionTitle icon={Sprout} text="Conseils pour la personne qui garde vos plantes" />
      <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16, padding: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {tips.map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 8, fontSize: 12.5, color: C.mute, lineHeight: 1.45 }}>
              <span style={{ color: C.leaf }}>•</span> {t}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function RevivalGuide() {
  const steps = [
    ["Vérifier si la plante a souffert", "Touchez le terreau, observez les feuilles (tombantes, jaunes, sèches) et les tiges. Pliez délicatement une tige : souple = vivante, cassante et brune = morte."],
    ["Reprendre l'arrosage progressivement", "Réhydratez par petites quantités. Pour un terreau très sec, trempez le pot 10-15 min dans l'eau pour réamorcer l'absorption, puis laissez bien égoutter."],
    ["Détecter excès ou manque d'eau", "Manque : terreau sec, feuilles croustillantes. Excès : terreau détrempé, feuilles molles et jaunes, odeur de pourri à la base."],
    ["Quand fertiliser de nouveau", "Attendez 2 à 4 semaines de reprise visible (nouvelles pousses) avant de fertiliser, à demi-dose pour ne pas brûler les racines affaiblies."],
    ["Favoriser la récupération", "Lumière vive indirecte, taille des parties mortes, humidité ambiante, et patience : une plante stressée peut mettre plusieurs semaines à repartir."],
  ];
  return (
    <>
      <SectionTitle icon={Stethoscope} text="Guide de réanimation (absence longue)" />
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {steps.map(([title, body], i) => (
          <div key={i} style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 14, padding: "13px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{
                width: 20, height: 20, borderRadius: "50%", background: "rgba(124,199,124,.18)", color: C.spring,
                fontSize: 11, fontWeight: 800, display: "grid", placeItems: "center",
              }}>{i + 1}</span>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{title}</span>
            </div>
            <p style={{ fontSize: 12.5, color: C.mute, lineHeight: 1.5, margin: 0 }}>{body}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function OptionsSheet({ settings, setSetting, askNotifications, onReset, onClose }) {
  const [confirmReset, setConfirmReset] = useState(false);
  return (
    <div onClick={onClose} style={{
      position: "absolute", inset: 0, zIndex: 60, background: "rgba(6,10,7,.6)",
      backdropFilter: "blur(4px)", display: "flex", alignItems: "flex-end",
      animation: "rise .3s ease both",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: "100%", maxHeight: "92%", overflowY: "auto",
        background: C.bg, borderRadius: "30px 30px 0 0", border: `1px solid ${C.line}`,
        borderBottom: "none", padding: "10px 22px 40px", position: "relative",
        animation: "pop .35s cubic-bezier(.2,.8,.3,1) both",
      }}>
        <div style={{ width: 40, height: 4, background: C.line, borderRadius: 4, margin: "6px auto 18px" }} />
        <button onClick={onClose} style={{
          position: "absolute", top: 18, right: 18, width: 32, height: 32, borderRadius: 12,
          background: C.panel, border: `1px solid ${C.line}`, color: C.mute, cursor: "pointer",
          display: "grid", placeItems: "center", zIndex: 2,
        }}><X size={16} /></button>

        <h2 style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 24, margin: "0 0 4px" }}>Options</h2>
        <p style={{ color: C.mute, fontSize: 13, margin: 0 }}>Personnalisez l'ambiance et l'affichage de l'application.</p>

        {/* Thème de fond */}
        <SectionTitle icon={Sparkles} text="Ambiance / saison" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {Object.entries(THEMES).map(([key, th]) => {
            const on = settings.theme === key;
            return (
              <button key={key} onClick={() => setSetting("theme", key)}
                style={{
                  cursor: "pointer", textAlign: "left", padding: 12, borderRadius: 16,
                  border: `1px solid ${on ? C.leaf : C.line}`,
                  background: on ? "rgba(124,199,124,.12)" : C.panel,
                  position: "relative", overflow: "hidden",
                }}>
                {/* aperçu : mini-scène */}
                <div style={{
                  height: 56, borderRadius: 10, marginBottom: 8,
                  position: "relative", overflow: "hidden", border: `1px solid ${C.line}`,
                  background: `linear-gradient(180deg, ${th.sky[0]}, ${th.sky[1]} 50%, ${th.sky[2]})`,
                }}>
                  {th.glow !== "none" && <div style={{ position: "absolute", inset: 0, background: th.glow }} />}
                  <svg viewBox="0 0 100 56" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                    {th.urban ? (
                      <>
                        {/* immeuble + fenêtre éclairée */}
                        <rect x="30" y="14" width="40" height="42" fill={th.hills[0]} />
                        {[0,1,2,3].map(r=>[0,1,2].map(c=>(
                          <rect key={`${r}-${c}`} x={35+c*11} y={18+r*9} width="7" height="6"
                            fill={r===1&&c===2 ? th.window : "#0d1424"} />
                        )))}
                        <rect x="0" y="30" width="22" height="26" fill={th.hills[2]} />
                        <rect x="78" y="26" width="22" height="30" fill={th.hills[2]} />
                        <g transform="translate(12 56)" fill={th.foliage}>
                          <circle cx="0" cy="-8" r="7" />
                        </g>
                      </>
                    ) : (
                      <>
                        <path d="M0 40 C 25 28, 45 44, 70 34 C 85 28, 95 38, 100 34 L100 56 L0 56 Z" fill={th.hills[1]} />
                        <path d="M0 50 C 30 42, 60 52, 100 46 L100 56 L0 56 Z" fill={th.hills[2]} />
                        <g transform="translate(22 50)" fill={th.foliage}>
                          <rect x="-1.5" y="-10" width="3" height="10" />
                          <circle cx="0" cy="-13" r="6" /><circle cx="-4" cy="-10" r="4" /><circle cx="4" cy="-10" r="4" />
                        </g>
                        <g transform="translate(74 52)" fill={th.canopy}>
                          <rect x="-1" y="-8" width="2" height="8" />
                          <circle cx="0" cy="-10" r="5" />
                        </g>
                      </>
                    )}
                  </svg>
                  {/* indice de particule */}
                  <span style={{ position: "absolute", top: 4, right: 5, fontSize: 11 }}>
                    {th.particle === "rain" ? "🌧️" : th.particle === "snow" ? "❄️" : th.particle === "petals" ? "🌸"
                      : th.particle === "leaves" ? "🍂" : th.particle === "stars" ? "✨" : th.particle === "fireflies" ? "🪲" : ""}
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 600, color: on ? C.spring : C.ink }}>
                  <span>{th.emoji}</span> {th.label}
                  {on && <Check size={14} color={C.leaf} style={{ marginLeft: "auto" }} />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Rappels d'entretien */}
        <SectionTitle icon={Droplet} text="Rappels d'entretien" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <ToggleRow label="🔔 Notifications d'arrosage"
            desc="Être alerté quand une plante a besoin d'eau"
            value={settings.notifications}
            onChange={(v) => { if (v) askNotifications(); else setSetting("notifications", false); }} />
          <ToggleRow label="☀️ Soleil sur les jours ensoleillés"
            desc="Affiche une icône soleil sur les jours sans pluie du calendrier"
            value={settings.showSun}
            onChange={(v) => setSetting("showSun", v)} />
        </div>

        {/* Affichage & animations */}
        <SectionTitle icon={TrendingUp} text="Affichage & animations" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <ToggleRow label="🌧️ Pluie sur la vitre" desc="Ajoute des gouttes qui glissent, quel que soit le thème"
            value={settings.rainOverlay} onChange={(v) => setSetting("rainOverlay", v)} />
          <ToggleRow label="Fond animé" desc="Décor et particules en mouvement"
            value={settings.animate} onChange={(v) => setSetting("animate", v)} />
          <ToggleRow label="Effet vitre dépolie" desc="Floutage type verre givré"
            value={settings.glassEnabled} onChange={(v) => setSetting("glassEnabled", v)} />
          <ToggleRow label="Réduire les animations" desc="Pour plus de confort ou d'autonomie"
            value={settings.reduceMotion} onChange={(v) => setSetting("reduceMotion", v)} />
        </div>

        {/* Intensité du flou */}
        <SectionTitle icon={Droplet} text="Intensité du flou" />
        <SliderRow min={0} max={28} step={2} value={settings.blur}
          onChange={(v) => setSetting("blur", v)} suffix="px"
          disabled={!settings.glassEnabled} />

        {/* Vitesse du globe */}
        <SectionTitle icon={Globe2} text="Vitesse du globe" />
        <SliderRow min={0} max={1.2} step={0.05} value={settings.globeSpeed}
          onChange={(v) => setSetting("globeSpeed", v)} suffix="×"
          disabled={settings.reduceMotion} />

        {/* Réinitialisation (démo) */}
        <SectionTitle icon={Trash2} text="Réinitialisation" />
        {!confirmReset ? (
          <button onClick={() => setConfirmReset(true)} style={{
            width: "100%", padding: "14px 16px", borderRadius: 16, cursor: "pointer",
            border: `1px solid ${C.clay}`, background: "rgba(201,123,90,.10)", color: C.clay,
            fontFamily: SANS, fontWeight: 700, fontSize: 14,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            <Trash2 size={17} /> Réinitialiser l'application
          </button>
        ) : (
          <div style={{
            padding: 16, borderRadius: 16, border: `1px solid ${C.clay}`,
            background: "rgba(201,123,90,.08)",
          }}>
            <div style={{ fontWeight: 700, fontSize: 14, color: C.clay, marginBottom: 4 }}>
              Tout effacer ?
            </div>
            <div style={{ color: C.mute, fontSize: 12.5, lineHeight: 1.5, marginBottom: 14 }}>
              Cette action supprime définitivement toutes vos plantes, vos arrosages, votre série
              et votre date d'inscription. L'application repartira de zéro.
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setConfirmReset(false)} style={{
                flex: 1, padding: "12px 0", borderRadius: 14, cursor: "pointer",
                border: `1px solid ${C.line}`, background: C.panel, color: C.ink,
                fontFamily: SANS, fontWeight: 600, fontSize: 13.5,
              }}>
                Annuler
              </button>
              <button onClick={() => { onReset(); setConfirmReset(false); onClose(); }} style={{
                flex: 1, padding: "12px 0", borderRadius: 14, cursor: "pointer", border: "none",
                background: C.clay, color: "#1a0f0a",
                fontFamily: SANS, fontWeight: 700, fontSize: 13.5,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
              }}>
                <Trash2 size={15} /> Tout effacer
              </button>
            </div>
          </div>
        )}

        <div style={{
          marginTop: 18, padding: "12px 16px", borderRadius: 14, background: C.panel2,
          border: `1px solid ${C.line}`, color: C.mute, fontSize: 12, lineHeight: 1.5,
        }}>
          🌱 Vos réglages s'appliquent immédiatement à toute l'application.
        </div>
      </div>
    </div>
  );
}

function ToggleRow({ label, desc, value, onChange }) {
  return (
    <div onClick={() => onChange(!value)} style={{
      cursor: "pointer", display: "flex", alignItems: "center", gap: 12, padding: "13px 16px",
      background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16,
    }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13.5, fontWeight: 600 }}>{label}</div>
        {desc && <div style={{ color: C.mute, fontSize: 11.5, marginTop: 1 }}>{desc}</div>}
      </div>
      <div style={{
        width: 44, height: 26, borderRadius: 20, flexShrink: 0, position: "relative",
        background: value ? C.moss : C.line, transition: "background .2s",
      }}>
        <div style={{
          position: "absolute", top: 3, left: value ? 21 : 3, width: 20, height: 20, borderRadius: 20,
          background: "#fff", transition: "left .2s",
        }} />
      </div>
    </div>
  );
}

function SliderRow({ min, max, step, value, onChange, suffix, disabled }) {
  return (
    <div style={{
      padding: "14px 16px", background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16,
      opacity: disabled ? 0.5 : 1,
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
        <span style={{ fontSize: 12.5, color: C.mute }}>{disabled ? "Désactivé" : "Réglage"}</span>
        <span style={{ fontSize: 12.5, fontWeight: 700, color: C.spring }}>
          {typeof value === "number" && step < 1 ? value.toFixed(2) : value}{suffix}
        </span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ width: "100%", accentColor: C.leaf, cursor: disabled ? "default" : "pointer" }} />
    </div>
  );
}

function LockedPersona({ missing, count }) {
  const pct = Math.round((count / REVEAL_THRESHOLD) * 100);
  return (
    <div style={{
      padding: "32px 24px", textAlign: "center",
      background: `linear-gradient(135deg, ${C.panel2}, ${C.panel})`,
      border: `1px dashed ${C.line}`, borderRadius: 22,
    }}>
      <div style={{ fontSize: 46, opacity: 0.6 }}>🔮</div>
      <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 20, marginTop: 10 }}>
        Personnalité verrouillée
      </div>
      <p style={{ color: C.mute, fontSize: 13.5, lineHeight: 1.55, margin: "8px auto 18px", maxWidth: 280 }}>
        Ajoutez encore <b style={{ color: C.spring }}>{missing} plante{missing > 1 ? "s" : ""}</b> pour découvrir votre personnalité botanique.
      </p>
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 8 }}>
        {Array.from({ length: REVEAL_THRESHOLD }).map((_, i) => (
          <div key={i} style={{
            width: 40, height: 8, borderRadius: 8,
            background: i < count ? `linear-gradient(90deg, ${C.moss}, ${C.spring})` : C.line,
            transition: "background .4s",
          }} />
        ))}
      </div>
      <div style={{ color: C.faint, fontSize: 12 }}>{count} / {REVEAL_THRESHOLD} plantes · {pct}%</div>
    </div>
  );
}

/* ===================== PERSONA DETAIL (page avancée) ===================== */
function PersonaDetail({ garden, onClose }) {
  const profile = useMemo(() => computeProfile(garden), [garden]);
  const dom = PERSO_TYPES[profile.dominant];
  const maxScore = Math.max(1, ...TYPE_ORDER.map((k) => profile.scores[k]));

  // Plantes qui influencent le plus la personnalité dominante
  const influencers = useMemo(() => {
    const map = {};
    garden.forEach((inst) => {
      const pts = (PLANT_POINTS[inst.speciesId] || {})[profile.dominant] || 0;
      if (pts > 0) map[inst.speciesId] = (map[inst.speciesId] || 0) + pts;
    });
    return Object.entries(map)
      .map(([id, pts]) => ({ sp: byId(id), pts }))
      .sort((a, b) => b.pts - a.pts);
  }, [garden, profile.dominant]);

  return (
    <div onClick={onClose} style={{
      position: "absolute", inset: 0, zIndex: 60, background: "rgba(6,10,7,.6)",
      backdropFilter: "blur(4px)", display: "flex", alignItems: "flex-end",
      animation: "rise .3s ease both",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: "100%", maxHeight: "92%", overflowY: "auto",
        background: C.bg, borderRadius: "30px 30px 0 0", border: `1px solid ${C.line}`,
        borderBottom: "none", padding: "10px 22px 40px", position: "relative",
        animation: "pop .35s cubic-bezier(.2,.8,.3,1) both",
      }}>
        <div style={{ width: 40, height: 4, background: C.line, borderRadius: 4, margin: "6px auto 18px" }} />
        <button onClick={onClose} style={{
          position: "absolute", top: 18, right: 18, width: 32, height: 32, borderRadius: 12,
          background: C.panel, border: `1px solid ${C.line}`, color: C.mute, cursor: "pointer",
          display: "grid", placeItems: "center", zIndex: 2,
        }}><X size={16} /></button>

        {/* Hero */}
        <div style={{
          background: `linear-gradient(150deg, ${dom.color}, ${dom.color}55)`,
          borderRadius: 24, padding: 24, position: "relative", overflow: "hidden", textAlign: "center",
        }}>
          <div style={{ position: "absolute", top: -20, right: -10, fontSize: 130, opacity: 0.2 }}>{dom.emoji}</div>
          <div style={{ fontSize: 58 }}>{dom.emoji}</div>
          <h2 style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 28, margin: "6px 0 4px", color: "#fff" }}>{dom.label}</h2>
          <p style={{ color: "rgba(255,255,255,.9)", fontSize: 13, margin: 0, fontStyle: "italic" }}>{dom.tagline}</p>
        </div>

        {/* Description complète */}
        <SectionTitle icon={Info} text="Votre personnalité" />
        <p style={{ color: C.mute, fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>{dom.desc}</p>

        {/* Traits */}
        <SectionTitle icon={Sparkles} text="Traits de caractère" />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {dom.traits.map((t) => (
            <span key={t} style={{
              fontSize: 12.5, padding: "8px 14px", borderRadius: 12, fontWeight: 600,
              background: `${dom.color}1a`, color: dom.color, border: `1px solid ${C.line}`,
            }}>{t}</span>
          ))}
        </div>

        {/* Forces */}
        <SectionTitle icon={Award} text="Vos forces" />
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {dom.strengths.map((s) => (
            <div key={s} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "11px 14px",
              background: C.panel, border: `1px solid ${C.line}`, borderRadius: 14, fontSize: 13,
            }}>
              <Check size={15} color={dom.color} /> {s}
            </div>
          ))}
        </div>

        {/* Préférences */}
        <SectionTitle icon={Heart} text="Vos préférences" />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {dom.prefs.map((p) => (
            <span key={p} style={{
              fontSize: 12.5, padding: "8px 13px", borderRadius: 12,
              background: `${dom.color}1a`, color: dom.color, border: `1px solid ${C.line}`,
            }}>{p}</span>
          ))}
        </div>

        {/* Plantes influentes */}
        <SectionTitle icon={Leaf} text="Plantes les plus influentes" />
        {influencers.length === 0 ? (
          <p style={{ color: C.faint, fontSize: 13 }}>Aucune influence dominante pour l'instant.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {influencers.map(({ sp, pts }) => (
              <div key={sp.id} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "11px 14px",
                background: C.panel, border: `1px solid ${C.line}`, borderRadius: 14,
              }}>
                <span style={{ fontSize: 26 }}><PlantGlyph sp={sp} size={26} /></span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 13.5 }}>{sp.common}</div>
                  <div style={{ color: C.faint, fontSize: 11 }}>contribue fortement à ce profil</div>
                </div>
                <span style={{
                  fontSize: 12, fontWeight: 700, color: dom.color, padding: "4px 10px",
                  borderRadius: 10, background: `${dom.color}1a`, border: `1px solid ${C.line}`,
                }}>+{pts}</span>
              </div>
            ))}
          </div>
        )}

        {/* Répartition détaillée — catégories cachées révélées ici */}
        <SectionTitle icon={TrendingUp} text="Répartition détaillée des affinités" />
        <p style={{ color: C.faint, fontSize: 12, margin: "0 0 12px", lineHeight: 1.5 }}>
          Le calcul s'appuie sur six grandes affinités. Voici la vôtre, calculée à partir de toutes vos plantes.
        </p>
        <div style={{
          background: C.panel, border: `1px solid ${C.line}`, borderRadius: 20, padding: 16,
          display: "flex", flexDirection: "column", gap: 12,
        }}>
          {TYPE_ORDER
            .map((k) => ({ k, t: PERSO_TYPES[k], val: profile.scores[k] }))
            .sort((a, b) => b.val - a.val)
            .map(({ k, t, val }) => {
              const isDom = k === profile.dominant;
              const share = profile.total ? Math.round((val / profile.total) * 100) : 0;
              return (
                <div key={k} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 17, width: 24, textAlign: "center" }}>{t.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 12.5, fontWeight: isDom ? 700 : 500, color: isDom ? t.color : C.mute }}>
                        {t.label}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: isDom ? t.color : C.faint }}>
                        {val} pt{val > 1 ? "s" : ""} · {share}%
                      </span>
                    </div>
                    <div style={{ height: 8, background: C.line, borderRadius: 8, overflow: "hidden" }}>
                      <div style={{
                        width: `${(val / maxScore) * 100}%`, height: "100%", borderRadius: 8,
                        background: isDom ? t.color : C.faint, transition: "width .7s ease",
                      }} />
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        <div style={{
          marginTop: 14, padding: "12px 16px", borderRadius: 14, background: C.panel2,
          border: `1px solid ${C.line}`, color: C.mute, fontSize: 12, lineHeight: 1.5,
        }}>
          💡 Votre personnalité évolue à chaque ajout ou retrait de plante. Composez votre jardin pour faire pencher la balance !
        </div>
      </div>
    </div>
  );
}

/* ============================= PLANT SHEET =============================== */
/* Deux modes : `instance` (plante possédée, actions) ou `species` (lecture seule). */
function PlantSheet({ instance, species, onWater, onDefer, onCare, onSetRoom, onRemove, onRename, onClose }) {
  const sp = species || byId(instance.speciesId);
  const pers = personaOf(sp.personality);
  const isOwned = !!instance;

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(instance?.nickname || "");
  const quip = useMemo(() => pers.voice[Math.floor(Math.random() * pers.voice.length)], [pers]);

  const u = isOwned ? urgency(instDays(instance), sp.freq) : 0;
  const col = urgencyColor(u);

  return (
    <div onClick={onClose} style={{
      position: "absolute", inset: 0, zIndex: 60, background: "rgba(6,10,7,.6)",
      backdropFilter: "blur(4px)", display: "flex", alignItems: "flex-end",
      animation: "rise .3s ease both",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: "100%", maxHeight: "92%", overflowY: "auto",
        background: C.bg, borderRadius: "30px 30px 0 0", border: `1px solid ${C.line}`,
        borderBottom: "none", padding: "10px 22px 40px", position: "relative",
        animation: "pop .35s cubic-bezier(.2,.8,.3,1) both",
      }}>
        <div style={{ width: 40, height: 4, background: C.line, borderRadius: 4, margin: "6px auto 18px" }} />
        <button onClick={onClose} style={{
          position: "absolute", top: 18, right: 18, width: 32, height: 32, borderRadius: 12,
          background: C.panel, border: `1px solid ${C.line}`, color: C.mute, cursor: "pointer",
          display: "grid", placeItems: "center",
        }}><X size={16} /></button>

        {/* Header */}
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 72 }}><PlantGlyph sp={sp} size={72} /></div>
          {isOwned && editing ? (
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 6 }}>
              <input value={name} autoFocus onChange={(e) => setName(e.target.value)}
                placeholder={sp.common}
                style={{
                  padding: "8px 12px", borderRadius: 12, color: C.ink, fontSize: 16, fontFamily: SERIF,
                  background: C.panel, border: `1px solid ${C.leaf}`, outline: "none", textAlign: "center",
                }} />
              <button onClick={() => { onRename(name); setEditing(false); }}
                style={{ borderRadius: 12, border: "none", cursor: "pointer", padding: "0 12px", background: C.leaf, color: "#0a0f0b" }}>
                <Check size={16} />
              </button>
            </div>
          ) : (
            <h2 style={{ fontFamily: SERIF, fontWeight: 900, fontSize: 26, margin: "4px 0 0", display: "inline-flex", alignItems: "center", gap: 8 }}>
              {isOwned ? instance.nickname : sp.common}
              {isOwned && (
                <button onClick={() => { setName(instance.nickname); setEditing(true); }}
                  style={{ background: "none", border: "none", cursor: "pointer", color: C.faint, padding: 2 }}>
                  <Pencil size={15} />
                </button>
              )}
            </h2>
          )}
          <div style={{ color: C.faint, fontStyle: "italic", fontSize: 13, marginTop: isOwned ? 2 : 0 }}>
            {sp.common} · {sp.name}
          </div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 8, color: C.leaf, fontSize: 12.5 }}>
            <MapPin size={13} /> {sp.origin}
          </div>
        </div>

        {/* Personality card */}
        <div style={{
          marginTop: 16, padding: 14, borderRadius: 18, display: "flex", gap: 12, alignItems: "center",
          background: `linear-gradient(135deg, ${pers.color}22, ${pers.color}08)`,
          border: `1px solid ${C.line}`,
        }}>
          <div style={{ fontSize: 30 }}>{pers.emoji}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, fontSize: 13.5, color: pers.color }}>{pers.label}</div>
            <div style={{ color: C.mute, fontSize: 12, lineHeight: 1.45, marginTop: 2 }}>{pers.blurb}</div>
            <div style={{ color: C.ink, fontSize: 12.5, fontStyle: "italic", marginTop: 6 }}>{quip}</div>
          </div>
        </div>

        {/* Contribution au profil de personnalité */}
        <div style={{
          marginTop: 12, padding: 14, borderRadius: 16, background: C.panel, border: `1px solid ${C.line}`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, fontWeight: 600, color: C.mute, marginBottom: 10 }}>
            <TrendingUp size={14} color={C.leaf} /> Apport à votre personnalité botanique
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {Object.entries(PLANT_POINTS[sp.id] || {})
              .sort((a, b) => b[1] - a[1])
              .map(([k, v]) => {
                const t = PERSO_TYPES[k];
                return (
                  <span key={k} style={{
                    display: "inline-flex", alignItems: "center", gap: 6, fontSize: 12,
                    padding: "6px 11px", borderRadius: 12, background: `${t.color}1a`,
                    color: t.color, border: `1px solid ${C.line}`, fontWeight: 600,
                  }}>
                    {t.emoji} {t.label} <span style={{ opacity: .85 }}>+{v}</span>
                  </span>
                );
              })}
          </div>
        </div>

        {/* Owned status */}
        {isOwned && (() => {
          const d = instDays(instance);
          const remaining = Math.max(0, sp.freq - d);
          const wateredEvents = (instance.history || []).filter((h) => h.type === "watered").slice(-5).reverse();
          const baseDue = dayKey(startOfDay(instance.lastWatered) + sp.freq * DAY);
          const deferred = instance.deferDay === baseDue; // report actif pour cette échéance
          return (
            <>
              <div style={{
                marginTop: 14, padding: 14, borderRadius: 16, background: C.panel, border: `1px solid ${C.line}`,
                display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap",
              }}>
                {instance.raining ? <CloudRain size={20} color={C.water} /> : <Droplet size={20} color={col} />}
                <div style={{ flex: 1, fontSize: 12.5, minWidth: 120 }}>
                  <div style={{ fontWeight: 600 }}>
                    {instance.raining ? "Pluie — arrosage reporté"
                      : deferred ? "Report d'un jour appliqué"
                      : u >= 1 ? "À arroser maintenant" : u >= 0.7 ? "À arroser bientôt" : "Bien hydratée"}
                  </div>
                  <div style={{ color: C.faint, marginTop: 1 }}>
                    {d === 0 ? "Arrosée aujourd'hui" : `Dernier arrosage il y a ${d} j`}
                    {deferred ? " · reporté à demain" : u < 1 ? ` · prochain dans ${remaining} j` : ""}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={onWater} style={{
                    padding: "9px 14px", borderRadius: 12, cursor: "pointer", border: "none",
                    background: `linear-gradient(90deg, ${C.moss}, ${C.spring})`, color: "#0a0f0b",
                    fontFamily: SANS, fontWeight: 700, fontSize: 12.5, display: "flex", alignItems: "center", gap: 6,
                  }}>
                    <Droplet size={14} /> Arroser
                  </button>
                </div>
              </div>

              {/* Bouton de report, toujours visible juste sous "Arroser" */}
              {onDefer && (
                <button
                  onClick={() => { if (!instance.raining && !deferred) onDefer(); }}
                  disabled={instance.raining || deferred}
                  style={{
                    marginTop: 10, width: "100%", padding: "12px 0", borderRadius: 14,
                    cursor: (instance.raining || deferred) ? "default" : "pointer",
                    border: `1px solid ${C.line}`, background: C.panel,
                    color: (instance.raining || deferred) ? C.faint : C.ink,
                    fontFamily: SANS, fontWeight: 600, fontSize: 13,
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    opacity: (instance.raining || deferred) ? 0.6 : 1,
                  }}>
                  <Clock size={15} />
                  {deferred ? "Arrosage reporté à demain"
                    : instance.raining ? "Reporté par la pluie"
                    : "Reporter d'un jour"}
                </button>
              )}

              {wateredEvents.length > 0 && (
                <div style={{ marginTop: 10, padding: "12px 14px", borderRadius: 14, background: C.panel, border: `1px solid ${C.line}` }}>
                  <div style={{ fontSize: 11.5, color: C.faint, fontWeight: 600, marginBottom: 8, display: "flex", alignItems: "center", gap: 6 }}>
                    <Calendar size={13} /> Derniers arrosages
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    {wateredEvents.map((h, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: C.mute }}>
                        <Droplet size={12} color={C.water} /> {fmtDate(h.t)}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          );
        })()}

        {/* Soins & emplacement (plantes possédées) */}
        {isOwned && onCare && (
          <>
            <SectionTitle icon={Sprout} text="Autres soins" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {Object.entries(CARE_TYPES).map(([type, ct]) => {
                const due = careDue(instance, sp, type);
                const since = careDaysSince(instance, type);
                const every = ct.freq(sp);
                const remaining = Math.max(0, every - since);
                return (
                  <button key={type} onClick={() => onCare(type)} style={{
                    cursor: "pointer", textAlign: "left", padding: "11px 12px", borderRadius: 14,
                    background: C.panel, border: `1px solid ${due ? ct.color : C.line}`,
                    display: "flex", alignItems: "center", gap: 10,
                  }}>
                    <span style={{ fontSize: 20 }}>{ct.emoji}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 600 }}>{ct.label}</div>
                      <div style={{ fontSize: 10.5, color: due ? ct.color : C.faint, fontWeight: due ? 700 : 400, marginTop: 1 }}>
                        {due ? "À faire" : `dans ${remaining} j`}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            <div style={{ fontSize: 10.5, color: C.faint, marginTop: 6, textAlign: "center" }}>
              Touchez un soin pour l'enregistrer comme effectué aujourd'hui.
            </div>

            <SectionTitle icon={Home} text="Emplacement" />
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              {ROOMS.map((r) => {
                const on = instance.room === r.id;
                return (
                  <button key={r.id} onClick={() => onSetRoom(on ? null : r.id)} style={{
                    cursor: "pointer", padding: "8px 12px", borderRadius: 20, fontSize: 12,
                    border: `1px solid ${on ? C.leaf : C.line}`,
                    background: on ? "rgba(124,199,124,.14)" : C.panel,
                    color: on ? C.spring : C.mute, fontWeight: on ? 700 : 500,
                    display: "flex", alignItems: "center", gap: 5,
                  }}>
                    <span>{r.emoji}</span> {r.label}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* Detailed description */}
        <SectionTitle icon={Info} text="Description" />
        <p style={{ color: C.mute, fontSize: 13.5, lineHeight: 1.6, margin: 0 }}>{sp.desc}</p>

        {/* Globe / habitat */}
        <SectionTitle icon={Globe2} text="Origine & habitat naturel" />
        <Globe regions={sp.regions} coords={sp.coords} />
        <p style={{ color: C.mute, fontSize: 13, lineHeight: 1.55, margin: "12px 0 0" }}>{sp.habitat}</p>

        {/* Characteristics */}
        <SectionTitle icon={Sprout} text="Caractéristiques principales" />
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {sp.characteristics.map((ch) => (
            <span key={ch} style={{
              fontSize: 12, padding: "7px 12px", borderRadius: 12,
              background: "rgba(124,199,124,.08)", color: C.spring, border: `1px solid ${C.line}`,
            }}>{ch}</span>
          ))}
        </div>

        {/* Care grid */}
        <SectionTitle icon={Leaf} text="Conditions idéales" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          <Spec icon={Droplet} c={C.water} label="Eau" value={`${sp.water} ml`} />
          <Spec icon={Calendar} c={C.leaf} label="Fréquence" value={`tous les ${sp.freq} j`} />
          <Spec icon={Sun} c={C.sun} label="Lumière" value={sp.light} />
          <Spec icon={Thermometer} c={C.clay} label="Température" value={sp.temp} />
          <Spec icon={Wind} c={C.moss} label="Terre" value={sp.soil} />
          <Spec icon={TrendingUp} c={C.spring} label="Difficulté" value={["", "Facile", "Moyen", "Exigeant"][sp.difficulty]} />
        </div>

        {/* Medicinal & uses */}
        <SectionTitle icon={Stethoscope} text="Usages & propriétés" />
        <div style={{
          padding: 16, borderRadius: 18,
          background: "linear-gradient(135deg, rgba(109,181,232,.10), rgba(109,181,232,.02))",
          border: `1px solid ${C.line}`, fontSize: 13.5, lineHeight: 1.55, color: C.ink,
        }}>
          {sp.medicinal}
        </div>

        {/* Anecdotes */}
        <SectionTitle icon={Quote} text="Anecdotes" />
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {sp.anecdotes.map((a, i) => (
            <div key={i} style={{
              padding: 14, borderRadius: 16, background: C.panel, border: `1px solid ${C.line}`,
              fontSize: 13, lineHeight: 1.5, color: C.mute, display: "flex", gap: 10,
            }}>
              <span style={{ color: C.sun, fontWeight: 900, fontFamily: SERIF }}>{i + 1}</span>
              <span>{a}</span>
            </div>
          ))}
        </div>

        {/* Fun fact */}
        <div style={{
          marginTop: 18, padding: 16, borderRadius: 18,
          background: "linear-gradient(135deg, rgba(232,196,104,.12), rgba(232,196,104,.03))",
          border: `1px solid ${C.line}`,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: C.sun, fontSize: 12.5, fontWeight: 600, marginBottom: 6 }}>
            <Sparkles size={14} /> Le saviez-vous ?
          </div>
          <div style={{ fontSize: 13.5, lineHeight: 1.5, color: C.ink }}>{sp.fact}</div>
        </div>

        {/* Actions */}
        {isOwned ? (
          <button onClick={onRemove} style={{
            width: "100%", marginTop: 18, padding: "14px 0", borderRadius: 18, cursor: "pointer",
            border: `1px solid ${C.clay}`, fontFamily: SANS, fontWeight: 700, fontSize: 14,
            background: "rgba(201,123,90,.10)", color: C.clay,
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
          }}>
            <Trash2 size={17} /> Retirer du jardin
          </button>
        ) : (
          <div style={{
            marginTop: 18, padding: "14px 16px", borderRadius: 16, textAlign: "center",
            background: C.panel, border: `1px dashed ${C.line}`, color: C.mute, fontSize: 12.5,
          }}>
            Pour ajouter cette plante, utilisez le bouton <Plus size={12} style={{ verticalAlign: "middle" }} /> de la barre de navigation.
          </div>
        )}
      </div>
    </div>
  );
}

function SectionTitle({ icon: Icon, text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "22px 0 12px" }}>
      <Icon size={16} color={C.leaf} />
      <span style={{ fontFamily: SERIF, fontWeight: 600, fontSize: 17 }}>{text}</span>
    </div>
  );
}

function Spec({ icon: Icon, c, label, value }) {
  return (
    <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 16, padding: 13 }}>
      <Icon size={16} color={c} />
      <div style={{ color: C.faint, fontSize: 11, marginTop: 7 }}>{label}</div>
      <div style={{ fontSize: 13.5, fontWeight: 600, marginTop: 1 }}>{value}</div>
    </div>
  );
}

/* ----------------------- Interactive 3D globe ----------------------------- */
/* Côtes réelles (Natural Earth 110m, simplifié) : polygones [lon,lat]. */
const LAND=[[[-45.2,-78.0],[-43.5,-79.1],[-43.3,-80.0],[-46.5,-80.6],[-50.5,-81.0],[-54.2,-80.6],[-51.9,-79.9],[-50.4,-79.2],[-49.3,-78.5],[-48.7,-78.0],[-46.7,-77.8]],[[-68.5,-71.0],[-68.5,-71.8],[-70.0,-72.3],[-72.4,-72.5],[-73.1,-72.2],[-75.0,-72.1],[-73.9,-71.3],[-73.2,-71.2],[-71.8,-70.7],[-71.7,-69.5],[-70.3,-68.9],[-69.5,-69.6],[-68.7,-70.5]],[[-58.6,-64.2],[-59.8,-64.2],[-61.3,-64.5],[-62.5,-65.1],[-62.6,-65.9],[-62.8,-66.4],[-64.3,-66.8],[-65.5,-67.6],[-65.3,-68.4],[-64.0,-68.9],[-62.8,-69.6],[-62.3,-70.4],[-61.5,-71.1],[-61.1,-72.4],[-60.7,-73.2],[-61.4,-74.1],[-63.3,-74.6],[-64.4,-75.3],[-67.2,-75.8],[-69.8,-76.2],[-72.2,-76.7],[-75.6,-76.7],[-76.9,-77.1],[-74.3,-77.6],[-74.8,-78.2],[-77.9,-78.4],[-78.0,-79.2],[-76.6,-79.9],[-73.2,-80.4],[-70.0,-81.0],[-65.7,-81.5],[-61.6,-82.0],[-58.7,-82.8],[-57.0,-82.9],[-53.6,-82.3],[-49.8,-81.7],[-44.8,-81.8],[-42.2,-81.7],[-38.2,-81.3],[-34.4,-80.9],[-30.1,-80.6],[-29.3,-80.0],[-29.7,-79.3],[-33.7,-79.5],[-35.9,-79.1],[-35.3,-78.1],[-32.2,-77.7],[-29.8,-77.1],[-27.5,-76.5],[-25.5,-76.3],[-22.5,-76.1],[-20.0,-75.7],[-17.5,-75.1],[-15.7,-74.5],[-16.5,-73.9],[-15.4,-73.1],[-13.3,-72.7],[-11.5,-72.0],[-10.3,-71.3],[-8.6,-71.7],[-7.4,-71.3],[-5.8,-71.0],[-4.3,-71.5],[-1.8,-71.2],[-0.2,-71.6],[1.9,-71.1],[4.1,-70.9],[6.3,-70.5],[7.7,-69.9],[9.5,-70.0],[10.8,-70.8],[12.4,-70.2],[14.7,-70.0],[15.9,-70.0],[18.2,-69.9],[20.4,-70.0],[21.9,-70.4],[23.7,-70.5],[26.0,-70.5],[28.1,-70.3],[30.0,-69.9],[32.0,-69.7],[33.3,-68.8],[34.9,-68.7],[36.2,-69.2],[37.9,-69.5],[39.7,-69.5],[40.9,-68.9],[42.9,-68.5],[44.9,-68.1],[46.5,-67.6],[48.3,-67.4],[49.9,-67.1],[50.9,-66.5],[52.6,-66.1],[54.5,-65.8],[56.4,-66.0],[57.3,-66.7],[58.7,-67.3],[60.6,-67.7],[62.4,-68.0],[64.1,-67.4],[66.0,-67.7],[67.9,-67.9],[69.7,-69.0],[69.6,-69.7],[67.8,-70.3],[69.1,-70.7],[68.4,-71.4],[68.7,-72.2],[71.0,-72.1],[71.9,-71.3],[73.1,-70.7],[73.9,-69.9],[75.6,-69.7],[77.6,-69.5],[78.4,-68.7],[80.1,-68.1],[81.5,-67.5],[82.8,-67.2],[84.7,-67.2],[86.8,-67.2],[88.0,-66.2],[88.8,-67.0],[90.6,-67.2],[92.6,-67.2],[94.2,-67.1],[95.8,-67.4],[97.8,-67.2],[99.7,-67.2],[100.9,-66.6],[102.8,-65.6],[104.2,-66.0],[106.2,-66.9],[108.1,-67.0],[110.2,-66.7],[111.7,-66.1],[113.6,-65.9],[114.9,-66.4],[116.7,-66.7],[118.6,-67.2],[120.9,-67.2],[122.3,-66.6],[124.1,-66.6],[126.1,-66.6],[127.9,-66.7],[129.7,-66.6],[131.8,-66.4],[133.9,-66.3],[135.0,-65.7],[135.7,-65.6],[136.2,-66.4],[137.5,-67.0],[139.9,-66.9],[142.1,-66.8],[144.4,-66.8],[146.2,-67.2],[146.6,-67.9],[148.8,-68.4],[151.5,-68.7],[153.6,-68.9],[155.2,-68.8],[156.8,-69.4],[159.2,-69.6],[160.8,-70.2],[162.7,-70.7],[164.9,-70.8],[167.3,-70.8],[169.5,-71.2],[171.2,-71.7],[170.6,-72.4],[169.8,-73.2],[168.0,-73.8],[166.1,-74.4],[165.0,-75.1],[163.8,-75.9],[163.5,-76.7],[164.1,-77.5],[164.7,-78.2],[167.0,-78.8],[163.7,-79.1],[160.9,-79.7],[160.3,-80.6],[161.1,-81.3],[162.5,-82.1],[165.1,-82.7],[168.9,-83.3],[172.3,-84.0],[173.2,-84.4],[178.3,-84.5],[180.0,-90.0],[-180.0,-84.7],[-179.1,-84.1],[-177.1,-84.4],[-176.5,-84.2],[-176.1,-84.1],[-175.8,-84.1],[-173.1,-84.1],[-170.0,-83.9],[-168.5,-84.2],[-164.2,-84.8],[-158.1,-85.4],[-150.9,-85.3],[-145.9,-85.3],[-142.9,-84.6],[-150.1,-84.3],[-153.6,-83.7],[-153.0,-82.8],[-152.9,-82.0],[-155.3,-81.4],[-154.4,-81.2],[-150.6,-81.3],[-147.2,-80.7],[-146.8,-79.9],[-149.5,-79.4],[-153.4,-79.2],[-156.0,-78.7],[-158.1,-78.0],[-157.9,-77.0],[-155.3,-77.2],[-152.9,-77.5],[-150.0,-77.2],[-147.6,-76.6],[-146.1,-76.1],[-146.2,-75.4],[-144.3,-75.5],[-141.6,-75.1],[-138.9,-75.0],[-136.4,-74.5],[-134.4,-74.4],[-132.3,-74.3],[-129.6,-74.5],[-126.9,-74.4],[-124.0,-74.5],[-121.1,-74.5],[-118.7,-74.2],[-116.2,-74.2],[-113.9,-73.7],[-112.9,-74.4],[-111.3,-74.4],[-108.7,-74.9],[-106.1,-75.1],[-103.4,-75.0],[-100.6,-75.3],[-100.8,-74.5],[-102.5,-74.1],[-103.3,-73.4],[-102.9,-72.8],[-100.3,-72.8],[-98.1,-73.2],[-96.3,-73.6],[-93.7,-73.3],[-91.4,-73.4],[-89.2,-72.6],[-87.3,-73.2],[-85.2,-73.5],[-82.7,-73.6],[-80.7,-73.5],[-79.3,-73.5],[-76.9,-73.6],[-74.9,-73.9],[-72.8,-73.4],[-70.2,-73.1],[-68.0,-72.8],[-67.1,-72.0],[-67.6,-71.2],[-68.2,-70.5],[-68.5,-69.7],[-68.0,-69.0],[-67.4,-68.1],[-67.7,-67.3],[-66.7,-66.6],[-65.4,-65.9],[-64.2,-65.2],[-63.0,-64.6],[-61.4,-64.3],[-59.9,-64.0],[-58.6,-63.4],[-57.2,-63.5],[-58.6,-64.2]],[[-67.8,-53.9],[-65.0,-54.7],[-66.5,-55.2],[-67.3,-55.3],[-69.2,-55.5],[-71.0,-55.1],[-73.3,-54.0],[-73.8,-53.0],[-71.1,-54.1],[-70.3,-52.9],[-68.6,-52.6],[-68.2,-53.1]],[[145.4,-40.8],[146.9,-41.0],[148.3,-40.9],[148.0,-42.4],[147.6,-42.9],[146.7,-43.6],[145.4,-42.7],[144.7,-41.2],[145.4,-40.8]],[[173.0,-40.9],[174.0,-40.9],[174.2,-41.8],[173.2,-43.0],[173.1,-43.9],[171.5,-44.2],[170.6,-45.9],[169.3,-46.6],[167.8,-46.3],[166.5,-45.9],[168.3,-44.1],[169.7,-43.6],[171.1,-42.5],[171.9,-41.5],[172.8,-40.5]],[[174.6,-36.2],[175.4,-36.5],[176.0,-37.6],[177.4,-38.0],[178.5,-37.7],[178.0,-39.2],[176.9,-39.4],[176.9,-40.1],[176.0,-41.3],[175.1,-41.4],[175.2,-40.5],[173.8,-39.5],[174.6,-38.8],[174.7,-37.4],[174.3,-36.5],[173.1,-35.2],[173.0,-34.5],[174.3,-35.3]],[[50.1,-13.6],[50.5,-15.2],[50.2,-16.0],[49.7,-15.7],[49.8,-16.9],[49.4,-18.0],[48.5,-20.5],[47.5,-23.8],[46.3,-25.2],[44.8,-25.3],[43.8,-24.5],[43.3,-22.8],[43.4,-21.3],[43.9,-20.8],[44.5,-19.4],[44.0,-18.3],[44.3,-16.9],[44.9,-16.2],[45.9,-15.8],[46.9,-15.2],[48.0,-14.1],[48.3,-13.8],[48.9,-12.5],[49.5,-12.5],[50.1,-13.6]],[[143.6,-13.8],[144.6,-14.2],[145.4,-15.0],[145.5,-16.3],[145.9,-16.9],[146.1,-18.3],[147.5,-19.5],[148.8,-20.4],[149.3,-21.3],[150.1,-22.1],[150.7,-22.4],[151.6,-24.1],[152.9,-25.3],[153.2,-26.6],[153.6,-28.1],[153.3,-29.5],[153.1,-30.9],[152.5,-32.6],[151.3,-33.8],[150.7,-35.2],[150.1,-36.4],[150.0,-37.4],[148.3,-37.8],[146.9,-38.6],[145.5,-38.6],[145.0,-37.9],[143.6,-38.8],[142.2,-38.4],[140.6,-38.0],[139.8,-36.6],[139.1,-35.7],[138.4,-35.1],[137.7,-35.1],[137.4,-34.7],[137.9,-33.6],[137.0,-33.8],[136.0,-34.9],[135.2,-33.9],[134.1,-32.8],[133.0,-32.0],[131.3,-31.5],[128.2,-31.9],[126.1,-32.2],[124.2,-33.0],[123.7,-33.9],[122.2,-34.0],[120.6,-33.9],[119.3,-34.5],[118.5,-34.7],[117.3,-35.0],[115.6,-34.4],[115.0,-33.6],[115.7,-33.3],[115.8,-32.2],[115.2,-30.6],[115.0,-29.5],[114.6,-28.5],[114.0,-27.3],[113.3,-26.1],[113.4,-25.6],[114.2,-26.3],[113.7,-25.0],[113.4,-24.4],[113.7,-23.6],[113.7,-22.5],[114.2,-22.5],[115.5,-21.5],[116.7,-20.7],[117.4,-20.7],[118.8,-20.3],[119.3,-20.0],[120.9,-19.7],[121.7,-18.7],[122.3,-17.8],[123.0,-16.4],[123.9,-17.1],[123.8,-16.1],[124.4,-15.6],[125.2,-14.7],[125.7,-14.2],[126.1,-14.1],[127.1,-13.8],[128.4,-14.9],[129.6,-15.0],[129.9,-13.6],[130.2,-13.1],[131.2,-12.2],[132.6,-12.1],[131.8,-11.3],[133.0,-11.4],[134.4,-12.0],[135.3,-12.2],[136.3,-12.0],[137.0,-12.4],[136.3,-13.3],[136.1,-13.7],[135.4,-14.7],[136.3,-15.6],[137.6,-16.2],[138.6,-16.8],[139.3,-17.4],[140.9,-17.4],[141.3,-16.4],[141.7,-15.0],[141.6,-14.3],[141.7,-12.9],[141.7,-12.4],[142.1,-11.3],[142.5,-10.7],[142.9,-11.8],[143.2,-12.3],[143.6,-13.4]],[[108.6,-6.8],[110.8,-6.5],[113.0,-7.6],[115.7,-8.4],[113.5,-8.3],[111.5,-8.3],[109.4,-7.7],[108.3,-7.8],[106.3,-6.9],[106.1,-5.9],[108.1,-6.3],[108.6,-6.8]],[[134.1,-1.2],[135.5,-3.4],[137.4,-1.7],[139.2,-2.1],[141.0,-2.6],[144.6,-3.9],[145.8,-4.9],[147.6,-6.1],[147.0,-6.7],[148.1,-8.0],[149.3,-9.1],[150.0,-9.7],[150.8,-10.3],[150.0,-10.7],[148.9,-10.3],[147.1,-9.5],[146.0,-8.1],[143.9,-7.9],[143.4,-9.0],[142.1,-9.2],[140.1,-8.3],[138.9,-8.4],[138.0,-7.6],[138.4,-6.2],[136.0,-4.5],[133.7,-3.5],[133.0,-4.1],[132.8,-3.3],[133.1,-2.5],[133.7,-2.2],[131.8,-1.6],[130.5,-0.9],[132.4,-0.4],[134.1,-1.2]],[[125.2,1.4],[123.7,0.2],[121.1,0.4],[120.0,-0.5],[121.5,-1.0],[123.3,-1.1],[122.4,-1.5],[122.5,-3.2],[123.2,-4.7],[122.6,-5.6],[122.7,-4.5],[121.5,-4.6],[120.9,-3.6],[120.3,-2.9],[120.4,-5.5],[119.4,-5.4],[119.5,-3.5],[118.8,-2.8],[119.3,-1.4],[120.0,0.6],[121.7,1.0],[124.1,0.9],[125.2,1.4]],[[105.8,-5.9],[103.9,-5.0],[102.2,-3.6],[100.9,-2.1],[99.3,0.2],[98.6,1.8],[97.2,3.3],[95.4,5.0],[95.9,5.4],[98.4,4.3],[99.7,3.2],[101.7,2.1],[103.1,0.6],[103.4,-0.7],[104.4,-1.1],[104.9,-2.3],[106.1,-3.1],[105.8,-5.9]],[[117.9,1.8],[117.8,0.8],[117.5,-0.8],[116.5,-2.5],[116.0,-3.7],[114.5,-3.5],[113.3,-3.1],[111.7,-3.0],[110.2,-2.9],[109.6,-1.3],[109.0,0.4],[109.7,2.0],[111.2,1.9],[111.8,2.9],[113.7,3.9],[114.6,4.9],[116.2,6.1],[117.1,6.9],[117.7,6.0],[119.2,5.4],[118.4,5.0],[117.9,4.1],[118.0,2.3]],[[126.4,8.4],[126.5,7.2],[125.8,7.3],[125.7,6.0],[124.2,6.2],[124.2,7.4],[123.3,7.4],[122.1,6.9],[122.3,8.0],[123.5,8.7],[124.6,8.5],[125.5,9.0],[126.2,9.3],[126.4,8.4]],[[121.3,18.5],[122.2,18.5],[122.2,17.8],[122.3,16.3],[121.5,15.1],[122.3,14.2],[124.0,13.8],[124.2,13.0],[123.3,13.0],[122.7,13.2],[121.1,13.6],[120.7,14.3],[120.7,14.8],[120.1,15.0],[119.9,16.4],[120.4,17.6],[121.3,18.5]],[[-72.6,19.9],[-71.6,19.9],[-70.2,19.6],[-69.8,19.3],[-69.3,19.0],[-68.3,18.6],[-69.2,18.4],[-70.0,18.4],[-70.5,18.2],[-71.0,18.3],[-71.7,17.8],[-72.4,18.2],[-73.5,18.2],[-74.5,18.3],[-73.4,18.5],[-72.3,18.7],[-72.8,19.5],[-73.2,19.9]],[[-79.7,22.8],[-78.3,22.5],[-77.1,21.7],[-76.2,21.2],[-75.7,20.7],[-74.2,20.3],[-75.0,19.9],[-76.3,20.0],[-77.1,20.4],[-78.1,20.7],[-78.7,21.6],[-80.2,21.8],[-81.8,22.2],[-81.8,22.6],[-83.5,22.2],[-84.1,21.9],[-85.0,21.9],[-84.2,22.6],[-83.3,23.0],[-82.3,23.2],[-80.6,23.1]],[[141.0,37.1],[140.8,35.8],[139.0,34.7],[135.8,33.5],[135.1,34.6],[132.2,33.9],[132.0,33.1],[130.7,31.0],[130.4,32.3],[129.4,33.3],[130.9,34.2],[132.6,35.4],[135.7,35.5],[137.4,36.8],[139.4,38.2],[139.9,40.6],[141.4,41.4],[141.9,39.2],[141.0,37.1]],[[143.9,44.2],[145.3,44.4],[144.1,43.0],[141.6,42.7],[140.0,41.6],[140.3,43.3],[141.7,44.8],[143.1,44.5]],[[-56.1,50.7],[-56.1,50.2],[-55.8,49.6],[-54.5,49.6],[-53.8,48.5],[-53.0,48.2],[-53.1,46.7],[-54.2,46.8],[-54.2,47.8],[-56.0,46.9],[-56.3,47.6],[-59.3,47.6],[-58.8,48.3],[-58.4,49.1],[-56.7,51.3],[-55.4,51.6],[-56.1,50.7]],[[143.6,50.7],[143.2,49.3],[143.5,46.8],[142.7,46.7],[141.9,46.8],[141.9,48.9],[142.2,51.0],[141.7,53.3],[142.2,54.2],[142.9,53.7],[143.2,51.8]],[[-6.8,52.3],[-10.0,51.8],[-9.7,53.9],[-7.6,55.1],[-5.7,54.6],[-6.0,53.2]],[[-3.0,58.6],[-3.1,57.7],[-2.2,56.9],[-2.1,55.9],[-0.4,54.5],[0.5,52.9],[1.6,52.1],[1.4,51.3],[-0.8,50.8],[-3.0,50.7],[-4.5,50.3],[-5.8,50.2],[-3.4,51.4],[-5.3,52.0],[-4.8,52.8],[-3.1,53.4],[-3.6,54.6],[-5.1,55.1],[-5.0,55.8],[-5.6,56.3],[-5.8,57.8],[-4.2,58.6]],[[-85.2,65.7],[-84.5,65.4],[-82.8,64.8],[-81.6,64.0],[-80.1,63.7],[-82.5,63.7],[-84.1,63.6],[-85.9,63.6],[-86.4,64.0],[-85.9,65.7]],[[-14.5,66.5],[-13.6,65.1],[-17.8,63.7],[-20.0,63.6],[-21.8,64.4],[-22.2,65.1],[-24.3,65.6],[-22.1,66.4],[-19.1,66.3],[-16.2,66.5]],[[-175.0,66.6],[-174.6,67.1],[-169.9,66.0],[-172.5,65.4],[-173.0,64.3],[-174.7,64.6],[-176.2,65.4],[-178.4,65.4],[-178.7,66.1],[-179.4,65.4],[-180.0,69.0],[-174.9,67.2]],[[-90.5,69.5],[-89.2,69.3],[-88.3,67.9],[-86.3,67.9],[-85.5,69.9],[-82.6,69.7],[-81.2,68.7],[-81.3,67.6],[-83.3,66.4],[-85.8,66.6],[-87.0,65.2],[-88.5,64.1],[-90.7,63.6],[-91.9,62.8],[-94.2,60.9],[-94.7,58.9],[-92.8,57.8],[-90.9,57.3],[-88.0,56.5],[-86.1,55.7],[-83.4,55.2],[-82.4,54.3],[-81.4,52.2],[-79.1,51.5],[-79.1,54.1],[-78.2,55.1],[-76.5,56.5],[-77.3,58.1],[-77.3,59.9],[-78.1,62.3],[-75.7,62.3],[-73.8,62.4],[-71.7,61.5],[-69.6,61.1],[-69.3,59.0],[-67.6,58.2],[-65.2,59.9],[-63.8,59.4],[-61.4,57.0],[-60.5,55.8],[-58.0,54.9],[-56.9,53.8],[-55.8,53.3],[-56.4,51.8],[-58.8,51.1],[-61.7,50.1],[-65.4,50.3],[-67.2,49.5],[-70.0,47.7],[-70.3,47.0],[-66.6,49.1],[-64.2,48.7],[-64.8,47.0],[-63.2,45.7],[-60.5,47.0],[-59.8,45.9],[-63.3,44.7],[-65.4,43.5],[-66.2,44.5],[-66.0,45.3],[-67.0,44.8],[-69.1,44.0],[-70.7,43.0],[-70.8,42.3],[-70.1,41.8],[-69.9,41.9],[-70.6,41.5],[-71.9,41.3],[-72.9,41.2],[-72.2,41.1],[-73.3,40.6],[-74.0,40.8],[-74.0,40.4],[-74.9,38.9],[-75.2,39.2],[-75.3,39.0],[-75.1,38.4],[-75.9,37.2],[-75.7,37.9],[-76.3,39.2],[-76.3,38.1],[-76.3,37.9],[-76.0,36.9],[-75.7,35.6],[-77.4,34.5],[-78.6,33.9],[-79.2,33.2],[-80.9,32.0],[-81.5,30.7],[-81.0,29.2],[-80.5,28.0],[-80.1,26.2],[-80.4,25.2],[-81.2,25.2],[-81.7,25.9],[-82.7,27.5],[-82.7,28.6],[-83.7,29.9],[-85.1,29.6],[-85.8,30.2],[-87.5,30.3],[-89.2,30.3],[-89.4,29.9],[-89.2,29.3],[-89.8,29.3],[-90.9,29.1],[-92.5,29.6],[-93.8,29.7],[-95.6,28.7],[-97.1,27.8],[-97.4,26.7],[-97.1,25.9],[-97.7,24.3],[-97.9,22.4],[-97.4,21.4],[-96.5,19.9],[-95.9,18.8],[-94.4,18.1],[-92.8,18.5],[-91.4,18.9],[-90.5,19.9],[-90.3,21.0],[-88.5,21.5],[-87.1,21.5],[-86.8,20.8],[-87.6,19.6],[-87.6,19.0],[-88.1,18.5],[-88.3,18.4],[-88.1,18.1],[-88.2,17.5],[-88.2,17.0],[-88.6,16.3],[-88.9,15.9],[-88.5,15.9],[-88.1,15.7],[-87.6,15.9],[-87.4,15.8],[-86.4,15.8],[-86.0,16.0],[-85.4,15.9],[-85.0,16.0],[-84.4,15.8],[-83.8,15.4],[-83.1,15.0],[-83.3,14.7],[-83.4,14.0],[-83.6,13.1],[-83.5,12.4],[-83.7,11.9],[-83.9,11.4],[-83.7,10.9],[-83.0,10.0],[-82.2,9.2],[-81.8,9.0],[-81.4,8.8],[-80.5,9.1],[-79.6,9.6],[-79.1,9.5],[-78.1,9.2],[-77.4,8.7],[-76.1,9.3],[-75.7,9.8],[-74.9,11.1],[-74.2,11.3],[-72.6,11.7],[-71.8,12.4],[-71.1,12.1],[-71.4,11.5],[-71.6,11.0],[-72.1,9.9],[-71.3,9.1],[-71.4,10.2],[-70.2,11.4],[-69.9,12.2],[-68.9,11.4],[-68.2,10.6],[-66.2,10.6],[-64.9,10.1],[-64.3,10.6],[-61.9,10.7],[-62.4,9.9],[-60.8,9.4],[-60.2,8.6],[-59.1,8.0],[-58.5,6.8],[-57.5,6.3],[-55.9,5.8],[-55.0,6.0],[-53.6,5.6],[-51.8,4.6],[-51.3,4.2],[-50.5,1.9],[-49.9,1.0],[-50.4,-0.1],[-48.6,-1.2],[-46.6,-0.9],[-44.4,-2.1],[-43.4,-2.4],[-40.0,-2.9],[-37.2,-4.8],[-35.6,-5.1],[-34.9,-6.7],[-35.1,-9.0],[-37.0,-11.0],[-38.4,-13.0],[-39.0,-13.8],[-39.2,-17.2],[-39.6,-18.3],[-40.8,-20.9],[-41.8,-22.4],[-43.1,-23.0],[-45.4,-23.8],[-47.6,-24.9],[-48.6,-26.6],[-48.7,-28.2],[-49.6,-29.2],[-51.6,-31.8],[-52.7,-33.2],[-53.8,-34.4],[-55.7,-34.8],[-57.1,-34.4],[-58.4,-33.9],[-57.2,-35.3],[-56.7,-36.4],[-57.7,-38.2],[-61.2,-38.9],[-62.1,-39.4],[-62.1,-40.7],[-63.8,-41.2],[-65.1,-41.1],[-64.3,-42.4],[-63.5,-42.6],[-65.2,-43.5],[-65.6,-45.0],[-67.3,-45.6],[-66.6,-47.0],[-66.0,-48.1],[-67.8,-49.9],[-69.1,-50.7],[-68.2,-52.3],[-69.5,-52.3],[-70.8,-52.9],[-71.4,-53.9],[-73.7,-52.8],[-75.3,-51.6],[-75.5,-50.4],[-75.2,-47.7],[-75.6,-46.6],[-74.4,-44.1],[-72.7,-42.4],[-73.7,-43.4],[-74.0,-41.8],[-73.2,-39.3],[-73.6,-37.2],[-72.6,-35.5],[-71.4,-32.4],[-71.4,-30.1],[-70.9,-27.6],[-70.4,-23.6],[-70.2,-19.8],[-71.4,-17.8],[-73.4,-16.4],[-76.0,-14.6],[-76.3,-13.5],[-78.1,-10.4],[-79.4,-7.9],[-80.5,-6.5],[-80.9,-5.7],[-81.1,-4.0],[-79.8,-2.7],[-80.4,-2.7],[-80.8,-2.0],[-80.6,-0.9],[-80.0,0.4],[-79.5,1.0],[-79.0,1.7],[-78.7,2.3],[-77.9,2.7],[-77.1,3.8],[-77.3,4.7],[-77.3,5.8],[-77.9,7.2],[-78.4,8.1],[-78.4,8.4],[-79.1,9.0],[-79.8,8.6],[-80.4,8.3],[-80.0,7.5],[-80.4,7.3],[-81.1,7.8],[-81.5,7.7],[-82.1,8.2],[-82.8,8.3],[-83.0,8.2],[-83.7,8.7],[-83.6,9.1],[-84.3,9.5],[-84.7,9.9],[-84.9,9.8],[-85.3,9.8],[-85.8,10.1],[-85.7,10.8],[-85.7,11.1],[-86.5,11.8],[-87.2,12.5],[-87.6,13.1],[-87.3,13.0],[-87.8,13.4],[-88.5,13.2],[-89.3,13.5],[-90.1,13.7],[-91.2,13.9],[-92.2,14.5],[-93.9,15.9],[-95.3,16.1],[-96.6,15.7],[-98.0,16.1],[-99.7,16.7],[-101.7,17.6],[-102.5,18.0],[-103.9,18.7],[-105.5,19.9],[-105.4,20.5],[-105.3,21.1],[-105.6,21.9],[-106.0,22.8],[-107.9,24.5],[-109.3,25.6],[-109.3,26.4],[-110.4,27.2],[-111.2,27.9],[-112.2,29.0],[-112.8,30.0],[-113.1,31.2],[-114.2,31.5],[-114.9,31.4],[-114.7,30.2],[-113.6,29.1],[-113.3,28.8],[-113.0,28.4],[-112.5,27.5],[-111.6,26.7],[-111.0,25.3],[-110.7,24.3],[-109.8,23.8],[-109.4,23.2],[-110.0,22.8],[-110.9,24.0],[-112.2,24.7],[-112.3,26.0],[-113.5,26.8],[-113.8,26.9],[-115.1,27.7],[-114.6,27.7],[-114.2,28.6],[-115.5,29.6],[-116.3,30.8],[-117.1,32.5],[-117.9,33.6],[-118.5,34.0],[-119.4,34.3],[-120.6,34.6],[-121.7,36.2],[-122.5,37.8],[-123.7,39.0],[-124.4,40.3],[-124.2,42.0],[-124.1,43.7],[-124.1,46.9],[-124.7,48.2],[-123.1,48.0],[-122.3,47.4],[-122.8,49.0],[-124.9,50.0],[-127.4,50.8],[-127.9,52.3],[-129.3,53.6],[-130.5,54.8],[-132.0,55.5],[-133.5,57.2],[-135.0,58.2],[-137.8,58.5],[-140.8,59.7],[-144.0,60.0],[-147.1,60.9],[-148.0,60.0],[-149.7,59.7],[-151.7,59.2],[-151.4,60.7],[-150.6,61.3],[-152.6,60.1],[-153.3,58.9],[-155.3,57.7],[-156.6,57.0],[-158.4,56.0],[-160.3,55.6],[-162.2,55.0],[-164.8,54.4],[-163.8,55.0],[-161.8,55.9],[-160.1,56.4],[-158.5,57.2],[-157.6,58.3],[-158.2,58.6],[-159.1,58.4],[-160.0,58.6],[-161.4,58.7],[-162.1,59.3],[-162.5,60.0],[-164.7,60.3],[-165.4,61.1],[-165.7,62.1],[-164.6,63.1],[-163.1,63.1],[-161.5,63.5],[-161.0,64.2],[-160.8,64.8],[-162.5,64.6],[-163.5,64.6],[-166.4,64.7],[-168.1,65.7],[-164.5,66.6],[-163.8,66.1],[-162.5,66.7],[-164.4,67.6],[-166.8,68.4],[-164.4,68.9],[-162.9,69.9],[-160.9,70.4],[-158.1,70.8],[-155.1,71.1],[-153.9,70.9],[-152.3,70.6],[-149.7,70.5],[-145.7,70.1],[-143.6,70.2],[-141.0,69.7],[-137.5,69.0],[-135.6,69.3],[-132.9,69.5],[-129.8,70.2],[-128.4,70.0],[-127.4,70.4],[-124.4,70.2],[-123.1,69.6],[-121.5,69.8],[-117.6,69.0],[-115.2,68.9],[-115.3,67.9],[-110.8,67.8],[-108.9,67.4],[-108.8,68.3],[-107.0,68.7],[-105.3,68.6],[-103.2,68.1],[-99.9,67.8],[-98.6,68.4],[-96.1,68.2],[-95.5,68.1],[-94.2,69.1],[-96.5,70.1],[-95.2,71.9],[-92.9,71.3],[-92.4,69.7]],[[-114.2,73.1],[-112.4,73.0],[-109.9,73.0],[-108.2,71.7],[-108.4,73.1],[-106.5,73.1],[-104.8,71.7],[-102.8,70.5],[-101.1,69.6],[-102.1,69.1],[-104.2,68.9],[-107.1,69.1],[-112.0,68.6],[-113.9,69.0],[-116.1,69.2],[-116.7,70.1],[-113.7,70.2],[-114.3,70.6],[-117.9,70.5],[-116.1,71.3],[-119.4,71.6],[-117.9,72.7],[-114.2,73.1]],[[-86.6,73.2],[-84.9,73.3],[-80.6,72.7],[-78.8,72.4],[-75.6,72.2],[-74.1,71.3],[-71.2,70.9],[-67.9,70.1],[-68.8,68.7],[-64.9,67.8],[-61.9,66.9],[-63.9,65.0],[-66.7,66.4],[-68.1,65.7],[-65.7,64.6],[-64.7,63.4],[-66.3,62.9],[-67.4,62.9],[-66.2,61.9],[-71.0,62.9],[-71.9,63.7],[-74.8,64.7],[-77.7,64.2],[-77.9,65.3],[-74.0,65.5],[-73.9,66.3],[-72.9,67.7],[-74.8,68.6],[-76.2,69.1],[-78.2,69.8],[-79.5,69.9],[-84.9,70.0],[-88.7,70.4],[-88.5,71.2],[-90.2,72.2],[-88.4,73.5],[-86.6,73.2]],[[-100.4,73.8],[-97.4,73.8],[-98.1,73.0],[-96.7,71.7],[-99.3,71.4],[-102.5,72.5],[-100.4,72.7],[-100.4,73.8]],[[-93.2,72.8],[-95.4,72.1],[-96.0,73.4],[-94.5,74.1],[-90.5,73.9],[-93.2,72.8]],[[-120.5,71.4],[-123.6,71.3],[-125.6,72.2],[-123.9,73.7],[-121.5,74.4],[-117.6,74.2],[-115.5,73.5],[-119.2,72.5],[-120.5,71.4]],[[-98.5,76.7],[-97.7,75.7],[-99.8,74.9],[-100.9,75.6],[-102.6,76.3],[-100.0,76.6],[-98.5,76.7]],[[-108.2,76.2],[-106.9,76.0],[-105.7,75.5],[-109.7,74.8],[-113.7,74.4],[-111.8,75.2],[-117.7,75.2],[-115.4,76.5],[-110.8,75.5],[-110.5,76.4],[-108.5,76.7]],[[57.5,70.7],[53.7,70.8],[51.6,71.5],[52.5,72.2],[54.4,73.6],[55.9,74.6],[57.9,75.6],[64.5,76.4],[68.2,76.9],[68.2,76.2],[61.6,75.3],[57.0,73.3],[55.6,71.5]],[[-94.7,77.1],[-91.6,76.8],[-91.0,76.1],[-89.2,75.6],[-86.4,75.5],[-82.8,75.8],[-80.1,75.3],[-80.5,74.7],[-83.2,74.6],[-88.2,74.4],[-92.4,74.8],[-92.9,75.9],[-96.0,76.4],[-96.7,77.2]],[[-116.2,77.6],[-117.1,76.5],[-119.9,76.1],[-122.9,76.1],[-121.2,76.9],[-117.6,77.5]],[[107.0,77.0],[108.2,76.7],[113.3,76.2],[113.9,75.3],[110.2,74.5],[110.6,74.0],[113.0,74.0],[114.0,73.6],[118.8,73.6],[123.2,73.0],[125.4,73.6],[128.6,73.0],[128.5,72.0],[131.3,70.8],[133.9,71.4],[137.5,71.3],[139.9,71.5],[140.5,72.8],[150.4,71.6],[157.0,71.0],[159.8,70.5],[160.9,69.4],[164.1,69.7],[167.8,69.6],[170.8,69.0],[170.5,70.1],[175.7,69.9],[180.0,69.0],[180.0,65.0],[177.4,64.6],[178.9,63.3],[179.5,62.6],[177.4,62.5],[173.7,61.7],[170.7,60.3],[168.9,60.6],[165.8,60.2],[163.5,59.9],[162.0,58.2],[163.2,57.6],[162.1,56.1],[162.1,54.9],[160.0,53.2],[158.2,51.9],[156.4,51.7],[155.4,55.4],[156.8,57.4],[158.4,58.1],[161.9,60.3],[164.5,62.6],[162.7,61.6],[159.3,61.8],[154.2,59.8],[152.8,58.9],[151.3,59.5],[148.5,59.2],[142.2,59.0],[135.1,54.7],[137.2,54.0],[138.8,54.3],[141.3,53.1],[140.6,51.2],[140.1,48.4],[138.2,46.3],[135.5,44.0],[133.5,42.8],[132.3,43.3],[130.8,42.2],[130.0,41.9],[129.7,40.9],[129.0,40.5],[128.0,40.0],[127.5,39.3],[127.8,39.1],[129.2,37.4],[129.5,35.6],[128.2,34.9],[126.5,34.4],[126.6,35.7],[126.9,36.9],[125.7,37.9],[125.3,37.7],[125.0,37.9],[125.0,38.5],[125.1,38.8],[125.3,39.6],[124.3,39.9],[122.1,39.2],[121.6,39.4],[122.2,40.4],[120.8,40.6],[119.0,39.3],[117.5,38.7],[118.9,37.9],[119.7,37.2],[121.7,37.5],[122.5,36.9],[120.6,36.1],[119.2,34.9],[120.6,33.4],[121.9,31.7],[121.3,30.7],[122.1,29.8],[121.7,28.2],[120.4,27.1],[118.7,24.5],[115.9,22.8],[114.2,22.2],[113.2,22.1],[110.8,21.4],[109.9,20.3],[109.9,21.4],[108.1,21.6],[105.9,19.8],[106.4,18.0],[108.3,16.1],[109.3,13.4],[108.4,11.0],[106.4,9.5],[104.8,9.2],[104.3,10.5],[103.1,11.2],[101.7,12.6],[101.0,13.4],[100.0,12.3],[99.2,10.0],[99.9,9.2],[100.5,7.4],[101.6,6.7],[102.4,6.1],[103.4,4.9],[103.3,3.7],[103.5,2.8],[104.2,1.6],[103.5,1.2],[101.4,2.8],[100.7,3.9],[100.2,5.3],[100.1,6.5],[99.5,7.3],[98.5,8.4],[98.2,8.4],[98.6,9.9],[98.8,11.4],[98.5,13.1],[97.8,14.8],[97.2,16.9],[95.4,15.7],[94.2,16.0],[94.3,18.2],[93.7,19.7],[92.4,20.7],[92.0,21.7],[91.4,22.8],[90.6,22.4],[89.8,22.0],[89.4,22.0],[88.9,21.7],[87.0,21.5],[86.5,20.2],[83.9,18.3],[82.2,17.0],[81.7,16.3],[80.3,15.9],[80.2,13.8],[79.9,12.1],[79.3,10.3],[79.2,9.2],[77.9,8.3],[76.6,8.9],[75.7,11.3],[74.9,12.7],[74.4,14.6],[73.1,17.9],[72.8,20.4],[71.2,20.8],[69.2,22.1],[69.3,22.8],[67.4,23.9],[66.4,25.4],[62.9,25.2],[59.6,25.4],[57.4,25.7],[56.5,27.1],[54.7,26.5],[52.5,27.6],[50.9,28.8],[49.6,30.0],[48.6,29.9],[48.2,29.5],[48.4,28.6],[49.3,27.5],[50.2,26.7],[50.1,25.9],[50.5,25.3],[50.8,24.8],[51.0,26.0],[51.6,25.8],[51.4,24.6],[51.8,24.3],[52.6,24.2],[54.0,24.1],[55.4,25.4],[56.4,26.4],[56.4,25.9],[56.4,24.9],[57.4,23.9],[58.7,23.6],[59.5,22.7],[59.8,22.3],[59.3,21.4],[58.5,20.4],[57.8,20.2],[57.8,19.1],[57.2,18.9],[56.5,18.1],[55.7,17.9],[55.3,17.2],[54.2,17.0],[53.1,16.7],[52.2,15.9],[51.2,15.2],[48.7,14.0],[47.9,14.0],[46.7,13.4],[45.6,13.3],[45.1,13.0],[44.5,12.7],[43.5,12.6],[43.3,13.8],[42.9,14.8],[42.8,15.3],[42.8,15.9],[42.6,16.8],[42.3,17.5],[41.2,18.7],[40.2,20.2],[39.1,21.3],[39.1,22.6],[38.0,24.1],[37.2,24.9],[36.9,25.6],[36.2,26.6],[35.1,28.1],[34.8,28.6],[35.0,29.4],[34.6,29.1],[34.2,27.8],[33.6,28.0],[32.4,29.9],[32.7,28.7],[34.1,26.1],[34.8,25.0],[35.5,23.8],[36.7,22.2],[37.2,21.0],[37.1,19.8],[37.9,18.4],[39.0,16.8],[39.8,15.4],[41.7,13.9],[42.6,13.0],[43.3,12.4],[42.7,11.7],[43.5,11.3],[44.1,10.4],[45.6,10.7],[47.5,11.1],[48.4,11.4],[49.3,11.4],[50.3,11.7],[51.1,12.0],[51.0,11.2],[50.8,10.3],[50.1,8.1],[48.6,5.3],[46.6,2.9],[44.1,1.1],[42.0,-0.9],[41.6,-1.7],[40.6,-2.5],[40.1,-3.3],[39.6,-4.3],[38.7,-5.9],[39.4,-6.8],[39.2,-7.7],[39.2,-8.5],[39.9,-10.1],[40.5,-10.8],[40.6,-12.6],[40.8,-14.7],[40.1,-16.1],[38.5,-17.1],[36.3,-18.7],[35.2,-19.6],[34.7,-20.5],[35.4,-21.8],[35.6,-22.1],[35.4,-23.5],[35.5,-24.1],[34.2,-24.8],[32.6,-25.7],[32.9,-26.2],[32.6,-27.5],[32.2,-28.8],[31.3,-29.4],[30.6,-30.4],[28.9,-32.2],[27.5,-33.2],[25.9,-33.7],[25.2,-33.8],[23.6,-33.8],[22.6,-33.9],[20.7,-34.4],[19.6,-34.8],[18.9,-34.4],[18.4,-34.1],[18.3,-33.3],[18.2,-32.4],[17.6,-30.7],[17.1,-29.9],[15.6,-27.8],[15.0,-26.1],[14.4,-23.9],[14.3,-22.1],[13.4,-20.9],[12.6,-19.0],[11.7,-17.3],[11.8,-15.8],[12.2,-14.4],[12.7,-13.1],[13.6,-12.0],[13.7,-10.7],[13.1,-9.8],[12.9,-9.0],[12.9,-7.6],[12.2,-6.3],[12.2,-5.8],[11.1,-4.0],[9.4,-2.1],[8.8,-0.8],[9.3,0.3],[9.3,1.2],[9.8,3.1],[8.9,3.9],[8.5,4.5],[7.5,4.4],[6.7,4.2],[5.4,4.9],[4.3,6.3],[2.7,6.3],[1.1,5.9],[-1.1,5.0],[-2.9,5.0],[-4.0,5.2],[-5.8,5.0],[-7.5,4.3],[-8.0,4.4],[-9.9,5.6],[-11.4,6.8],[-12.4,7.3],[-13.1,8.2],[-13.7,9.5],[-14.3,10.0],[-14.7,10.7],[-15.1,11.0],[-16.1,11.5],[-16.3,12.0],[-16.7,12.4],[-16.7,13.6],[-17.6,14.7],[-16.7,15.6],[-16.5,16.7],[-16.1,18.1],[-16.4,19.6],[-16.5,20.6],[-17.0,21.4],[-16.6,22.2],[-16.3,23.0],[-15.4,24.4],[-14.8,25.1],[-14.4,26.3],[-13.1,27.6],[-11.7,28.1],[-10.4,29.1],[-9.8,31.2],[-9.3,32.6],[-7.7,33.7],[-6.2,35.1],[-5.2,35.8],[-3.6,35.4],[-2.2,35.2],[-0.1,35.9],[1.5,36.6],[4.8,36.9],[6.3,37.1],[7.7,36.9],[9.5,37.4],[10.2,36.7],[11.1,36.9],[10.6,35.9],[10.8,34.8],[10.3,33.8],[11.1,33.3],[12.7,32.8],[13.9,32.7],[15.7,31.4],[18.0,30.8],[19.6,30.5],[19.8,31.8],[20.9,32.7],[22.9,32.6],[23.6,32.2],[24.9,31.9],[26.5,31.6],[28.5,31.0],[29.7,31.2],[31.0,31.6],[32.0,30.9],[33.0,31.0],[34.3,31.2],[34.5,31.6],[35.0,32.8],[35.1,33.1],[36.0,34.6],[35.9,35.4],[35.8,36.3],[35.6,36.6],[34.0,36.2],[31.7,36.6],[30.4,36.3],[28.7,36.7],[27.0,37.7],[26.8,39.0],[27.3,40.4],[29.2,41.2],[32.3,41.7],[35.2,42.0],[38.3,40.9],[40.4,41.0],[41.7,42.0],[40.9,43.0],[40.0,43.4],[37.5,44.7],[37.4,45.4],[37.7,46.6],[39.1,47.3],[37.4,47.0],[35.8,46.6],[35.0,45.7],[36.5,45.5],[35.2,44.9],[33.3,44.6],[32.5,45.3],[33.6,45.9],[31.7,46.3],[30.7,46.6],[29.6,45.3],[29.1,44.8],[28.6,43.7],[27.7,42.6],[28.1,41.6],[28.8,41.1],[27.2,40.7],[26.0,40.6],[25.4,40.9],[23.7,40.7],[23.9,40.0],[22.8,40.5],[22.8,39.7],[23.0,39.0],[24.0,38.2],[23.1,37.9],[22.8,37.3],[22.5,36.4],[21.3,37.6],[20.7,38.8],[20.2,39.6],[20.0,39.9],[19.3,40.7],[19.5,41.7],[19.2,42.0],[18.5,42.5],[16.9,43.2],[15.2,44.2],[14.9,44.7],[14.3,45.2],[13.7,45.1],[13.7,45.5],[13.1,45.7],[12.4,44.9],[12.6,44.1],[14.0,42.8],[15.9,42.0],[15.9,41.5],[17.5,40.9],[18.5,40.2],[17.7,40.3],[16.4,39.8],[17.1,38.9],[16.1,38.0],[15.7,38.2],[16.1,39.0],[15.4,40.0],[14.7,40.6],[13.6,41.2],[12.1,41.7],[10.5,42.9],[9.7,44.0],[8.4,44.2],[7.4,43.7],[4.6,43.4],[3.0,42.5],[2.1,41.2],[0.7,40.7],[-0.3,39.3],[-0.5,38.3],[-1.4,37.4],[-3.4,36.7],[-5.0,36.3],[-5.9,36.0],[-6.5,36.9],[-7.9,36.8],[-8.9,36.9],[-8.8,38.3],[-9.5,38.7],[-9.0,39.8],[-8.8,40.8],[-9.0,41.5],[-9.0,42.6],[-8.0,43.7],[-5.4,43.6],[-3.5,43.5],[-1.4,44.0],[-2.2,47.1],[-4.5,48.0],[-3.3,48.9],[-1.9,49.8],[1.3,50.1],[2.5,51.1],[3.8,51.6],[6.1,53.5],[7.1,53.7],[8.1,53.5],[8.6,54.4],[8.1,55.5],[8.3,56.8],[9.4,57.2],[10.6,57.7],[10.3,56.9],[10.9,56.5],[10.4,56.2],[9.9,55.0],[11.0,54.4],[12.0,54.2],[13.6,54.1],[14.8,54.1],[17.6,54.9],[18.7,54.4],[19.9,54.9],[21.1,56.0],[21.6,57.4],[23.3,57.0],[24.3,57.8],[24.1,58.3],[23.3,59.2],[25.9,59.6],[28.0,59.5],[28.1,60.5],[24.5,60.1],[22.3,60.4],[21.5,61.7],[21.5,63.2],[24.7,64.9],[25.3,65.5],[22.2,65.7],[21.4,64.4],[17.8,62.7],[17.8,60.6],[17.9,59.0],[16.4,57.0],[14.7,56.2],[12.9,55.4],[11.8,57.4],[10.4,59.5],[7.0,58.1],[5.3,59.7],[5.9,62.6],[10.5,64.5],[14.8,67.8],[19.2,69.8],[23.0,70.2],[26.4,71.0],[31.3,70.5],[31.1,69.6],[33.8,69.3],[40.3,67.9],[41.1,66.8],[38.4,66.0],[33.2,66.6],[34.9,64.4],[37.0,63.8],[36.5,64.8],[39.6,64.5],[39.8,65.5],[43.0,66.4],[44.5,66.8],[44.2,68.0],[46.3,68.3],[45.6,67.6],[46.3,66.7],[48.1,67.5],[53.7,68.9],[53.5,68.2],[55.4,68.4],[58.8,68.9],[61.1,68.9],[60.6,69.9],[64.9,69.2],[69.2,68.6],[68.1,69.4],[67.3,69.9],[66.7,71.0],[69.2,72.8],[72.6,72.8],[71.8,71.4],[72.8,70.4],[73.7,68.4],[71.3,66.3],[72.8,66.5],[74.2,67.3],[74.5,68.3],[73.8,69.1],[74.4,70.6],[74.9,72.1],[75.2,72.9],[75.3,71.3],[75.9,71.9],[79.7,72.3],[80.6,72.6],[82.3,73.9],[86.8,73.9],[87.2,75.1],[90.3,75.6],[93.2,76.0],[96.7,75.9],[100.8,76.4],[102.0,77.3],[106.1,77.4],[107.0,77.0]],[[49.1,41.3],[50.1,40.5],[49.6,40.2],[49.2,39.0],[48.9,38.3],[50.1,37.4],[52.3,36.7],[53.9,37.2],[53.9,39.0],[53.4,40.0],[52.9,40.9],[54.7,41.0],[53.7,42.1],[52.8,41.1],[52.4,42.0],[52.5,42.8],[50.9,44.0],[50.3,44.6],[51.3,45.2],[53.0,45.3],[53.0,46.9],[51.2,47.0],[49.1,46.4],[47.7,45.6],[47.6,43.7],[48.6,41.8]],[[18.3,79.7],[19.0,78.6],[17.6,77.6],[15.9,76.8],[14.7,77.7],[11.2,78.9],[13.2,80.0],[15.1,79.7],[17.0,80.1]],[[25.4,80.4],[25.9,79.5],[20.1,79.6],[18.5,79.9],[20.5,80.6],[22.9,80.7]],[[99.9,78.9],[95.0,79.0],[92.5,80.1],[93.8,81.0],[97.9,80.7],[99.9,78.9]],[[-87.0,79.7],[-87.2,79.0],[-90.8,78.2],[-94.0,78.8],[-93.1,79.4],[-96.1,79.7],[-96.0,80.6],[-94.3,81.0],[-92.4,81.3],[-89.5,80.5],[-87.0,79.7]],[[-68.5,83.1],[-63.7,82.9],[-61.9,82.4],[-66.8,81.7],[-65.5,81.5],[-69.5,80.6],[-73.2,79.6],[-76.9,79.3],[-76.2,79.0],[-76.3,78.2],[-78.4,77.5],[-79.6,77.0],[-77.9,76.8],[-83.2,76.5],[-87.6,76.4],[-89.6,77.0],[-88.3,77.9],[-85.0,77.5],[-88.0,78.4],[-85.4,79.0],[-86.5,79.7],[-84.2,80.2],[-81.8,80.5],[-87.6,80.5],[-90.2,81.3],[-91.6,81.9],[-88.9,82.1],[-85.5,82.7],[-83.2,82.3],[-81.1,83.0],[-76.2,83.2],[-72.8,83.2],[-68.5,83.1]],[[-27.1,83.5],[-22.7,82.3],[-31.9,82.2],[-27.9,82.1],[-22.9,82.1],[-23.2,81.2],[-15.8,81.9],[-12.2,81.3],[-16.9,80.3],[-17.7,80.1],[-19.7,78.8],[-18.5,77.0],[-21.7,76.6],[-19.6,75.2],[-19.4,74.3],[-20.4,73.8],[-22.2,73.3],[-22.3,72.6],[-24.3,72.6],[-23.4,72.1],[-21.8,70.7],[-24.3,70.9],[-25.2,70.8],[-23.7,70.2],[-25.0,69.3],[-30.7,68.1],[-32.8,67.7],[-36.4,66.0],[-38.4,65.7],[-40.7,64.8],[-41.2,63.5],[-42.4,61.9],[-43.4,60.1],[-46.3,60.9],[-49.2,61.4],[-51.6,63.6],[-52.3,65.2],[-53.3,66.8],[-53.0,68.4],[-51.1,69.1],[-52.0,69.6],[-53.5,69.3],[-54.8,70.3],[-53.4,70.8],[-53.1,71.2],[-55.0,71.4],[-54.7,72.6],[-56.1,73.6],[-58.6,75.1],[-61.3,76.1],[-66.1,76.1],[-69.7,76.4],[-68.8,77.3],[-71.0,77.6],[-73.2,78.4],[-65.7,79.4],[-68.0,80.1],[-63.7,81.2],[-62.7,81.8],[-57.2,82.2],[-53.0,81.9],[-48.0,82.1],[-44.5,81.7],[-46.8,82.6],[-39.9,83.2],[-35.1,83.6]]];

function Globe({ regions, coords }) {
  const [rot, setRot] = useState(20);
  const drag = useRef(null);
  const auto = useRef();

  useEffect(() => {
    auto.current = setInterval(() => setRot((r) => r + GLOBE.speed), 40);
    return () => clearInterval(auto.current);
  }, []);

  const onDown = (e) => {
    clearInterval(auto.current);
    drag.current = (e.touches ? e.touches[0].clientX : e.clientX);
  };
  const onMove = (e) => {
    if (drag.current == null) return;
    const x = e.touches ? e.touches[0].clientX : e.clientX;
    setRot((r) => r + (x - drag.current) * 0.6);
    drag.current = x;
  };
  const onUp = () => {
    drag.current = null;
    auto.current = setInterval(() => setRot((r) => r + GLOBE.speed), 40);
  };

  const W = 264, R = 104, cx = W / 2, cy = W / 2;
  // Projection orthographique : lon/lat -> point écran + profondeur z (>=0 visible).
  const project = (lon, lat) => {
    const l = ((lon + rot) * Math.PI) / 180;
    const p = (lat * Math.PI) / 180;
    const x = Math.cos(p) * Math.sin(l);
    const z = Math.cos(p) * Math.cos(l);
    const y = Math.sin(p);
    return { x: cx + x * R, y: cy - y * R, z };
  };

  // Découpe chaque polygone contre l'hémisphère visible. Les portions visibles
  // sont rendues séparément et refermées en suivant l'arc du limbe (pas de
  // corde qui traverse le globe).
  const landPaths = useMemo(() => {
    const paths = [];
    const limbPoint = (a, b) => {
      // point où z=0 entre a et b, ramené sur le cercle du limbe
      const t = a.z / (a.z - b.z);
      const x = a.x + (b.x - a.x) * t;
      const y = a.y + (b.y - a.y) * t;
      const dx = x - cx, dy = y - cy;
      const len = Math.hypot(dx, dy) || 1;
      return { x: cx + (dx / len) * R, y: cy + (dy / len) * R };
    };
    const ang = (p) => Math.atan2(p.y - cy, p.x - cx);

    LAND.forEach((ring) => {
      const pts = ring.map(([lon, lat]) => project(lon, lat));
      const n = pts.length;
      const allVisible = pts.every((p) => p.z >= 0);
      const noneVisible = pts.every((p) => p.z < 0);
      if (noneVisible) return;

      if (allVisible) {
        let d = `M${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
        for (let i = 1; i < n; i++) d += ` L${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
        paths.push(d + " Z");
        return;
      }

      // Découpe en "runs" visibles contigus, chacun bordé par 2 points de limbe.
      const runs = [];
      let cur = null;
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[(i + 1) % n];
        const av = a.z >= 0, bv = b.z >= 0;
        if (av) {
          if (!cur) cur = { entry: null, body: [] };
          cur.body.push(a);
          if (!bv) { cur.exit = limbPoint(a, b); runs.push(cur); cur = null; }
        } else if (bv) {
          // a caché, b visible : on entrera au prochain tour ; mémorise l'entrée
          const e = limbPoint(b, a);
          if (!cur) cur = { entry: e, body: [] };
          else cur.entry = e;
        }
      }
      if (cur) runs.push(cur);
      // si le 1er run n'a pas d'entrée (commencé visible) et le dernier pas de sortie,
      // ils sont contigus dans le polygone fermé → fusionne.
      if (runs.length > 1) {
        const first = runs[0], last = runs[runs.length - 1];
        if (!first.entry && !last.exit) {
          last.body = last.body.concat(first.body);
          last.exit = first.exit;
          runs.shift();
        }
      }

      runs.forEach((run) => {
        if (!run.body.length) return;
        const start = run.entry || run.body[0];
        let d = `M${start.x.toFixed(1)} ${start.y.toFixed(1)}`;
        run.body.forEach((p) => { d += ` L${p.x.toFixed(1)} ${p.y.toFixed(1)}`; });
        const exit = run.exit || run.body[run.body.length - 1];
        d += ` L${exit.x.toFixed(1)} ${exit.y.toFixed(1)}`;
        // referme le long du limbe (arc du cercle) de exit vers start
        if (run.entry && run.exit) {
          let a0 = ang(run.exit), a1 = ang(run.entry);
          let sweep = a1 - a0;
          while (sweep <= -Math.PI) sweep += 2 * Math.PI;
          while (sweep > Math.PI) sweep -= 2 * Math.PI;
          const large = Math.abs(sweep) > Math.PI ? 1 : 0;
          const sweepFlag = sweep > 0 ? 1 : 0;
          d += ` A${R} ${R} 0 ${large} ${sweepFlag} ${run.entry.x.toFixed(1)} ${run.entry.y.toFixed(1)}`;
        }
        paths.push(d + " Z");
      });
    });
    return paths;
  }, [rot]);

  // graticule
  const meridians = [];
  for (let lon = -150; lon <= 180; lon += 30) {
    const seg = [];
    for (let lat = -90; lat <= 90; lat += 6) {
      const pr = project(lon, lat);
      if (pr.z >= 0) seg.push(`${pr.x.toFixed(1)},${pr.y.toFixed(1)}`);
    }
    if (seg.length > 1) meridians.push(seg.join(" "));
  }
  const parallels = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    const seg = [];
    for (let lon = -180; lon <= 180; lon += 6) {
      const pr = project(lon, lat);
      if (pr.z >= 0) seg.push(`${pr.x.toFixed(1)},${pr.y.toFixed(1)}`);
    }
    if (seg.length > 1) parallels.push(seg.join(" "));
  }

  return (
    <div style={{
      background: "radial-gradient(circle at 50% 38%, rgba(109,181,232,.10), transparent 72%)",
      border: `1px solid ${C.line}`, borderRadius: 22, padding: 16, display: "flex",
      flexDirection: "column", alignItems: "center", userSelect: "none",
    }}>
      <svg width={W} height={W} viewBox={`0 0 ${W} ${W}`}
        onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} onMouseLeave={onUp}
        onTouchStart={onDown} onTouchMove={onMove} onTouchEnd={onUp}
        style={{ cursor: "grab", touchAction: "none" }}>
        <defs>
          <radialGradient id="ocean" cx="36%" cy="30%" r="78%">
            <stop offset="0%" stopColor="#15384e" />
            <stop offset="55%" stopColor="#0c2436" />
            <stop offset="100%" stopColor="#06121e" />
          </radialGradient>
          <radialGradient id="landg" cx="40%" cy="32%" r="80%">
            <stop offset="0%" stopColor="#4f8a4f" />
            <stop offset="60%" stopColor="#356b3a" />
            <stop offset="100%" stopColor="#244f29" />
          </radialGradient>
          <radialGradient id="atmo" cx="50%" cy="50%">
            <stop offset="78%" stopColor="transparent" />
            <stop offset="93%" stopColor="rgba(90,150,200,.22)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <radialGradient id="shade" cx="34%" cy="28%" r="78%">
            <stop offset="48%" stopColor="transparent" />
            <stop offset="100%" stopColor="rgba(2,5,10,.72)" />
          </radialGradient>
          <radialGradient id="spec" cx="32%" cy="26%" r="26%">
            <stop offset="0%" stopColor="rgba(200,225,235,.22)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <clipPath id="globe-clip"><circle cx={cx} cy={cy} r={R} /></clipPath>
        </defs>

        {/* halo atmosphérique */}
        <circle cx={cx} cy={cy} r={R + 13} fill="url(#atmo)" />
        {/* océan */}
        <circle cx={cx} cy={cy} r={R} fill="url(#ocean)" stroke="rgba(90,150,190,.30)" strokeWidth="1" />

        <g clipPath="url(#globe-clip)">
          {/* continents réels */}
          <g fill="url(#landg)" stroke="#1f4a28" strokeWidth="0.5" strokeLinejoin="round">
            {landPaths.map((d, i) => <path key={i} d={d} />)}
          </g>
          {/* graticule */}
          <g fill="none" stroke="rgba(220,240,255,.10)" strokeWidth="0.6">
            {meridians.map((d, i) => <polyline key={`m${i}`} points={d} />)}
            {parallels.map((d, i) => <polyline key={`p${i}`} points={d} />)}
          </g>
          {/* ombrage jour/nuit + reflet spéculaire */}
          <circle cx={cx} cy={cy} r={R} fill="url(#shade)" pointerEvents="none" />
          <circle cx={cx} cy={cy} r={R} fill="url(#spec)" pointerEvents="none" />
        </g>

        {/* repères d'habitat */}
        {(() => {
          const pins = (regions || [])
            .map((name) => ({ name, ll: regionLatLon(name) }))
            .filter((x) => x.ll)
            .map((x) => ({ ...x, pr: project(x.ll[0], x.ll[1]) }))
            .sort((a, b) => a.pr.z - b.pr.z);
          return pins.map((p, i) => {
            const { pr, name } = p;
            const front = pr.z >= 0;
            const op = front ? 1 : 0.16;
            const labelRight = pr.x < cx + R - 40;
            return (
              <g key={i} opacity={op}>
                {front && (
                  <circle cx={pr.x} cy={pr.y} r={9} fill="#ffd36b" opacity={0.5}>
                    <animate attributeName="r" values="7;16;7" dur="2.2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values=".55;0;.55" dur="2.2s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle cx={pr.x} cy={pr.y} r={6} fill="#ff5a3c" stroke="#fff" strokeWidth="2" />
                <circle cx={pr.x} cy={pr.y} r={1.8} fill="#fff" />
                {front && (
                  <g>
                    <rect x={labelRight ? pr.x + 9 : pr.x - 9 - name.length * 6.2}
                      y={pr.y - 9} rx={6} ry={6}
                      width={name.length * 6.2 + 8} height={17}
                      fill="rgba(8,16,12,.82)" stroke={C.line} strokeWidth="0.8" />
                    <text x={labelRight ? pr.x + 13 : pr.x - 13} y={pr.y + 3.5}
                      fill="#eafff0" fontSize="10" fontWeight="600"
                      textAnchor={labelRight ? "start" : "end"}
                      style={{ fontFamily: SANS }}>{name}</text>
                  </g>
                )}
              </g>
            );
          });
        })()}
      </svg>
      <div style={{ fontSize: 11.5, color: C.faint, marginTop: 4 }}>↔ Faites glisser pour explorer · 📍 régions d'origine</div>
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center", marginTop: 12 }}>
        {regions.map((r) => (
          <span key={r} style={{
            fontSize: 11.5, padding: "5px 11px", borderRadius: 20,
            background: "rgba(124,199,124,.1)", color: C.spring, border: `1px solid ${C.line}`,
          }}>{r}</span>
        ))}
      </div>
    </div>
  );
}

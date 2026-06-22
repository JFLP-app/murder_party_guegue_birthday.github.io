// data.jsx — Scénario pré-généré "Le Manoir de Valombre" (1931)
// Tout est généré one-shot à la création de la room, puis validé symboliquement.
// L'assassin canonique est Bartholomé Vance, le Notaire (id 4) — l'arbre d'indices y converge.

const SCENARIO = {
  title: "Le Manoir de Valombre",
  tagline: "Un dîner. Un mort. Un coupable à votre table.",
  room: "VLBR",
  year: "1931",
  context:
    "Octobre 1931. Le Comte Augustin de Valombre réunit vingt convives pour le dîner d'automne, comme chaque année depuis trente ans. À vingt-trois heures, on le retrouve effondré dans la bibliothèque, une coupe de porto renversée à ses pieds. Les portes du manoir sont closes jusqu'à l'aube. L'assassin dîne parmi vous.",
};

// ─────────────────────────────────────────────────────────────
// FICHES PERSONNAGES — riches : liens, mobile, secret, savoirs, objectif
// knows : ce que le personnage sait (alimente la déduction et le bruit)
// relations : sa toile sociale (créancier, amant, rival…)
// motive : mobile *éventuel* de meurtre (vrai pour le tueur, suspect pour les autres)
// ─────────────────────────────────────────────────────────────
const CHARACTERS = {
  1: {
    id: 1, character: "Margaux Delcroix", role: "La Cantatrice",
    appearance: "Robe émeraude, gants jusqu'au coude, un face-à-main en écaille.",
    traits: ["Théâtrale", "Observe tout", "Ne boit jamais de porto"],
    secret: "Vous avez été la maîtresse du Comte l'an dernier. S'il en sort la moindre lettre, votre carrière s'effondre.",
    motive: "Le Comte menaçait de rendre publiques vos lettres d'amour pour vous garder à sa table.",
    knows: ["La Comtesse Iris savait, pour la liaison — elle vous hait.", "Vous avez vu quelqu'un de ganté quitter la bibliothèque vers 22h45."],
    relations: [
      { who: "Comte Augustin", link: "amant secret (l'an dernier)" },
      { who: "Comtesse Iris", link: "rivale — elle vous méprise" },
    ],
    objective: "Survivre jusqu'à l'aube sans que votre liaison soit révélée, et faire condamner un autre convive.",
  },
  2: {
    id: 2, character: "Dr. Esteban Roux", role: "Le Médecin de famille",
    appearance: "Costume gris, lorgnon, une sacoche de cuir qui ne le quitte jamais.",
    traits: ["Méthodique", "Discret", "Sent l'éther"],
    secret: "Vous fournissiez au Comte une morphine qu'aucune ordonnance ne justifie.",
    motive: "Le Comte pouvait vous faire radier d'un mot.",
    knows: ["Le poison est de l'aconit — vous l'avez reconnu sur le certificat.", "L'aconit se cultive dans le jardin du manoir."],
    relations: [
      { who: "Comte Augustin", link: "patient — dépendance cachée" },
      { who: "Aurèle Pinson", link: "lui achète des plantes du jardin" },
    ],
    objective: "Empêcher qu'on découvre la morphine. Vous pouvez protéger un convive d'un meurtre par tour.",
  },
  3: {
    id: 3, character: "Capitaine Hervé Sual", role: "L'Officier en retraite",
    appearance: "Moustache taillée, médailles ternies, démarche raide.",
    traits: ["Autoritaire", "Insomniaque", "Flaire le mensonge"],
    secret: "Votre pension est fictive — vous vivez des prêts du Comte que vous ne rembourserez jamais.",
    motive: "Votre dette mourait avec lui.",
    knows: ["Vous pouvez sonder un convive par tour : l'app vous dit s'il est innocent.", "Le Notaire est sorti de table deux fois pendant le dîner."],
    relations: [
      { who: "Comte Augustin", link: "créancier" },
      { who: "Bartholomé Vance", link: "se méfient l'un de l'autre" },
    ],
    objective: "Démasquer l'assassin avant qu'il ne reste cinq convives. (Détective)",
  },
  4: {
    id: 4, character: "Bartholomé Vance", role: "Le Notaire",
    appearance: "Redingote noire, gants de coton qu'il garde « pour les vieux papiers ».",
    traits: ["Onctueux", "Toujours ganté", "Mémoire des chiffres"],
    secret: "Vous détournez la fortune Valombre depuis dix ans. Le nouveau testament allait tout révéler.",
    motive: "Le Comte avait découvert vos détournements et réécrivait son testament pour vous déshériter et porter plainte.",
    knows: ["L'aconit vient du jardin — Aurèle vous en a fourni un flacon.", "La Médium prétend lire les secrets : elle est votre plus grand danger.", "La Comtesse Iris hérite si le nouveau testament disparaît : le coupable idéal à désigner."],
    relations: [
      { who: "Comte Augustin", link: "victime — il vous démasquait" },
      { who: "Aurèle Pinson", link: "votre complice (a fourni le poison)" },
      { who: "Comtesse Iris", link: "votre fausse piste idéale" },
    ],
    objective: "Éliminer ceux qui peuvent vous trahir et survivre au vote. Sans jamais qu'on relie l'aconit, les gants et le testament à vous.",
  },
  5: {
    id: 5, character: "Comtesse Iris de Valombre", role: "La Veuve",
    appearance: "Deuil anticipé en dentelle noire, broche de jais, regard d'acier.",
    traits: ["Glaciale", "Fière", "Ne pleure pas"],
    secret: "Vous saviez pour les maîtresses. Vous haïssiez votre mari bien avant ce soir.",
    motive: "Le nouveau testament vous déshéritait au profit de la filleule : un mobile parfait.",
    knows: ["Margaux était la dernière maîtresse en date.", "Le Notaire détenait le seul exemplaire du testament."],
    relations: [
      { who: "Comte Augustin", link: "époux haï" },
      { who: "Lucie Févre", link: "rivale d'héritage" },
      { who: "Margaux Delcroix", link: "la méprise" },
    ],
    objective: "Récupérer l'héritage et faire taire les rumeurs sur votre mariage.",
  },
  6: {
    id: 6, character: "Aurèle Pinson", role: "Le Jardinier-chef",
    appearance: "Mains terreuses sous des ongles trop propres ce soir, veste empruntée.",
    traits: ["Taiseux", "Connaît chaque plante", "Boit pour oublier"],
    secret: "Vous avez remis au Notaire un flacon d'aconit. Vous êtes son complice — vous le couvrez.",
    motive: "Le Comte allait vous renvoyer après trente ans de service.",
    knows: ["Où pousse l'aconit, et qui en a pris.", "Le Notaire vous doit votre silence — et de l'argent."],
    relations: [
      { who: "Bartholomé Vance", link: "complice (poison)" },
      { who: "Comte Augustin", link: "sur le point d'être congédié" },
    ],
    objective: "Couvrir le Notaire et détourner les soupçons. (Complice)",
  },
  9: {
    id: 9, character: "Lucie Févre", role: "La Filleule",
    appearance: "Robe trop sage, carnet de poésie, yeux rougis.",
    traits: ["Effacée", "Romantique", "Note tout"],
    secret: "Le nouveau testament fait de vous l'héritière principale — vous l'ignorez, mais d'autres le savent.",
    motive: "On dira que vous tuiez pour hâter un héritage que vous ne soupçonniez pas.",
    knows: ["Vous avez surpris le Comte et le Notaire se disputer la veille.", "Quelqu'un a fouillé le bureau cette nuit-là."],
    relations: [
      { who: "Comte Augustin", link: "parrain protecteur" },
      { who: "Comtesse Iris", link: "rivale d'héritage" },
    ],
    objective: "Comprendre pourquoi tout le monde vous regarde, et survivre.",
  },
  10: {
    id: 10, character: "Sélim Bautel", role: "Le Chauffeur",
    appearance: "Uniforme impeccable, casquette à la main, oreille fine.",
    traits: ["Ponctuel", "Entend tout sur la banquette arrière", "Loyal… à qui paie"],
    secret: "Vous conduisiez Margaux à ses rendez-vous secrets avec le Comte.",
    motive: "Le Comte refusait d'augmenter vos gages malgré ce que vous saviez.",
    knows: ["Les allées et venues de chacun ce soir.", "Margaux et le Comte se voyaient en cachette."],
    relations: [
      { who: "Margaux Delcroix", link: "complice malgré lui de ses secrets" },
      { who: "Comte Augustin", link: "employeur radin" },
    ],
    objective: "Monnayer ce que vous savez sans vous mettre en danger.",
  },
  11: {
    id: 11, character: "Henriette Cazes", role: "La Médium",
    appearance: "Châle constellé, bagues à chaque doigt, voix de fumée.",
    traits: ["Théâtrale", "Lit les visages", "Affirme parler aux morts"],
    secret: "Vos « dons » sont du bluff — mais vous avez vu le Notaire glisser un flacon dans sa manche.",
    motive: "Le Comte menaçait de révéler vos escroqueries de salon.",
    knows: ["Le Notaire cache quelque chose dans sa manche droite.", "Le porto a été servi par une seule main ce soir."],
    relations: [
      { who: "Bartholomé Vance", link: "elle l'a vu — il la craint" },
      { who: "Comte Augustin", link: "le menaçait de la démasquer" },
    ],
    objective: "Faire monter les enchères de vos révélations sans devenir une cible.",
  },
  12: {
    id: 12, character: "Théodore Apraxine", role: "Le Diplomate",
    appearance: "Smoking parfait, sourire de façade, verre toujours plein.",
    traits: ["Charmeur", "Joueur invétéré", "Ment avec aisance"],
    secret: "Vous devez une fortune au jeu — et le Comte détenait vos reconnaissances de dette.",
    motive: "Vos dettes s'éteignaient avec leur détenteur.",
    knows: ["Le Capitaine ment sur sa pension.", "Plusieurs convives avaient une raison d'en finir avec le Comte."],
    relations: [
      { who: "Comte Augustin", link: "détenteur de ses dettes" },
      { who: "Capitaine Sual", link: "compagnons de jeu" },
    ],
    objective: "Récupérer vos reconnaissances de dette avant qu'on les trouve.",
  },
};

// Le joueur de la démo : Margaux en Innocent, Bartholomé (le vrai tueur) en Tueur.
const ME_INNOCENT = { ...CHARACTERS[1], roleLabel: "Innocent", meId: 1 };
const ME_KILLER = { ...CHARACTERS[4], roleLabel: "Le Tueur", meId: 4 };

// ─────────────────────────────────────────────────────────────
// FEUILLE DE ROUTE DE L'ASSASSIN (Bartholomé)
// Pré-générée + validée. Guide à branches : le tueur garde la main.
// ─────────────────────────────────────────────────────────────
const KILLER_PLAN = {
  mobile:
    "Le Comte avait découvert vos détournements. Son nouveau testament vous déshéritait et vous livrait à la justice. Il devait disparaître avant la lecture — et le testament avec lui.",
  weapon: "Teinture d'aconit, fournie par Aurèle (le jardinier), versée dans le porto. Vous ne buvez jamais : nul ne vous a vu boire.",
  targets: [
    {
      id: 11, name: "Henriette Cazes", role: "La Médium",
      why: "Elle vous a vu glisser le flacon dans votre manche. C'est la seule à pouvoir vous désigner directement.",
      window: "Avant le tour 3", priority: "Critique",
      planB: "Si elle meurt avant vous d'une autre main, surveillez Octave, le Critique — il l'écoutait.",
    },
    {
      id: 3, name: "Capitaine Hervé Sual", role: "Le Détective",
      why: "Il sonde un convive par tour. S'il vous sonde, votre innocence tombe publiquement.",
      window: "Dès qu'il s'approche de vous", priority: "Haute",
      planB: "Faites-le accuser par le Diplomate — ils jouent ensemble, leur conflit est crédible.",
    },
    {
      id: 2, name: "Dr. Esteban Roux", role: "Le Médecin",
      why: "Il protège une cible par tour. Tant qu'il vit, vos meurtres peuvent être déjoués.",
      window: "Avant votre 2ᵉ meurtre", priority: "Moyenne",
      planB: "S'il vous protège lui-même, changez de cible : ne gaspillez pas un tour.",
    },
  ],
  bonus: [
    { text: "Faites condamner la Comtesse Iris au vote : le testament la déshéritait, son mobile est parfait.", reward: "+ couverture totale" },
    { text: "Traversez le tour 3 sans qu'aucun convive ne prononce le mot « gants ».", reward: "+ aucun soupçon" },
  ],
  beats: [
    { at: "Meurtre 1", text: "Aurèle, votre complice, débloque un faux alibi pour vous." },
    { at: "3 meurtres", text: "Le manoir passe en couvre-feu : le timer se réduit de 30 %." },
    { at: "3 survivants", text: "Duel final — votre dernière chance d'emporter la mise." },
  ],
};

// ─────────────────────────────────────────────────────────────
// Les 20 convives (god-view MJ). status: alive | dead | ghost
// ─────────────────────────────────────────────────────────────
const PLAYERS = [
  { id: 1, pseudo: "Vous", character: "Margaux Delcroix", role: "La Cantatrice", gameRole: "innocent", status: "alive" },
  { id: 2, pseudo: "Léon_42", character: "Dr. Esteban Roux", role: "Le Médecin de famille", gameRole: "medic", status: "alive" },
  { id: 3, pseudo: "Capucine", character: "Capitaine Hervé Sual", role: "L'Officier en retraite", gameRole: "detective", status: "alive" },
  { id: 4, pseudo: "TontonJP", character: "Bartholomé Vance", role: "Le Notaire", gameRole: "killer", status: "alive" },
  { id: 5, pseudo: "Mina.B", character: "Comtesse Iris de Valombre", role: "La Veuve", gameRole: "innocent", status: "alive" },
  { id: 6, pseudo: "ok_boomer", character: "Aurèle Pinson", role: "Le Jardinier-chef", gameRole: "accomplice", status: "alive" },
  { id: 7, pseudo: "Zaza", character: "Solange Marot", role: "La Gouvernante", gameRole: "innocent", status: "dead" },
  { id: 8, pseudo: "Rémy___", character: "Octave Lhomond", role: "Le Critique d'art", gameRole: "innocent", status: "ghost" },
  { id: 9, pseudo: "Paulette", character: "Lucie Févre", role: "La Filleule", gameRole: "innocent", status: "alive" },
  { id: 10, pseudo: "K-rim", character: "Sélim Bautel", role: "Le Chauffeur", gameRole: "innocent", status: "alive" },
  { id: 11, pseudo: "Margot.V", character: "Henriette Cazes", role: "La Médium", gameRole: "innocent", status: "alive" },
  { id: 12, pseudo: "BG_du_13", character: "Théodore Apraxine", role: "Le Diplomate", gameRole: "innocent", status: "alive" },
  { id: 13, pseudo: "Lulu", character: "Blanche Ferrand", role: "La Cuisinière", gameRole: "innocent", status: "dead" },
  { id: 14, pseudo: "doudou", character: "Gaspard Tillac", role: "Le Cousin désargenté", gameRole: "innocent", status: "alive" },
  { id: 15, pseudo: "Sasha_", character: "Irène Dorval", role: "L'Actrice", gameRole: "innocent", status: "alive" },
  { id: 16, pseudo: "tom.tom", character: "Edmond Pacaud", role: "L'Antiquaire", gameRole: "innocent", status: "alive" },
  { id: 17, pseudo: "Nawel", character: "Rose Abou", role: "La Photographe", gameRole: "innocent", status: "alive" },
  { id: 18, pseudo: "Greg59", character: "Ferdinand Oje", role: "Le Banquier", gameRole: "innocent", status: "alive" },
  { id: 19, pseudo: "lili.p", character: "Camille Sart", role: "La Préceptrice", gameRole: "innocent", status: "alive" },
  { id: 20, pseudo: "Vincent__", character: "Auguste Rolin", role: "Le Sommelier", gameRole: "innocent", status: "alive" },
];

// Arbre d'indices progressif — converge monotonement vers Bartholomé (Notaire).
const CLUES = [
  { order: 1, text: "Le Comte a été empoisonné. Le poison était dans le porto — or une seule personne à cette table ne boit jamais de porto.", trait: "boisson" },
  { order: 2, text: "On a vu le coupable quitter la bibliothèque les mains gantées, alors que la soirée était chaude. Cherchez qui portait des gants au dîner.", trait: "gants" },
  { order: 3, text: "Le poison est une teinture d'aconit, comme on en garde pour authentifier les vieux parchemins — un usage de notaire.", trait: "métier" },
  { order: 4, text: "Le Comte rédigeait un nouveau testament. Une seule personne en connaissait le contenu — et y perdait tout.", trait: "mobile" },
];

// Journal d'événements (log MJ).
const LOG = [
  { t: "20h00", type: "phase", text: "Début de partie — Attribution des rôles" },
  { t: "20h08", type: "phase", text: "Tour 1 · Discussion ouverte" },
  { t: "20h17", type: "kill", text: "Solange Marot (Zaza) assassinée — scan de proximité" },
  { t: "20h18", type: "clue", text: "Indice 1 révélé à tous les vivants" },
  { t: "20h26", type: "vote", text: "Vote du tour 1 — Sélim Bautel accusé à tort, acquitté" },
  { t: "20h34", type: "kill", text: "Blanche Ferrand (Lulu) assassinée — code de victime" },
  { t: "20h35", type: "ghost", text: "Octave Lhomond passe Fantôme — indice cryptique soufflé" },
  { t: "20h41", type: "clue", text: "Indice 2 révélé à tous les vivants" },
];

Object.assign(window, {
  SCENARIO, CHARACTERS, ME_INNOCENT, ME_KILLER, KILLER_PLAN, PLAYERS, CLUES, LOG,
});

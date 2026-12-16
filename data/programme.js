// Ce que couvre chaque épreuve : sert à calculer le pourcentage de préparation (onglet Suivi).
// Liste établie d'après le programme du cycle 4 (5e : BO du 5 mars 2026 ; 4e et 3e : programme de 2020).
//   theme  : nom du cours correspondant dans data/themes, quand il existe
//   acquis : point fort du diagnostic de départ, compté à 80 % tant qu'aucun quiz ne le mesure
const PROGRAMME = [
  {
    nom: "Épreuve 1 : français",
    domaines: [
      [
        { nom: "Déterminants et pronoms", theme: "determinant-pronom" },
        { nom: "Autres classes grammaticales" },
        { nom: "Fonctions dans la phrase" },
        { nom: "Types et formes de phrases, ponctuation" },
        { nom: "Subordonnées circonstancielles", theme: "subordonnees" },
        { nom: "Subordonnées relatives et complétives" },
        { nom: "Voix, modes et temps", theme: "voix-modes-temps" },
        { nom: "Modes et temps du verbe", theme: "modes-et-temps" },
        { nom: "Formes de conjugaison" },
        { nom: "Accord du participe passé", theme: "participe-passe" },
        { nom: "Accords dans le groupe nominal et sujet-verbe" },
        { nom: "Homophones", theme: "homophones" },
        { nom: "Paroles rapportées et registres de langue" },
        { nom: "Lexique", theme: "lexique" },
        { nom: "Compréhension et procédés d'écriture" },
        { nom: "Court développement", theme: "court-developpement" },
      ],
    ],
  },
  {
    nom: "Épreuve 1 : maths",
    domaines: [
      [
        { nom: "Nombres relatifs et fractions" },
        { nom: "Puissances" },
        { nom: "Racine carrée" },
        { nom: "Divisibilité et nombres premiers" },
        { nom: "Calcul littéral", acquis: true },
        { nom: "Équations" },
        { nom: "Proportionnalité et pourcentages", acquis: true },
        { nom: "Fonctions" },
        { nom: "Statistiques", acquis: true },
        { nom: "Probabilités", theme: "probabilites" },
        { nom: "Vitesse et grandeurs composées", acquis: true },
        { nom: "Périmètres et aires" },
        { nom: "Volumes et conversions", theme: "volumes" },
        { nom: "Théorème de Pythagore", acquis: true },
        { nom: "Théorème de Thalès", theme: "thales" },
        { nom: "Trigonométrie", theme: "trigonometrie" },
        { nom: "Angles, triangles et parallélogrammes" },
        { nom: "Transformations du plan" },
        { nom: "Repérage et solides" },
        { nom: "Algorithmique et programmation" },
      ],
    ],
  },
  {
    nom: "Épreuve 2 : sciences, anglais et 3e domaine",
    // Les trois domaines comptent autant l'un que l'autre.
    domaines: [
      [
        { nom: "Sciences : matière et transformations" },
        { nom: "Sciences : mouvement et interactions" },
        { nom: "Sciences : énergie" },
        { nom: "Sciences : signaux" },
        { nom: "Sciences : Terre et environnement" },
        { nom: "Sciences : vivant et évolution" },
        { nom: "Sciences : corps humain et santé" },
        { nom: "Sciences : technologie" },
      ],
      [
        { nom: "Anglais : compréhension d'un texte" },
        { nom: "Anglais : grammaire et conjugaison" },
        { nom: "Anglais : vocabulaire" },
        { nom: "Anglais : rédaction d'environ 120 mots" },
      ],
      [{ nom: "3e domaine, à choisir" }],
    ],
  },
];

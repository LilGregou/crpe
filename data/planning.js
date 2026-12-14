// TON PLANNING. Pour ajouter une séance, copie une ligne de « seances » et change-la.
// Les dates s'écrivent année-mois-jour, entre guillemets : "2027-01-05".
//   matiere  : "Français", "Maths", "Annale" ou "Autre" (donne la couleur)
//   theme    : nom du fichier de cours dans data/themes (facultatif)
//   minutes  : durée, 30 si on ne précise rien
//   fait     : true = déjà cochée au départ
const PLANNING = {
  examen: "2027-03-30",
  debut: "2026-12-07",
  fin: "2027-04-04",

  // Jours de repos au travail
  repos: [
    "2026-12-07", "2026-12-08", "2026-12-13", "2026-12-14",
    "2026-12-15", "2026-12-26", "2026-12-27",
  ],

  // Jours sans révision
  pauses: ["2026-12-18"],

  seances: [
    // Semaine du 7 décembre
    { date: "2026-12-08", titre: "Déterminant ou pronom", matiere: "Français", theme: "determinant-pronom", fait: true },
    { date: "2026-12-08", titre: "Théorème de Thalès", matiere: "Maths", theme: "thales", fait: true },
    { date: "2026-12-09", titre: "Subordonnées circonstancielles", matiere: "Français", theme: "subordonnees", fait: true },
    { date: "2026-12-10", titre: "Voix passive, mode et temps", matiere: "Français", theme: "voix-modes-temps", fait: true },
    { date: "2026-12-11", titre: "Trigonométrie : 5 exercices", matiere: "Maths", theme: "trigonometrie", fait: true },
    { date: "2026-12-13", titre: "Annale épreuve 1 : français", matiere: "Annale", minutes: 150, fait: true },

    // Semaine du 14 décembre
    { date: "2026-12-14", titre: "Corriger l'annale de français", matiere: "Français" },
    { date: "2026-12-14", titre: "Participe passé", matiere: "Français", theme: "participe-passe" },
    { date: "2026-12-14", titre: "Homophones", matiere: "Français", theme: "homophones" },
    { date: "2026-12-15", titre: "Annale épreuve 1 : maths", matiere: "Annale", minutes: 90 },
    { date: "2026-12-15", titre: "Corriger l'annale de maths", matiere: "Maths" },
    { date: "2026-12-15", titre: "Court développement : méthode", matiere: "Français", theme: "court-developpement" },
    { date: "2026-12-15", titre: "Volumes et conversions", matiere: "Maths", theme: "volumes" },
    { date: "2026-12-16", titre: "Lexique", matiere: "Français", theme: "lexique" },
    { date: "2026-12-17", titre: "Probabilités", matiere: "Maths", theme: "probabilites" },
    { date: "2026-12-20", titre: "Court développement rédigé", matiere: "Français", theme: "court-developpement" },
    { date: "2026-12-20", titre: "Choisir le 3e domaine de l'épreuve 2", matiere: "Autre" },

    // Semaine du 21 décembre : à compléter

    // Janvier 2027 : à compléter

    // Février 2027 : à compléter

    // Mars 2027 : à compléter
  ],
};

// Chargé avant les thèmes : la liste à remplir et l'écriture des fractions.
const THEMES = [];

// frac("3", "4") affiche une vraie fraction. À réserver aux fiches et aux explications : dans « choix », écrire 3/4.
const frac = (haut, bas) =>
  `<math displaystyle="true"><mfrac><mtext>${haut}</mtext><mtext>${bas}</mtext></mfrac></math>`;

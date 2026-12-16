// TES ANNALES. Pour en ajouter une ici, copie un bloc entier { … } et change-le.
// (Le bouton « Ajouter une annale » de l'app fait la même chose, sans toucher à ce fichier.)
// Les totaux ne s'écrivent pas : l'app les calcule à partir des parties. « francais » ou « maths » peut manquer.
//   id               : ne plus le changer ensuite, il relie les erreurs à l'annale
//   etiquette        : le nom court affiché sur chaque erreur
//   fiches_associees : titres des fiches de cours, en plus de celles des erreurs
// Pour une erreur : « cours » est le nom du fichier dans data/themes, quand il existe.
// Ajouter les nouvelles erreurs à la fin de la liste : leur position sert à retrouver celles déjà maîtrisées.
const ANNALES_DEPART = [
  {
    id: "crpe-2026-g1-ecrit1",
    titre: "CRPE 2026 – Groupement 1 – Épreuve écrite 1 (français + maths)",
    etiquette: "Annale 2026 G1",
    date_realisee: "2026-12-13",
    date_corrigee: "2026-12-14",
    conditions: "Chrono : français 2 h 30, maths 1 h 30",
    notes_estimees: true,
    francais: {
      parties: [
        { nom: "I. Étude de la langue", note: 1.75, sur: 3.5,
          commentaire: "Q4 (propositions) juste. Erreurs de terminologie sur les temps et modes (Q1), « Seules » oublié dans la réécriture (Q2), confusion nature/fonction (Q3)." },
        { nom: "II. Lexique et compréhension lexicale", note: 0.9, sur: 1.5,
          commentaire: "Analyse d'« immobile » et mots en im- justes. Personnification non identifiée en Q1." },
        { nom: "III. Réflexion et développement", note: 1.5, sur: 5,
          commentaire: "Environ 13 lignes au lieu de 20-30, texte inachevé, un seul argument, pas de plan ni de références culturelles. Début bien écrit." },
      ],
    },
    maths: {
      parties: [
        { nom: "Exercice 1 – Tableau à double entrée et probabilités", note: 1.3, sur: 2,
          commentaire: "Tableau et Q3 justes. Q2 fausse : 45 élèves comptés deux fois." },
        { nom: "Exercice 2 – Motif évolutif (suite, tableur, 3n−2)", note: 0, sur: 2,
          commentaire: "Non traité." },
        { nom: "Exercice 3 – Pentagones (angles, Pythagore)", note: 2, sur: 2.5,
          commentaire: "Bonne rédaction. Il manque « isocèles » en 2a et la justification en 1d." },
        { nom: "Exercice 4 – Vrai/Faux", note: 1.3, sur: 1.75,
          commentaire: "Affirmations 1 à 3 justes et justifiées. Affirmation 4 non traitée." },
        { nom: "Exercice 5 – Axe gradué", note: 0, sur: 1.75,
          commentaire: "Non traité." },
      ],
    },
    fiches_associees: ["Nature et fonction des mots"],
    erreurs: [
      { matiere: "Français", theme: "Temps et modes", cours: "voix-modes-temps", question: "Q1 « occuperait »",
        mon_erreur: "conditionnel futur", correction: "Conditionnel présent. Valeur : information non confirmée, car « disait-on » signale une rumeur. « Futur dans le passé » peut aussi se défendre." },
      { matiere: "Français", theme: "Temps et modes", cours: "voix-modes-temps", question: "Q1 « voulait »",
        mon_erreur: "subjonctif imparfait", correction: "Imparfait de l'indicatif. Le subjonctif imparfait serait « voulût »." },
      { matiere: "Français", theme: "Réécriture", question: "Q2 sujet au pluriel",
        mon_erreur: "Oubli de « Seules » en début de phrase", correction: "Toujours recopier tout le passage et accorder chaque mot." },
      { matiere: "Français", theme: "Nature et fonction", question: "Q3 « le même serrement de cœur »",
        mon_erreur: "Fonction : proposition subordonnée complétive", correction: "GN, COD de « éprouva ». « Subordonnée complétive » est une nature, pas une fonction." },
      { matiere: "Français", theme: "Nature et fonction", question: "Q3 « la »",
        mon_erreur: "« article défini, ici pronom COD » (deux réponses)", correction: "Pronom personnel, COD de « revoyait ». Ne jamais donner deux réponses." },
      { matiere: "Français", theme: "Nature et fonction", question: "Q3 « par la somnolence de la ruine »",
        mon_erreur: "Fonction non donnée", correction: "Complément d'agent du participe passif « gagnée »." },
      { matiere: "Français", theme: "Lexique / figures de style", cours: "lexique", question: "Lexique Q1 « une détresse tombait de la façade »",
        mon_erreur: "Pas de personnification ; « littéralement » alors que le sens est figuré", correction: "Personnification : la façade souffre comme une personne, image du déclin du Vieil Elbeuf face au Bonheur des Dames." },
      { matiere: "Français", theme: "Formation des mots", cours: "lexique", question: "Lexique Q2a « immobile »",
        mon_erreur: "Dérivation non nommée ; commentaire hors sujet (« comique », « immeuble »)", correction: "Dérivation par préfixation : im- (variante de in- devant m/b/p) + base « mobile ». Répondre seulement à la question." },
      { matiere: "Français", theme: "Court développement", cours: "court-developpement", question: "Réflexion sur la modernité",
        mon_erreur: "Trop court, inachevé, un seul argument, sans plan ni références", correction: "20-30 lignes, plan visible (thèse / nuance), citations du texte et 2 ou 3 références culturelles." },
      { matiere: "Maths", theme: "Probabilités", cours: "probabilites", question: "Ex1 Q2 « au moins une activité »",
        mon_erreur: "(120 + 75) / 300 = 0,65", correction: "(45 + 75 + 30) / 300 = 1/2 : ne pas compter deux fois l'intersection." },
      { matiere: "Maths", theme: "Suites / tableur / expression en n", question: "Ex2 motif évolutif",
        mon_erreur: "Non traité", correction: "+3 carreaux par étape ; étape 5 = 13, étape 20 = 58 ; =B2+3 ; 3n − 2 ; 100 possible (n = 34), 2000 impossible (2002/3 n'est pas entier)." },
      { matiere: "Maths", theme: "Géométrie", question: "Ex3 2a",
        mon_erreur: "« rectangles » sans « isocèles »", correction: "Rectangles isocèles en K et en M, car JK = KL et LM = MN." },
      { matiere: "Maths", theme: "Géométrie / rédaction", question: "Ex3 1d",
        mon_erreur: "540° sans justification", correction: "Les 5 angles sont égaux car le pentagone est régulier, donc 5 × 108 = 540°." },
      { matiere: "Maths", theme: "Nombres décimaux", question: "Ex4 affirmation 4",
        mon_erreur: "Non traitée", correction: "VRAI : x / 4 = x × 0,25, et un produit de décimaux est décimal." },
      { matiere: "Maths", theme: "Fractions / axe gradué", question: "Ex5",
        mon_erreur: "Non traité", correction: "Graduation en 1/8 : a = 0,5 et b = 1,375 ; milieux 0,25 et 0,6875 ; C (0,45) n'est pas dans [AB], D (4/3) l'est." },
    ],
  },
];

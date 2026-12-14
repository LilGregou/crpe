// Petits calculs, séparés de l'affichage pour pouvoir être vérifiés par « node verifier.js ».
// Une date est toujours un texte "2026-12-14" : deux dates se comparent alors directement.

const aujourdhui = () => new Date().toLocaleDateString("sv"); // le format suédois est année-mois-jour

function ajouterJours(date, n) {
  const d = new Date(date + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const joursEntre = (a, b) => (Date.parse(b) - Date.parse(a)) / 86400000;

const dateEnClair = (date, options = { weekday: "long", day: "numeric", month: "long" }) =>
  new Date(date + "T12:00:00Z").toLocaleDateString("fr-FR", { ...options, timeZone: "UTC" });

function dureeEnClair(minutes) {
  if (minutes < 60) return minutes + " min";
  return Math.floor(minutes / 60) + " h" + (minutes % 60 ? " " + (minutes % 60) : "");
}

const idSeance = (s) => s.date + "|" + s.titre;

// Ignore majuscules, espaces en trop, forme des apostrophes et point final, mais PAS les accents.
const normaliser = (texte) =>
  texte.normalize("NFC").toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/[\s.]+$/, "").trim();

const reponseJuste = (saisie, acceptees) => acceptees.some((r) => normaliser(r) === normaliser(saisie));

// Empêche un texte tapé au clavier d'être pris pour du code HTML.
const proteger = (texte) =>
  String(texte).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");

function melanger(liste) {
  const copie = [...liste];
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

const insecables = (texte) => texte.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

// Part d'un thème acquise, entre 0 et 1 : dernier quiz s'il existe, sinon 80 % pour un point fort, sinon 0.
const niveauTheme = (t, scores) => scores[t.theme] ?? (t.acquis ? 0.8 : 0);

// Pourcentage d'une épreuve : moyenne de ses domaines, chaque domaine étant la moyenne de ses thèmes.
function preparation(domaines, scores) {
  const moyenne = (liste) => liste.reduce((a, b) => a + b, 0) / liste.length;
  return Math.round(100 * moyenne(domaines.map((d) => moyenne(d.map((t) => niveauTheme(t, scores))))));
}

// Annales : note sous laquelle une matière élimine, sur 10.
const NOTE_ELIMINATOIRE = 2.5;

// Accepte « 1,5 » comme « 1.5 ». Tout le reste donne NaN.
const lireNombre = (texte) => (/^\d+([.,]\d+)?$/.test(texte.trim()) ? Number(texte.replace(",", ".")) : NaN);

const arrondir = (n) => Math.round(n * 100) / 100;
const bareme = (matiere) => arrondir(matiere.parties.reduce((s, p) => s + p.sur, 0));

// Notes sur 10 calculées depuis les exercices, et total sur 20. null si une matière n'a pas été faite.
function notesAnnale(a) {
  const sur10 = (m) => (m ? arrondir((10 * m.parties.reduce((s, p) => s + p.note, 0)) / bareme(m)) : null);
  const francais = sur10(a.francais), maths = sur10(a.maths);
  return { francais, maths, total: francais == null || maths == null ? null : arrondir(francais + maths) };
}

// Réunit la progression de deux appareils : pour chaque élément, la version la plus récente gagne.
function fusionner(a, b) {
  const objet = (x) => x && typeof x === "object" && !Array.isArray(x);
  if (!objet(b) || !objet(b.seances) || !objet(b.erreurs) || !Array.isArray(b.quiz)) throw new Error("ce n'est pas une progression");
  const resultat = {};
  for (const partie of ["seances", "erreurs", "horaires", "annales"]) {
    resultat[partie] = { ...a[partie] };
    for (const [cle, valeur] of Object.entries(b[partie] || {})) {
      const ici = resultat[partie][cle];
      if (objet(valeur) && (!ici || (valeur.le || 0) > (ici.le || 0))) resultat[partie][cle] = valeur;
    }
  }
  const quiz = new Map(a.quiz.map((x) => [x.theme + x.le, x]));
  for (const x of b.quiz) if ([x?.bonnes, x?.total, x?.le].every(Number.isFinite)) quiz.set(x.theme + x.le, x);
  resultat.quiz = [...quiz.values()];
  return resultat;
}

// Lit la liste d'erreurs rédigée par Claude dans une autre conversation, même entourée d'une phrase.
function lireErreurs(texte) {
  const liste = JSON.parse(texte.slice(texte.indexOf("["), texte.lastIndexOf("]") + 1));
  const t = (x) => (x == null ? "" : String(x).trim());
  return liste
    .map((e) => ({ theme: t(e.theme), q: t(e.question), reponse: t(e.ma_reponse), bonne: t(e.bonne_reponse), regle: t(e.regle), detail: t(e.explication) }))
    .filter((e) => e.q && e.bonne);
}

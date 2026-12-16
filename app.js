// ---------- Progression enregistrée sur l'appareil ----------
const CLE = "crpe";
const progres = { seances: {}, erreurs: {}, quiz: [], horaires: {}, annales: {}, ...JSON.parse(localStorage.getItem(CLE) || "{}") };
const sauver = () => localStorage.setItem(CLE, JSON.stringify(progres));

const estFaite = (s) => progres.seances[idSeance(s)]?.fait ?? !!s.fait;
function cocher(s, fait) {
  // La date du changement servira à fusionner ordinateur et téléphone.
  progres.seances[idSeance(s)] = { fait, le: Date.now() };
  sauver();
}

const seancesDu = (date) => PLANNING.seances.filter((s) => s.date === date);
const lienSeance = (s) => "#/seance/" + encodeURIComponent(idSeance(s));

const page = document.getElementById("page");

// Espaces insécables dans tout le contenu, pour ne jamais commencer une ligne par « : » ou « ? ».
for (const liste of [THEMES, ERREURS_DEPART, ANNALES_DEPART]) liste.splice(0, Infinity, ...JSON.parse(insecables(JSON.stringify(liste))));

const cleQuestion = (theme, q) => theme + "|" + q;
for (const { theme, q, reponse, choix, reponses, regle } of ERREURS_DEPART) {
  progres.erreurs[cleQuestion(theme, q)] ??= { theme, q, reponse, bonne: choix ? choix[0] : reponses[0], regle, maitrisee: false, le: 0 };
}

const cleErreurAnnale = (id, i) => `annale|${id}|${i}`;
const erreurAnnale = (annale, x, date, le) => ({
  perso: true, annale, date, matiere: x.matiere, theme: x.cours || x.theme, nomTheme: x.cours && x.theme,
  q: x.question, reponse: x.mon_erreur, bonne: x.correction, regle: "", maitrisee: false, le,
});
// Le texte vient toujours de data/annales.js, pour suivre ses corrections ; seul « maîtrisée » est gardé de l'appareil.
for (const { erreurs, ...a } of ANNALES_DEPART) {
  progres.annales[a.id] = { ...a, le: 0 };
  erreurs.forEach((x, i) => {
    const cle = cleErreurAnnale(a.id, i), neuve = erreurAnnale(a.id, x, a.date_corrigee, Date.parse(a.date_corrigee));
    const { maitrisee, le } = progres.erreurs[cle] ?? neuve;
    progres.erreurs[cle] = { ...neuve, maitrisee, le };
  });
}

// ---------- Accueil ----------
// Tiré une fois à l'ouverture de l'app, jamais deux fois de suite le même.
const mot = melanger(MOTS.filter((m) => m !== localStorage.getItem("crpe-mot")))[0];
localStorage.setItem("crpe-mot", mot);

function accueil() {
  const jour = aujourdhui();
  const reste = joursEntre(jour, PLANNING.examen);
  const realisees = PLANNING.seances.filter(estFaite).length;
  const duJour = seancesDu(jour);
  const aFaire = duJour.filter((s) => !estFaite(s));
  const suivante = PLANNING.seances
    .filter((s) => s.date > jour && !estFaite(s))
    .sort((a, b) => a.date.localeCompare(b.date))[0];

  let carte;
  if (aFaire.length) {
    const [s, ...autres] = aFaire;
    carte = `
      <section class="carte">
        <span class="discret">Séance du jour · ${dureeEnClair(s.minutes || 30)}</span>
        <h1>${s.titre}</h1>
        ${boutonDemarrer(s)}
      </section>
      ${autres.length ? `<h3>Ensuite, aujourd'hui</h3>
        <ul class="ensuite">${autres.map((a) => `<li>${a.titre} <span class="discret">· ${dureeEnClair(a.minutes || 30)}</span></li>`).join("")}</ul>` : ""}`;
  } else {
    carte = `
      <section class="carte">
        <h1>${duJour.length ? "C'est fait pour aujourd'hui." : "Rien de prévu aujourd'hui."}</h1>
        ${suivante
          ? `<p>Prochaine séance : <strong>${suivante.titre}</strong>, ${dateEnClair(suivante.date)}.</p>
             ${boutonDemarrer(suivante, "Prendre de l'avance", "second")}`
          : `<p>Ton planning est à compléter dans le fichier data/planning.js.</p>`}
      </section>`;
  }

  page.innerHTML = `
    <p class="mot">${insecables(mot)}</p>
    <div class="chiffres">
      <p>${reste > 0
        ? `<span class="compte">${reste}</span> jour${reste > 1 ? "s" : ""} avant les écrits du ${dateEnClair(PLANNING.examen, { day: "numeric", month: "long", year: "numeric" })}`
        : `<span class="compte">C'est l'heure.</span> Écrits les 30 et 31 mars 2027`}</p>
      <p><span class="compte">${realisees}</span> séance${realisees > 1 ? "s" : ""} réalisée${realisees > 1 ? "s" : ""}</p>
    </div>
    ${carte}`;
}

// ---------- Planning ----------
let jourOuvert = aujourdhui();

function planning() {
  const jour = aujourdhui();
  let html = `<h1>Planning</h1>
    <p class="legende discret">Touche un jour pour voir ses séances et les cocher. Ouvre un jour pour noter tes horaires de travail ; écris « repos » pour un jour de repos.</p>
    <p class="legende couleurs">${["Français", "Maths", "Annale", "Autre"].map((m) => `<span class="${classeMatiere(m)}"><span class="pastille"></span>${m}</span>`).join("")}</p>
    <div class="jours" aria-hidden="true">${["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."].map((j) => `<span>${j}</span>`).join("")}</div>`;
  let mois = "";
  for (let lundi = PLANNING.debut; lundi <= PLANNING.fin; lundi = ajouterJours(lundi, 7)) {
    const jours = [0, 1, 2, 3, 4, 5, 6].map((n) => ajouterJours(lundi, n));
    const moisSemaine = dateEnClair(lundi, { month: "long", year: "numeric" });
    if (moisSemaine !== mois) html += `<h2 class="mois">${(mois = moisSemaine)}</h2>`;
    html += `<div class="semaine">${jours.map((d) => caseJour(d, jour)).join("")}${jours.includes(jourOuvert) ? detailJour(jourOuvert) : ""}</div>`;
  }
  page.innerHTML = html;
}

const classeMatiere = (m) => "m-" + m.toLowerCase().replace("ç", "c");

const estExamen = (date) => date === PLANNING.examen || date === ajouterJours(PLANNING.examen, 1);

const horaireDu = (date) => progres.horaires[date]?.texte ?? (PLANNING.repos.includes(date) ? "Repos" : "");
const estRepos = (date) => normaliser(horaireDu(date)) === "repos";

function caseJour(date, jour) {
  const seances = seancesDu(date);
  const repos = estRepos(date);
  const horaire = repos ? "" : proteger(horaireDu(date));
  const etiquette = estExamen(date) ? "Écrits" : PLANNING.pauses.includes(date) ? "Pause" : repos ? "Repos" : "";
  const faites = seances.filter(estFaite).length;
  const resume = [dateEnClair(date), etiquette, horaire && "travail " + horaire, seances.length && `${seances.length} séance${seances.length > 1 ? "s" : ""}, ${faites} faite${faites > 1 ? "s" : ""}`].filter(Boolean).join(", ");
  return `<button class="jour ${repos ? "repos" : ""} ${date === jour ? "aujourdhui" : ""}" data-jour="${date}"
      aria-expanded="${date === jourOuvert}" aria-label="${resume}" ${date === jour ? 'aria-current="date"' : ""}>
    <span class="numero">${+date.slice(8)}</span>
    ${horaire ? `<span class="horaire">${horaire}</span>` : ""}
    <span class="points">${seances.map((s) => `<span class="pastille ${classeMatiere(s.matiere)} ${estFaite(s) ? "faite" : ""}"></span>`).join("")}</span>
    ${seances.map((s) => `<span class="titre ${classeMatiere(s.matiere)} ${estFaite(s) ? "faite" : ""}">${insecables(s.titre)}</span>`).join("")}
    <span class="etiquette">${etiquette}</span>
  </button>`;
}

function detailJour(date) {
  const seances = seancesDu(date);
  const vide = estExamen(date) ? "Jour des écrits." : PLANNING.pauses.includes(date) ? "Pas de révision ce jour-là." : "Rien de prévu.";
  return `<div class="detail carte">
    <h3>${dateEnClair(date)}</h3>
    ${seances.map((s) => `<div class="ligne">
      <label><input type="checkbox" data-seance="${proteger(idSeance(s))}" ${estFaite(s) ? "checked" : ""}><span class="pastille ${classeMatiere(s.matiere)}"></span><span class="nom">${s.titre}</span></label>
      <a href="${lienSeance(s)}" aria-label="Ouvrir la séance ${proteger(s.titre)}">Ouvrir</a>
    </div>`).join("") || `<p class="discret">${vide}</p>`}
    ${estExamen(date) ? "" : `<div class="saisie-horaire">
      <label for="horaire">Horaires de travail</label>
      <input id="horaire" data-date="${date}" value="${proteger(horaireDu(date))}" placeholder="Exemple : 6h-13h" maxlength="20" autocomplete="off">
    </div>`}
  </div>`;
}

page.addEventListener("click", (e) => {
  const bouton = e.target.closest("[data-jour]");
  if (!bouton) return;
  const date = bouton.dataset.jour;
  jourOuvert = jourOuvert === date ? "" : date;
  planning();
  page.querySelector(`[data-jour="${date}"]`).focus({ preventScroll: true });
});

page.addEventListener("change", (e) => {
  const date = e.target.dataset.date;
  if (!date) return;
  progres.horaires[date] = { texte: e.target.value.trim(), le: Date.now() };
  sauver();
  // Seule la case du jour est redessinée, pour ne pas perdre le clic suivant.
  page.querySelector(`[data-jour="${date}"]`).outerHTML = caseJour(date, aujourdhui());
});

page.addEventListener("change", (e) => {
  const id = e.target.dataset.seance;
  if (!id) return;
  cocher(PLANNING.seances.find((s) => idSeance(s) === id), e.target.checked);
  planning();
  page.querySelector(`[data-seance="${CSS.escape(id)}"]`).focus({ preventScroll: true });
});

// ---------- Séance et minuteur ----------
const seanceParId = (id) => PLANNING.seances.find((s) => idSeance(s) === id);

// Une séance avec fiche suit les 3 étapes ; une annale ou une correction n'a qu'un seul compte à rebours.
function etapesDe(s) {
  if (!leTheme(s.theme)) return [{ nom: "Travail", minutes: s.minutes || 30, ecran: lienSeance(s) }];
  return [
    { nom: "Relire la fiche", minutes: 5, ecran: "#/fiche/" + s.theme },
    { nom: "Exercices et quiz", minutes: 20, ecran: "#/quiz/" + s.theme },
    { nom: "Noter mes erreurs", minutes: 5, ecran: "#/erreurs" },
  ];
}

function seance(id) {
  const s = seanceParId(id);
  if (!s) return accueil();
  const etapes = etapesDe(s);
  page.innerHTML = `
    <p class="discret">${dateEnClair(s.date)} · ${dureeEnClair(s.minutes || 30)}</p>
    <h1>${s.titre}</h1>
    ${etapes.length > 1
      ? `<ol class="etapes">${etapes.map((e) => `<li>${e.minutes} min : <a href="${e.ecran}">${e.nom.toLowerCase()}</a></li>`).join("")}</ol>`
      : s.theme ? "<p>La fiche et le quiz de ce thème ne sont pas encore écrits.</p>"
      : `<p>Note chaque erreur dans l'onglet <a href="#/erreurs">Erreurs</a>.</p>`}
    ${chrono?.id === id ? "" : boutonDemarrer(s, "Démarrer le minuteur")}
    <button class="bouton second" id="finir">${estFaite(s) ? "Remettre à faire" : "Marquer comme faite"}</button>`;
  document.getElementById("finir").onclick = () => {
    if (chrono?.id === id) arreterChrono();
    cocher(s, !estFaite(s));
    location.hash = "#/";
  };
}

// chrono = { id, etape, fin } en marche, ou { id, etape, reste } en pause. Gardé si la page est rechargée.
const CLE_CHRONO = "crpe-chrono";
let chrono = JSON.parse(localStorage.getItem(CLE_CHRONO) || "null");
if (chrono && !seanceParId(chrono.id)) chrono = null;
const barre = document.getElementById("chrono");

const boutonDemarrer = (s, texte = "Commencer", style = "") =>
  `<button class="bouton ${style}" data-demarrer="${proteger(idSeance(s))}">${chrono?.id === idSeance(s) ? "Reprendre" : texte}</button>`;

function reglerChrono(valeur) {
  chrono = valeur;
  if (chrono) localStorage.setItem(CLE_CHRONO, JSON.stringify(chrono));
  else localStorage.removeItem(CLE_CHRONO);
  afficherChrono();
}
const arreterChrono = () => reglerChrono(null);

function allerEtape(id, etape) {
  const { minutes, ecran } = etapesDe(seanceParId(id))[etape];
  reglerChrono({ id, etape, fin: Date.now() + minutes * 60000 });
  ouvrir(ecran);
}

function ouvrir(ecran) {
  if (location.hash === ecran) afficher();
  else location.hash = ecran;
}

const tempsRestant = () => {
  const s = Math.max(0, Math.ceil((chrono.reste ?? chrono.fin - Date.now()) / 1000));
  return s ? Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0") : "Temps écoulé";
};

function afficherChrono() {
  barre.hidden = !chrono;
  if (!chrono) return (barre.innerHTML = "");
  const etapes = etapesDe(seanceParId(chrono.id));
  // Le contenu a pu changer depuis le début de la séance.
  const n = (chrono.etape = Math.min(chrono.etape, etapes.length - 1));
  const derniere = n === etapes.length - 1;
  barre.innerHTML = `
    <span class="nom">${etapes.length > 1 ? `${n + 1}/${etapes.length} · ` : ""}${etapes[n].nom}</span>
    <span class="temps" role="timer">${tempsRestant()}</span>
    <button id="pause">${"reste" in chrono ? "Reprendre" : "Pause"}</button>
    <button id="etape">${derniere ? "Terminer" : "Étape suivante"}</button>
    <button id="arreter">Arrêter</button>`;
  document.getElementById("pause").onclick = () => {
    const { id, etape } = chrono;
    reglerChrono("reste" in chrono
      ? { id, etape, fin: Date.now() + chrono.reste }
      : { id, etape, reste: Math.max(0, chrono.fin - Date.now()) });
    document.getElementById("pause").focus();
  };
  document.getElementById("etape").onclick = () => {
    if (!derniere) return allerEtape(chrono.id, n + 1);
    cocher(seanceParId(chrono.id), true);
    arreterChrono();
    ouvrir("#/");
  };
  document.getElementById("arreter").onclick = () => { arreterChrono(); afficher(); };
}
setInterval(() => { if (chrono) barre.querySelector(".temps").textContent = tempsRestant(); }, 500);

page.addEventListener("click", (e) => {
  const id = e.target.closest("[data-demarrer]")?.dataset.demarrer;
  if (!id) return;
  if (chrono?.id === id) ouvrir(etapesDe(seanceParId(id))[chrono.etape].ecran);
  else allerEtape(id, 0);
});

// ---------- Fiches ----------
const leTheme = (id) => THEMES.find((t) => t.id === id);

function fiches() {
  const matieres = [...new Set(THEMES.map((t) => t.matiere))];
  page.innerHTML = "<h1>Fiches de cours</h1>" + matieres.map((m) => `
    <h2>${m}</h2>
    <ul class="liste">${THEMES.filter((t) => t.matiere === m).map((t) => `<li><a href="#/fiche/${t.id}">${t.titre}</a></li>`).join("")}</ul>`).join("");
}

function fiche(id) {
  const t = leTheme(id);
  if (!t) return fiches();
  page.innerHTML = `
    <p class="discret">${t.sousTitre || t.matiere}</p>
    <h1>${t.titre}</h1>
    <div class="sommaire" role="navigation" aria-label="Sommaire"></div>
    <article>${t.fiche}<button class="petit haut" data-section="-1">↑ Retour en haut</button></article>
    <p><a class="bouton" href="#/quiz/${t.id}">Faire le quiz de cette fiche (${t.quiz.length} questions)</a></p>`;
  page.querySelector(".sommaire").innerHTML = `<h2>Sommaire</h2><ul class="liste">${[...page.querySelectorAll("article h2")]
    .map((h, i) => `<li><button data-section="${i}">${h.innerHTML}</button></li>`).join("")}</ul>`;
}

// Des boutons et non des liens : l'adresse après # sert déjà à choisir l'écran.
page.addEventListener("click", (e) => {
  const n = e.target.closest("[data-section]")?.dataset.section;
  if (!n) return;
  const cible = n === "-1" ? page.querySelector("h1") : page.querySelectorAll("article h2")[n];
  cible.tabIndex = -1;
  cible.focus({ preventScroll: true });
  if (n === "-1") window.scrollTo(0, 0);
  else cible.scrollIntoView();
});

// ---------- Quiz ----------
function quiz(id) {
  const t = leTheme(id);
  if (!t) return fiches();
  const questions = t.quiz.map((q) => ({ ...q, theme: id }));
  if (questions.length <= SERIE) return lancerQuiz(t.titre, questions, id);
  const essais = essaisDe(id);
  page.innerHTML = `
    <p class="discret">Quiz</p>
    <h1>${t.titre}</h1>
    <button class="bouton" data-nombre="${questions.length}">Quiz complet (${questions.length} questions)</button>
    <button class="bouton second" data-nombre="${SERIE}">Série rapide (${SERIE} questions au hasard)</button>
    ${essais.length ? `<h2>Mes scores</h2>${historique(essais)}` : ""}`;
  for (const b of page.querySelectorAll("[data-nombre]")) b.onclick = () => lancerQuiz(t.titre, melanger(questions).slice(0, b.dataset.nombre), id);
}

const SERIE = 15; // au-delà, le quiz propose aussi une série rapide
const essaisDe = (id) => progres.quiz.filter((x) => x.theme === id).sort((a, b) => a.le - b.le);
const pourcent = (x) => Math.round((100 * x.bonnes) / x.total);
const historique = (essais) => `<ul class="scores">${[...essais].reverse().map((x) =>
  `<li><span>${new Date(x.le).toLocaleDateString("fr-FR")}</span><span>${x.bonnes} sur ${x.total}</span><strong>${pourcent(x)} %</strong></li>`).join("")}</ul>`;

// Sert au quiz d'un thème et à « Refaire mes erreurs » (sans idTheme : le score n'est alors pas enregistré).
function lancerQuiz(titre, questions, idTheme) {
  let numero = 0;
  const resultats = []; // un { question, reponse, juste } par question posée

  function question() {
    const { q, choix, reponses } = questions[numero];
    page.innerHTML = `
      <p class="discret avancee"><span>${titre}</span><span>${numero + 1} / ${questions.length}</span></p>
      <progress max="${questions.length}" value="${numero + 1}" aria-label="Avancement du quiz"></progress>
      <h1 class="question" id="question" tabindex="-1">${q}</h1>
      ${choix
        ? `<div class="choix">${melanger(choix).map((c) => `<button class="bouton second" data-choix>${c}</button>`).join("")}</div>`
        : `<form class="ecrite">
            <label for="saisie">Ta réponse</label>
            <input id="saisie" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" required>
            <button class="bouton">Valider</button>
          </form>`}
      <div id="correction" aria-live="polite"></div>`;
    window.scrollTo(0, 0);
    if (choix) {
      document.getElementById("question").focus({ preventScroll: true });
      for (const b of page.querySelectorAll("[data-choix]")) b.onclick = () => {
        for (const x of page.querySelectorAll("[data-choix]")) {
          x.disabled = true;
          if (x.textContent === choix[0]) x.classList.add("juste");
        }
        if (b.textContent !== choix[0]) b.classList.add("faux");
        corriger(b.textContent, b.textContent === choix[0]);
      };
    } else {
      const form = page.querySelector("form"), saisie = document.getElementById("saisie");
      saisie.focus();
      form.onsubmit = (e) => {
        e.preventDefault();
        if (!saisie.value.trim()) return;
        saisie.disabled = true;
        form.querySelector("button").remove();
        corriger(saisie.value, reponseJuste(saisie.value, reponses));
      };
    }
  }

  function corriger(reponse, juste) {
    const { theme, q, choix, reponses, regle, perso, partie } = questions[numero];
    const bonne = choix ? choix[0] : reponses[0];
    const cle = questions[numero].cle || cleQuestion(theme, q);
    const avant = progres.erreurs[cle];
    resultats.push({ question: questions[numero], reponse, juste });
    if (!juste) {
      // Enregistrée tout de suite : rien n'est perdu si l'app est fermée en plein quiz.
      progres.erreurs[cle] = perso ? { ...avant, reponse, maitrisee: false, le: Date.now() } : { theme, nomTheme: partie, matiere: leTheme(theme)?.matiere, date: aujourdhui(), q, reponse, bonne, regle, maitrisee: false, le: Date.now() };
      sauver();
    }
    const derniere = numero === questions.length - 1;
    document.getElementById("correction").innerHTML = `
      <div class="carte correction">
        <h2 class="${juste ? "juste" : "faux"}">${juste ? "Juste" : "Faux"}</h2>
        ${juste ? "" : `<p>Ta réponse : ${proteger(reponse)}<br>Bonne réponse : <strong>${perso ? proteger(bonne) : bonne}</strong></p>`}
        <p>${regle}</p>
        <button class="bouton" id="suite">${derniere ? "Voir mon score" : "Question suivante"}</button>
        ${juste || choix ? "" : `<button class="bouton second" id="accepter">Ma réponse était juste</button>`}
        ${juste && avant && !avant.maitrisee ? `<button class="bouton second" id="maitriser">Marquer cette erreur comme maîtrisée</button>` : ""}
      </div>`;
    const suite = () => (derniere ? bilan() : (numero++, question()));
    document.getElementById("suite").onclick = suite;
    document.getElementById("suite").focus({ preventScroll: true });
    document.querySelector(".correction").scrollIntoView({ block: "nearest" });
    const maitriser = document.getElementById("maitriser");
    if (maitriser) maitriser.onclick = () => { marquer(cle, true); suite(); };
    const accepter = document.getElementById("accepter");
    if (accepter) accepter.onclick = () => {
      if (avant) progres.erreurs[cle] = avant;
      else delete progres.erreurs[cle];
      sauver();
      resultats.at(-1).juste = true;
      suite();
    };
  }

  function bilan() {
    const ratees = resultats.filter((r) => !r.juste);
    const score = { bonnes: resultats.length - ratees.length, total: resultats.length };
    const parties = [...new Set(resultats.map((r) => r.question.partie).filter(Boolean))]
      .map((nom) => ({ nom, liste: resultats.filter((r) => r.question.partie === nom) }))
      .map(({ nom, liste }) => ({ nom, bonnes: liste.filter((r) => r.juste).length, total: liste.length }))
      .sort((a, b) => a.bonnes / a.total - b.bonnes / b.total);
    if (idTheme) {
      progres.quiz.push({ theme: idTheme, ...score, le: Date.now() });
      sauver();
    }
    page.innerHTML = `
      <p class="discret">${titre}</p>
      <p class="compte">${score.bonnes} sur ${score.total}</p>
      <p>${pourcent(score)} % de bonnes réponses. ${ratees.length ? `${ratees.length} erreur${ratees.length > 1 ? "s" : ""} à retravailler, gardée${ratees.length > 1 ? "s" : ""} dans l'onglet Erreurs.` : "Aucune erreur."}</p>
      ${ratees.length ? `<button class="bouton" id="rates">Refaire seulement mes erreurs (${ratees.length})</button>` : ""}
      <a class="bouton second" href="#/erreurs">Voir mes erreurs</a>
      ${idTheme ? `<a class="bouton second" href="#/fiche/${idTheme}">Relire la fiche</a>` : ""}
      ${parties.length ? `<h2>Score par thème</h2><ul class="scores">${parties.map((p) =>
        `<li><span>${p.nom}</span><strong class="${p.bonnes / p.total < 0.8 ? "faux" : "juste"}">${p.bonnes}/${p.total}</strong></li>`).join("")}</ul>` : ""}
      ${ratees.length ? `<h2>Questions ratées</h2><ul class="erreurs">${ratees.map(({ question: { q, choix, reponses, regle, perso }, reponse }) => `<li>
        <h3>${q}</h3>
        <p>Ta réponse : <span class="faux">${proteger(reponse)}</span><br>
           Bonne réponse : <strong class="juste">${perso ? proteger(reponses[0]) : (choix || reponses)[0]}</strong></p>
        <p>${regle}</p>
      </li>`).join("")}</ul>` : ""}`;
    const rates = document.getElementById("rates");
    if (rates) rates.onclick = () => lancerQuiz(titre, melanger(ratees.map((r) => r.question)));
    window.scrollTo(0, 0);
    page.focus({ preventScroll: true });
  }

  question();
}

// ---------- Erreurs ----------
const titreTheme = (id) => leTheme(id)?.titre ?? PLANNING.seances.find((s) => s.theme === id)?.titre ?? (id && id !== "autre" ? proteger(id) : "Autre");

const erreursActives = () => Object.entries(progres.erreurs).filter(([, e]) => !e.maitrisee).sort(([, a], [, b]) => b.le - a.le);

function marquer(cle, maitrisee) {
  progres.erreurs[cle] = { ...progres.erreurs[cle], maitrisee, le: Date.now() };
  sauver();
}

// Retrouve la question d'origine pour pouvoir la reposer. Absente si elle a été retirée du quiz depuis.
function questionDe([cle, e]) {
  // Une correction d'annale est trop longue pour être retapée mot pour mot : elle se relit, sans quiz.
  if (e.annale) return;
  if (e.perso) return { cle, theme: e.theme, perso: true, q: proteger(e.q), reponses: [e.bonne], regle: proteger(e.regle) };
  const q = [...(leTheme(e.theme)?.quiz || []), ...ERREURS_DEPART].find((x) => cleQuestion(e.theme, x.q) === cle);
  return q && { ...q, theme: e.theme };
}

// Les explications sont écrites d'avance. Une erreur ajoutée à la main n'en a pas : on prépare le texte à coller dans Claude.
function explication([cle, e]) {
  const detail = e.perso ? e.detail && `<p>${proteger(e.detail).replace(/\n+/g, "</p><p>")}</p>` : questionDe([cle, e])?.detail;
  if (detail) return detail;
  const demande = `Explique-moi en détail cette erreur, comme un prof du CRPE.\n${progres.annales[e.annale] ? `Annale : ${progres.annales[e.annale].titre}\n` : ""}Question : ${e.q}\nMa réponse : ${e.reponse || "non notée"}\nBonne réponse : ${e.bonne}`;
  return `<p>Cette erreur n'a pas d'explication toute prête. Copie ce texte et colle-le dans ta conversation avec Claude :</p>
    <textarea readonly rows="5" aria-label="Texte à copier" onfocus="this.select()">${proteger(demande)}</textarea>`;
}

function carteErreur([cle, e]) {
  const origine = !e.perso && questionDe([cle, e]);
  // Sans question d'origine (erreur ajoutée, question supprimée), le texte n'est jamais lu comme du code.
  const brut = (x) => proteger(e.perso ? x : String(x).replace(/<[^>]+>/g, ""));
  const q = origine ? origine.q : brut(e.q);
  const bonne = origine ? (origine.choix || origine.reponses)[0] : brut(e.bonne);
  const regle = origine ? origine.regle : brut(e.regle);
  const a = progres.annales[e.annale];
  const origines = [e.matiere && proteger(e.matiere), e.nomTheme ? proteger(e.nomTheme) : titreTheme(e.theme), e.date && dateCourte(e.date)];
  return `<li>
    <span class="discret">${origines.filter(Boolean).join(" · ")}</span>${a ? ` <a class="tag" href="#/annale/${encodeURIComponent(a.id)}">${proteger(nomCourt(a))}</a>` : ""}
    <h3>${q}</h3>
    <p>Ma réponse : <span class="faux">${proteger(e.reponse) || "non notée"}</span><br>
       Bonne réponse : <strong class="juste">${bonne}</strong></p>
    ${regle ? `<p>${regle}</p>` : ""}
    ${origine && !origine.detail ? `<p><a href="#/fiche/${e.theme}">Relire la fiche</a></p>`
      : `<details class="expliquer"><summary class="petit">Expliquer</summary><div class="carte">${explication([cle, e])}</div></details>`}
    <button class="petit" data-cle="${proteger(cle)}">${e.maitrisee ? "Remettre à retravailler" : "Marquer comme maîtrisée"}</button>
  </li>`;
}

const demandeErreurs = () => `Fais la liste de toutes les erreurs que j'ai commises dans cette conversation. Réponds uniquement par un tableau JSON valide, sans autre texte, sur ce modèle :
[{"theme": "", "question": "", "ma_reponse": "", "bonne_reponse": "", "regle": "", "explication": ""}]
- theme : choisis parmi ${THEMES.map((t) => t.id).join(", ")}, ou autre
- question : l'énoncé complet, compréhensible tout seul
- bonne_reponse : la plus courte possible
- regle : la règle à retenir, en une ou deux phrases
- explication : une explication plus détaillée, comme un professeur
N'invente aucune erreur.`;

function erreurs() {
  const actives = erreursActives();
  const aRefaire = actives.filter(questionDe).length;
  const maitrisees = Object.entries(progres.erreurs).filter(([, e]) => e.maitrisee);
  page.innerHTML = `
    <h1>Mes erreurs</h1>
    ${aRefaire ? `<a class="bouton" href="#/refaire">Refaire mes erreurs (${aRefaire})</a>` : ""}
    ${actives.length ? "" : "<p>Aucune erreur à retravailler.</p>"}
    ${actives.some(([, e]) => e.annale) ? `<p class="discret">Les erreurs d'annales se relisent ici : elles ne sont pas posées en quiz.</p>` : ""}
    <details class="ajout">
      <summary>Ajouter une erreur (annale, exercice sur papier)</summary>
      <form class="ecrite" id="ajout">
        <label for="a-theme">Thème</label>
        <select id="a-theme">${THEMES.map((t) => `<option value="${t.id}">${t.titre}</option>`).join("")}<option value="autre">Autre</option></select>
        <label for="a-q">Question</label><input id="a-q" required>
        <label for="a-reponse">Ma réponse</label><input id="a-reponse">
        <label for="a-bonne">Bonne réponse</label><input id="a-bonne" required>
        <label for="a-regle">Règle à retenir</label><textarea id="a-regle" rows="3"></textarea>
        <button class="bouton">Ajouter</button>
      </form>
    </details>
    <details class="ajout">
      <summary>Ajouter les erreurs d'une conversation avec Claude</summary>
      <form class="ecrite" id="coller">
        <label for="c-demande">1. Copie cette demande et envoie-la à Claude, à la fin de ta révision</label>
        <textarea id="c-demande" rows="6" readonly>${proteger(demandeErreurs())}</textarea>
        <button class="bouton second" type="button" id="c-copier">Copier la demande</button>
        <label for="c-liste">2. Colle ici toute sa réponse</label>
        <textarea id="c-liste" rows="6" required></textarea>
        <button class="bouton">Ajouter ces erreurs</button>
        <p id="c-message" role="status"></p>
      </form>
    </details>
    <ul class="erreurs">${actives.map(carteErreur).join("")}</ul>
    ${maitrisees.length ? `<details><summary>Erreurs maîtrisées (${maitrisees.length})</summary><ul class="erreurs">${maitrisees.map(carteErreur).join("")}</ul></details>` : ""}`;
  document.getElementById("c-copier").onclick = async (e) => {
    const zone = document.getElementById("c-demande");
    zone.select();
    try {
      await navigator.clipboard.writeText(zone.value);
      e.target.textContent = "Demande copiée";
    } catch {
      e.target.textContent = "Texte sélectionné : copie-le";
    }
  };
  document.getElementById("coller").onsubmit = (e) => {
    e.preventDefault();
    const message = document.getElementById("c-message");
    let liste;
    try {
      liste = lireErreurs(document.getElementById("c-liste").value);
    } catch {
      message.textContent = "Je n'arrive pas à lire cette réponse. Colle-la en entier, du premier [ au dernier ].";
      return;
    }
    let ajoutees = 0;
    for (const x of liste) {
      const cle = "perso|" + x.q;
      // Coller deux fois la même liste ne change rien.
      if (progres.erreurs[cle]?.reponse === x.reponse) continue;
      progres.erreurs[cle] = { ...x, perso: true, maitrisee: false, le: Date.now() };
      ajoutees++;
    }
    sauver();
    erreurs();
    const fait = document.getElementById("c-message");
    fait.closest("details").open = true;
    fait.textContent = ajoutees ? `${ajoutees} erreur${ajoutees > 1 ? "s ajoutées" : " ajoutée"}.` : "Aucune nouvelle erreur dans cette liste.";
  };
  document.getElementById("ajout").onsubmit = (e) => {
    e.preventDefault();
    const v = (id) => document.getElementById("a-" + id).value.trim();
    if (!v("q") || !v("bonne")) return;
    const le = Date.now();
    progres.erreurs["perso|" + le] = { perso: true, theme: v("theme"), q: v("q"), reponse: v("reponse"), bonne: v("bonne"), regle: v("regle"), maitrisee: false, le };
    sauver();
    erreurs();
  };
}

page.addEventListener("click", (e) => {
  const cle = e.target.closest("[data-cle]")?.dataset.cle;
  if (!cle) return;
  const y = window.scrollY;
  marquer(cle, !progres.erreurs[cle].maitrisee);
  if (location.hash.startsWith("#/annale/")) afficher();
  else erreurs();
  window.scrollTo(0, y);
  page.focus({ preventScroll: true });
});

function refaire() {
  const questions = erreursActives().map(questionDe).filter(Boolean);
  if (questions.length) lancerQuiz("Mes erreurs", questions);
  else erreurs();
}

// ---------- Annales ----------
const MATIERES = [["francais", "Français"], ["maths", "Maths"]];
const enNote = (n) => (n == null ? "–" : Number(n).toLocaleString("fr-FR", { maximumFractionDigits: 2 }));
const dateCourte = (date) => dateEnClair(date, { day: "2-digit", month: "2-digit", year: "numeric" });
const annalesTriees = () => Object.values(progres.annales).sort((a, b) => b.date_realisee.localeCompare(a.date_realisee) || b.le - a.le);
const nomCourt = (a) => a.etiquette || a.titre;
const badge = (notes) => MATIERES.filter(([m]) => notes[m] != null && notes[m] < NOTE_ELIMINATOIRE)
  .map(([, nom]) => ` <span class="badge">${nom} : note éliminatoire</span>`).join("");
const blocNotes = (n) => `<dl class="notes">
  <div><dt>Français</dt><dd>${enNote(n.francais)}<small> / 10</small></dd></div>
  <div><dt>Maths</dt><dd>${enNote(n.maths)}<small> / 10</small></dd></div>
  <div><dt>Total</dt><dd>${enNote(n.total)}<small> / 20</small></dd></div>
</dl>`;

function annales() {
  const liste = annalesTriees();
  page.innerHTML = `
    <h1>Annales</h1>
    <a class="bouton" href="#/nouvelle-annale">Ajouter une annale</a>
    ${liste.length > 1 ? evolution([...liste].reverse()) : ""}
    <ul class="erreurs">${liste.map((a) => {
      const n = notesAnnale(a);
      return `<li>
        <span class="discret">${dateCourte(a.date_realisee)}</span>
        <h3><a href="#/annale/${encodeURIComponent(a.id)}">${proteger(a.titre)}</a></h3>
        ${blocNotes(n)}${badge(n)}
      </li>`;
    }).join("") || "<li>Aucune annale pour le moment.</li>"}</ul>`;
}

function annale(id) {
  const a = progres.annales[id];
  if (!a) return annales();
  const n = notesAnnale(a);
  const sesErreurs = Object.entries(progres.erreurs).filter(([, e]) => e.annale === id);
  // Les fiches citées par l'annale, puis celles des thèmes de ses erreurs.
  const cours = new Set([...(a.fiches_associees || []), ...sesErreurs.map(([, e]) => leTheme(e.theme)?.titre).filter(Boolean)]);
  page.innerHTML = `
    <p class="discret">Faite le ${dateCourte(a.date_realisee)}${a.date_corrigee ? `, corrigée le ${dateCourte(a.date_corrigee)}` : ""}${a.conditions ? `<br>${proteger(a.conditions)}` : ""}</p>
    <h1>${proteger(a.titre)}</h1>
    ${blocNotes(n)}${badge(n)}
    ${a.notes_estimees ? `<p class="discret">Notes estimées.</p>` : ""}
    ${MATIERES.filter(([m]) => a[m]).map(([m, nom]) => `<h2>${nom}</h2>
      <ul class="erreurs parties">${a[m].parties.map((p) => `<li>
        <div class="epreuve"><h3>${proteger(p.nom)}</h3><strong>${enNote(p.note)} / ${enNote(p.sur)}</strong></div>
        ${p.commentaire ? `<p>${proteger(p.commentaire)}</p>` : ""}
      </li>`).join("")}</ul>`).join("")}
    ${cours.size ? `<h2>Fiches à revoir</h2><ul class="liste">${[...cours].map((titre) => {
      const t = THEMES.find((x) => x.titre === titre);
      return `<li>${t ? `<a href="#/fiche/${t.id}">${t.titre}</a>` : `<p class="discret">${proteger(titre)} (fiche pas encore ajoutée)</p>`}</li>`;
    }).join("")}</ul>` : ""}
    <h2>Erreurs de cette annale (${sesErreurs.length})</h2>
    <ul class="erreurs">${sesErreurs.map(carteErreur).join("") || "<li>Aucune erreur notée.</li>"}</ul>`;
}

// Deux graphiques, car un total sur 20 et des notes sur 10 ne se lisent pas sur la même échelle.
function evolution(liste) {
  const points = liste.map((a) => ({ ...notesAnnale(a), nom: nomCourt(a), date: a.date_realisee }));
  const x = (i) => 34 + (i * 290) / (points.length - 1);
  function courbes(max, series, resume) {
    const y = (note) => 150 - (note * 135) / max;
    return `<svg viewBox="0 0 340 178" role="img" aria-label="${resume}">
      ${[0, max / 2, max].map((v) => `<line x1="34" x2="324" y1="${y(v)}" y2="${y(v)}"></line><text x="26" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join("")}
      ${max === 10 ? `<line class="seuil" x1="34" x2="324" y1="${y(NOTE_ELIMINATOIRE)}" y2="${y(NOTE_ELIMINATOIRE)}"></line><text x="324" y="${y(NOTE_ELIMINATOIRE) + 14}" text-anchor="end">éliminatoire : 2,5</text>` : ""}
      <text x="34" y="172">${dateCourte(points[0].date)}</text><text x="324" y="172" text-anchor="end">${dateCourte(points.at(-1).date)}</text>
      ${series.map(([cle, nom]) => {
        const p = points.map((pt, i) => ({ ...pt, i })).filter((pt) => pt[cle] != null);
        return `<g class="s-${cle}"><polyline points="${p.map((pt) => `${x(pt.i)},${y(pt[cle])}`).join(" ")}"></polyline>
          ${p.map((pt) => `<g><title>${proteger(pt.nom)}, ${dateCourte(pt.date)} : ${nom} ${enNote(pt[cle])} / ${max}</title>
            <circle class="zone" cx="${x(pt.i)}" cy="${y(pt[cle])}" r="14"></circle>
            ${cle === "maths" ? `<rect x="${x(pt.i) - 4}" y="${y(pt[cle]) - 4}" width="8" height="8"></rect>` : `<circle cx="${x(pt.i)}" cy="${y(pt[cle])}" r="4.5"></circle>`}</g>`).join("")}</g>`;
      }).join("")}
    </svg>`;
  }
  return `<section class="evolution">
    <h2>Évolution de mes notes</h2>
    <h3>Français et maths, sur 10</h3>
    <p class="legende couleurs"><span><span class="repere s-francais"></span>Français</span><span><span class="repere s-maths"></span>Maths</span></p>
    ${courbes(10, MATIERES, "Évolution des notes de français et de maths sur 10. Les valeurs sont dans la liste ci-dessous.")}
    <h3>Total, sur 20</h3>
    ${courbes(20, [["total", "Total"]], "Évolution du total sur 20. Les valeurs sont dans la liste ci-dessous.")}
  </section>`;
}

const rangPartie = () => `<div class="rang" data-rang="partie">
  <label>Exercice ou partie <input name="nom" maxlength="120" autocomplete="off"></label>
  <div class="duo">
    <label>Ma note <input name="note" inputmode="decimal" autocomplete="off"></label>
    <label>Barème <input name="sur" inputmode="decimal" autocomplete="off"></label>
  </div>
  <label>Commentaire <textarea name="commentaire" rows="2"></textarea></label>
</div>`;
const rangErreur = () => `<div class="rang" data-rang="erreur">
  <label>Matière <select name="matiere">${MATIERES.map(([, nom]) => `<option>${nom}</option>`).join("")}</select></label>
  <label>Thème <select name="theme">${THEMES.map((t) => `<option value="${t.id}">${t.titre}</option>`).join("")}<option value="autre" selected>Autre</option></select></label>
  <label>Question <input name="question" autocomplete="off"></label>
  <label>Mon erreur <textarea name="mon_erreur" rows="2"></textarea></label>
  <label>Correction <textarea name="correction" rows="2"></textarea></label>
</div>`;

function nouvelleAnnale() {
  page.innerHTML = `
    <h1>Ajouter une annale</h1>
    <form class="ecrite" id="saisie-annale">
      <label>Date <input type="date" name="date" value="${aujourdhui()}" required></label>
      <label>Titre (session et groupement) <input name="titre" placeholder="Exemple : CRPE 2025, groupement 2" maxlength="120" autocomplete="off" required></label>
      ${MATIERES.map(([m, nom]) => `<fieldset data-matiere="${m}">
        <legend>${nom}</legend>
        ${rangPartie()}
        <button class="bouton second" type="button" data-ajouter="partie">Ajouter un exercice de ${nom.toLowerCase()}</button>
      </fieldset>`).join("")}
      <div id="totaux" aria-live="polite"></div>
      <fieldset>
        <legend>Erreurs</legend>
        ${rangErreur()}
        <button class="bouton second" type="button" data-ajouter="erreur">Ajouter une autre erreur</button>
      </fieldset>
      <p class="faux" id="probleme" role="alert"></p>
      <button class="bouton">Enregistrer l'annale</button>
    </form>`;
  const form = document.getElementById("saisie-annale");
  const champs = (rang) => Object.fromEntries([...rang.querySelectorAll("[name]")].map((c) => [c.name, c.value.trim()]));
  const rangs = (zone, type) => [...zone.querySelectorAll(`[data-rang="${type}"]`)];

  // Une ligne laissée vide est ignorée ; une ligne commencée doit être complète.
  function lire() {
    const a = {}, problemes = [];
    const signaler = (rang, nom, texte) => problemes.push({ champ: rang.querySelector(`[name="${nom}"]`), texte });
    for (const [m, nom] of MATIERES) {
      const parties = [];
      for (const rang of rangs(form.querySelector(`[data-matiere="${m}"]`), "partie")) {
        const c = champs(rang);
        if (!Object.values(c).some(Boolean)) continue;
        const note = lireNombre(c.note), sur = lireNombre(c.sur);
        if (!c.nom) signaler(rang, "nom", `${nom} : donne un nom à l'exercice.`);
        if (!(note >= 0)) signaler(rang, "note", `${nom} : écris la note en chiffres, par exemple 1,5.`);
        else if (!(sur > 0)) signaler(rang, "sur", `${nom} : écris le barème en chiffres, par exemple 2,5.`);
        else if (note > sur) signaler(rang, "note", `${nom} : la note dépasse le barème.`);
        else parties.push({ nom: c.nom, note, sur, commentaire: c.commentaire });
      }
      if (parties.length) a[m] = { parties };
    }
    const liste = [];
    for (const rang of rangs(form, "erreur")) {
      const c = champs(rang);
      if (!c.question && !c.mon_erreur && !c.correction) continue;
      if (!c.question) signaler(rang, "question", "Erreurs : écris la question.");
      else if (!c.correction) signaler(rang, "correction", "Erreurs : écris la correction.");
      else liste.push(c);
    }
    return { a, liste, problemes };
  }

  function afficherTotaux() {
    const { a } = lire(), n = notesAnnale(a);
    const ramenees = MATIERES.filter(([m]) => a[m] && bareme(a[m]) !== 10).map(([m, nom]) => `${nom} : ton barème fait ${enNote(bareme(a[m]))}, la note est ramenée sur 10.`);
    document.getElementById("totaux").innerHTML = blocNotes(n) + badge(n) + ramenees.map((t) => `<p class="discret">${t}</p>`).join("");
  }
  form.oninput = afficherTotaux;
  form.onclick = (e) => {
    const type = e.target.dataset.ajouter;
    if (!type) return;
    e.target.insertAdjacentHTML("beforebegin", type === "partie" ? rangPartie() : rangErreur());
    e.target.previousElementSibling.querySelector("input, select").focus();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const { a, liste, problemes } = lire();
    if (!problemes.length && !a.francais && !a.maths) problemes.push({ champ: form.querySelector('[name="nom"]'), texte: "Note au moins un exercice." });
    const titre = form.elements.titre.value.trim();
    if (!titre) problemes.unshift({ champ: form.elements.titre, texte: "Donne un titre à l'annale." });
    document.getElementById("probleme").textContent = problemes[0]?.texte ?? "";
    if (problemes.length) return problemes[0].champ.focus();
    const le = Date.now(), id = "annale-" + le;
    progres.annales[id] = { id, titre, date_realisee: form.elements.date.value, ...a, le };
    liste.forEach((x, i) => (progres.erreurs[cleErreurAnnale(id, i)] = erreurAnnale(id, x, aujourdhui(), le)));
    sauver();
    location.hash = "#/annale/" + id;
  };
  afficherTotaux();
}

// ---------- Suivi ----------
function blocPreparation() {
  const scores = {};
  for (const x of [...progres.quiz].sort((a, b) => a.le - b.le)) scores[x.theme] = x.bonnes / x.total;
  const etat = (t) => t.theme in scores ? `${Math.round(100 * scores[t.theme])} % au dernier quiz`
    : t.acquis ? "point fort, à confirmer par un quiz" : leTheme(t.theme) ? "quiz à faire" : "pas encore travaillé ici";
  return `<h2>Ma préparation</h2>
    <ul class="erreurs">${PROGRAMME.map(({ nom, domaines }, i) => {
      const p = preparation(domaines, scores), themes = domaines.flat();
      return `<li>
        <div class="epreuve"><h3 id="epreuve-${i}">${insecables(nom)}</h3><strong>${p} %</strong></div>
        <progress max="100" value="${p}" aria-labelledby="epreuve-${i}"></progress>
        <details><summary>Thèmes mesurés par un quiz : ${themes.filter((t) => t.theme in scores).length} sur ${themes.length}</summary>
          <ul class="themes">${themes.map((t) => `<li>${insecables(t.nom)} <span class="discret">${etat(t)}</span></li>`).join("")}</ul>
        </details>
      </li>`;
    }).join("")}</ul>
    <p class="discret">Ce pourcentage mesure la part du programme que tu as validée ici, avec tes derniers quiz. Ce n'est pas une note prévue au concours : seules les annales te la donneront. Les points forts de ton diagnostic comptent pour 80 % en attendant un quiz. Les oraux ne sont pas encore comptés.</p>`;
}

function suivi() {
  const lignes = [...new Set([...THEMES.map((t) => t.id), ...Object.values(progres.erreurs).map((e) => e.theme)])].map((id) => {
    const essais = essaisDe(id);
    const nb = erreursActives().filter(([, e]) => e.theme === id).length;
    const dernier = essais.at(-1);
    // À retravailler : moins de 80 % au dernier quiz, ou au moins 3 erreurs non maîtrisées.
    return { id, essais, nb, dernier, aRevoir: nb >= 3 || (dernier && dernier.bonnes / dernier.total < 0.8) };
  });
  const ligne = ({ id, essais, nb, dernier }) => `<li>
    <h3>${leTheme(id) ? `<a href="#/fiche/${id}">${titreTheme(id)}</a>` : titreTheme(id)}</h3>
    <p>${dernier ? `Dernier quiz : <strong>${dernier.bonnes} sur ${dernier.total}</strong>${essais.length > 1 ? `, meilleur : ${pourcent(essais.reduce((m, x) => (x.bonnes / x.total > m.bonnes / m.total ? x : m)))} %` : ""}` : "Quiz pas encore fait"}
    · ${nb ? `${nb} erreur${nb > 1 ? "s" : ""} à retravailler` : "aucune erreur à retravailler"}</p>
    ${essais.length > 1 ? `<details><summary>Historique (${essais.length} essais)</summary>${historique(essais)}</details>` : ""}
  </li>`;
  const bloc = (titre, liste, vide) => `<h2>${titre}</h2>${liste.length ? `<ul class="erreurs">${liste.map(ligne).join("")}</ul>` : `<p>${vide}</p>`}`;
  const faites = PLANNING.seances.filter(estFaite).length;
  page.innerHTML = `
    <h1>Suivi</h1>
    <p>${faites} séances faites sur ${PLANNING.seances.length} prévues au planning.</p>
    ${blocPreparation()}
    ${bloc("À retravailler", lignes.filter((l) => l.aRevoir), "Rien pour le moment.")}
    ${bloc("Les autres thèmes", lignes.filter((l) => !l.aRevoir), "Aucun.")}
    <p class="discret">Un thème est à retravailler s'il a moins de 80 % au dernier quiz, ou au moins 3 erreurs non maîtrisées.</p>
    ${blocSauvegarde()}`;
}

// ---------- Sauvegarde et transfert entre appareils ----------
const blocSauvegarde = () => `<h2>Transférer ma progression</h2>
  <p>Exporte un fichier sur un appareil, envoie-le sur l'autre, puis importe-le. Les deux progressions sont réunies, rien n'est effacé.</p>
  <button class="bouton second" id="exporter">Exporter ma progression</button>
  <label class="bouton second" for="importer">Importer une progression</label>
  <input type="file" id="importer" class="cache">
  <p id="transfert" role="status"></p>`;

async function exporter() {
  const fichier = new File([JSON.stringify(progres)], `progression-crpe-${aujourdhui()}.json`, { type: "application/json" });
  // Sur iPhone, la feuille de partage permet d'enregistrer ou d'envoyer le fichier.
  if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [fichier] })) {
    try {
      return await navigator.share({ files: [fichier] });
    } catch (erreur) {
      if (erreur.name === "AbortError") return;
    }
  }
  const lien = document.createElement("a");
  lien.href = URL.createObjectURL(fichier);
  lien.download = fichier.name;
  lien.click();
  setTimeout(() => URL.revokeObjectURL(lien.href), 60000);
}

async function importer(fichier) {
  let texte = "Progression importée et réunie avec celle de cet appareil.";
  try {
    Object.assign(progres, fusionner(progres, JSON.parse(await fichier.text())));
    sauver();
    suivi();
  } catch {
    texte = "Ce fichier n'est pas une progression exportée depuis l'app. Rien n'a été modifié.";
  }
  document.getElementById("transfert").textContent = texte;
}

page.addEventListener("click", (e) => { if (e.target.id === "exporter") exporter(); });
page.addEventListener("change", (e) => { if (e.target.id === "importer" && e.target.files[0]) importer(e.target.files[0]); });

// ---------- Hors ligne et mises à jour ----------
// Absent quand l'app est ouverte par un double-clic : il faut une vraie adresse web.
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.storage?.persist?.(); // demande au téléphone de ne jamais effacer la progression
  navigator.serviceWorker.register("sw.js");
  const verifier = () => navigator.serviceWorker.ready.then((r) => r.active.postMessage("actualiser"));
  window.addEventListener("load", verifier);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) verifier(); });
  navigator.serviceWorker.addEventListener("message", (e) => {
    if (e.data !== "nouvelle version") return;
    const bandeau = document.getElementById("nouveaute");
    bandeau.innerHTML = `Une mise à jour est prête. <button class="petit">Afficher</button>`;
    bandeau.querySelector("button").onclick = () => location.reload();
  });
}

// ---------- Navigation : l'adresse après # choisit l'écran ----------
const ecrans = { "": accueil, planning, seance, fiches, fiche, quiz, erreurs, refaire, annales, annale, "nouvelle-annale": nouvelleAnnale, suivi };
const ongletDe = { fiche: "fiches", quiz: "fiches", refaire: "erreurs", annale: "annales", "nouvelle-annale": "annales", seance: "planning" };

function afficher() {
  const [, nom = "", ...reste] = location.hash.split("/");
  if (nom === "planning") jourOuvert = aujourdhui();
  page.classList.toggle("large", nom === "planning");
  (ecrans[nom] || accueil)(decodeURIComponent(reste.join("/")));
  for (const a of document.querySelectorAll("nav a")) {
    if (a.hash === "#/" + (ongletDe[nom] || nom)) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  }
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => { afficher();
  // Le quiz place lui-même le curseur dans la question.
  if (!page.contains(document.activeElement) || document.activeElement === page) page.focus({ preventScroll: true });
});
afficherChrono();
afficher();

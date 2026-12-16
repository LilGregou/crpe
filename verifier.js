// Vérifie les données et les calculs. À lancer après chaque ajout de contenu : node verifier.js
const fs = require("fs"), vm = require("vm"), assert = require("assert");
const index = fs.readFileSync("index.html", "utf8");
const fichiers = [...index.matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]).filter((f) => f !== "app.js");
const code = fichiers.map((f) => fs.readFileSync(f, "utf8")).join("\n");
vm.runInThisContext(code + "\nglobalThis.tout = { PLANNING, THEMES, ERREURS_DEPART, ajouterJours, joursEntre, reponseJuste, dureeEnClair, idSeance, PROGRAMME, preparation, fusionner, lireErreurs, ANNALES_DEPART, notesAnnale, lireNombre };");
const { PLANNING, THEMES, ERREURS_DEPART, ajouterJours, joursEntre, reponseJuste, dureeEnClair, idSeance, PROGRAMME, preparation, fusionner, lireErreurs, ANNALES_DEPART, notesAnnale, lireNombre } = tout;

const valide = (d) => /^\d{4}-\d\d-\d\d$/.test(d) && ajouterJours(d, 0) === d;

// Calculs
assert.equal(ajouterJours("2026-12-31", 1), "2027-01-01");
assert.equal(joursEntre("2026-12-14", "2027-03-30"), 106);
assert.equal(dureeEnClair(150), "2 h 30");
assert(reponseJuste("  Le  MIEN. ", ["le mien"]));
assert(reponseJuste("l’ami", ["l'ami"]));
assert(!reponseJuste("notre", ["nôtre"]), "les accents comptent");

assert.equal(preparation([[{ theme: "a" }, { acquis: true }], [{}]], { a: 0.6 }), 35); // ((0,6 + 0,8) ÷ 2 + 0) ÷ 2

// Fusion ordinateur + téléphone
const ordi = { seances: { a: { fait: true, le: 5 }, b: { fait: true, le: 1 } }, erreurs: {}, horaires: {}, quiz: [{ theme: "x", bonnes: 1, total: 2, le: 3 }] };
const tel = { seances: { a: { fait: false, le: 2 }, b: { fait: false, le: 9 } }, erreurs: { e: { le: 4 } }, quiz: [{ theme: "x", bonnes: 1, total: 2, le: 3 }, { theme: "x", bonnes: 2, total: 2, le: 8 }] };
const union = fusionner(ordi, tel);
assert.equal(union.seances.a.fait, true);
assert.equal(union.seances.b.fait, false);
assert(union.erreurs.e);
assert.equal(union.quiz.length, 2);
assert.throws(() => fusionner(ordi, { n: 1 }));

// Erreurs collées depuis une autre conversation
assert.equal(lireErreurs('Voici : [{"question":"Aire de [AB] ?","bonne_reponse":4},{"question":""}] Bon courage').length, 1);
assert.throws(() => lireErreurs("rien à lire"));

// Annales
assert.equal(lireNombre(" 1,75 "), 1.75);
for (const faux of ["", "1,", "-1", "abc", "1/2"]) assert(Number.isNaN(lireNombre(faux)), faux);
assert.deepEqual(notesAnnale(ANNALES_DEPART.find((a) => a.id === "crpe-2026-g1-ecrit1")), { francais: 4.15, maths: 4.6, total: 8.75 });
assert.deepEqual(notesAnnale({ maths: { parties: [{ note: 3, sur: 20 }] } }), { francais: null, maths: 1.5, total: null });
assert.deepEqual(fusionner(ordi, { ...tel, annales: { a: { le: 1 } } }).annales, { a: { le: 1 } });
assert.equal(new Set(ANNALES_DEPART.map((a) => a.id)).size, ANNALES_DEPART.length, "deux annales ont le même id");
for (const a of ANNALES_DEPART) {
  assert(a.id && a.titre && valide(a.date_realisee) && valide(a.date_corrigee) && a.erreurs, "annale incomplète : " + a.titre);
  for (const p of [a.francais, a.maths].flatMap((m) => m?.parties || [])) assert(p.nom && p.sur > 0 && p.note >= 0 && p.note <= p.sur, a.id + " : " + p.nom);
  for (const e of a.erreurs) {
    assert(e.matiere && e.theme && e.question && e.correction, a.id + " : " + e.question);
    assert(!e.cours || THEMES.some((t) => t.id === e.cours), "cours inconnu : " + e.cours);
  }
}

// Programme : chaque cours doit compter dans une épreuve
const suivis = PROGRAMME.flatMap((e) => e.domaines.flat()).map((t) => t.theme);
for (const t of THEMES) assert(suivis.includes(t.id), t.id + " est absent de data/programme.js");

// Planning
for (const d of [...PLANNING.repos, ...PLANNING.pauses, ...PLANNING.seances.map((s) => s.date)]) assert(valide(d), "date invalide : " + d);
for (const s of PLANNING.seances) assert(["Français", "Maths", "Annale", "Autre"].includes(s.matiere), "matière inconnue : " + s.titre);
const ids = PLANNING.seances.map(idSeance);
assert.equal(new Set(ids).size, ids.length, "deux séances ont la même date et le même titre");

// Conversion d'une fiche .md et d'un quiz .json
const { enLigne, enTheme } = require("./convertir.js");
assert.equal(enLigne("chant**a**"), "chant<strong>a</strong>");
assert.equal(enLigne("***Pars** !*"), "<em><strong>Pars</strong> !</em>");
assert.equal(enLigne("*que tu **fasses***"), "<em>que tu <strong>fasses</strong></em>");
assert.equal(enLigne("***si* + indicatif**"), "<strong><em>si</em> + indicatif</strong>");
assert.throws(() => enLigne("*mal fermé"));
const essai = enTheme("# T\n\n*sous-titre*\n\n## 1. A\n> note\n", { quiz_id: "x", nb_questions: 1, questions: [{ theme: "t", question: "a < b ?", choix: ["non", "oui"], reponse: 1, explication: "e" }] });
assert.deepEqual([essai.sousTitre, essai.quiz[0].q, essai.quiz[0].choix], ["sous-titre", "a &lt; b ?", ["oui", "non"]]);
assert(essai.fiche.includes('<div class="retenir">'));

// Thèmes
for (const f of fs.readdirSync("data/themes")) assert(index.includes("data/themes/" + f), f + " n'est pas déclaré dans index.html");
for (const t of THEMES) {
  assert(t.id && t.matiere && t.titre && t.fiche, "thème incomplet : " + t.id);
  assert(t.quiz.length > 5, t.id + " : il faut plus de 5 questions");
  assert.equal(new Set(t.quiz.map((q) => q.q)).size, t.quiz.length, t.id + " : question en double");
  for (const q of t.quiz) {
    assert(!q.choix?.some((c) => /[<&]/.test(c)), "pas de HTML dans les choix : " + q.q);
    // Un quiz importé (avec « partie ») a son explication complète dans « regle ».
    assert(q.regle && (q.detail || q.partie) && (q.choix ? q.choix.length > 1 && new Set(q.choix).size === q.choix.length : q.reponses?.length), t.id + " : " + q.q);
  }
}
for (const e of ERREURS_DEPART) assert(e.theme && e.regle && e.detail && typeof e.reponse === "string" && (e.choix || e.reponses), "erreur de départ : " + e.q);
const aEcrire = [...new Set(PLANNING.seances.map((s) => s.theme).filter((id) => id && !THEMES.some((t) => t.id === id)))];
console.log(`Tout est bon : ${THEMES.length} thème(s), ${PLANNING.seances.length} séances.`);
if (aEcrire.length) console.log("Thèmes du planning à écrire : " + aEcrire.join(", "));

// Transforme une fiche .md et un quiz .json en cours de l'app :
//   node convertir.js "chemin/fiche.md" "chemin/quiz.json"
// Le quiz donne « quiz_id » (nom du fichier créé), « matiere », « fiche_associee » (titre) et les questions.
const fs = require("fs"), assert = require("assert");

const echapper = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Gras et italique, y compris imbriqués ou au milieu d'un mot : « chant**a** », « ***Pars** !* ».
function enLigne(texte) {
  const morceaux = echapper(texte).split(/(\*+)/), ouverts = [];
  let html = "";
  const basculer = (balise) => {
    if (ouverts.at(-1) === balise) html += `</${ouverts.pop()}>`;
    else { ouverts.push(balise); html += `<${balise}>`; }
  };
  morceaux.forEach((m, i) => {
    // Tiret insécable devant une terminaison (« -ais »), pour ne pas la couper en fin de ligne.
    if (i % 2 === 0) return (html += m.replace(/(^|[\s(])-(?=[a-z^])/g, "$1\u2011"));
    assert(m.length <= 3, "trop d'étoiles : " + texte);
    if (m.length === 1) return basculer("em");
    if (m.length === 2) return basculer("strong");
    if (ouverts.length) return [...ouverts].reverse().concat(ouverts.length === 2 ? [] : ouverts[0] === "em" ? "strong" : "em").forEach(basculer);
    // Trois étoiles ouvrantes : la balise fermée en premier doit être à l'intérieur.
    (morceaux[i + 2]?.length === 2 ? ["em", "strong"] : ["strong", "em"]).forEach(basculer);
  });
  assert(!ouverts.length, "gras ou italique mal fermé : " + texte);
  return html;
}

// shortcut: titres, tableaux, listes simples, encadrés et paragraphes seulement ; à compléter si une fiche utilise images, liens ou listes imbriquées.
function enHtml(markdown) {
  const lignes = markdown.split(/\r?\n/), html = [];
  const special = /^(#{1,6} |\||>|- |\d+\. |---+$)/;
  const suite = (motif) => {
    const bloc = [];
    while (lignes.length && motif.test(lignes[0])) bloc.push(lignes.shift().replace(motif, ""));
    return bloc;
  };
  while (lignes.length) {
    const l = lignes[0];
    if (!l.trim() || /^---+$/.test(l)) lignes.shift();
    else if (/^#/.test(l)) {
      const [, d, titre] = lignes.shift().match(/^(#+) (.*)/);
      html.push(`<h${d.length}>${enLigne(titre)}</h${d.length}>`);
    } else if (l.startsWith("|")) {
      const [tete, , ...corps] = suite(/^\|/).map((r) => r.replace(/\|\s*$/, "").split("|").map((c) => enLigne(c.trim())));
      for (const r of corps) assert.equal(r.length, tete.length, "tableau irrégulier : " + r.join(" | "));
      html.push(`<div class="tableau"><table>
  <tr>${tete.map((c) => (c ? `<th>${c}</th>` : "<td></td>")).join("")}</tr>
${corps.map((r) => `  <tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("\n")}
</table></div>`);
    } else if (l.startsWith(">")) {
      const modele = /Modèle de réponse/.test(html.at(-1));
      html.push(`<div class="${modele ? "modele" : "retenir"}">${modele ? "" : `\n<p class="etiquette">À retenir</p>`}\n${enHtml(suite(/^> ?/).join("\n"))}\n</div>`);
    } else if (/^- /.test(l)) html.push(`<ul>\n${suite(/^- /).map((x) => `  <li>${enLigne(x)}</li>`).join("\n")}\n</ul>`);
    else if (/^\d+\. /.test(l)) html.push(`<ol>\n${suite(/^\d+\. /).map((x) => `  <li>${enLigne(x)}</li>`).join("\n")}\n</ol>`);
    else {
      const p = [lignes.shift()];
      while (lignes.length && lignes[0].trim() && !special.test(lignes[0])) p.push(lignes.shift());
      html.push(`<p>${p.map(enLigne).join("<br>")}</p>`);
    }
  }
  return html.join("\n");
}

function enTheme(markdown, quiz) {
  assert(/^[a-z0-9-]+$/.test(quiz.quiz_id), "quiz_id : lettres minuscules, chiffres et tirets seulement");
  assert.equal(quiz.questions.length, quiz.nb_questions, "le nombre de questions ne correspond pas à nb_questions");
  // Le titre « # » est remplacé par celui du quiz ; la ligne en italique juste dessous devient le sous-titre.
  const [, sousTitre, corps] = markdown.replace(/^﻿/, "").match(/^# .*\r?\n\s*(?:\*([^*\n]+)\*\s*\r?\n)?([\s\S]*)$/);
  return {
    id: quiz.quiz_id, matiere: quiz.matiere, titre: quiz.fiche_associee, sousTitre,
    fiche: "\n" + enHtml(corps) + "\n",
    quiz: quiz.questions.map((x) => {
      assert(x.choix[x.reponse] !== undefined && x.theme && x.explication, "question incomplète : " + x.question);
      // Dans l'app, la bonne réponse est toujours écrite en premier ; l'ordre est mélangé à l'affichage.
      return { partie: x.theme, q: echapper(x.question), choix: [x.choix[x.reponse], ...x.choix.filter((_, i) => i !== x.reponse)], regle: echapper(x.explication) };
    }),
  };
}

if (require.main === module) {
  const [md, json] = process.argv.slice(2).map((f) => fs.readFileSync(f, "utf8"));
  const theme = enTheme(md, JSON.parse(json.replace(/^﻿/, "")));
  const { fiche, quiz, ...entete } = theme;
  const gabarit = fiche.replace(/[\\`]|\$\{/g, "\\$&");
  const fichier = `data/themes/${theme.id}.js`;
  fs.writeFileSync(fichier, `// Créé par convertir.js : pour le corriger, modifier la fiche .md ou le quiz .json puis relancer la conversion.
THEMES.push({
  ...${JSON.stringify(entete)},
  fiche: \`${gabarit}\`,
  quiz: [
${quiz.map((q) => "    " + JSON.stringify(q) + ",").join("\n")}
  ],
});
`);
  const index = fs.readFileSync("index.html", "utf8"), balise = `  <script src="${fichier}"></script>\n`;
  if (!index.includes(balise)) fs.writeFileSync("index.html", index.replace(`  <script src="data/erreurs-depart.js">`, balise + `  <script src="data/erreurs-depart.js">`));
  console.log(`${fichier} créé : ${quiz.length} questions.
Reste à ajouter { nom: "…", theme: "${theme.id}" } dans data/programme.js, puis à lancer : node verifier.js`);
}

module.exports = { enLigne, enTheme };

THEMES.push({
  id: "trigonometrie",
  matiere: "Maths",
  titre: "Trigonométrie",

  fiche: `
<p>La trigonométrie relie les <strong>angles</strong> et les <strong>longueurs</strong> d'un <strong>triangle rectangle</strong>. Pythagore relie trois longueurs ; la trigonométrie prend le relais dès qu'un angle intervient. Tout tient en trois rapports : le travail consiste à choisir le bon.</p>

<h2>1. Nommer les côtés</h2>
<div class="figures">
  <figure>
    <svg viewBox="0 0 240 170" role="img" aria-label="Triangle ABC rectangle en A. Vu de l'angle B, le côté adjacent est AB, le côté opposé est AC et l'hypoténuse est BC">
      <path d="M30 140 L200 140 L30 30 Z M30 126 L44 126 L44 140"/>
      <path d="M170 140 A30 30 0 0 1 175 124"/>
      <text x="14" y="158">A</text><text x="205" y="158">B</text><text x="14" y="28">C</text>
      <text x="85" y="160" class="note">adjacent</text><text x="120" y="75" class="note">hypoténuse</text><text x="38" y="90" class="note">opposé</text>
    </svg>
    <figcaption>Côtés nommés pour l'angle B</figcaption>
  </figure>
</div>
<ul>
  <li><strong>L'hypoténuse</strong> : le côté en face de l'angle droit, le plus long. Elle ne dépend pas de l'angle choisi.</li>
  <li><strong>Le côté opposé</strong> à un angle : celui qui est en face de lui.</li>
  <li><strong>Le côté adjacent</strong> à un angle : celui qui le forme avec l'hypoténuse.</li>
</ul>
<p>Attention : si tu changes d'angle, l'opposé et l'adjacent s'échangent. Dans ce triangle, [AC] est opposé à l'angle B, mais adjacent à l'angle C.</p>

<h2>2. Les trois rapports</h2>
<p>Dans un triangle rectangle, pour un angle aigu :</p>
<p class="exemple">cosinus = ${frac("adjacent", "hypoténuse")}</p>
<p class="exemple">sinus = ${frac("opposé", "hypoténuse")}</p>
<p class="exemple">tangente = ${frac("opposé", "adjacent")}</p>
<p>Le moyen de s'en souvenir : <strong>CAH SOH TOA</strong> (Cosinus Adjacent Hypoténuse, Sinus Opposé Hypoténuse, Tangente Opposé Adjacent).</p>
<p>Le sinus et le cosinus d'un angle aigu sont toujours <strong>compris entre 0 et 1</strong>, car l'hypoténuse est le plus grand côté. La tangente, elle, peut dépasser 1.</p>

<h2>3. La méthode</h2>
<ol>
  <li>Je vérifie que le triangle est <strong>rectangle</strong> et je dis en quel point.</li>
  <li>Je repère l'angle concerné et je nomme les côtés par rapport à lui.</li>
  <li>Je note ce que je connais et ce que je cherche : cela désigne le rapport à utiliser.</li>
  <li>J'écris le rapport avec les lettres, puis je remplace.</li>
  <li>Je donne la valeur exacte, puis l'arrondi demandé.</li>
</ol>
<div class="tableau"><table>
  <tr><th>Côtés en jeu</th><th>Rapport</th></tr>
  <tr><td>adjacent et hypoténuse</td><td>cosinus</td></tr>
  <tr><td>opposé et hypoténuse</td><td>sinus</td></tr>
  <tr><td>opposé et adjacent</td><td>tangente</td></tr>
</table></div>

<h2>4. Calculer une longueur</h2>
<div class="modele">
  <p><strong>Énoncé :</strong> ABC est rectangle en A, BC = 7 cm et l'angle B mesure 40°. Calculer AB au dixième près.</p>
  <p><strong>Réponse :</strong> Le triangle ABC est rectangle en A. Le côté [AB] est adjacent à l'angle B et [BC] est l'hypoténuse, donc :</p>
  <p>cos(B) = ${frac("AB", "BC")}, soit cos(40°) = ${frac("AB", "7")}</p>
  <p>AB = 7 × cos(40°) cm (valeur exacte)<br>AB ≈ 5,4 cm.</p>
</div>
<p><strong>Si l'inconnue est en bas</strong>, elle change de place. ABC est rectangle en A, AB = 4 cm et l'angle B mesure 60° :</p>
<p class="exemple">cos(60°) = ${frac("4", "BC")}, donc BC = ${frac("4", "cos(60°)")} = ${frac("4", "0,5")} = 8 cm.</p>

<h2>5. Calculer un angle</h2>
<p>On connaît deux longueurs : on calcule le rapport, puis on utilise la touche inverse de la calculatrice (cos⁻¹, sin⁻¹ ou tan⁻¹, parfois notées arccos, arcsin, arctan).</p>
<div class="modele">
  <p><strong>Énoncé :</strong> ABC est rectangle en A, AB = 4 cm et AC = 3 cm. Calculer l'angle B au degré près.</p>
  <p><strong>Réponse :</strong> Le triangle ABC est rectangle en A, donc tan(B) = ${frac("AC", "AB")} = ${frac("3", "4")}.<br>À la calculatrice, B ≈ 37°.</p>
</div>

<h2>6. Les pièges du concours</h2>
<ul>
  <li><strong>Une calculatrice mal réglée.</strong> Vérifie qu'elle est en degrés : cos(60°) doit donner 0,5.</li>
  <li><strong>Oublier de dire que le triangle est rectangle.</strong> Sans cette hypothèse, la réponse n'est pas justifiée.</li>
  <li><strong>Confondre opposé et adjacent</strong> en changeant d'angle.</li>
  <li><strong>Écrire « cos = 0,5 ».</strong> Un cosinus est toujours celui d'un angle : cos(B) = 0,5.</li>
  <li><strong>Arrondir trop tôt.</strong> Garde 7 × cos(40°) et calcule en une seule fois.</li>
  <li><strong>Trouver un côté plus long que l'hypoténuse.</strong> C'est impossible : reprends ton rapport.</li>
</ul>

<h2>7. Pythagore ou trigonométrie ?</h2>
<ul>
  <li>Deux longueurs connues, on cherche la troisième : Pythagore.</li>
  <li>Une longueur et un angle connus, on cherche une longueur : trigonométrie.</li>
  <li>Deux longueurs connues, on cherche un angle : trigonométrie.</li>
</ul>
<p>Et pour le dernier angle, la somme des angles d'un triangle suffit : elle vaut 180°, donc les deux angles aigus d'un triangle rectangle totalisent 90°.</p>

<h2>À retenir</h2>
<ul>
  <li>CAH SOH TOA, dans un triangle rectangle uniquement.</li>
  <li>Je nomme les côtés par rapport à l'angle choisi.</li>
  <li>Valeur exacte, puis arrondi avec « ≈ ».</li>
</ul>`,

  quiz: [
    {
      q: "ABC est rectangle en A. À quoi est égal sin(B) ?",
      choix: ["AC/BC", "AB/BC", "AC/AB", "BC/AC"],
      regle: "Sinus = opposé ÷ hypoténuse. Le côté opposé à l'angle B est [AC], l'hypoténuse est [BC].",
      detail: `<p>Commence par l'hypoténuse : l'angle droit est en A, donc c'est le côté qui ne contient pas la lettre A, [BC].</p><p>Même astuce pour le côté opposé à B : c'est celui qui ne contient pas la lettre B, [AC].</p><p>SOH : sin(B) = ${frac("opposé", "hypoténuse")} = ${frac("AC", "BC")}. Les autres réponses sont cos(B) = ${frac("AB", "BC")} et tan(B) = ${frac("AC", "AB")}. ${frac("BC", "AC")}, plus grand que 1, ne peut pas être un sinus.</p>`,
    },
    {
      q: "ABC est rectangle en A. Quel est le côté adjacent à l'angle <strong>C</strong> ?",
      choix: ["[AC]", "[AB]", "[BC]", "Il n'y en a pas"],
      regle: "L'angle C est formé par [CA] et [CB]. [BC] est l'hypoténuse, donc le côté adjacent est [AC].",
      detail: `<p>Deux côtés partent du sommet C : [CB] et [CA]. L'un des deux est l'hypoténuse, [BC]. L'autre est donc le côté adjacent : [AC].</p><p>L'angle a changé par rapport à la figure de la fiche : [AC], qui était opposé à B, est adjacent à C. C'est pour cela que sin(B) = cos(C) : les deux valent ${frac("AC", "BC")}.</p>`,
    },
    {
      q: "Dans un triangle rectangle, on connaît l'hypoténuse et un angle, et on cherche le côté <strong>adjacent</strong> à cet angle. Quel rapport utilise-t-on ?",
      choix: ["Le cosinus", "Le sinus", "La tangente", "Le théorème de Pythagore"],
      regle: "Adjacent et hypoténuse : c'est le cosinus (CAH).",
      detail: `<p>La bonne question n'est pas « quelle formule ? » mais « quels côtés sont en jeu ? ». Ici : l'hypoténuse (connue) et l'adjacent (cherché). Le seul rapport qui contient ces deux côtés est le cosinus.</p><p>La tangente n'utilise pas l'hypoténuse. Pythagore demanderait une deuxième longueur, que l'on n'a pas.</p>`,
    },
    {
      q: "ABC est rectangle en A, BC = 10 cm et l'angle B mesure 30°. Calcule AC en cm. (On rappelle que sin(30°) = 0,5.)",
      reponses: ["5 cm", "5", "5cm"],
      regle: "sin(B) = AC/BC, donc AC = BC × sin(30°) = 10 × 0,5 = 5 cm.",
      detail: `<p>[AC] est opposé à l'angle B et [BC] est l'hypoténuse : on choisit le sinus.</p><p>sin(30°) = ${frac("AC", "10")}, donc AC = 10 × sin(30°) = 10 × 0,5 = 5 cm.</p><p>Contrôle : AC est plus petit que l'hypoténuse (5 < 10). Ce résultat est exact, car sin(30°) vaut exactement 0,5.</p>`,
    },
    {
      q: "ABC est rectangle en A, AB = 4 cm et l'angle B mesure 60°. Calcule BC en cm. (On rappelle que cos(60°) = 0,5.)",
      reponses: ["8 cm", "8", "8cm"],
      regle: "cos(B) = AB/BC, donc BC = AB ÷ cos(60°) = 4 ÷ 0,5 = 8 cm.",
      detail: `<p>L'inconnue est en bas de la fraction : cos(60°) = ${frac("4", "BC")}. On échange alors BC et cos(60°) : BC = ${frac("4", "cos(60°)")}.</p><p>L'erreur fréquente est de multiplier : 4 × 0,5 = 2 cm. Le contrôle la détecte aussitôt : l'hypoténuse ne peut pas être plus courte que AB.</p><p>Compare avec une équation simple : si 0,5 = ${frac("4", "x")}, alors x = 4 ÷ 0,5 = 8.</p>`,
    },
    {
      q: "ABC est rectangle en A, AB = 5 cm et AC = 12 cm. Quelle est la valeur exacte de tan(B) ?",
      choix: ["12/5", "5/12", "12/13", "5/13"],
      regle: "tan(B) = opposé ÷ adjacent = AC/AB = 12/5.",
      detail: `<p>Vu de B, le côté opposé est [AC] (12 cm) et le côté adjacent est [AB] (5 cm).</p><p>Les autres réponses correspondent à d'autres rapports. L'hypoténuse mesure 13 cm (5² + 12² = 169 = 13²), donc sin(B) = ${frac("12", "13")} et cos(B) = ${frac("5", "13")}. Et ${frac("5", "12")} est tan(C).</p><p>Une tangente plus grande que 1 est normale : elle signifie que l'angle dépasse 45°.</p>`,
    },
    {
      q: "ABC est rectangle en A, AB = 6 cm et BC = 12 cm. Combien mesure l'angle B, en degrés ?",
      reponses: ["60°", "60", "60 degrés", "60 °"],
      regle: "cos(B) = AB/BC = 6/12 = 0,5, donc l'angle B mesure 60°.",
      detail: `<p>On connaît l'adjacent à B et l'hypoténuse : cosinus. cos(B) = ${frac("6", "12")} = ${frac("1", "2")}.</p><p>On cherche maintenant l'angle : c'est la touche cos⁻¹ (ou arccos) qui « remonte » du cosinus vers l'angle. cos⁻¹(0,5) = 60.</p><p>Si tu trouves environ 1,05, ta calculatrice est en radians. Repasse-la en degrés.</p>`,
    },
    {
      q: "ABC est rectangle en A, AB = 4 cm et AC = 3 cm. Quelle est la mesure de l'angle B, au degré près ?",
      choix: ["37°", "53°", "41°", "49°"],
      regle: "tan(B) = AC/AB = 3/4 = 0,75, donc B ≈ 37°.",
      detail: `<p>Les deux côtés connus sont l'opposé (AC = 3) et l'adjacent (AB = 4) : c'est la tangente. tan⁻¹(0,75) ≈ 36,87, soit 37°.</p><p>D'où viennent les autres réponses ?</p><ul><li>53° est l'angle C : 90 − 37 = 53 ;</li><li>41° est cos⁻¹(0,75) et 49° est sin⁻¹(0,75) : le bon rapport avec la mauvaise touche.</li></ul><p>Contrôle : AC est plus court que AB, donc l'angle B est inférieur à 45°.</p>`,
    },
    {
      q: "Laquelle de ces valeurs ne peut <strong>pas</strong> être le cosinus d'un angle aigu ?",
      choix: ["1,2", "0,2", "1/3", "0,87"],
      regle: "Le cosinus est un côté de l'angle droit divisé par l'hypoténuse, plus longue : il est toujours inférieur à 1.",
      detail: `<p>cos = ${frac("adjacent", "hypoténuse")}. Comme l'hypoténuse est le plus grand côté, le numérateur est plus petit que le dénominateur : le résultat est compris entre 0 et 1. Même chose pour le sinus.</p><p>Si tu trouves 1,2, tu as sans doute renversé la fraction. La calculatrice affiche d'ailleurs une erreur pour cos⁻¹(1,2).</p><p>Seule la tangente peut dépasser 1.</p>`,
    },
    {
      q: "ABC est rectangle en A, BC = 7 cm et l'angle B mesure 40°. Quelle rédaction est rigoureuse ?",
      choix: ["AB = 7 × cos(40°), donc AB ≈ 5,4 cm", "AB = 7 × cos(40°) = 5,4 cm", "AB ≈ 7 × cos(40°) = 5,4 cm", "AB = cos(40°) ≈ 5,4 cm"],
      regle: "7 × cos(40°) est la valeur exacte (=) ; 5,4 est un arrondi (≈).",
      detail: `<p>cos(40°) a une infinité de décimales : 7 × cos(40°) = 5,362… La valeur 5,4 est donc un arrondi au dixième, qui demande le signe « ≈ ».</p><p>Les erreurs des autres réponses :</p><ul><li>« = 5,4 » : signe « = » devant un arrondi ;</li><li>« AB ≈ 7 × cos(40°) » : c'est justement l'expression exacte ;</li><li>« AB = cos(40°) » : le facteur 7 a disparu, l'égalité est fausse.</li></ul>`,
    },
    {
      q: "Quelle condition est indispensable pour utiliser le cosinus, le sinus ou la tangente au collège ?",
      choix: ["Le triangle est rectangle", "Le triangle est isocèle", "Deux droites sont parallèles", "On connaît les trois côtés"],
      regle: "Ces rapports sont définis dans un triangle rectangle. Il faut toujours l'écrire dans la réponse.",
      detail: `<p>Les mots « hypoténuse », « opposé » et « adjacent » n'ont de sens que s'il y a un angle droit.</p><p>Si l'énoncé ne le dit pas, prouve-le : avec la réciproque de Pythagore, avec une hauteur, ou avec la somme des angles.</p><p>Première phrase de ta réponse : « Le triangle ABC est rectangle en A, donc… ».</p>`,
    },
  ],
});

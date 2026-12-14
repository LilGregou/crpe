THEMES.push({
  id: "thales",
  matiere: "Maths",
  titre: "Théorème de Thalès",

  fiche: `
<p>Le théorème de Thalès sert à <strong>calculer une longueur</strong> quand deux droites parallèles coupent deux droites sécantes. Sa réciproque sert à <strong>prouver que deux droites sont parallèles</strong>. La moitié des points se joue sur la rédaction : les hypothèses, l'ordre des lettres, la valeur exacte.</p>

<h2>1. Les deux configurations</h2>
<p>Deux droites se coupent en A. Les points B et M sont sur la première, C et N sur la seconde.</p>
<div class="figures">
  <figure>
    <svg viewBox="0 0 200 170" role="img" aria-label="Triangle ABC avec M sur le côté AB, N sur le côté AC et MN parallèle à BC">
      <path d="M100 22 L25 145 L175 145 Z M65 80 L135 80"/>
      <text x="95" y="15">A</text><text x="8" y="158">B</text><text x="180" y="158">C</text><text x="46" y="80">M</text><text x="141" y="80">N</text>
    </svg>
    <figcaption>Triangles emboîtés</figcaption>
  </figure>
  <figure>
    <svg viewBox="0 0 200 170" role="img" aria-label="Configuration papillon : A est entre B et M, et entre C et N">
      <path d="M140 25 L30 145 L170 145 L60 25 Z"/>
      <text x="108" y="72">A</text><text x="145" y="20">M</text><text x="45" y="20">N</text><text x="14" y="158">B</text><text x="175" y="158">C</text>
    </svg>
    <figcaption>Papillon</figcaption>
  </figure>
</div>

<h2>2. Le théorème</h2>
<div class="modele">
  <p><strong>Si</strong> les points A, M, B sont alignés, les points A, N, C sont alignés, et les droites (MN) et (BC) sont <strong>parallèles</strong>,</p>
  <p><strong>alors</strong> ${frac("AM", "AB")} = ${frac("AN", "AC")} = ${frac("MN", "BC")}</p>
</div>
<p>Le moyen de ne pas se tromper : en haut, les trois côtés d'un triangle (AMN) ; en bas, les côtés correspondants de l'autre (ABC). Les deux premiers rapports <strong>partent du point A</strong>, commun aux deux triangles.</p>

<h2>3. Calculer une longueur : exemple rédigé</h2>
<div class="modele">
  <p><strong>Énoncé :</strong> M est un point de [AB], N un point de [AC], et (MN) est parallèle à (BC). AM = 2 cm, AB = 3 cm, BC = 5 cm. Calculer MN.</p>
  <p><strong>Réponse :</strong> Les points A, M, B et A, N, C sont alignés, et les droites (MN) et (BC) sont parallèles. D'après le théorème de Thalès :</p>
  <p>${frac("AM", "AB")} = ${frac("AN", "AC")} = ${frac("MN", "BC")}, donc ${frac("2", "3")} = ${frac("MN", "5")}</p>
  <p>MN = ${frac("2 × 5", "3")} = ${frac("10", "3")} cm (valeur exacte), soit environ 3,3 cm.</p>
</div>
<p>Écris toujours l'égalité complète avec les lettres avant de remplacer par les nombres, puis garde seulement les deux rapports utiles.</p>

<h2>4. La réciproque : prouver que des droites sont parallèles</h2>
<div class="modele">
  <p><strong>Si</strong> les points A, M, B et les points A, N, C sont alignés <strong>dans le même ordre</strong>, et si ${frac("AM", "AB")} = ${frac("AN", "AC")},</p>
  <p><strong>alors</strong> les droites (MN) et (BC) sont parallèles.</p>
</div>
<p>Deux rapports suffisent. Calcule-les <strong>séparément</strong>, puis compare : tu ne peux pas écrire l'égalité au départ, puisque c'est elle que tu cherches à vérifier.</p>
<p class="exemple">AM = 3, AB = 4,5, AN = 4, AC = 6. D'une part ${frac("3", "4,5")} = ${frac("2", "3")} ; d'autre part ${frac("4", "6")} = ${frac("2", "3")}. Les rapports sont égaux : (MN) et (BC) sont parallèles.</p>

<h2>5. Prouver que des droites ne sont pas parallèles</h2>
<p>Si les deux rapports sont <strong>différents</strong>, les droites ne sont pas parallèles. On utilise alors la <strong>contraposée du théorème</strong>, pas la réciproque : si les droites étaient parallèles, les rapports seraient égaux ; ils ne le sont pas, donc elles ne sont pas parallèles.</p>

<h2>6. Agrandissement et réduction</h2>
<p>Dans une configuration de Thalès, un triangle est une réduction de l'autre, de coefficient k = ${frac("AM", "AB")}. Les longueurs sont multipliées par k, les aires par k².</p>

<h2>7. Les pièges du concours</h2>
<ul>
  <li><strong>Utiliser MB au lieu de AB.</strong> Si on te donne AM = 2 et MB = 3, calcule d'abord AB = 2 + 3 = 5. Le rapport ${frac("AM", "MB")} n'est pas égal à ${frac("MN", "BC")}.</li>
  <li><strong>Mélanger les triangles</strong> : garde toujours le même triangle en haut.</li>
  <li><strong>Comparer des arrondis.</strong> ${frac("2", "3")} et 0,67 ne sont pas égaux. Compare des fractions ou fais les produits en croix.</li>
  <li><strong>Oublier une hypothèse</strong> : l'alignement ou le parallélisme. Sans elle, le théorème ne s'applique pas.</li>
  <li><strong>Citer la réciproque pour conclure « non parallèles »</strong> : c'est la contraposée.</li>
</ul>

<h2>À retenir</h2>
<ul>
  <li>Parallèles connues → théorème → je calcule une longueur.</li>
  <li>Longueurs connues → je compare deux rapports → égaux : réciproque ; différents : contraposée.</li>
  <li>Les rapports partent du point commun A.</li>
  <li>Je garde la fraction, j'arrondis à la fin.</li>
</ul>`,

  quiz: [
    {
      q: "M est sur [AB], N est sur [AC] et (MN) est parallèle à (BC). Quelle égalité est vraie ?",
      choix: ["AM/AB = AN/AC = MN/BC", "AM/MB = AN/NC = MN/BC", "AM/AB = AC/AN = MN/BC", "AB/AM = AN/AC = BC/MN"],
      regle: "On met en haut les côtés du triangle AMN et en bas les côtés correspondants du triangle ABC. Les deux premiers rapports partent de A.",
      detail: `<p>Construis l'égalité triangle par triangle : en haut AM, AN, MN ; en bas AB, AC, BC. Chaque côté est au-dessus de celui qui est porté par la même droite ou qui lui est parallèle.</p><p>Le piège classique est ${frac("AM", "MB")} = ${frac("AN", "NC")} : ces deux rapports sont bien égaux entre eux, mais ils ne sont pas égaux à ${frac("MN", "BC")}, car [MB] n'est pas un côté du triangle ABC.</p>`,
    },
    {
      q: "Que faut-il savoir avant d'appliquer le théorème de Thalès ?",
      choix: ["Que les droites (MN) et (BC) sont parallèles", "Que le triangle ABC est rectangle", "Que les rapports sont égaux", "Que M est le milieu de [AB]"],
      regle: "Le parallélisme est une hypothèse du théorème, avec l'alignement des points. L'égalité des rapports est sa conclusion.",
      detail: `<p>Ne confonds pas le point de départ et le point d'arrivée :</p><ul><li>théorème : je <strong>sais</strong> que les droites sont parallèles, j'<strong>obtiens</strong> l'égalité des rapports ;</li><li>réciproque : je <strong>sais</strong> que les rapports sont égaux, j'<strong>obtiens</strong> le parallélisme.</li></ul><p>Aucun angle droit n'est nécessaire : c'est Pythagore et la trigonométrie qui en demandent un.</p>`,
    },
    {
      q: "M est sur [AB], N est sur [AC], (MN) // (BC). AM = 3 cm, AB = 5 cm, BC = 8 cm. Calcule MN en cm.",
      reponses: ["4,8 cm", "4,8", "4.8", "4,8cm", "24/5", "24/5 cm"],
      regle: "AM/AB = MN/BC, donc 3/5 = MN/8 et MN = 3 × 8 ÷ 5 = 4,8 cm.",
      detail: `<p>Choisis les deux rapports utiles : celui dont tu connais tout, ${frac("AM", "AB")} = ${frac("3", "5")}, et celui qui contient l'inconnue, ${frac("MN", "BC")} = ${frac("MN", "8")}.</p><p>Ensuite, MN = 8 × ${frac("3", "5")} = ${frac("24", "5")} = 4,8 cm. C'est une valeur exacte, car 24 ÷ 5 tombe juste.</p><p>Contrôle : MN doit être plus petit que BC, puisque AMN est le petit triangle. 4,8 < 8, c'est cohérent.</p>`,
    },
    {
      q: "M est sur [AB], N est sur [AC], (MN) // (BC). AM = 2 cm, <strong>MB</strong> = 3 cm, BC = 10 cm. Calcule MN en cm.",
      reponses: ["4 cm", "4", "4cm"],
      regle: "AB = AM + MB = 5 cm. Puis AM/AB = MN/BC : 2/5 = MN/10, donc MN = 4 cm.",
      detail: `<p>L'énoncé donne MB, pas AB : c'est un piège volontaire. Comme M est sur [AB], AB = 2 + 3 = 5 cm.</p><p>Si on utilise MB par erreur, on écrit ${frac("2", "3")} = ${frac("MN", "10")} et on trouve environ 6,7 cm, ce qui est faux.</p><p>Réflexe : avant de remplacer par les nombres, vérifie que chaque longueur de la première égalité commence bien par A.</p>`,
    },
    {
      q: "Configuration papillon : (BM) et (CN) se coupent en A, et (MN) // (BC). AB = 6 cm, AM = 4 cm, AC = 9 cm. Calcule AN en cm.",
      reponses: ["6 cm", "6", "6cm"],
      regle: "AM/AB = AN/AC, donc 4/6 = AN/9 et AN = 4 × 9 ÷ 6 = 6 cm.",
      detail: `<p>Le papillon utilise exactement la même égalité que les triangles emboîtés. Seul le dessin change : A se trouve entre B et M, et entre C et N.</p><p>${frac("4", "6")} = ${frac("2", "3")}, donc AN = 9 × ${frac("2", "3")} = 6 cm.</p><p>Ici, AB = 6 ne s'obtient pas en ajoutant AM : les points M et B sont de part et d'autre de A.</p>`,
    },
    {
      q: "M est sur [AB], N est sur [AC], (MN) // (BC). AM = 2 cm, AB = 3 cm, BC = 5 cm. Quelle est la valeur <strong>exacte</strong> de MN ?",
      choix: ["10/3 cm", "3,33 cm", "3,3 cm", "15/2 cm"],
      regle: "MN = 5 × 2/3 = 10/3 cm. 3,33 et 3,3 sont des valeurs approchées.",
      detail: `<p>10 ÷ 3 = 3,333… ne s'arrête jamais : aucune écriture décimale n'est exacte. La fraction ${frac("10", "3")} est donc la bonne réponse.</p><p>À la rédaction : « MN = ${frac("10", "3")} cm, soit MN ≈ 3,3 cm ». Le signe « = » pour l'exact, « ≈ » pour l'arrondi.</p><p>${frac("15", "2")} vient d'un rapport renversé (5 × 3 ÷ 2). Cette valeur, 7,5, est plus grande que BC : impossible pour le petit triangle.</p>`,
    },
    {
      q: "A, M, B et A, N, C sont alignés dans le même ordre. AM = 3, AB = 4,5, AN = 4, AC = 6. Que peut-on conclure ?",
      choix: [
        "(MN) et (BC) sont parallèles, d'après la réciproque du théorème de Thalès",
        "(MN) et (BC) sont parallèles, d'après le théorème de Thalès",
        "(MN) et (BC) ne sont pas parallèles",
        "On ne peut rien conclure",
      ],
      regle: "3/4,5 = 2/3 et 4/6 = 2/3 : les rapports sont égaux et les points sont dans le même ordre, donc la réciproque s'applique.",
      detail: `<p>Compare sans arrondir : 3 × 6 = 18 et 4,5 × 4 = 18. Les produits en croix sont égaux, donc ${frac("3", "4,5")} = ${frac("4", "6")}.</p><p>On cherche à <strong>prouver</strong> le parallélisme : c'est le rôle de la réciproque. Le théorème direct, lui, suppose déjà que les droites sont parallèles.</p><p>N'oublie pas de citer « dans le même ordre » dans ta rédaction : sans cette condition, la réciproque est fausse.</p>`,
    },
    {
      q: "A, M, B et A, N, C sont alignés dans le même ordre. AM = 3, AB = 5, AN = 4, AC = 7. Que peut-on conclure ?",
      choix: [
        "(MN) et (BC) ne sont pas parallèles, d'après la contraposée du théorème de Thalès",
        "(MN) et (BC) ne sont pas parallèles, d'après la réciproque du théorème de Thalès",
        "(MN) et (BC) sont parallèles, car 3/5 et 4/7 sont proches",
        "On ne peut rien conclure",
      ],
      regle: "3 × 7 = 21 et 5 × 4 = 20 : les rapports sont différents. Si les droites étaient parallèles, ils seraient égaux. C'est la contraposée du théorème.",
      detail: `<p>${frac("3", "5")} = 0,6 et ${frac("4", "7")} ≈ 0,57. Les deux valeurs sont proches, mais « proche » ne veut pas dire « égal » : les produits en croix, 21 et 20, le prouvent.</p><p>Le théorème dit : « si parallèles, alors rapports égaux ». La contraposée renverse et nie : « si rapports différents, alors non parallèles ». Elle est toujours vraie quand le théorème l'est.</p><p>La réciproque ne parle que du cas où les rapports sont égaux.</p>`,
    },
    {
      q: "Comment montrer rigoureusement que 5/8 et 8/13 sont différents ?",
      choix: [
        "En comparant les produits 5 × 13 et 8 × 8",
        "En arrondissant les deux quotients à l'unité",
        "En mesurant sur la figure",
        "En comparant 5 + 8 et 8 + 13",
      ],
      regle: "5 × 13 = 65 et 8 × 8 = 64 : les produits en croix sont différents, donc les fractions aussi.",
      detail: `<p>Deux fractions ${frac("a", "b")} et ${frac("c", "d")} sont égales exactement quand a × d = b × c. Ici, 65 ≠ 64.</p><p>Avec des arrondis au dixième, on trouverait 0,6 pour les deux (0,625 et environ 0,615) : on conclurait à tort qu'elles sont égales.</p><p>Une mesure sur la figure n'est jamais une preuve : elle dépend de la précision du dessin.</p>`,
    },
    {
      q: "Au même moment, un bâton vertical de 1,5 m a une ombre de 2 m et un arbre a une ombre de 12 m. Quelle est la hauteur de l'arbre en mètres ?",
      reponses: ["9 m", "9", "9m"],
      regle: "Les rayons du soleil sont parallèles : hauteur/1,5 = 12/2, donc hauteur = 1,5 × 6 = 9 m.",
      detail: `<p>Le soleil éclaire le bâton et l'arbre sous le même angle. On obtient deux triangles de même forme, où les longueurs sont proportionnelles.</p><p>L'ombre de l'arbre est 12 ÷ 2 = 6 fois plus longue que celle du bâton, donc l'arbre est 6 fois plus haut : 6 × 1,5 = 9 m.</p><p>Dans un problème concret, dessine d'abord la figure et nomme les points, puis justifie que les deux objets verticaux sont parallèles.</p>`,
    },
    {
      q: "M est le milieu de [AB], N celui de [AC]. L'aire du triangle ABC est 20 cm². Quelle est l'aire du triangle AMN en cm² ?",
      reponses: ["5 cm²", "5", "5 cm2", "5cm²"],
      regle: "AMN est une réduction de ABC de coefficient 1/2. Les aires sont multipliées par (1/2)² = 1/4 : 20 ÷ 4 = 5 cm².",
      detail: `<p>Les longueurs sont divisées par 2. Or l'aire d'un triangle est ${frac("base × hauteur", "2")} : la base et la hauteur sont toutes les deux divisées par 2, donc l'aire est divisée par 4.</p><p>L'erreur attendue est 10 cm² : elle vient de l'oubli du carré.</p><p>Tu peux le voir en dessinant : quatre triangles identiques à AMN recouvrent exactement ABC.</p>`,
    },
  ],
});

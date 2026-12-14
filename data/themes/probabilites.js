THEMES.push({
  id: "probabilites",
  matiere: "Maths",
  titre: "Probabilités",

  fiche: `
<p>Une probabilité est un nombre qui mesure les chances qu'un événement se produise. Au niveau du collège, les calculs sont simples. Ce qui compte, c'est de <strong>compter correctement les cas</strong> et de justifier sa démarche.</p>

<h2>1. Le vocabulaire</h2>
<ul>
  <li><strong>Expérience aléatoire</strong> : on connaît tous les résultats possibles, mais on ne peut pas prévoir lequel va sortir. Exemple : lancer un dé.</li>
  <li><strong>Issue</strong> : un résultat possible. Le dé a six issues : 1, 2, 3, 4, 5, 6.</li>
  <li><strong>Événement</strong> : un ensemble d'issues. « Obtenir un nombre pair » est réalisé par les issues 2, 4 et 6.</li>
  <li><strong>Événement certain</strong> : il se réalise toujours, sa probabilité est 1. <strong>Événement impossible</strong> : il ne se réalise jamais, sa probabilité est 0.</li>
  <li><strong>Événements incompatibles</strong> : ils ne peuvent pas se produire en même temps.</li>
</ul>

<h2>2. Calculer une probabilité</h2>
<p>Une probabilité est toujours <strong>comprise entre 0 et 1</strong>. La somme des probabilités de toutes les issues vaut 1.</p>
<p>Quand toutes les issues ont la même chance de sortir, on dit qu'il y a <strong>équiprobabilité</strong>. Alors :</p>
<p class="exemple">P(A) = ${frac("nombre d'issues favorables à A", "nombre total d'issues")}</p>
<p>Cette formule ne marche <strong>que</strong> dans ce cas. Un dé équilibré, des boules indiscernables au toucher, une carte tirée au hasard : ces expressions signalent l'équiprobabilité. Une punaise qu'on lance peut tomber sur la pointe ou sur le côté, mais pas avec la même probabilité.</p>

<h2>3. L'événement contraire</h2>
<p>Le contraire de A, noté Ā, se réalise quand A ne se réalise pas.</p>
<p class="exemple">P(Ā) = 1 − P(A)</p>
<p>Pense-y dès que tu lis <strong>« au moins un »</strong>. Son contraire est « aucun », souvent bien plus simple à calculer.</p>

<h2>4. Réunir deux événements</h2>
<p>Si A et B sont <strong>incompatibles</strong>, la probabilité que l'un ou l'autre se réalise est P(A) + P(B).</p>
<p>S'ils peuvent se produire ensemble, n'additionne pas : tu compterais deux fois les issues communes. Compte alors directement les issues favorables.</p>
<p class="exemple">Avec un dé, « pair ou supérieur à 4 » correspond à 2, 4, 5, 6 : probabilité ${frac("4", "6")} = ${frac("2", "3")}, et non ${frac("3", "6")} + ${frac("2", "6")}.</p>

<h2>5. Deux épreuves à la suite</h2>
<h3>Avec un tableau</h3>
<p>Il convient bien à deux dés : 6 lignes, 6 colonnes, donc 36 issues équiprobables. La somme 7 apparaît 6 fois (1+6, 2+5, 3+4, 4+3, 5+2, 6+1) : sa probabilité est ${frac("6", "36")} = ${frac("1", "6")}.</p>
<h3>Avec un arbre</h3>
<ul>
  <li>Chaque branche porte une probabilité.</li>
  <li>La somme des branches qui partent d'un même point vaut 1.</li>
  <li>Le long d'un chemin, on <strong>multiplie</strong>.</li>
  <li>Entre plusieurs chemins, on <strong>additionne</strong>.</li>
</ul>
<h3>Avec ou sans remise</h3>
<p>Si on remet la boule, les probabilités du second tirage ne changent pas. Sinon, il y a une boule de moins : le numérateur peut changer et le dénominateur diminue de 1.</p>
<div class="modele">
  <p><strong>Énoncé :</strong> une urne contient 3 boules rouges et 2 bleues, indiscernables au toucher. On en tire deux, sans remise. Quelle est la probabilité d'obtenir deux rouges ?</p>
  <p><strong>Réponse :</strong> Les boules sont indiscernables au toucher : il y a équiprobabilité.<br>
  Premier tirage : la probabilité d'obtenir une rouge est ${frac("3", "5")}.<br>
  Il reste alors 4 boules, dont 2 rouges : la probabilité d'en obtenir une seconde est ${frac("2", "4")}.<br>
  La probabilité cherchée est ${frac("3", "5")} × ${frac("2", "4")} = ${frac("6", "20")} = ${frac("3", "10")}.</p>
</div>

<h2>6. Fréquence et probabilité</h2>
<p>La <strong>fréquence</strong> est ce qu'on observe : ${frac("nombre de fois où l'événement est arrivé", "nombre d'essais")}. La <strong>probabilité</strong> est ce qu'on calcule avec un modèle.</p>
<p>Plus on répète l'expérience, plus la fréquence se rapproche, en général, de la probabilité. Sur 10 lancers de pièce, on peut obtenir 7 fois pile. Sur 10 000 lancers, la fréquence de pile sera très proche de 0,5.</p>

<h2>7. Les pièges du concours</h2>
<ul>
  <li><strong>Croire que le hasard a une mémoire.</strong> Après cinq « pile », la probabilité d'obtenir « face » est toujours ${frac("1", "2")}.</li>
  <li><strong>Oublier des issues.</strong> Avec deux pièces, (pile, face) et (face, pile) sont deux issues différentes : il y en a 4, pas 3.</li>
  <li><strong>Utiliser la formule sans équiprobabilité.</strong> Les sommes de deux dés vont de 2 à 12, soit 11 valeurs, mais la probabilité d'obtenir 7 n'est pas ${frac("1", "11")}.</li>
  <li><strong>Donner une probabilité supérieure à 1.</strong> C'est toujours une erreur.</li>
</ul>

<h2>À retenir</h2>
<ul>
  <li>Équiprobabilité d'abord, formule ensuite.</li>
  <li>« Au moins un » : je passe par le contraire.</li>
  <li>Arbre : je multiplie le long d'un chemin, j'additionne entre les chemins.</li>
  <li>Je donne une fraction simplifiée.</li>
</ul>`,

  quiz: [
    {
      q: "Une urne contient 3 boules rouges, 5 bleues et 2 vertes, indiscernables au toucher. Quelle est la probabilité de tirer une rouge ?",
      reponses: ["3/10", "0,3", "0.3", "30 %", "30%"],
      regle: "Il y a équiprobabilité : 3 issues favorables sur 3 + 5 + 2 = 10, donc 3/10.",
      detail: `<p>« Indiscernables au toucher » est la phrase clé : chaque boule a la même chance d'être tirée, donc la formule s'applique.</p><p>Le piège est de mettre 7 au dénominateur (les boules qui ne sont pas rouges). ${frac("3", "7")} compare les rouges aux autres, ce n'est pas une probabilité : il faut le total, 10.</p><p>Dans ta rédaction, justifie toujours par : « les boules sont indiscernables au toucher, donc il y a équiprobabilité ».</p>`,
    },
    {
      q: "La probabilité qu'il pleuve demain est 0,35. Quelle est la probabilité qu'il ne pleuve pas ?",
      reponses: ["0,65", "0.65", "65 %", "65%", "13/20", "65/100"],
      regle: "« Ne pas pleuvoir » est l'événement contraire : 1 − 0,35 = 0,65.",
      detail: `<p>Un événement et son contraire couvrent tous les cas possibles : leurs probabilités totalisent 1.</p><p>1 − 0,35 = 0,65, soit 65 %.</p><p>Cette formule sert surtout quand l'événement demandé est compliqué à compter : on calcule le contraire, puis on soustrait de 1.</p>`,
    },
    {
      q: "On lance un dé équilibré. Quelle est la probabilité d'obtenir un nombre supérieur ou égal à 5 ? Donne une fraction.",
      reponses: ["1/3", "2/6"],
      regle: "Les issues favorables sont 5 et 6 : 2/6 = 1/3.",
      detail: `<p>« Supérieur ou égal à 5 » inclut 5 : les issues favorables sont 5 et 6. « Strictement supérieur à 5 » ne garderait que 6, et la probabilité serait ${frac("1", "6")}.</p><p>${frac("2", "6")} = ${frac("1", "3")} : simplifie toujours ta fraction.</p><p>Ne remplace pas par 0,33 : c'est un arrondi, la valeur exacte est ${frac("1", "3")}.</p>`,
    },
    {
      q: "On lance deux pièces équilibrées. Quelle est la probabilité d'obtenir <strong>au moins une</strong> fois pile ?",
      choix: ["3/4", "1/2", "2/3", "1/4"],
      regle: "Le contraire est « aucun pile », soit deux faces : probabilité 1/4. Donc 1 − 1/4 = 3/4.",
      detail: `<p>Les quatre issues équiprobables sont : PP, PF, FP, FF. Trois contiennent au moins un pile : ${frac("3", "4")}.</p><p>${frac("2", "3")} vient d'une erreur célèbre, commise par le mathématicien D'Alembert : compter PF et FP comme une seule issue. Or ce sont deux résultats différents, comme avec une pièce rouge et une pièce bleue.</p><p>Avec le contraire : 1 − P(FF) = 1 − ${frac("1", "4")}.</p>`,
    },
    {
      q: "On lance deux dés équilibrés à six faces. Quelle est la probabilité que la somme soit égale à 7 ?",
      choix: ["1/6", "1/11", "7/36", "1/12"],
      regle: "Il y a 36 issues équiprobables, dont 6 donnent la somme 7 : 6/36 = 1/6.",
      detail: `<p>Liste les cas favorables : (1 ; 6), (2 ; 5), (3 ; 4), (4 ; 3), (5 ; 2), (6 ; 1). Il y en a 6 sur 6 × 6 = 36.</p><p>${frac("1", "11")} suppose que les 11 sommes possibles (de 2 à 12) ont la même probabilité. C'est faux : 2 ne s'obtient que d'une façon, (1 ; 1), alors que 7 s'obtient de six façons.</p><p>Ce sont les couples de dés qui sont équiprobables, pas les sommes.</p>`,
    },
    {
      q: "Une urne contient 3 boules rouges et 2 bleues. On en tire deux <strong>sans remise</strong>. Quelle est la probabilité d'obtenir deux rouges ?",
      choix: ["3/10", "9/25", "6/5", "1/2"],
      regle: "3/5 au premier tirage, puis 2/4 au second : 3/5 × 2/4 = 6/20 = 3/10.",
      detail: `<p>« Sans remise » change le second tirage : il ne reste que 4 boules, dont 2 rouges.</p><p>${frac("9", "25")} est la réponse <strong>avec</strong> remise : ${frac("3", "5")} × ${frac("3", "5")}. Relis toujours cette condition dans l'énoncé.</p><p>${frac("6", "5")} est plus grand que 1 : c'est forcément faux. On multiplie le long d'un chemin, et le résultat doit diminuer à chaque étape.</p>`,
    },
    {
      q: "Que signifie « A et B sont incompatibles » ?",
      choix: ["Ils ne peuvent pas se réaliser en même temps", "L'un est le contraire de l'autre", "Ils ont la même probabilité", "Aucun des deux ne peut se réaliser"],
      regle: "Deux événements incompatibles n'ont aucune issue commune. Ils ne sont pas forcément contraires.",
      detail: `<p>Avec un dé : « obtenir 1 » et « obtenir 6 » sont incompatibles. Mais ils ne sont pas contraires, car on peut aussi obtenir 2, 3, 4 ou 5.</p><p>Deux événements contraires, comme « pair » et « impair », sont toujours incompatibles <strong>et</strong> couvrent tous les cas.</p><p>Retiens : contraires → incompatibles, mais pas l'inverse.</p>`,
    },
    {
      q: "A et B sont incompatibles, P(A) = 0,3 et P(B) = 0,25. Quelle est la probabilité que A <strong>ou</strong> B se réalise ?",
      reponses: ["0,55", "0.55", "55 %", "55%", "11/20", "55/100"],
      regle: "Les événements sont incompatibles, donc on additionne : 0,3 + 0,25 = 0,55.",
      detail: `<p>On peut additionner parce qu'aucune issue n'est commune : rien n'est compté deux fois.</p><p>Si les événements étaient compatibles, il faudrait retirer les issues communes. Par exemple, dans un jeu de 32 cartes, « roi ou cœur » : 4 rois + 8 cœurs − 1 roi de cœur = 11 cartes, donc ${frac("11", "32")}.</p><p>Attention aussi à la virgule : 0,3 = 0,30, donc la somme est 0,55 et non 0,28.</p>`,
    },
    {
      q: "Une pièce équilibrée est tombée cinq fois de suite sur pile. Quelle est la probabilité d'obtenir pile au lancer suivant ?",
      choix: ["1/2", "Moins de 1/2", "Plus de 1/2", "1/64"],
      regle: "Les lancers sont indépendants : la pièce n'a pas de mémoire. La probabilité reste 1/2.",
      detail: `<p>Les lancers passés ne modifient pas la pièce : au sixième lancer, il y a toujours deux issues équiprobables.</p><p>${frac("1", "64")} répond à une autre question : la probabilité, <strong>avant de commencer</strong>, d'obtenir six fois pile de suite, soit ${frac("1", "2")} multiplié six fois par lui-même. Une fois les cinq premiers résultats connus, il ne reste qu'un lancer.</p><p>Cette fausse intuition s'appelle « l'erreur du joueur ».</p>`,
    },
    {
      q: "Lequel de ces nombres ne peut <strong>pas</strong> être une probabilité ?",
      choix: ["8/5", "0", "0,001", "99 %"],
      regle: "Une probabilité est comprise entre 0 et 1. Or 8/5 = 1,6.",
      detail: `<p>Le nombre d'issues favorables ne peut pas dépasser le nombre total d'issues : la fraction est toujours inférieure ou égale à 1.</p><p>0 est possible : c'est la probabilité d'un événement impossible. 0,001 est possible : l'événement est rare. 99 % = 0,99 : l'événement est presque certain.</p><p>Utilise ce critère pour relire chaque résultat.</p>`,
    },
    {
      q: "On lance 1 000 fois un dé équilibré et on obtient 180 fois le 6. Quelle affirmation est juste ?",
      choix: [
        "La fréquence du 6 est 0,18 et sa probabilité reste 1/6",
        "La probabilité du 6 est devenue 0,18",
        "Le dé est forcément truqué",
        "La fréquence du 6 est 1/6",
      ],
      regle: "La fréquence est observée : 180/1 000 = 0,18. La probabilité vient du modèle : 1/6 ≈ 0,167.",
      detail: `<p>L'énoncé dit que le dé est équilibré : la probabilité du 6 est donc ${frac("1", "6")}, quel que soit ce qu'on observe.</p><p>La fréquence varie d'une série de lancers à l'autre. Ici, 0,18 est proche de 0,167 : un tel écart n'a rien d'anormal.</p><p>En multipliant les lancers, la fréquence se stabilise en général autour de la probabilité.</p>`,
    },
    {
      q: "Dans quelle situation ne peut-on <strong>pas</strong> supposer l'équiprobabilité ?",
      choix: ["On lance une punaise : pointe en l'air ou sur le côté", "On lance un dé équilibré", "On tire une carte au hasard dans un jeu bien mélangé", "On tire une boule parmi des boules indiscernables au toucher"],
      regle: "La punaise n'est pas symétrique : ses deux positions n'ont aucune raison d'avoir la même probabilité.",
      detail: `<p>Avoir deux issues ne signifie pas une chance sur deux. Il faut une raison de penser que les issues sont équivalentes : une symétrie (dé, pièce) ou un tirage au hasard entre objets identiques.</p><p>Pour la punaise, on ne peut qu'<strong>estimer</strong> la probabilité : on la lance un grand nombre de fois et on observe la fréquence.</p>`,
    },
  ],
});

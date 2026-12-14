// UN THÈME = une fiche de cours + un quiz.
// « regle » s'affiche dans la correction, « detail » avec le bouton Expliquer.
// Dans le quiz : « choix » = QCM, la BONNE réponse toujours en premier (l'app mélange l'ordre).
//                « reponses » = réponse écrite, avec la liste de ce qui est accepté.
THEMES.push({
  id: "determinant-pronom",
  matiere: "Français",
  titre: "Déterminant ou pronom",

  fiche: `
<p>Dans « Je <strong>la</strong> regarde fermer <strong>la</strong> porte », le même mot « la » apparaît deux fois, mais pas avec la même classe grammaticale. Au concours, on te demandera d'identifier ce genre de mots et de justifier. Cette fiche te donne un test fiable, puis tous les types à connaître.</p>

<h2>1. La différence en une idée</h2>
<p>Un <strong>déterminant</strong> introduit un nom. Il fait partie du groupe nominal (GN), se place avant le nom et s'accorde avec lui en genre et en nombre.</p>
<p class="exemple"><strong>ce</strong> livre, <strong>mes</strong> excellents élèves, <strong>plusieurs</strong> jours</p>
<p>Un <strong>pronom</strong> équivaut, dans la phrase, à un groupe nominal entier. Il n'introduit aucun nom : il occupe seul la place du GN, et il a donc une fonction (sujet, COD, COI…).</p>
<p class="exemple">Les élèves écoutent la maîtresse. → <strong>Ils</strong> <strong>l'</strong>écoutent.</p>
<p>On dit souvent que le pronom « remplace un nom ». C'est trop simple, pour deux raisons :</p>
<ul>
  <li>il équivaut à tout un GN, pas au nom seul : « le petit chat noir dort » → « <strong>il</strong> dort » ;</li>
  <li>certains pronoms ne remplacent rien : « je » désigne celui qui parle, « personne » et « rien » n'ont pas d'antécédent.</li>
</ul>

<h2>2. La méthode : deux questions</h2>
<ol>
  <li><strong>Le mot introduit-il un nom ?</strong> Cherche le nom avec lequel il forme un groupe, même si un adjectif les sépare. Si tu le trouves, c'est un déterminant.</li>
  <li><strong>Sinon, puis-je mettre un GN complet à sa place ?</strong> Si oui, c'est un pronom. Il faut parfois déplacer le groupe : « je <strong>leur</strong> parle » → « je parle <strong>à mes élèves</strong> ».</li>
</ol>
<p>Applique-la à notre phrase de départ :</p>
<ul>
  <li>« Je <strong>la</strong> regarde » : « regarde » est un verbe, pas un nom. On peut dire « je regarde <strong>Léa</strong> ». C'est un <strong>pronom</strong> personnel, COD de « regarde ».</li>
  <li>« <strong>la</strong> porte » : « la » introduit le nom « porte ». C'est un <strong>déterminant</strong>, plus précisément un article défini.</li>
</ul>

<h2>3. Les déterminants</h2>
<div class="tableau"><table>
  <tr><th>Type</th><th>Formes</th><th>Exemple</th></tr>
  <tr><td>Article défini</td><td>le, la, l', les ; contracté : au, aux, du, des</td><td>Elle va <strong>au</strong> travail.</td></tr>
  <tr><td>Article indéfini</td><td>un, une, des</td><td><strong>Des</strong> élèves chantent.</td></tr>
  <tr><td>Article partitif</td><td>du, de la, de l'</td><td>Il mange <strong>du</strong> pain.</td></tr>
  <tr><td>Possessif</td><td>mon, ton, son, notre, votre, leur…</td><td><strong>leur</strong> classe</td></tr>
  <tr><td>Démonstratif</td><td>ce, cet, cette, ces</td><td><strong>cet</strong> exercice</td></tr>
  <tr><td>Indéfini</td><td>aucun, quelques, plusieurs, certains, chaque, tout…</td><td><strong>chaque</strong> jour</td></tr>
  <tr><td>Numéral</td><td>deux, trois, cent…</td><td><strong>trois</strong> cahiers</td></tr>
  <tr><td>Interrogatif</td><td>quel, quelle, combien de…</td><td><strong>Quelle</strong> heure est-il ?</td></tr>
  <tr><td>Exclamatif</td><td>quel, quelle, que de…</td><td><strong>Quel</strong> désordre !</td></tr>
</table></div>
<p>Il existe aussi un déterminant relatif (« lequel », « auquel cas »), réservé à la langue juridique ou littéraire.</p>
<p>Deux déterminants peuvent se combiner devant un même nom : « <strong>les quelques</strong> livres », « <strong>un autre</strong> voisin ».</p>

<h2>4. Les pronoms</h2>
<div class="tableau"><table>
  <tr><th>Type</th><th>Formes</th><th>Exemple</th></tr>
  <tr><td>Personnel</td><td>je, tu, il, me, te, se, le, la, les, lui, leur, eux…</td><td>Je <strong>leur</strong> parle.</td></tr>
  <tr><td>Adverbial</td><td>en, y (parfois rangés parmi les personnels)</td><td>J'<strong>y</strong> pense.</td></tr>
  <tr><td>Possessif</td><td>le mien, la tienne, les siens, le nôtre, les leurs…</td><td>Prends <strong>le mien</strong>.</td></tr>
  <tr><td>Démonstratif</td><td>ce, c', ceci, cela, ça, celui, celle, ceux(-ci/-là)</td><td><strong>Celui-ci</strong> est neuf.</td></tr>
  <tr><td>Indéfini</td><td>on, rien, personne, chacun, certains, plusieurs, tout…</td><td><strong>Certains</strong> dorment.</td></tr>
  <tr><td>Interrogatif</td><td>qui, que, quoi, lequel…</td><td><strong>Que</strong> fais-tu ?</td></tr>
  <tr><td>Relatif</td><td>qui, que, quoi, dont, où, lequel…</td><td>L'élève <strong>qui</strong> lit.</td></tr>
</table></div>
<p>Dans « le mien », on n'analyse pas « le » séparément : « le mien » forme un seul pronom possessif.</p>

<h2>5. Les mots qui changent de classe</h2>
<h3>« le, la, l', les »</h3>
<p>Devant un nom, ce sont des articles définis. Près d'un verbe, ce sont des pronoms personnels COD.</p>
<p class="exemple"><strong>Les</strong> copies (déterminant), je <strong>les</strong> corrige (pronom).</p>

<h3>« leur »</h3>
<ul>
  <li><strong>Pronom personnel</strong> : pluriel de « lui », placé près du verbe, <strong>toujours invariable</strong>. « Je <strong>leur</strong> explique la règle. »</li>
  <li><strong>Déterminant possessif</strong> : devant un nom, il prend un « s » au pluriel. « Ils rangent <strong>leurs</strong> cahiers. »</li>
  <li><strong>Pronom possessif</strong> : avec l'article. « Nos élèves et <strong>les leurs</strong>. »</li>
</ul>
<p>Le test : si tu peux dire « lui » à la place, c'est le pronom personnel, sans « s ».</p>

<h3>« ce »</h3>
<p class="exemple"><strong>Ce</strong> texte est long (déterminant démonstratif). <strong>Ce</strong> que tu dis est juste, <strong>c'</strong>est vrai (pronoms démonstratifs).</p>

<h3>« certains, plusieurs, aucun, tout »</h3>
<p class="exemple"><strong>Certains</strong> élèves lisent (déterminant indéfini). <strong>Certains</strong> lisent (pronom indéfini, sujet).</p>
<p>« Tout » peut aussi être un adverbe, devant un adjectif : « il est <strong>tout</strong> content » (= tout à fait).</p>

<h3>« notre » et « nôtre »</h3>
<p>Sans accent, c'est le déterminant : « <strong>notre</strong> école ». Avec l'accent et un article, c'est le pronom : « cette école est <strong>la nôtre</strong> ». Même chose pour « votre » et « le vôtre ».</p>

<h2>6. Les pièges du concours</h2>
<ul>
  <li><strong>« du » et « des » ont plusieurs analyses.</strong> Pour trancher, remplace-les par « ce » ou « ces » et regarde si « de » reste.
    <ul>
      <li>« Il revient <strong>du</strong> marché » → « il revient <strong>de ce</strong> marché » : « de » reste, c'est un article défini contracté (de + le).</li>
      <li>« La fin <strong>des</strong> cours » → « la fin <strong>de ces</strong> cours » : « de » reste, article défini contracté (de + les).</li>
      <li>« Il mange <strong>du</strong> pain » → « il mange <strong>ce</strong> pain » : « de » disparaît, c'est un article partitif (une certaine quantité).</li>
      <li>« Il lit <strong>des</strong> romans » → « il lit <strong>ces</strong> romans » : « de » disparaît, c'est un article indéfini (pluriel de « un »).</li>
    </ul></li>
  <li><strong>« deuxième » n'est pas un déterminant.</strong> « Deux » est un déterminant numéral, mais « deuxième » est un adjectif : « <strong>le</strong> deuxième jour » a déjà son déterminant, « le ».</li>
  <li><strong>« en » n'est pas toujours un pronom.</strong> « J'<strong>en</strong> parle » (= de cela) : pronom. « <strong>En</strong> France », « <strong>en</strong> chantant » : préposition.</li>
  <li><strong>« adjectif possessif » est une appellation ancienne.</strong> Écris « déterminant possessif », « déterminant démonstratif », etc.</li>
  <li><strong>Classe et fonction sont deux réponses différentes.</strong> La classe (ou nature) dit ce qu'est le mot : pronom indéfini. La fonction dit son rôle dans la phrase : sujet. Lis bien la consigne.</li>
</ul>

<h2>7. Comment rédiger ta réponse</h2>
<p>Donne toujours la classe précise, puis une justification courte. Ajoute la fonction si elle est demandée.</p>
<div class="modele">
  <p><strong>Consigne :</strong> donnez la classe grammaticale des mots soulignés : « Elle <u>leur</u> rend <u>leurs</u> copies. »</p>
  <p><strong>Réponse :</strong> Le premier « leur » est un pronom personnel de 3<sup>e</sup> personne du pluriel : il équivaut à un groupe comme « aux élèves » et complète le verbe « rend » (COI). « Leurs » est un déterminant possessif : il introduit le nom « copies », avec lequel il s'accorde au pluriel.</p>
</div>

<h2>À retenir</h2>
<ul>
  <li>Déterminant : il introduit un nom et s'accorde avec lui.</li>
  <li>Pronom : il équivaut à un GN et il a une fonction.</li>
  <li>« leur » devant ou après un verbe = « lui » au pluriel = jamais de « s ».</li>
  <li>Réponse complète : classe + type précis + justification.</li>
</ul>
<p class="discret">Source pour la terminologie : La grammaire du français. Terminologie grammaticale, ministère de l'Éducation nationale.</p>`,

  quiz: [
    {
      q: "« Elle <u>leur</u> raconte une histoire. » Quelle est la classe du mot souligné ?",
      choix: ["Pronom personnel", "Déterminant possessif", "Pronom possessif", "Article défini"],
      regle: "« Leur » se trouve devant un verbe et équivaut à un groupe comme « aux enfants ». C'est le pluriel de « lui » : pronom personnel, ici COI de « raconte », toujours invariable.",
      detail: `<p>Fais le test en deux temps. « Leur » introduit-il un nom ? Le mot qui suit est « raconte », un verbe : non. Peut-on mettre un groupe à sa place ? Oui : « elle raconte une histoire <strong>aux enfants</strong> ».</p><p>Le groupe remplacé commence par « à » : on raconte quelque chose <strong>à</strong> quelqu'un. C'est pour cela que « leur » est COI. Au singulier, on dirait « elle <strong>lui</strong> raconte ».</p><p>Compare avec « elle raconte <strong>leur</strong> histoire » : cette fois « leur » introduit le nom « histoire », c'est un déterminant possessif.</p>`,
    },
    {
      q: "« <u>Leurs</u> élèves sont attentifs. » Quelle est la classe du mot souligné ?",
      choix: ["Déterminant possessif", "Pronom personnel", "Pronom possessif", "Déterminant démonstratif"],
      regle: "« Leurs » introduit le nom « élèves » et s'accorde avec lui au pluriel : c'est un déterminant possessif.",
      detail: `<p>Le mot qui suit est « élèves », un nom : « leurs » l'introduit, donc c'est un déterminant. Il dit aussi à qui se rapportent les élèves (à eux, à elles) : il est possessif.</p><p>Au singulier, on aurait « <strong>leur</strong> élève est attentif ». Le « s » marque donc le pluriel du nom « élèves », pas le nombre de personnes à qui ils se rapportent.</p><p>Le pronom possessif, lui, s'emploie sans nom et avec un article : « <strong>les leurs</strong> sont attentifs ».</p>`,
    },
    {
      q: "« Je <u>la</u> vois traverser la rue. » Quelle est la classe du mot souligné ?",
      choix: ["Pronom personnel", "Article défini", "Déterminant démonstratif", "Pronom démonstratif"],
      regle: "« La » est placé devant le verbe « vois » et n'introduit aucun nom. On peut dire « je vois Léa » : c'est un pronom personnel. Le second « la », devant « rue », est un article défini.",
      detail: `<p>L'erreur vient de l'habitude : « la » est le plus souvent un article. Mais un article introduit toujours un nom, et ici il est suivi du verbe « vois ».</p><p>Rétablis le groupe : « je vois <strong>la fillette</strong> traverser la rue ». « La » équivaut à tout ce groupe. On voit quelqu'un, sans préposition : sa fonction est COD.</p><p>Change le genre pour vérifier : « je <strong>le</strong> vois ». Le pronom change avec la personne désignée, pas avec un nom qui suivrait.</p>`,
    },
    {
      q: "Les élèves sont prêts : je ___ explique la consigne. Complète avec « leur » ou « leurs ».",
      reponses: ["leur"],
      regle: "Devant un verbe, « leur » est le pronom personnel, pluriel de « lui » (je lui explique → je leur explique). Il ne prend jamais de « s ».",
      detail: `<p>Il y a plusieurs élèves, d'où la tentation de mettre un « s ». Mais « leur » contient déjà l'idée de pluriel : c'est le pluriel de « lui ».</p><p>Comme pronom personnel, il n'a qu'une seule forme : « je leur explique », « je leur ai parlé », « dis-leur ».</p><p>Le « s » n'apparaît que devant un nom pluriel (« leurs cahiers ») ou dans « les leurs ».</p>`,
    },
    {
      q: "« <u>Certains</u> préfèrent travailler le matin. » Quelle est la classe du mot souligné ?",
      choix: ["Pronom indéfini", "Déterminant indéfini", "Adjectif qualificatif", "Pronom démonstratif"],
      regle: "« Certains » n'introduit aucun nom : il est à lui seul le sujet de « préfèrent ». C'est un pronom indéfini. Dans « certains élèves préfèrent… », ce serait un déterminant indéfini.",
      detail: `<p>« Certains » peut être déterminant ou pronom : seul le contexte décide. Ici, aucun nom ne le suit, et « préfèrent » a besoin d'un sujet : c'est « certains ».</p><p>Le test du GN fonctionne : « <strong>Les lève-tôt</strong> préfèrent travailler le matin ».</p><p>On l'appelle « indéfini » parce qu'il désigne des personnes sans les identifier et donne une quantité vague. Même double emploi pour « plusieurs », « aucun » et « tout ».</p>`,
    },
    {
      q: "Dans « <u>Personne</u> n'est venu », quelle est la <strong>fonction</strong> du mot souligné ?",
      choix: ["Sujet du verbe", "Pronom indéfini", "COD du verbe", "Attribut du sujet"],
      regle: "La fonction est le rôle dans la phrase : « personne » est sujet de « est venu ». « Pronom indéfini » est sa classe grammaticale, pas sa fonction.",
      detail: `<p>Deux questions différentes se cachent derrière chaque mot :</p><ul><li>la <strong>classe</strong> : qu'est-ce que c'est ? Un pronom indéfini ;</li><li>la <strong>fonction</strong> : quel rôle joue-t-il dans cette phrase ? Sujet. La réponse change d'une phrase à l'autre.</li></ul><p>Preuve : dans « je ne vois personne », « personne » est toujours un pronom indéfini, mais il devient COD.</p>`,
    },
    {
      q: "« Il mange <u>du</u> pain. » Quelle est la classe précise du mot souligné ?",
      choix: ["Article partitif", "Article défini contracté", "Article indéfini", "Préposition"],
      regle: "« Du » indique une certaine quantité d'une matière qu'on ne compte pas : c'est un article partitif. Test : « il mange ce pain », « de » disparaît. Dans « il revient du marché » (→ de ce marché), ce serait un article défini contracté.",
      detail: `<p>« Du » cache deux mots différents. Remplace-le par « ce » :</p><ul><li>« il mange <strong>ce</strong> pain » : il ne reste pas de « de ». C'est l'article partitif, qui prélève une quantité dans une matière qu'on ne compte pas ;</li><li>« il revient <strong>de ce</strong> marché » : le « de » reste, car c'est la préposition demandée par « revenir ». « Du » = « de + le », article défini contracté.</li></ul><p>Autre indice : à la forme négative, le partitif devient « de » (« il ne mange pas <strong>de</strong> pain »), alors que le contracté ne bouge pas (« il ne revient pas <strong>du</strong> marché »).</p>`,
    },
    {
      q: "« <u>Ce</u> que tu proposes me convient. » Quelle est la classe du mot souligné ?",
      choix: ["Pronom démonstratif", "Déterminant démonstratif", "Pronom relatif", "Pronom personnel"],
      regle: "« Ce » n'introduit pas de nom : il équivaut à « la chose » et sert d'antécédent au pronom relatif « que ». C'est un pronom démonstratif. Dans « ce projet », ce serait un déterminant.",
      detail: `<p>Le déterminant « ce » introduit un nom : « ce projet ». Ici, il est suivi de « que », qui ouvre une proposition relative : « que tu proposes ».</p><p>Dans « ce que tu proposes », les deux mots ont chacun leur rôle : « ce » est le pronom démonstratif, et « que » est le pronom relatif, COD de « proposes ».</p><p>Tu peux remplacer « ce » par « la chose » : « <strong>la chose</strong> que tu proposes me convient ». Il équivaut donc bien à un GN.</p>`,
    },
    {
      q: "Remplace « mon cartable » par un pronom possessif : « Voici ton cartable et voici mon cartable. » → « Voici ton cartable et voici ___. »",
      reponses: ["le mien"],
      regle: "Le pronom possessif s'écrit avec l'article : « le mien ». Les deux mots forment un seul pronom, qui équivaut au GN « mon cartable ».",
      detail: `<p>Dans « mon cartable », « mon » est un déterminant : il a besoin du nom. Le pronom possessif, lui, évite de répéter ce nom, et il s'écrit avec un article : « <strong>le</strong> mien ».</p><p>Il change selon deux choses : l'objet (le mien, la mienne, les miens) et la personne (le mien, le tien, le sien).</p><p>À l'analyse, ne sépare pas « le » et « mien » : c'est un seul pronom.</p>`,
    },
    {
      q: "Votre classe est calme, la ___ est bruyante. Complète avec la 1<sup>re</sup> personne du pluriel.",
      reponses: ["nôtre"],
      regle: "« La nôtre » est un pronom possessif : il prend un accent circonflexe. « Notre », sans accent, est le déterminant (notre classe).",
      detail: `<p>Regarde s'il y a un nom juste après :</p><ul><li>« <strong>notre</strong> classe » : un nom suit, c'est le déterminant, sans accent ;</li><li>« la <strong>nôtre</strong> » : un article devant, pas de nom après, c'est le pronom, avec accent.</li></ul><p>Au pluriel, le déterminant change de forme (« <strong>nos</strong> classes »), alors que le pronom prend un « s » : « les <strong>nôtres</strong> ». Le même raisonnement vaut pour « votre » et « le vôtre ».</p>`,
    },
    {
      q: "« J'ai corrigé <u>trois</u> copies. » Quelle est la classe du mot souligné ?",
      choix: ["Déterminant numéral", "Adjectif qualificatif", "Pronom indéfini", "Déterminant indéfini"],
      regle: "« Trois » introduit le nom « copies » et donne un nombre précis : c'est un déterminant numéral. « Troisième » serait un adjectif (la troisième copie).",
      detail: `<p>« Trois » répond aux critères du déterminant : il introduit le nom « copies », et on peut le remplacer par un autre déterminant (« <strong>des</strong> copies », « <strong>ces</strong> copies »). Il donne un nombre précis, donc il est numéral.</p><p>« Plusieurs copies » donnerait une quantité vague : déterminant indéfini.</p><p>Attention à « la troisième copie » : le déterminant est « la », et « troisième » est un adjectif.</p>`,
    },
    {
      q: "« Elle revient de Rome et elle <u>en</u> parle souvent. » Quelle est la classe du mot souligné ?",
      choix: ["Pronom adverbial", "Préposition", "Déterminant indéfini", "Adverbe"],
      regle: "« En » équivaut à « de Rome » : c'est un pronom, dit adverbial (on accepte aussi « pronom personnel »). Dans « en Italie » ou « en parlant », « en » est une préposition.",
      detail: `<p>Remonte au groupe complet : « elle parle souvent <strong>de Rome</strong> ». « En » équivaut au groupe entier, avec sa préposition « de » : c'est ce qui caractérise un pronom adverbial. « Y » fonctionne de la même façon avec « à » : « elle <strong>y</strong> va » = « elle va à Rome ».</p><p>La préposition « en », au contraire, n'équivaut à aucun groupe : elle introduit un mot. « <strong>En</strong> Italie », « <strong>en</strong> marbre », « <strong>en</strong> parlant ».</p>`,
    },
  ],
});

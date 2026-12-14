// Erreurs relevées avant la création de l'app. Même format qu'une question de quiz, avec en plus :
//   theme   : le thème concerné
//   reponse : ce que tu avais répondu ("" si ce n'est pas noté)
const ERREURS_DEPART = [
  {
    theme: "subordonnees", reponse: "ait fini",
    q: "Après qu'il ___ ses devoirs, il sort jouer. (finir)",
    choix: ["a fini", "ait fini", "finisse"],
    regle: "« Après que » est suivi de l'<strong>indicatif</strong> : l'action a déjà eu lieu, elle est présentée comme réelle. De même : « après qu'ils sont partis », et non « soient partis ». C'est « avant que » qui demande le subjonctif.",
    detail: `<p>Le mode dépend de la façon dont l'action est présentée. Avec « après que », elle a <strong>déjà eu lieu</strong> quand la seconde commence : elle est réelle, donc à l'indicatif.</p><p>Avec « avant que », elle n'a <strong>pas encore eu lieu</strong> : elle est seulement envisagée, donc au subjonctif (« avant qu'il <strong>ait fini</strong> »). L'erreur vient souvent de là : on copie « avant que ».</p><p>Choisis ensuite un temps composé pour marquer l'antériorité : « après qu'il <strong>a fini</strong>, il sort », « après qu'il <strong>eut fini</strong>, il sortit », « après qu'il <strong>aura fini</strong>, il sortira ».</p>`,
  },
  {
    theme: "subordonnees", reponse: "l'indicatif",
    q: "Je parle lentement afin que chacun ___ suivre. (pouvoir)",
    reponses: ["puisse"],
    regle: "« Afin que » exprime un but, une action seulement visée : il est suivi du <strong>subjonctif</strong>.",
    detail: `<p>Parler lentement a un objectif : que chacun suive. Cet objectif n'est pas encore réalisé au moment où je parle, il est seulement visé. Le subjonctif sert justement à présenter une action envisagée.</p><p>Les conjonctions de but suivent cette règle : « pour que », « afin que », « de peur que », « de crainte que ».</p><p>Pour entendre le mode, remplace par un verbe comme « savoir » : « afin que chacun <strong>sache</strong> », et non « sait ».</p>`,
  },
  {
    theme: "subordonnees", reponse: "l'indicatif",
    q: "Quoiqu'il ___ tard, elle continue à travailler. (être, au présent)",
    reponses: ["soit"],
    regle: "« Quoique » exprime une concession, comme « bien que » : il est suivi du <strong>subjonctif</strong>.",
    detail: `<p>La concession exprime un fait qui n'a pas l'effet attendu : il est tard, on s'attend à ce qu'elle s'arrête, et pourtant elle continue.</p><p>Ce mode surprend, car le fait est réel : il est vraiment tard. C'est une règle de construction à retenir : « quoique », « bien que » et « encore que » sont suivis du subjonctif.</p><p>En revanche, « alors que » et « même si » sont suivis de l'indicatif : « même s'il <strong>est</strong> tard ».</p>`,
  },
  {
    theme: "voix-modes-temps", reponse: "lirai",
    q: "Si j'avais plus de temps, je ___ davantage. (lire)",
    reponses: ["lirais"],
    regle: "« Si » + <strong>imparfait</strong> → <strong>conditionnel présent</strong> dans la principale. On ne met jamais de futur ni de conditionnel après ce « si » de condition.",
    detail: `<p>Apprends les trois systèmes avec « si » :</p><ul><li>si + présent → futur : « si j'<strong>ai</strong> le temps, je <strong>lirai</strong> » ;</li><li>si + imparfait → conditionnel présent : « si j'<strong>avais</strong> le temps, je <strong>lirais</strong> » ;</li><li>si + plus-que-parfait → conditionnel passé : « si j'<strong>avais eu</strong> le temps, j'<strong>aurais lu</strong> ».</li></ul><p>« Lirai » et « lirais » se prononcent presque pareil. Change de personne : « si nous avions le temps, nous <strong>lirions</strong> », et non « lirons ». Tu entends le conditionnel.</p>`,
  },
  {
    theme: "voix-modes-temps", reponse: "",
    q: "Dès que vous ___ votre copie, vous pourrez sortir. (finir)",
    reponses: ["aurez fini"],
    regle: "L'action de finir est achevée avant une autre action future (« pourrez ») : on emploie le <strong>futur antérieur</strong>.",
    detail: `<p>Place les deux actions sur une ligne du temps : d'abord vous finissez, ensuite vous sortez. Les deux sont dans l'avenir, mais la première est <strong>terminée avant</strong> la seconde.</p><p>Le futur antérieur marque cet achèvement. Il se forme avec l'auxiliaire au futur et le participe passé : « vous <strong>aurez fini</strong> », « vous <strong>serez partis</strong> ».</p><p>On le trouve souvent après « dès que », « quand », « lorsque », « aussitôt que », « après que », quand la principale est au futur.</p>`,
  },
  {
    theme: "voix-modes-temps", reponse: "",
    q: "« Il est possible que cette décision <u>soit contestée</u>. » Analyse la forme verbale soulignée.",
    choix: ["Subjonctif présent, voix passive", "Subjonctif passé, voix active", "Indicatif présent, voix passive", "Subjonctif passé, voix passive"],
    regle: "Au passif, c'est l'auxiliaire « être » qui donne le mode et le temps. « Soit » est au subjonctif présent : « soit contestée » est donc un <strong>subjonctif présent passif</strong>. La voix passive existe à tous les modes, pas seulement à l'indicatif.",
    detail: `<p>Procède en deux étapes :</p><ol><li><strong>La voix.</strong> « Contester » se conjugue avec « avoir » à l'actif. S'il est ici avec « être » et que le sujet subit l'action, c'est un passif. À l'actif : « que l'on <strong>conteste</strong> cette décision ».</li><li><strong>Le mode et le temps.</strong> Regarde seulement « être » : « soit » est un subjonctif présent.</li></ol><p>Le piège est de voir deux mots et de répondre « subjonctif passé ». Le subjonctif passé passif serait « ait <strong>été</strong> contestée ».</p>`,
  },
  {
    theme: "voix-modes-temps", reponse: "COD",
    q: "« Ce sac pèse <u>vingt kilos</u>. » Quelle est la fonction du groupe souligné ?",
    choix: ["Complément de mesure", "Complément d'objet direct", "Attribut du sujet", "Sujet"],
    regle: "« Vingt kilos » répond à « combien ? » : c'est un <strong>complément de mesure</strong>, pas un COD. La preuve : on ne peut pas mettre la phrase au passif (« vingt kilos sont pesés par ce sac » est impossible).",
    detail: `<p>Un COD désigne ce sur quoi porte l'action. Ici, le sac ne fait rien à « vingt kilos » : le groupe indique combien il pèse.</p><p>Trois tests le montrent :</p><ul><li>on demande « combien ? » et non « quoi ? » ;</li><li>le passif est impossible ;</li><li>on peut remplacer par un adverbe : « ce sac pèse <strong>lourd</strong> ».</li></ul><p>Dans « le marchand pèse les pommes », en revanche, « les pommes » est bien un COD : « les pommes sont pesées par le marchand ».</p>`,
  },
  {
    theme: "voix-modes-temps", reponse: "",
    q: "« Les enfants marchent <u>en chantant</u>. » Analyse la forme soulignée.",
    choix: ["Gérondif, complément circonstanciel", "Adjectif verbal, épithète", "Participe présent, épithète", "Gérondif, attribut du sujet"],
    regle: "« En » + participe présent = <strong>gérondif</strong>, invariable, complément circonstanciel (ici de simultanéité ou de manière). L'<strong>adjectif verbal</strong>, lui, s'accorde avec le nom : « des enfants chantants », épithète.",
    detail: `<p>Trois formes en « -ant » à distinguer :</p><ul><li><strong>gérondif</strong> : avec « en », invariable, il complète le verbe. « Ils marchent <strong>en chantant</strong> » ;</li><li><strong>participe présent</strong> : sans « en », invariable, il peut avoir un complément. « Des enfants <strong>chantant</strong> une comptine » ;</li><li><strong>adjectif verbal</strong> : il s'accorde avec le nom. « Des enfants <strong>chantants</strong> ».</li></ul><p>Le sujet du gérondif est normalement celui du verbe principal : ce sont les enfants qui marchent et qui chantent. Le gérondif peut exprimer la simultanéité, la manière, le moyen ou la condition.</p>`,
  },
  {
    theme: "subordonnees", reponse: "",
    q: "« Il parle fort <u>afin que tous l'entendent</u>. » Quelle réponse donne la fonction exacte et la bonne locution ?",
    choix: [
      "Complément circonstanciel de but, introduit par « afin que »",
      "Complément circonstanciel de but, introduit par « que »",
      "Proposition subordonnée conjonctive, introduite par « afin que »",
      "Complément circonstanciel de cause, introduit par « afin que »",
    ],
    regle: "Donne la <strong>fonction</strong> (complément circonstanciel de but, de concession…), pas seulement la nature (« proposition subordonnée »). Cite la locution conjonctive <strong>en entier</strong> : « afin que ».",
    detail: `<p>Construis ta réponse en trois morceaux :</p><ol><li>la <strong>nature</strong> : proposition subordonnée conjonctive circonstancielle ;</li><li>le <strong>mot qui l'introduit</strong> : la locution conjonctive « afin que » ;</li><li>la <strong>fonction</strong> : complément circonstanciel de but.</li></ol><p>« But » est la valeur, c'est-à-dire le sens ; « complément circonstanciel » est la fonction. Donne les deux ensemble.</p><p>Vérifie la valeur en reformulant : « il parle fort <strong>dans le but</strong> d'être entendu ».</p>`,
  },
  {
    theme: "lexique", reponse: "",
    q: "Transforme la subordonnée en groupe nominal avec le nom « début » : « avant que la pluie ne commence ».",
    reponses: ["avant le début de la pluie"],
    regle: "La <strong>nominalisation</strong> remplace le verbe par un nom : « commence » → « le début ». La conjonction « avant que » devient la préposition « avant », et le sujet « la pluie » devient complément du nom.",
    detail: `<p>Nominaliser, c'est passer d'une phrase avec un verbe à un groupe nominal. Procède ainsi :</p><ol><li>trouve le nom qui correspond au verbe : « commencer » → « début » ou « commencement » ;</li><li>transforme le sujet en complément du nom : « la pluie commence » → « le début <strong>de la pluie</strong> » ;</li><li>remplace la conjonction par une préposition : « avant que » → « avant ».</li></ol><p>Le « ne » disparaît : c'était un « ne » explétif, sans valeur négative.</p><p>Autres exemples : « dès que le soleil se lève » → « dès le lever du soleil » ; « parce qu'il est parti » → « à cause de son départ ».</p>`,
  },
  {
    theme: "voix-modes-temps", reponse: "",
    q: "« Je doute qu'il <u>vienne</u>. » On te demande le mode et le temps, avec justification. Quelle réponse est complète ?",
    choix: [
      "Subjonctif présent, car la subordonnée dépend de « douter que », verbe de doute",
      "Subjonctif présent",
      "Subjonctif présent, car le verbe est après « que »",
      "Indicatif présent, car l'action est actuelle",
    ],
    regle: "Justifie <strong>toujours</strong> le mode et le temps par la règle. La présence de « que » ne suffit pas : on dit « je sais qu'il vient », à l'indicatif. C'est le sens du verbe (ici le doute) qui demande le subjonctif.",
    detail: `<p>Une réponse complète suit toujours le même modèle : <strong>mode + temps + raison de l'emploi</strong>.</p><p>Pour trouver la raison, cherche de quoi dépend le verbe :</p><ul><li>un verbe de doute, de volonté, de crainte ou de sentiment : subjonctif (« je doute qu'il <strong>vienne</strong> ») ;</li><li>un verbe de certitude ou de déclaration : indicatif (« je sais qu'il <strong>vient</strong> ») ;</li><li>une conjonction : elle impose souvent le mode (« bien que » + subjonctif, « après que » + indicatif).</li></ul><p>Modèle : « <em>Vienne</em> est au subjonctif présent, car la subordonnée complète <em>doute</em>, verbe exprimant le doute. »</p>`,
  },
];

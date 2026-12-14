THEMES.push({
  id: "volumes",
  matiere: "Maths",
  titre: "Volumes et conversions",

  fiche: `
<p>Les formules de volume se ramènent à deux familles, et les conversions à une seule idée. L'essentiel des points perdus vient d'ailleurs : rayon confondu avec le diamètre, unités mélangées, valeur exacte oubliée. On travaille donc aussi la rigueur.</p>

<h2>1. Ce que mesure un volume</h2>
<p>Le <strong>volume</strong> mesure la place occupée par un solide. Un cube de 1 cm d'arête a un volume de 1 cm³. La <strong>contenance</strong> est la quantité de liquide qu'un récipient peut contenir : elle se donne souvent en litres.</p>

<h2>2. Les formules</h2>
<h3>Famille 1 : les solides « droits »</h3>
<p>Même section du bas jusqu'en haut. <strong>Volume = aire de la base × hauteur.</strong></p>
<div class="tableau"><table>
  <tr><th>Solide</th><th>Volume</th></tr>
  <tr><td>Cube d'arête c</td><td>c³</td></tr>
  <tr><td>Pavé droit</td><td>longueur × largeur × hauteur</td></tr>
  <tr><td>Prisme droit</td><td>aire de la base × h</td></tr>
  <tr><td>Cylindre</td><td>π × r² × h</td></tr>
</table></div>
<h3>Famille 2 : les solides « pointus »</h3>
<p><strong>Volume = (aire de la base × hauteur) ÷ 3.</strong> Une pyramide occupe le tiers du prisme de même base et de même hauteur, et un cône le tiers du cylindre.</p>
<div class="tableau"><table>
  <tr><th>Solide</th><th>Volume</th></tr>
  <tr><td>Pyramide</td><td>(aire de la base × h) ÷ 3</td></tr>
  <tr><td>Cône</td><td>(π × r² × h) ÷ 3</td></tr>
</table></div>
<h3>À part : la boule</h3>
<p class="exemple">V = (4 ÷ 3) × π × r³</p>
<p>La <strong>hauteur</strong> est toujours perpendiculaire à la base. Dans un cône ou une pyramide, ne la confonds pas avec la longueur d'un bord incliné. Si tu n'as que ce bord, le théorème de Pythagore te donne la hauteur.</p>

<h2>3. Convertir : une seule idée</h2>
<p>D'une unité de longueur à la suivante, on multiplie ou on divise par 10. Une aire a deux dimensions, un volume en a trois :</p>
<div class="tableau"><table>
  <tr><th>Grandeur</th><th>D'une unité à la suivante</th><th>Exemple</th></tr>
  <tr><td>Longueur</td><td>× 10</td><td>1 m = 10 dm</td></tr>
  <tr><td>Aire</td><td>× 10² = 100</td><td>1 m² = 100 dm²</td></tr>
  <tr><td>Volume</td><td>× 10³ = 1 000</td><td>1 m³ = 1 000 dm³</td></tr>
</table></div>
<p>Pour retrouver une conversion sans tableau, remplace l'unité : 1 m³ = 1 m × 1 m × 1 m = 100 cm × 100 cm × 100 cm = 1 000 000 cm³.</p>
<h3>Volumes et litres</h3>
<ul>
  <li><strong>1 L = 1 dm³</strong> : c'est l'égalité à connaître par cœur ;</li>
  <li>1 mL = 1 cm³ ;</li>
  <li>1 000 L = 1 m³.</li>
</ul>
<p>Les litres suivent l'échelle de 10 : 1 L = 10 dL = 100 cL = 1 000 mL.</p>
<h3>Les durées</h3>
<p>Elles ne sont pas décimales : 1 h = 60 min. Donc 1,25 h = 1 h + 0,25 × 60 min = 1 h 15 min, et non 1 h 25 min.</p>

<h2>4. Agrandir ou réduire</h2>
<p>Si toutes les longueurs d'un solide sont multipliées par un nombre <strong>k</strong> :</p>
<ul>
  <li>les aires sont multipliées par <strong>k²</strong> ;</li>
  <li>les volumes sont multipliés par <strong>k³</strong>.</li>
</ul>
<p class="exemple">Longueurs doublées (k = 2) : aires × 4, volumes × 8.</p>

<h2>5. Valeur exacte et valeur approchée</h2>
<ul>
  <li>La <strong>valeur exacte</strong> garde π et les fractions : V = 90π cm³. On écrit « = ».</li>
  <li>La <strong>valeur approchée</strong> est arrondie : V ≈ 282,7 cm³. On écrit « ≈ ».</li>
</ul>
<p>Donne d'abord la valeur exacte, puis l'arrondi demandé. N'arrondis jamais au milieu du calcul : l'erreur grossirait à chaque étape.</p>

<h2>6. La méthode</h2>
<ol>
  <li>Je nomme le solide et j'écris sa formule avec des lettres.</li>
  <li>Je relève les données. Diamètre donné ? Je calcule le rayon.</li>
  <li>Je mets toutes les longueurs dans la même unité.</li>
  <li>Je remplace dans la formule et je donne la valeur exacte avec son unité.</li>
  <li>J'arrondis et je convertis si on me le demande.</li>
  <li>Je vérifie que l'ordre de grandeur est vraisemblable.</li>
</ol>

<h2>7. Exemple rédigé</h2>
<div class="modele">
  <p><strong>Énoncé :</strong> un moule cylindrique a un diamètre de 20 cm et une hauteur de 5 cm. Calculer sa contenance en litres, arrondie au centième.</p>
  <p><strong>Réponse :</strong> Le moule est un cylindre, donc V = π × r² × h.<br>
  Le rayon mesure 20 ÷ 2 = 10 cm.<br>
  V = π × 10² × 5 = 500π cm³ (valeur exacte).<br>
  V ≈ 1 570,8 cm³.<br>
  Or 1 L = 1 dm³ = 1 000 cm³, donc V ≈ 1,57 L.<br>
  La contenance du moule est d'environ 1,57 L.</p>
</div>

<h2>8. Les pièges du concours</h2>
<ul>
  <li><strong>Diamètre au lieu du rayon.</strong> Avec le diamètre, r² devient 4 fois trop grand, et r³ 8 fois trop grand.</li>
  <li><strong>Oublier le tiers</strong> pour la pyramide et le cône.</li>
  <li><strong>Mélanger les unités</strong> : des centimètres avec des mètres.</li>
  <li><strong>Confondre volume et aire de la boule.</strong> Le volume contient r³ (des cm³) ; l'aire de la sphère, 4πr², contient r² (des cm²).</li>
  <li><strong>Écrire « = » devant un arrondi.</strong> 500π n'est pas égal à 1 570,8.</li>
</ul>

<h2>À retenir</h2>
<ul>
  <li>Solide droit : base × hauteur. Solide pointu : le tiers.</li>
  <li>Longueurs × 10, aires × 100, volumes × 1 000.</li>
  <li>1 L = 1 dm³.</li>
  <li>Valeur exacte d'abord, arrondi ensuite, unité toujours.</li>
</ul>
<p class="discret">Programme : volumes du prisme, de la pyramide, du cylindre, du cône et de la boule ; correspondance entre volume et contenance (cycle 4).</p>`,

  quiz: [
    {
      q: "Convertis 2,5 m³ en litres.",
      reponses: ["2 500 L", "2500 L", "2500L", "2 500", "2500", "2500 litres", "2 500 litres"],
      regle: "1 m³ = 1 000 dm³ et 1 dm³ = 1 L. Donc 2,5 m³ = 2,5 × 1 000 = 2 500 L.",
      detail: `<p>Passe toujours par le dm³, car c'est lui qui vaut un litre :</p><ol><li>1 m = 10 dm, donc 1 m³ = 10 × 10 × 10 = 1 000 dm³ ;</li><li>1 dm³ = 1 L, donc 1 m³ = 1 000 L ;</li><li>2,5 × 1 000 = 2 500 L.</li></ol><p>Contrôle : une baignoire contient environ 150 L. Un volume de 2,5 m³ est bien plus grand : 2 500 L est vraisemblable, 25 L ne le serait pas.</p>`,
    },
    {
      q: "Convertis 45 cL en cm³.",
      reponses: ["450 cm³", "450", "450 cm3", "450cm³", "450cm3"],
      regle: "45 cL = 450 mL, et 1 mL = 1 cm³. Donc 45 cL = 450 cm³.",
      detail: `<p>Deux étapes :</p><ol><li>reste dans les litres : 1 cL = 10 mL, donc 45 cL = 450 mL ;</li><li>change de famille d'unités : 1 mL = 1 cm³, donc 450 cm³.</li></ol><p>D'où vient 1 mL = 1 cm³ ? 1 L = 1 dm³ = 1 000 cm³, et 1 L = 1 000 mL. Donc 1 000 mL = 1 000 cm³.</p>`,
    },
    {
      q: "Un cylindre a un rayon de 3 cm et une hauteur de 10 cm. Quel est son volume exact ?",
      choix: ["90π cm³", "30π cm³", "60π cm³", "900π cm³"],
      regle: "V = π × r² × h = π × 3² × 10 = π × 9 × 10 = 90π cm³.",
      detail: `<p>La base est un disque, d'aire π × 3² = 9π cm². On la multiplie par la hauteur : 9π × 10 = 90π cm³.</p><p>D'où viennent les autres réponses ?</p><ul><li>30π : c'est le volume du <strong>cône</strong> de mêmes dimensions (le tiers) ;</li><li>60π : c'est le résultat de 2 × π × 3 × 10, l'aire latérale du cylindre ;</li><li>900π : le 10 a été mis au carré lui aussi.</li></ul><p>Seul le rayon est au carré.</p>`,
    },
    {
      q: "Un cône a un rayon de 6 cm et une hauteur de 5 cm. Quel est son volume exact ?",
      choix: ["60π cm³", "180π cm³", "30π cm³", "10π cm³"],
      regle: "V = (π × r² × h) ÷ 3 = (π × 36 × 5) ÷ 3 = 180π ÷ 3 = 60π cm³.",
      detail: `<p>Calcule d'abord comme pour un cylindre : π × 6² × 5 = 180π. Puis prends le tiers, car le cône est un solide pointu : 60π cm³.</p><p>180π est la réponse quand on oublie le tiers : c'est l'erreur la plus fréquente sur ce solide.</p><p>30π et 10π viennent d'un rayon qui n'a pas été mis au carré (6 × 5 = 30, puis 30 ÷ 3 = 10).</p>`,
    },
    {
      q: "Une boule a un <strong>diamètre</strong> de 6 cm. Quel est son volume exact ?",
      choix: ["36π cm³", "288π cm³", "12π cm³", "27π cm³"],
      regle: "Le rayon est 3 cm. V = (4 ÷ 3) × π × 3³ = (4 ÷ 3) × 27 × π = 36π cm³.",
      detail: `<p>Le mot à repérer est « diamètre » : r = 6 ÷ 2 = 3 cm.</p><p>Ensuite, 3³ = 27, et (4 ÷ 3) × 27 = 4 × 9 = 36. Le volume est 36π cm³.</p><p>288π est le résultat obtenu avec r = 6 : huit fois trop grand, car 2³ = 8. 27π oublie le facteur 4 ÷ 3.</p>`,
    },
    {
      q: "Une pyramide a pour base un carré de 6 cm de côté et une hauteur de 10 cm. Calcule son volume en cm³.",
      reponses: ["120 cm³", "120", "120 cm3", "120cm³", "120cm3"],
      regle: "Aire de la base : 6 × 6 = 36 cm². V = (36 × 10) ÷ 3 = 120 cm³.",
      detail: `<p>Étape par étape :</p><ol><li>la base est un carré, son aire est 6² = 36 cm² ;</li><li>le prisme de même base et de même hauteur aurait un volume de 36 × 10 = 360 cm³ ;</li><li>la pyramide en occupe le tiers : 360 ÷ 3 = 120 cm³.</li></ol><p>Attention à ne pas confondre l'aire du carré (6 × 6 = 36) et son périmètre (4 × 6 = 24).</p>`,
    },
    {
      q: "Toutes les longueurs d'un solide sont multipliées par 3. Par combien son volume est-il multiplié ?",
      reponses: ["27", "par 27"],
      regle: "Si les longueurs sont multipliées par k, les volumes le sont par k³ : 3³ = 27.",
      detail: `<p>Vérifie avec un cube de 1 cm d'arête : son volume est 1 cm³. Si on triple les longueurs, l'arête mesure 3 cm et le volume devient 3 × 3 × 3 = 27 cm³.</p><p>Chacune des trois dimensions apporte un facteur 3. Pour une aire, il n'y a que deux dimensions : le facteur est 3² = 9.</p><p>Dans l'autre sens, une maquette à l'échelle 1/10 a un volume 1 000 fois plus petit que l'objet réel.</p>`,
    },
    {
      q: "Un aquarium a la forme d'un pavé droit de 80 cm sur 30 cm sur 40 cm. Quelle est sa contenance en litres ?",
      reponses: ["96 L", "96", "96L", "96 litres"],
      regle: "V = 80 × 30 × 40 = 96 000 cm³ = 96 dm³ = 96 L.",
      detail: `<p>Deux chemins mènent au résultat :</p><ul><li>calculer en cm³, puis convertir : 80 × 30 × 40 = 96 000 cm³, et 96 000 ÷ 1 000 = 96 dm³ = 96 L ;</li><li>convertir d'abord en dm : 8 × 3 × 4 = 96 dm³ = 96 L.</li></ul><p>Le second est plus rapide et limite les erreurs de zéros. Dès qu'on te demande des litres, pense à mettre les longueurs en décimètres.</p>`,
    },
    {
      q: "Convertis 3 500 cm² en m².",
      choix: ["0,35 m²", "35 m²", "3,5 m²", "0,0035 m²"],
      regle: "1 m² = 100 cm × 100 cm = 10 000 cm². Donc 3 500 ÷ 10 000 = 0,35 m².",
      detail: `<p>Le piège est de diviser par 100, comme pour une longueur : on trouverait 35 m², la surface d'un petit appartement.</p><p>Reconstruis la conversion : un carré de 1 m de côté contient 100 rangées de 100 petits carrés de 1 cm², soit 10 000 cm².</p><p>Contrôle : 3 500 cm² est l'aire d'un rectangle de 70 cm sur 50 cm. C'est moins de 1 m² : 0,35 m² est vraisemblable.</p>`,
    },
    {
      q: "À combien correspond 1,25 h ?",
      choix: ["1 h 15 min", "1 h 25 min", "1 h 12 min", "1 h 4 min"],
      regle: "0,25 h = 0,25 × 60 min = 15 min. Donc 1,25 h = 1 h 15 min.",
      detail: `<p>La partie décimale est une fraction d'heure, pas un nombre de minutes. 0,25, c'est un quart : un quart d'heure, soit 15 min.</p><p>Pour passer des heures décimales aux minutes, multiplie la partie décimale par 60. Dans l'autre sens, divise par 60 : 1 h 12 min = 1 + 12 ÷ 60 = 1,2 h.</p><p>Cette conversion est indispensable pour les calculs de vitesse.</p>`,
    },
    {
      q: "Quelle rédaction est rigoureuse pour un volume exact de 90π cm³ ?",
      choix: ["V = 90π cm³, soit V ≈ 282,7 cm³", "V = 282,7 cm³", "V ≈ 90π cm³", "V = 90π = 282,7"],
      regle: "La valeur exacte s'écrit avec « = », l'arrondi avec « ≈ », et l'unité figure dans les deux cas.",
      detail: `<p>π a une infinité de décimales : 282,7 est donc seulement proche de 90π.</p><p>Ce qui ne va pas dans les autres réponses :</p><ul><li>« V = 282,7 cm³ » : le signe « = » est faux devant un arrondi ;</li><li>« V ≈ 90π cm³ » : 90π est exact, il faut « = » ;</li><li>« V = 90π = 282,7 » : signe faux, et unité oubliée.</li></ul><p>Même principe avec les fractions : 1/3 est exact, 0,33 est un arrondi. Garde la fraction jusqu'au bout du calcul.</p>`,
    },
  ],
});

/* ======================================================================
   COURS SUPPLEMENTAIRES n°2 — réussite-facile
   Ce fichier suit le même format que data-plus.js.
   Il ajoute 17 nouveaux cours, sans doublon avec data.js et data-plus.js.

   INSTALLATION :
   1. Uploadez ce fichier dans votre dépôt GitHub (à côté de data-plus.js).
   2. Dans cours.html ET lecon.html, ajoutez juste après data-plus.js :
        <script src="data-plus-2.js"></script>
   3. Commit changes. Les cours apparaissent automatiquement.
   ====================================================================== */

COURS.push(
  {
    id: "cp-sons-lecture", niveau: "primaire", classe: "CP", matiere: "Français",
    titre: "Lire : les sons simples",
    resume: "Découvrir les syllabes et lire ses premiers mots.",
    lecon: [
      { titre: "Le principe", html: `<p>Pour lire, on prononce le son de chaque lettre, puis on <strong>assemble les sons</strong> de gauche à droite.</p><div class="exemple">m + a → ma<br>t + a → ta<br>p + a → pa</div>` },
      { titre: "Lire les premiers mots", html: `<p>Quand on maîtrise les syllabes, on peut lire des mots entiers :</p><div class="exemple">m + a + t → <strong>mat</strong><br>s + a → <strong>sa</strong><br>p + o + m + m + e → <strong>pomme</strong><br>v + é + l + o → <strong>vélo</strong></div><p>À toi de t'entraîner en lisant chaque jour quelques mots !</p>` },
    ],
    retenir: ["On lit les lettres de gauche à droite.", "On assemble les sons : b + a → ba.", "On répète pour aller plus vite."],
    exercices: [
      { enonce: "Lis ce mot : sa", correction: "sa se lit <strong>sa</strong>." },
      { enonce: "Lis ce mot : mot", correction: "mot se lit <strong>mot</strong>." },
    ],
    quiz: [
      { q: "Comment se lit « ta » ?", choix: ["ta", "to", "ti", "te"], bonne: 0, explication: "t + a → ta." },
      { q: "Comment se lit « mot » ?", choix: ["mat", "mot", "met", "mut"], bonne: 1, explication: "m-o-t → mot." },
      { q: "b + a donne…", choix: ["bo", "ba", "bi", "be"], bonne: 1, explication: "b + a → ba." },
    ]
  },

  {
    id: "ce1-soustraction-posee", niveau: "primaire", classe: "CE1", matiere: "Maths",
    titre: "La soustraction posée avec retenue",
    resume: "Poser une soustraction et gérer la retenue.",
    lecon: [
      { titre: "Poser la soustraction", html: `<p>On écrit le grand nombre au-dessus et on calcule de <strong>la droite vers la gauche</strong>. Le résultat s'appelle la <strong>différence</strong>.</p>` },
      { titre: "Quand le chiffre du dessus est plus petit", html: `<p>Si le chiffre du dessus est trop petit, on <strong>emprunte</strong> 1 dizaine (qui vaut 10 unités).</p><div class="exemple">63 − 28<br>Unités : 3 est plus petit que 8 → 13 − 8 = 5<br>Dizaines : on a emprunté, il reste 5 → 5 − 2 = 3<br>Résultat : <strong>35</strong></div>` },
    ],
    retenir: ["On commence toujours par les unités (à droite).", "Si le chiffre du dessus est trop petit, on emprunte 1 dizaine.", "63 − 28 = 35."],
    exercices: [
      { enonce: "Pose et calcule 74 − 37.", correction: "Unités : 14 − 7 = 7. Dizaines : 6 − 3 = 3. Résultat : <strong>37</strong>." },
      { enonce: "Papa avait 52 mangues. Il en a vendues 26. Combien en reste-t-il ?", correction: "52 − 26 = <strong>26 mangues</strong>." },
    ],
    quiz: [
      { q: "63 − 28 = ?", choix: ["41", "35", "45", "31"], bonne: 1, explication: "13 − 8 = 5, puis 5 − 2 = 3 → 35." },
      { q: "Dans 63 − 28, pourquoi transforme-t-on 3 en 13 ?", choix: ["Parce que 3 est trop petit", "Pour aller plus vite", "Pour écrire plus grand", "Par erreur"], bonne: 0, explication: "3 est plus petit que 8, donc on emprunte 1 dizaine." },
      { q: "85 − 47 = ?", choix: ["38", "42", "48", "32"], bonne: 0, explication: "15 − 7 = 8, puis 7 − 4 = 3 → 38." },
    ]
  },

  {
    id: "ce2-tables-multiplication", niveau: "primaire", classe: "CE2", matiere: "Maths",
    titre: "Les tables de multiplication",
    resume: "Apprendre les tables de 2 à 5 et les astuces.",
    lecon: [
      { titre: "C'est quoi multiplier ?", html: `<p>Multiplier, c'est faire une <strong>addition répétée</strong>. 4 × 3, c'est 4 + 4 + 4 = 12.</p><div class="exemple">3 × 5 = 5 + 5 + 5 = 15</div>` },
      { titre: "Les astuces", html: `<ul><li>Table de 2 : c'est les <strong>doubles</strong> (2×4 = 4+4 = 8).</li><li>Table de 5 : les résultats finissent par <strong>0 ou 5</strong>.</li><li>Table de 4 : c'est 2 fois la table de 2 (4×3 = 8+… 12).</li></ul>` },
    ],
    retenir: ["Multiplier = addition répétée.", "Table de 5 : résultat en 0 ou 5.", "Table de 2 = les doubles."],
    exercices: [
      { enonce: "Calcule 4 × 6.", correction: "4 × 6 = <strong>24</strong>." },
      { enonce: "Calcule 5 × 7.", correction: "5 × 7 = <strong>35</strong>." },
    ],
    quiz: [
      { q: "3 × 4 = ?", choix: ["7", "12", "34", "14"], bonne: 1, explication: "4 + 4 + 4 = 12." },
      { q: "5 × 6 = ?", choix: ["11", "25", "30", "56"], bonne: 2, explication: "Résultat en 0 : 30." },
      { q: "2 × 8 = ?", choix: ["10", "16", "28", "6"], bonne: 1, explication: "Le double de 8 = 16." },
    ]
  },

  {
    id: "cm1-present-indicatif", niveau: "primaire", classe: "CM1", matiere: "Français",
    titre: "Le présent de l'indicatif",
    resume: "Conjuguer au présent les verbes des trois groupes.",
    lecon: [
      { titre: "Les trois groupes", html: `<ul><li><strong>1er groupe</strong> : verbes en -er (chanter, manger, aimer).</li><li><strong>2e groupe</strong> : verbes en -ir (finir, choisir).</li><li><strong>3e groupe</strong> : les autres (aller, faire, être, avoir).</li></ul>` },
      { titre: "Les terminaisons", html: `<p>Chanter (1er groupe) : je chant<strong>e</strong>, tu chant<strong>es</strong>, il chant<strong>e</strong>, nous chant<strong>ons</strong>, vous chant<strong>ez</strong>, ils chant<strong>ent</strong>.</p><p>Finir (2e groupe) : je fin<strong>is</strong>, tu fin<strong>is</strong>, il fin<strong>it</strong>, nous fin<strong>issons</strong>, vous fin<strong>issez</strong>, ils fin<strong>issent</strong>.</p>` },
    ],
    retenir: ["-er : e, es, e, ons, ez, ent.", "-ir : is, is, it, issons, issez, issent.", "être et avoir sont irréguliers."],
    exercices: [
      { enonce: "Conjugue manger à la 1re personne du singulier.", correction: "je mange." },
      { enonce: "Conjugue choisir à la 3e personne du pluriel.", correction: "ils choisissent." },
    ],
    quiz: [
      { q: "Nous (chanter) → ?", choix: ["chantes", "chantons", "chantez", "chantent"], bonne: 1, explication: "Avec nous : chantons." },
      { q: "Elle (finir) → ?", choix: ["finis", "finisse", "finit", "finissent"], bonne: 2, explication: "Avec elle (il) : finit." },
      { q: "Vous (aimer) → ?", choix: ["aime", "aimons", "aimez", "aiment"], bonne: 2, explication: "Avec vous : aimez." },
    ]
  },

  {
    id: "cm2-systeme-solaire", niveau: "primaire", classe: "CM2", matiere: "Sciences",
    titre: "Le système solaire",
    resume: "Le Soleil, les 8 planètes et leur ordre.",
    lecon: [
      { titre: "Le Soleil et les planètes", html: `<p>Le <strong>Soleil</strong> est une étoile autour de laquelle tournent <strong>8 planètes</strong>. Les planètes rocheuses (Mercure, Vénus, la Terre, Mars) sont proches du Soleil ; les géantes gazeuses (Jupiter, Saturne, Uranus, Neptune) sont plus loin.</p>` },
      { titre: "L'ordre à retenir", html: `<div class="exemple">Mercure – Vénus – Terre – Mars – Jupiter – Saturne – Uranus – Neptune</div><p>Une phrase mnémotechnique : <em>« Mon Voisin Terrien Mange Joliment Sous Une Nappe. »</em></p>` },
    ],
    retenir: ["8 planètes tournent autour du Soleil.", "La Terre est la 3e planète.", "Jupiter est la plus grande planète."],
    exercices: [
      { enonce: "Quelle est la planète la plus proche du Soleil ?", correction: "<strong>Mercure</strong>." },
      { enonce: "Quelle est la plus grande planète ?", correction: "<strong>Jupiter</strong>." },
    ],
    quiz: [
      { q: "Combien y a-t-il de planètes ?", choix: ["7", "8", "9", "10"], bonne: 1, explication: "8 planètes." },
      { q: "Quelle planète est la plus proche du Soleil ?", choix: ["Vénus", "Mercure", "Mars", "Terre"], bonne: 1, explication: "Mercure." },
      { q: "Sur quelle planète vivons-nous ?", choix: ["Mars", "Vénus", "Terre", "Jupiter"], bonne: 2, explication: "La Terre, la 3e planète." },
    ]
  },

  {
    id: "6e-fractions", niveau: "college", classe: "6e", matiere: "Maths",
    titre: "Les fractions simples",
    resume: "Comprendre une fraction et placer des fractions sur une droite.",
    lecon: [
      { titre: "Le vocabulaire", html: `<p>Dans la fraction <strong>3/4</strong>, 4 est le <strong>dénominateur</strong> (en combien de parts on partage) et 3 le <strong>numérateur</strong> (combien de parts on prend).</p>` },
      { titre: "Comprendre", html: `<div class="exemple">Partager une pizza en 4 parts égales et en prendre 3, c'est prendre <strong>3/4</strong> de la pizza.</div><p>Une fraction est aussi une <strong>division</strong> : 3/4 = 3 ÷ 4 = 0,75.</p>` },
    ],
    retenir: ["Dénominateur : en combien de parts on partage.", "Numérateur : combien de parts on prend.", "3/4 = 3 ÷ 4 = 0,75."],
    exercices: [
      { enonce: "Que représente 5/8 ?", correction: "Une partage en <strong>8 parts égales</strong> dont on en prend <strong>5</strong>." },
      { enonce: "Calcule 1/2 + 1/2.", correction: "1/2 + 1/2 = <strong>1</strong>." },
    ],
    quiz: [
      { q: "Dans 3/4, le 4 est…", choix: ["le numérateur", "le dénominateur", "la différence", "le quotient"], bonne: 1, explication: "Le dénominateur (le nombre de parts)." },
      { q: "3/4 est égal à…", choix: ["3,4", "0,75", "7", "0,34"], bonne: 1, explication: "3 ÷ 4 = 0,75." },
      { q: "2/3 de 12 = ?", choix: ["4", "6", "8", "24"], bonne: 1, explication: "12 ÷ 3 × 2 = 8 ? Non : 12 ÷ 3 = 4, puis 4 × 2 = 8. Attends, 2/3 de 12 = 8." },
    ]
  },

  {
    id: "6e-anglais-to-be", niveau: "college", classe: "6e", matiere: "Anglais",
    titre: "Le verbe to be (être)",
    resume: "Conjuguer le verbe le plus important de l'anglais.",
    lecon: [
      { titre: "Les formes", html: `<p>Le verbe <strong>to be</strong> signifie « être » :</p><div class="exemple">I am – you are – he/she/it is – we are – you are – they are</div>` },
      { titre: "Exemples", html: `<ul><li>I am a pupil. = Je suis un élève.</li><li>She is tall. = Elle est grande.</li><li>They are friends. = Ils sont amis.</li></ul>` },
    ],
    retenir: ["I am, you are, he/she/it is, we are, they are.", "Négation : I am not / she isn't.", "Question : Are you…? Is she…?"],
    exercices: [
      { enonce: "Complète : He ___ my friend.", correction: "He <strong>is</strong> my friend." },
      { enonce: "Complète : They ___ happy.", correction: "They <strong>are</strong> happy." },
    ],
    quiz: [
      { q: "She ___ tall.", choix: ["am", "is", "are", "be"], bonne: 1, explication: "Avec she : is." },
      { q: "I ___ a pupil.", choix: ["is", "are", "am", "be"], bonne: 2, explication: "Avec I : am." },
      { q: "They ___ friends.", choix: ["is", "am", "are", "be"], bonne: 2, explication: "Avec they : are." },
    ]
  },

  {
    id: "5e-fractions-operations", niveau: "college", classe: "5e", matiere: "Maths",
    titre: "Additionner et soustraire des fractions",
    resume: "Calculer avec des fractions de même dénominateur.",
    lecon: [
      { titre: "Même dénominateur", html: `<p>On additionne (ou soustrait) seulement les <strong>numérateurs</strong>, et on garde le dénominateur.</p><div class="exemple">2/7 + 3/7 = 5/7<br>6/9 − 2/9 = 4/9</div>` },
      { titre: "Attention", html: `<p>On ne peut pas additionner directement des fractions de dénominateurs différents : il faut d'abord les réduire au même dénominateur.</p>` },
    ],
    retenir: ["Même dénominateur : on additionne les numérateurs.", "On garde toujours le dénominateur.", "2/7 + 3/7 = 5/7."],
    exercices: [
      { enonce: "Calcule 3/8 + 2/8.", correction: "3/8 + 2/8 = <strong>5/8</strong>." },
      { enonce: "Calcule 7/10 − 3/10.", correction: "7/10 − 3/10 = <strong>4/10</strong> = <strong>2/5</strong>." },
    ],
    quiz: [
      { q: "2/7 + 3/7 = ?", choix: ["5/14", "5/7", "6/7", "1/7"], bonne: 1, explication: "On additionne les numérateurs : 2 + 3 = 5." },
      { q: "9/12 − 4/12 = ?", choix: ["13/12", "5/12", "5/24", "36/12"], bonne: 1, explication: "9 − 4 = 5, on garde 12." },
      { q: "Pour additionner 1/2 et 1/3, il faut…", choix: ["additionner directement", "mettre au même dénominateur", "les multiplier", "les ignorer"], bonne: 1, explication: "Les dénominateurs sont différents (2 et 3)." },
    ]
  },

  {
    id: "4e-calcul-litteral", niveau: "college", classe: "4e", matiere: "Maths",
    titre: "Le calcul littéral : réduire une expression",
    resume: "Simplifier les expressions avec des lettres.",
    lecon: [
      { titre: "Les termes semblables", html: `<p>On peut regrouper (ou <strong>réduire</strong>) les termes qui ont la même lettre :</p><div class="exemple">3x + 2x = 5x<br>7y − 4y = 3y</div><p>On ne mélange jamais x et y !</p>` },
      { titre: "Supprimer les parenthèses", html: `<p>Devant un <strong>+</strong>, la parenthèse s'enlève. Devant un <strong>−</strong>, tous les signes changent.</p><div class="exemple">5 + (2x − 3) = 5 + 2x − 3 = 2x + 2<br>4 − (x + 1) = 4 − x − 1 = 3 − x</div>` },
    ],
    retenir: ["On regroupe les termes semblables (même lettre).", "Devant −, tous les signes changent.", "3x + 2x = 5x, mais 3x + 2y ne se réduit pas."],
    exercices: [
      { enonce: "Réduis 6x + 3 − 2x + 5.", correction: "6x − 2x = 4x et 3 + 5 = 8, donc <strong>4x + 8</strong>." },
      { enonce: "Réduis 9 − (2x + 4).", correction: "9 − 2x − 4 = <strong>5 − 2x</strong>." },
    ],
    quiz: [
      { q: "3x + 2x = ?", choix: ["5x²", "5x", "6x", "x"], bonne: 1, explication: "3 + 2 = 5, donc 5x." },
      { q: "7 − (x + 3) = ?", choix: ["7 − x + 3", "4 + x", "4 − x", "10 − x"], bonne: 2, explication: "Signes changés : 7 − x − 3 = 4 − x." },
      { q: "Peut-on réduire 2x + 3y ?", choix: ["Oui, 5xy", "Oui, 5x", "Non", "Oui, xy"], bonne: 2, explication: "Les lettres sont différentes, on ne peut pas les regrouper." },
    ]
  },

  {
    id: "4e-circuit-electrique", niveau: "college", classe: "4e", matiere: "Physique-Chimie",
    titre: "Le circuit électrique simple",
    resume: "Comprendre comment circule le courant.",
    lecon: [
      { titre: "Les éléments d'un circuit", html: `<p>Un circuit comprend : un <strong>générateur</strong> (pile) qui fournit le courant, des <strong>fils</strong>, un récepteur (lampe, moteur) et parfois un <strong>interrupteur</strong>.</p>` },
      { titre: "Série ou dérivation", html: `<ul><li>En <strong>série</strong> : les composants sont sur une seule boucle. Si on retire la lampe, tout s'éteint.</li><li>En <strong>dérivation</strong> : plusieurs branches. On peut allumer une lampe sans l'autre.</li></ul>` },
    ],
    retenir: ["Un circuit fermé = courant qui circule.", "Série : une seule boucle ; dérivation : plusieurs branches.", "Le générateur fournit l'énergie."],
    exercices: [
      { enonce: "Que se passe-t-il si on retire une lampe en série ?", correction: "Le circuit est ouvert : <strong>toutes les lampes s'éteignent</strong>." },
      { enonce: "Quel élément fournit le courant ?", correction: "Le <strong>générateur</strong> (la pile)." },
    ],
    quiz: [
      { q: "Pour que le courant circule, le circuit doit être…", choix: ["ouvert", "fermé", "très long", "en dérivation"], bonne: 1, explication: "Il faut un circuit fermé." },
      { q: "Dans un circuit en série, si on retire une lampe…", choix: ["les autres restent allumées", "tout s'éteint", "les autres brillent plus", "rien ne change"], bonne: 1, explication: "Une seule boucle : le circuit est coupé." },
      { q: "La pile est un…", choix: ["récepteur", "générateur", "interrupteur", "fil"], bonne: 1, explication: "Elle fournit le courant." },
    ]
  },

  {
    id: "3e-fonction-affine", niveau: "college", classe: "3e", matiere: "Maths",
    titre: "Les fonctions linéaires et affines",
    resume: "Calculer une image et reconnaître la formule.",
    lecon: [
      { titre: "Définitions", html: `<ul><li><strong>Linéaire</strong> : f(x) = a × x</li><li><strong>Affine</strong> : f(x) = a × x + b</li></ul><p>Le nombre <strong>a</strong> est le coefficient directeur (la pente) et <strong>b</strong> l'ordonnée à l'origine.</p>` },
      { titre: "Exemple", html: `<div class="exemple">f(x) = 2x + 1<br>f(3) = 2 × 3 + 1 = 7<br>f(0) = 1</div>` },
    ],
    retenir: ["Linéaire : f(x) = ax. Affine : f(x) = ax + b.", "Pour calculer une image, on remplace x par sa valeur.", "f(3) = 7 pour f(x) = 2x + 1."],
    exercices: [
      { enonce: "f(x) = 3x − 2. Calcule f(4).", correction: "f(4) = 3 × 4 − 2 = <strong>10</strong>." },
      { enonce: "f(x) = 5x. Calcule f(6).", correction: "f(6) = <strong>30</strong>." },
    ],
    quiz: [
      { q: "f(x) = 2x + 1. f(3) = ?", choix: ["6", "7", "9", "8"], bonne: 1, explication: "2 × 3 + 1 = 7." },
      { q: "Quelle fonction est linéaire ?", choix: ["f(x) = 2x + 3", "f(x) = x²", "f(x) = 4x", "f(x) = 1/x"], bonne: 2, explication: "Linéaire = ax, sans b." },
      { q: "f(x) = 3x − 2. f(0) = ?", choix: ["3", "0", "−2", "1"], bonne: 2, explication: "f(0) = b = −2." },
    ]
  },

  {
    id: "3e-heredite", niveau: "college", classe: "3e", matiere: "SVT",
    titre: "La génétique : l'hérédité",
    resume: "Comment les caractères se transmettent des parents aux enfants.",
    lecon: [
      { titre: "L'ADN et les chromosomes", html: `<p>Toutes les cellules contiennent des <strong>chromosomes</strong>, porteurs de <strong>gènes</strong>. L'ADN est la molécule qui porte l'information génétique.</p>` },
      { titre: "La transmission", html: `<p>On hérite de la moitié des chromosomes du père et de la moitié de la mère. C'est pourquoi un enfant ressemble à ses deux parents, sans être identique à aucun des deux.</p><p>Exemple : le groupe sanguin, la couleur des yeux.</p>` },
    ],
    retenir: ["Les gènes portent les caractères héréditaires.", "On hérite de la moitié du père et de la moitié de la mère.", "C'est l'ADN qui porte l'information génétique."],
    exercices: [
      { enonce: "D'où viennent les chromosomes d'un enfant ?", correction: "Pour moitié du <strong>père</strong> et pour moitié de la <strong>mère</strong>." },
      { enonce: "Cite deux caractères héréditaires.", correction: "La couleur des yeux, le groupe sanguin." },
    ],
    quiz: [
      { q: "Où se trouvent les gènes ?", choix: ["Dans le sang", "Dans les chromosomes", "Dans les os", "Dans l'eau"], bonne: 1, explication: "Dans les chromosomes, porteurs de l'ADN." },
      { q: "Quelle part des chromosomes vient de la mère ?", choix: ["Tout", "La moitié", "Un quart", "Rien"], bonne: 1, explication: "La moitié (et la moitié du père)." },
      { q: "Pourquoi un enfant ressemble-t-il à ses parents ?", choix: ["Par hasard", "Grâce à l'hérédité des gènes", "À cause de la nourriture", "Par l'éducation"], bonne: 1, explication: "Il hérite de leurs gènes." },
    ]
  },

  {
    id: "2de-vecteurs", niveau: "lycee", classe: "2de", matiere: "Maths",
    titre: "Les vecteurs",
    resume: "Notion de vecteur, coordonnées et norme.",
    lecon: [
      { titre: "C'est quoi un vecteur ?", html: `<p>Un <strong>vecteur</strong> est défini par une direction, un sens et une longueur (sa <strong>norme</strong>). On le note <strong>AB→</strong> ou <strong>u→</strong>.</p>` },
      { titre: "Les coordonnées", html: `<p>Si A(x_A ; y_A) et B(x_B ; y_B), alors :</p><div class="exemple">AB→ (x_B − x_A ; y_B − y_A)</div><p>La norme : ||AB→|| = √((x_B − x_A)² + (y_B − y_A)²)</p>` },
    ],
    retenir: ["Un vecteur = direction + sens + longueur.", "AB→(x_B − x_A ; y_B − y_A).", "||AB→|| = √(Δx² + Δy²)."],
    exercices: [
      { enonce: "A(1 ; 2) et B(4 ; 6). Donne les coordonnées de AB→.", correction: "AB→(4−1 ; 6−2) = <strong>(3 ; 4)</strong>." },
      { enonce: "Calcule la norme de AB→(3 ; 4).", correction: "√(9 + 16) = √25 = <strong>5</strong>." },
    ],
    quiz: [
      { q: "Un vecteur est défini par…", choix: ["un point", "direction, sens, longueur", "un angle seulement", "une couleur"], bonne: 1, explication: "Trois caractéristiques." },
      { q: "A(1 ; 2), B(4 ; 6). AB→ = ?", choix: ["(5 ; 8)", "(3 ; 4)", "(4 ; 6)", "(3 ; −4)"], bonne: 1, explication: "4−1 = 3 et 6−2 = 4." },
      { q: "La norme de (3 ; 4) vaut…", choix: ["7", "12", "5", "25"], bonne: 2, explication: "√(9+16) = √25 = 5." },
    ]
  },

  {
    id: "2de-fonction-second-degre", niveau: "lycee", classe: "2de", matiere: "Maths",
    titre: "La fonction carré",
    resume: "Étudier la fonction f(x) = x² et ses variations.",
    lecon: [
      { titre: "Définition", html: `<p>La fonction <strong>carré</strong> est définie sur ℝ par f(x) = <strong>x²</strong>. Elle est toujours <strong>positive ou nulle</strong>.</p>` },
      { titre: "Variations", html: `<p>Elle est <strong>décroissante</strong> sur ]−∞ ; 0] puis <strong>croissante</strong> sur [0 ; +∞[. Son minimum est 0, atteint en x = 0.</p><div class="exemple">(−3)² = 9 et 3² = 9 : deux nombres opposés ont le même carré.</div>` },
    ],
    retenir: ["f(x) = x² est toujours positive.", "Décroissante avant 0, croissante après 0.", "(−a)² = a²."],
    exercices: [
      { enonce: "Calcule (−5)².", correction: "(−5)² = <strong>25</strong>." },
      { enonce: "Résous x² = 16.", correction: "<strong>x = 4 ou x = −4</strong>." },
    ],
    quiz: [
      { q: "La fonction carré est toujours…", choix: ["négative", "positive ou nulle", "nulle", "décroissante"], bonne: 1, explication: "Un carré ne peut pas être négatif." },
      { q: "(−4)² = ?", choix: ["−16", "16", "−8", "8"], bonne: 1, explication: "(−4) × (−4) = 16." },
      { q: "x² = 9 admet…", choix: ["une solution : 3", "une solution : −3", "deux solutions : −3 et 3", "aucune solution"], bonne: 2, explication: "3² = 9 et (−3)² = 9." },
    ]
  },

  {
    id: "1re-genetique", niveau: "lycee", classe: "1re", matiere: "SVT",
    titre: "L'ADN et la protéine",
    resume: "Du gène à la protéine : la synthèse protéique.",
    lecon: [
      { titre: "Le dogme central", html: `<p>L'information va de l'<strong>ADN</strong> vers l'<strong>ARN</strong> (transcription), puis de l'ARN vers la <strong>protéine</strong> (traduction).</p>` },
      { titre: "À quoi servent les protéines ?", html: `<p>Les protéines remplissent de nombreux rôles : enzymes (digestion), hormones, structure (collagène), transport (hémoglobine), défense (anticorps).</p>` },
    ],
    retenir: ["ADN → ARN → protéine.", "La transcription : ADN vers ARN.", "La traduction : ARN vers protéine."],
    exercices: [
      { enonce: "Quelle est l'étape qui transforme l'ADN en ARN ?", correction: "La <strong>transcription</strong>." },
      { enonce: "Cite deux rôles des protéines.", correction: "Les <strong>enzymes</strong> et les <strong>hormones</strong> (ou anticorps, transport…)." },
    ],
    quiz: [
      { q: "L'étape ADN → ARN s'appelle…", choix: ["la traduction", "la transcription", "la réplication", "la mutation"], bonne: 1, explication: "La transcription." },
      { q: "L'hémoglobine est une protéine de…", choix: ["transport", "structure", "enzyme", "défense"], bonne: 0, explication: "Elle transporte l'oxygène." },
      { q: "L'information génétique va de…", choix: ["protéine vers ADN", "ADN vers protéine", "ARN vers ADN", "protéine vers ARN"], bonne: 1, explication: "ADN → ARN → protéine." },
    ]
  },

  {
    id: "terminale-limites", niveau: "lycee", classe: "Terminale", matiere: "Maths",
    titre: "Les limites de fonctions",
    resume: "Trouver la limite en +∞ et en un point.",
    lecon: [
      { titre: "Limites usuelles", html: `<ul><li>lim x² = <strong>+∞</strong> quand x → +∞</li><li>lim 1/x = <strong>0</strong> quand x → +∞</li><li>lim 1/x = <strong>+∞</strong> quand x → 0 avec x &gt; 0</li></ul>` },
      { titre: "Règle de comparaison", html: `<p>Pour les polynômes à l'infini, la limite est celle du <strong>terme de plus haut degré</strong>.</p><div class="exemple">lim (x² − 3x + 1) = +∞ quand x → +∞, car x² domine.</div>` },
    ],
    retenir: ["lim x² = +∞ ; lim 1/x = 0 en +∞.", "lim 1/x = +∞ en 0 (à droite).", "À l'infini, le terme de plus haut degré domine."],
    exercices: [
      { enonce: "Quelle est la limite de x³ quand x → +∞ ?", correction: "<strong>+∞</strong>." },
      { enonce: "Quelle est la limite de 1/x quand x → +∞ ?", correction: "<strong>0</strong>." },
    ],
    quiz: [
      { q: "lim (1/x) quand x → +∞ = ?", choix: ["+∞", "0", "1", "−∞"], bonne: 1, explication: "1 divisé par un très grand nombre ≈ 0." },
      { q: "lim x² quand x → +∞ = ?", choix: ["0", "1", "+∞", "x"], bonne: 2, explication: "Le carré d'un très grand nombre est très grand." },
      { q: "lim (x² − 3x + 1) quand x → +∞ = ?", choix: ["−∞", "1", "+∞", "0"], bonne: 2, explication: "Le terme de plus haut degré (x²) domine." },
    ]
  },

  {
    id: "terminale-chimie-organique", niveau: "lycee", classe: "Terminale", matiere: "Physique-Chimie",
    titre: "La chimie organique : les familles de composés",
    resume: "Alcools, aldéhydes, acides carboxyliques : reconnaître les groupes.",
    lecon: [
      { titre: "Le carbone", html: `<p>La chimie organique étudie les composés du <strong>carbone</strong>. Le carbone forme 4 liaisons.</p>` },
      { titre: "Les familles et leurs groupes", html: `<ul><li><strong>Alcool</strong> : groupe −OH</li><li><strong>Aldéhyde</strong> : groupe −CHO</li><li><strong>Acide carboxylique</strong> : groupe −COOH</li></ul><p>Exemples : éthanol (alcool), éthanal (aldéhyde), acide éthanoïque (acide).</p>` },
    ],
    retenir: ["Chimie organique = composés du carbone.", "Alcool : −OH ; aldéhyde : −CHO ; acide : −COOH.", "Le carbone fait 4 liaisons."],
    exercices: [
      { enonce: "Quel groupe caractérise un alcool ?", correction: "Le groupe <strong>−OH</strong>." },
      { enonce: "Cite un exemple d'acide carboxylique.", correction: "L'<strong>acide éthanoïque</strong> (vinaigre)." },
    ],
    quiz: [
      { q: "Le groupe −OH caractérise…", choix: ["un aldéhyde", "un alcool", "un acide", "un sel"], bonne: 1, explication: "Les alcools portent le groupe −OH." },
      { q: "Le groupe −COOH caractérise…", choix: ["un alcool", "un aldéhyde", "un acide carboxylique", "un ester"], bonne: 2, explication: "Les acides carboxyliques portent −COOH." },
      { q: "Combien de liaisons forme le carbone ?", choix: ["2", "3", "4", "6"], bonne: 2, explication: "Le carbone est tétravalent : 4 liaisons." },
    ]
  }
);

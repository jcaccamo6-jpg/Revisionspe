/* ============================================================================
   SVT Terminale — Révisions BAC (v5)
   Copyright (c) 2026 Joris Caccamo — Tous droits réservés.
   DONNÉES DU COURS : 10 THÈMES, 20 CHAPITRES, IDÉES CLÉS, ECE ET ANIMATIONS
   ============================================================================ */

const APP_META = Object.freeze({
  name: 'SVT Pocket — Spé Terminale BAC',
  version: '6.0.0',
  author: 'Joris Caccamo',
  year: 2026,
  copyright: '© 2026 Joris Caccamo — Tous droits réservés',
  license: 'Propriétaire — Usage personnel et éducatif uniquement'
});

const COURS_DATA = {
  definitions: {
    aneuploidie: { title: "Anomalie chromosomique (Aneuploïdie)", text: "Anomalie du nombre de chromosomes due à une non-disjonction en méiose : trisomie (3 exemplaires, ex. trisomie 21 / syndrome de Down) ou monosomie (1 seul exemplaire, ex. monosomie X / syndrome de Turner)." },
    auxine: { title: "Auxine et tropismes", text: "Hormone végétale synthétisée à l'apex qui stimule l'élongation cellulaire. Sa répartition asymétrique sous l'effet de la lumière ou de la gravité oriente la croissance (phototropisme, gravitropisme)." },
    brassage: { title: "Brassages inter et intrachromosomiques", text: "En prophase I de méiose, les chiasmas permettent des crossing-over (brassage intrachromosomique entre gènes liés). En anaphase I, la séparation aléatoire des paires de chromosomes homologues réalise le brassage interchromosomique (gènes indépendants)." },
    chronologie_rel: { title: "Principes de chronologie relative", text: "Superposition, recoupement, inclusion (ex. enclave de péridotite dans un basalte), continuité et identité paléontologique (fossiles stratigraphiques) permettent d'ordonner les événements géologiques sans âge chiffré." },
    clone: { title: "Clone cellulaire", text: "Ensemble de cellules génétiquement identiques issues d'une même cellule initiale par mitoses successives. En raison des erreurs rares de réplication (1/10⁹ nucléotides), un individu adulte est en réalité une mosaïque de clones." },
    co_inegal: { title: "Crossing-over inégal", text: "Échange inégal de portions de chromatides entre chromosomes homologues mal alignés en méiose. Il conduit à la duplication d'un gène sur un chromosome, à l'origine des familles multigéniques (ex. gènes des opsines)." },
    coevolution: { title: "Coévolution plante-pollinisateur", text: "Évolution conjointe des adaptations florales (nectar, pigments anthocyanes, forme de la corolle) et des caractères des animaux pollinisateurs (trompe de l'abeille), favorisant la pollinisation croisée." },
    d18o: { title: "Thermomètre isotopique δ¹⁸O", text: "Dans les glaces polaires, plus il fait froid, plus le δ¹⁸O est faible (pauvre en ¹⁸O lourd). Inversement, dans les foraminifères marins, plus il fait froid, plus le δ¹⁸O de l'océan et des tests calcaires est élevé." },
    derive: { title: "Dérive génétique", text: "Modification aléatoire de la fréquence des allèles d'une génération à l'autre, d'autant plus rapide et marquée que l'effectif de la population est faible (ex. maladie génétique fréquente chez les Afrikaners)." },
    domestication: { title: "Syndrome de domestication", text: "Ensemble des caractères sélectionnés par l'humain chez les plantes cultivées (perte de dispersion des graines, gigantisme des organes consommés, baisse de toxicité/amertume, ex. riz gluant, carotte)." },
    endosymbiose: { title: "Endosymbiose", text: "Association durable à bénéfice réciproque où un organisme vit à l'intérieur des cellules de son hôte. L'endocytose ancienne d'une bactérie respiratoire et d'une cyanobactérie a donné respectivement les mitochondries et les chloroplastes." },
    glycemie: { title: "Régulation de la glycémie", text: "Maintien de la glycémie autour de 1 g/L par le pancréas endocrine : l'insuline (cellules β) est hypoglycémiante (transporteurs GLUT et glycogénogenèse) ; le glucagon (cellules α) est hyperglycémiant (glycogénolyse hépatique)." },
    hw: { title: "Équilibre de Hardy-Weinberg", text: "Modèle théorique d'une population diploïde idéale (effectif infini, panmixie, absence de mutation, de migration, de sélection et de dérive) dans laquelle les fréquences alléliques et génotypiques restent constantes au fil des générations." },
    isochrone: { title: "Droite isochrone (Rb/Sr)", text: "Droite obtenue en reportant ⁸⁷Sr/⁸⁶Sr en fonction de ⁸⁷Rb/⁸⁶Sr pour différents minéraux d'une même roche. Son coefficient directeur a permet de calculer l'âge : t = ln(a + 1) / λ." },
    milankovitch: { title: "Paramètres orbitaux de Milankovitch", text: "Variations cycliques de l'orbite terrestre (excentricité 100 000 ans, obliquité 43 000 ans, précession 23 000 ans) modulant l'insolation et déclenchant des cycles glaciaire/interglaciaire amplifiés par les rétroactions (albédo, solubilité du CO₂)." },
    ophiolite: { title: "Ophiolite et métamorphisme HP-BT", text: "Fragments de lithosphère océanique charriés en altitude (péridotite, gabbro, basalte en coussins). Lors de la subduction, le gabbro se transforme en schiste vert (actinote + chlorite), schiste bleu (glaucophane) puis éclogite (grenat)." },
    pa: { title: "Potentiel d'action (PA)", text: "Inversion transitoire et polarisée du potentiel de membrane (-70 mV → +30 mV) obéissant à la loi du tout ou rien, propagée sans atténuation (> 50 m/s) le long de l'axone et codée en fréquence." },
    phenotype_etendu: { title: "Phénotype étendu", text: "Concept de Richard Dawkins désignant l'expression des gènes au-delà du corps de l'individu : constructions innées (barrage du castor, termitière) ou manipulation parasitaire (guêpe et coccinelle)." },
    photosynthese: { title: "Photosynthèse (2 phases)", text: "1. Phase photochimique (thylakoïdes) : oxydation de l'eau (2 H₂O + 2 R → 2 RH₂ + O₂) et synthèse d'ATP. 2. Phase chimique / cycle de Calvin (stroma) : fixation du CO₂ sur le RuBP par la RubisCO pour produire du glucose (18 ATP + 12 RH₂)." },
    sarcomere: { title: "Sarcomère et cycle de contraction", text: "Unité contractile de la myofibrille formée de filaments fins d'actine et épais de myosine. En présence de Ca²⁺ et d'ATP, les têtes de myosine s'attachent à l'actine, pivotent (hydrolyse d'ATP en ADP+Pi) et se détachent (nouvel ATP)." },
    seves: { title: "Xylème et Phloème", text: "Le xylème (cellules mortes lignifiées) transporte la sève brute (eau + ions minéraux) des racines vers les feuilles grâce à la transpiration. Le phloème (tubes criblés vivants) distribue la sève élaborée (sucres, acides aminés)." },
    somatique: { title: "Cellule somatique vs germinale", text: "Une cellule somatique constitue les tissus du corps : une mutation qui l'affecte n'est pas transmise à la descendance. Une cellule germinale donne naissance aux gamètes : sa mutation peut être transmise." },
    sommation: { title: "Sommation spatiale et temporelle", text: "Le corps cellulaire du motoneurone intègre en permanence les potentiels postsynaptiques excitateurs (PPSE) et inhibiteurs (PPSI). Si la somme dépasse le seuil d'excitation, des PA sont générés." },
    stress_aigu: { title: "Axe corticotrope et stress aigu", text: "1. Alarme (rapide) : hypothalamus → médullosurrénale → adrénaline. 2. Résistance (plus lente) : hypothalamus (CRH) → hypophyse (ACTH) → corticosurrénale → cortisol. 3. Résilience : rétrocontrôle négatif du cortisol." },
    thg: { title: "Transfert horizontal de gènes (THG)", text: "Transmission d'ADN d'un organisme à un autre sans reproduction (transformation bactérienne, conjugaison par plasmides, ou via des virus). Ex. : gène de la syncytine d'origine virale chez les mammifères." },
    wilson: { title: "Cycle de Wilson", text: "Cycle géodynamique complet d'ouverture et de fermeture océanique en 5 étapes : 1. Rifting, 2. Océanisation, 3. Subduction, 4. Collision (orogenèse), 5. Érosion." }
  },

  themes: [
    {
      id: "t1", num: "Thème 1", title: "Stabilité et variabilité des génomes", color: "emerald",
      ideeGenerale: "Montrer comment le monde vivant se diversifie génétiquement par mutations, brassages méiotiques, fécondation et accidents génétiques.",
      planBac: {
        notions: "Clone cellulaire, mutations et variabilité entre cellules, cellules somatiques / germinales, haploïde / diploïde, homozygote / hétérozygote, allèles dominants / récessifs / codominants, méiose et fécondation, brassages inter et intrachromosomiques, familles multigéniques, anomalies chromosomiques.",
        schemas: "Méiose complète sur le bout des doigts. Conventions d'écriture. Échiquiers et résultats : 1 gène, 2 gènes indépendants (4×25%), 2 gènes liés avec crossing-over. Crossing-over inégal et origine de la trisomie/monosomie.",
        exemples: "Pois (lisse/ridé), drosophile (lié au sexe / lié / indépendant), groupes sanguins (codominance A/B), mucoviscidose (CFTR, >412 allèles), BRCA (cancer du sein), opsines rétiniennes, trisomie 21 (Down), monosomie X (Turner)."
      },
      chapters: [
        {
          id: "t1-c1", num: "Chapitre 1", title: "L'origine du phénotype et la transmission du patrimoine", animId: "meiose",
          summary: [
            "Toutes les cellules d'un organisme proviennent de la cellule-œuf par mitoses successives et forment des [[clone|clones]] génétiquement identiques (ex. entérocytes intestinaux). Mais la réplication commet environ 1 erreur pour 10⁹ nucléotides copiés : sur 6 milliards de nucléotides et 10¹⁷ mitoses dans une vie, chaque individu est une mosaïque de clones.",
            "Une mutation dans une [[somatique|cellule somatique]] n'est pas transmise à la descendance, contrairement à une mutation dans une cellule germinale.",
            "Lors de la méiose (passage de 2n à n), deux mécanismes créent une immense diversité : le [[brassage|brassage intrachromosomique]] en prophase I (crossing-over au niveau des chiasmas entre gènes liés) et le brassage interchromosomique en anaphase I (disjonction aléatoire des paires homologues pour les gènes indépendants).",
            "La fécondation réunit au hasard deux gamètes haploïdes et rétablit la diploïdie. Selon les allèles reçus (homozygote ou hétérozygote), un allèle dominant masque un allèle récessif (ou les deux s'expriment en codominance, ex. A et B)."
          ],
          arguments: [
            "Observation microscopique des figures de méiose et des chiasmas dans des cellules de racines d'ail en croissance.",
            "Croisement monohybride du pois (lisse L / ridé r) : F1 100% lisse hétérozygote ; F2 donnant 75% lisses et 25% ridés.",
            "Croisement chez la drosophile avec gène lié au sexe : résultats différents entre mâles et femelles.",
            "Test-cross sur 2 gènes indépendants : 4 phénotypes équiprobables (4 × 25%) attestant du brassage interchromosomique.",
            "Test-cross sur 2 gènes liés : majorité de parentaux et faible proportion de recombinés témoignant de crossing-over rares."
          ],
          quiz: [
            { q: "Quel est le taux d'erreur moyen lors de la réplication de l'ADN ?", options: ["1 erreur pour 10³ nucléotides", "1 erreur pour 10⁹ nucléotides", "1 erreur pour 10¹⁷ nucléotides", "Aucune erreur"], answer: 1, exp: "Le taux d'erreur est d'environ 1 nucléotide pour 10⁹ nucléotides copiés." },
            { q: "Un test-cross impliquant deux gènes indépendants donne :", options: ["75% parentaux et 25% recombinés", "100% d'individus homogènes", "4 phénotypes équiprobables à 25% chacun", "Une différence selon le sexe"], answer: 2, exp: "La séparation aléatoire des paires de chromosomes homologues produit 4 types de gamètes équiprobables (25% chacun)." },
            { q: "À quel moment précis se produit le brassage intrachromosomique ?", options: ["En prophase I de méiose (chiasmas)", "En anaphase II de méiose", "Lors de la réplication", "À la fécondation"], answer: 0, exp: "Les crossing-over s'effectuent entre chromatides homologues appariées lors de la prophase I de méiose." },
            { q: "Une mutation survenue dans une cellule somatique :", options: ["Est transmise à 50% des enfants", "Est transmise uniquement aux filles", "N'est pas transmise à la descendance", "Provoque toujours une trisomie"], answer: 2, exp: "Seules les mutations affectant les cellules germinales peuvent être transmises à la descendance." }
          ]
        },
        {
          id: "t1-c2", num: "Chapitre 2", title: "Les accidents génétiques", animId: "meiose",
          summary: [
            "Lors d'un [[co_inegal|crossing-over inégal]] (mauvais alignement des chromosomes homologues en méiose), un chromosome reçoit un fragment supplémentaire tandis que l'autre le perd : cette duplication suivie de mutations indépendantes engendre une famille multigénique (ex. opsines).",
            "Des translocations entre chromosomes non homologues, des fusions ou des scissions modifient le caryotype et peuvent entraîner une spéciation.",
            "Une non-disjonction chromosomique en méiose entraîne des [[aneuploidie|anomalies du nombre de chromosomes]] : trisomies (ex. trisomie 21) ou monosomies (ex. monosomie X). La non-séparation de tout le lot suivie de fécondation provoque une polyploïdisation (fréquente chez les plantes).",
            "En génétique humaine, l'arbre généalogique, le diagnostic prénatal (clarté nucale, caryotype), le séquençage moléculaire et la bioinformatique permettent d'évaluer les risques et de dépister les maladies génétiques."
          ],
          arguments: [
            "Famille multigénique des opsines (pigments rétiniens humains) issue de duplications par crossing-over inégal.",
            "Trisomie 21 (syndrome de Down) et monosomie X (syndrome de Turner) illustrant des aneuploïdies viables.",
            "Polyploïdisation chez les plantes créant une barrière reproductive immédiate (spéciation).",
            "Séquençage du gène BRCA (risque de cancer du sein) et bases bioinformatiques recensant > 412 allèles du gène CFTR (mucoviscidose)."
          ],
          quiz: [
            { q: "Comment se forme une famille multigénique comme celle des opsines ?", options: ["Par fécondation entre deux espèces", "Par crossing-over inégal (duplication) puis mutations indépendantes", "Par perte d'un chromosome sexuel", "Par transfert horizontal bactérien"], answer: 1, exp: "Le crossing-over inégal duplique un gène ancestral ; les copies accumulent ensuite des mutations différentes." },
            { q: "Quelle est l'origine d'une trisomie 21 ?", options: ["Une mutation dans un entérocyte", "Une non-disjonction de chromosomes lors de la méiose", "Un crossing-over normal", "Une infection virale"], answer: 1, exp: "La non-disjonction produit un gamète possédant deux chromosomes 21 ; après fécondation le zygote en possède trois." },
            { q: "Le syndrome de Turner correspond à :", options: ["Une trisomie 21", "Une monosomie sur le chromosome sexuel X (X seul)", "Une mutation du gène CFTR", "Une polyploïdie humaine"], answer: 1, exp: "C'est la monosomie viable la plus courante chez l'humain (45 chromosomes, un seul X)." },
            { q: "Combien d'allèles du gène CFTR impliqués dans la mucoviscidose ont été identifiés par bioinformatique ?", options: ["2 allèles", "15 allèles", "Plus de 412 allèles", "Aucun"], answer: 2, exp: "La mutualisation des bases de données mondiales a permis de recenser plus de 412 allèles du gène CFTR." }
          ]
        }
      ]
    },
    {
      id: "t2", num: "Thème 2", title: "Diversification des génomes et évolution", color: "teal",
      ideeGenerale: "Montrer les mécanismes de diversification horizontale ou non génétique du vivant et comment les génomes évoluent dans les populations.",
      planBac: {
        notions: "Transferts horizontaux de gènes (transformation, conjugaison, virus), endosymbiose (mitochondries, chloroplastes), équilibre théorique de Hardy-Weinberg, forces évolutives (mutations, sélection naturelle/sexuelle, dérive génétique, migrations), spéciation, symbioses non héréditaires, phénotype étendu, transmission culturelle.",
        schemas: "Arbre phylogénétique avec transfert horizontal de gène. Endosymbiose (double membrane des organites). Explication de l'équilibre d'Hardy-Weinberg et de ses déséquilibres.",
        exemples: "Griffith (1928/1944), plasmides et résistance antibiotique, syncytine, Rhizobium et nodosités, Afrikaners (dérive), chant des pouillots d'Asie, lichen (pariétine), microbiote, guêpe/coccinelle, barrage du castor, mésanges et bouteilles de lait."
      },
      chapters: [
        {
          id: "t2-c1", num: "Chapitre 1", title: "La complexification des génomes", animId: "endosymbiose",
          summary: [
            "En dehors de la reproduction sexuée, les génomes se diversifient par [[thg|transferts horizontaux de gènes (THG)]] : transformation (ADN de bactéries mortes) ou conjugaison (échange de plasmides circulaires), à l'origine de bactéries multirésistantes aux antibiotiques.",
            "Les virus servent aussi de vecteurs en intégrant leur ADN au génome hôte (environ 10% d'ADN d'origine virale chez l'humain).",
            "L'[[endosymbiose|endosymbiose]] est une association intracellulaire à bénéfice réciproque. L'endocytose ancienne d'une bactérie respiratoire et d'une cyanobactérie a donné respectivement les mitochondries et les chloroplastes."
          ],
          arguments: [
            "Expériences de Griffith (1928) et Avery (1944) prouvant le transfert horizontal d'ADN entre souches bactériennes.",
            "Gène de la syncytine (placenta des mammifères) issu d'une ancienne intégration virale.",
            "Symbiose Fabacées / bactéries Rhizobium dans les nodosités racinaires (fixation d'azote contre sucres et protection).",
            "Preuves endosymbiotiques des mitochondries et chloroplastes : double membrane, taille bactérienne, ADN circulaire propre, division et expression génique autonomes."
          ],
          quiz: [
            { q: "Quelle est la part approximative d'ADN d'origine virale dans le génome humain ?", options: ["0,1%", "1%", "10%", "50%"], answer: 2, exp: "Environ 10% du génome humain provient d'anciennes intégrations virales (ex. syncytine)." },
            { q: "Quel argument prouve l'origine endosymbiotique des mitochondries et chloroplastes ?", options: ["Présence d'un noyau", "Double membrane et ADN circulaire de type bactérien", "Absence de ribosomes", "Immortalité cellulaire"], answer: 1, exp: "Double membrane, taille bactérienne, ADN circulaire et synthèse protéique autonome." },
            { q: "Dans les nodosités des Fabacées, que fournit Rhizobium à la plante ?", options: ["Du glucose", "De l'azote fixé", "De l'oxygène", "Des antibiotiques"], answer: 1, exp: "Rhizobium fixe l'azote atmosphérique indispensable à la plante et reçoit des sucres en retour." },
            { q: "L'échange direct d'un plasmide entre deux bactéries vivantes s'appelle :", options: ["La conjugaison", "La mitose", "La fécondation", "La transcription"], answer: 0, exp: "La conjugaison permet l'échange de plasmides entre bactéries vivantes." }
          ]
        },
        {
          id: "t2-c2", num: "Chapitre 2", title: "L'évolution des génomes dans les populations", animId: null,
          summary: [
            "Le modèle théorique de [[hw|Hardy-Weinberg]] décrit une population idéale en équilibre (effectif infini, fermée, panmixie, sans mutation, sélection ni dérive) où les fréquences alléliques restent constantes.",
            "Dans la réalité, 4 forces évolutives font évoluer les populations : mutations, sélection naturelle et sexuelle, [[derive|dérive génétique]] (aléatoire, amplifiée en petit effectif) et migrations.",
            "Selon la définition génétique de l'espèce, des populations séparées par un isolement reproducteur (géographique ou comportemental) n'échangent plus de flux de gènes et divergent jusqu'à la spéciation."
          ],
          arguments: [
            "Souris dont le pelage correspond à la couleur du sol : avantage sélectif face aux prédateurs (sélection naturelle).",
            "Afrikaners en Afrique du Sud : forte prévalence d'une maladie sanguine due à la dérive génétique dans une petite population fondatrice.",
            "Isolement reproducteur comportemental : variation du chant chez les pouillots d'Asie."
          ],
          quiz: [
            { q: "Laquelle de ces conditions n'appartient PAS au modèle de Hardy-Weinberg ?", options: ["Effectif infini", "Panmixie", "Forte sélection naturelle", "Absence de migration"], answer: 2, exp: "Hardy-Weinberg suppose l'absence totale de sélection, mutation, migration et dérive." },
            { q: "Dans quel cas la dérive génétique a-t-elle l'effet le plus marqué ?", options: ["Très grand effectif", "Très petit effectif", "Uniquement chez les plantes", "Forte sélection"], answer: 1, exp: "Plus la population est petite, plus le hasard modifie rapidement les fréquences alléliques." },
            { q: "Qu'est-ce qui conduit à une spéciation ?", options: ["La panmixie", "La rupture durable des flux de gènes (isolement reproducteur)", "La mitose", "Les clones"], answer: 1, exp: "L'isolement reproducteur interrompt les flux de gènes entre populations qui divergent génétiquement." },
            { q: "Le chant des pouillots d'Asie illustre :", options: ["Un transfert horizontal", "Un isolement comportemental", "Une endosymbiose", "Une trisomie"], answer: 1, exp: "Les différences de chant empêchent l'accouplement entre populations voisines." }
          ]
        },
        {
          id: "t2-c3", num: "Chapitre 3", title: "Des mécanismes de diversification non génétique", animId: null,
          summary: [
            "Des organismes acquièrent de nouveaux phénotypes sans modifier leur ADN : symbioses non héréditaires (génomes séparés, ex. lichen ou microbiote) et parasitisme modifiant le comportement de l'hôte.",
            "Le [[phenotype_etendu|phénotype étendu]] (Richard Dawkins) désigne l'expression des gènes à travers des constructions innées ou des comportements dans l'environnement.",
            "Chez les animaux sociaux, des comportements acquis se transmettent par imitation horizontale ou par apprentissage vertical parents-enfants, constituant de véritables cultures."
          ],
          arguments: [
            "Lichen (algue + champignon) : synthèse de pariétine anti-UV propre à l'association.",
            "Microbiote intestinal humain : acquis à l'accouchement et à l'allaitement, diversifié par l'alimentation.",
            "Guêpe injectant un virus à ARN qui manipule la coccinelle maculée pour lui faire couver ses œufs.",
            "Barrage du castor et termitière (phénotype étendu de Dawkins).",
            "Mésanges ouvrant les bouteilles de lait en Angleterre (imitation horizontale) vs rouge-gorge solitaire ; outils des chimpanzés (transmission verticale)."
          ],
          quiz: [
            { q: "Pourquoi le lichen est-il une innovation évolutive non génétique ?", options: ["Fusion des noyaux", "Production de pariétine anti-UV propre à l'association sans échange d'ADN", "Transmission par gamètes", "Mutation virale"], answer: 1, exp: "Algue et champignon gardent des génomes distincts mais font émerger un métabolisme inédit." },
            { q: "Pourquoi l'ouverture des bouteilles de lait s'est-elle répandue chez les mésanges mais pas chez le rouge-gorge ?", options: ["Gène absent", "Mésange sociale (imitation) vs rouge-gorge solitaire", "Taille du bec", "Endosymbiose"], answer: 1, exp: "La transmission horizontale d'un comportement acquis exige un partage d'expérience en groupe." },
            { q: "Lequel illustre le « phénotype étendu » de Dawkins ?", options: ["Couleur des yeux", "Barrage construit par le castor", "Trisomie 21", "Conjugaison"], answer: 1, exp: "C'est une construction innée gouvernée par les gènes hors du corps de l'individu." },
            { q: "Comment le microbiote est-il principalement acquis ?", options: ["Par les spermatozoïdes", "À l'accouchement, l'allaitement et par l'alimentation", "Par les vaccins", "Par méiose"], answer: 1, exp: "Il est transmis de manière non génétique dès la naissance et diversifié par l'alimentation." }
          ]
        }
      ]
    },
    {
      id: "t3", num: "Thème 3", title: "Le passé géologique de la Terre", color: "amber",
      ideeGenerale: "Comprendre comment on reconstitue et date l'histoire géologique de la Terre (4,5 Ga) par l'étude des roches et des structures.",
      planBac: {
        notions: "Principes de chronologie relative, construction de l'échelle stratigraphique, datation absolue (équation générale, demi-vie, chronomètres Rb/Sr droite isochrone et K/Ar), ophiolites, métamorphisme HP-BT (schistes verts, schistes bleus, éclogites), marges passives, cycle de Wilson.",
        schemas: "Un schéma simple pour chaque principe de chronologie relative. Courbe de désintégration radioactive et droite isochrone Rb/Sr. Indices d'un ancien océan et cycle de Wilson.",
        exemples: "Enclave de péridotite dans basalte, Toarcien (ammonites), volcans d'Auvergne, Alpes (ophiolites, actinote/chlorite, glaucophane, grenat), Massif central / Armoricain (orogenèse hercynienne)."
      },
      chapters: [
        {
          id: "t3-c1", num: "Chapitre 1", title: "La datation des événements", animId: "isochrone",
          summary: [
            "La [[chronologie_rel|chronologie relative]] repose sur 5 principes (superposition, recoupement, inclusion, continuité, identité paléontologique) et permet de construire l'échelle stratigraphique (ères, périodes, étages, stratotypes à clou d'or).",
            "La datation absolue utilise la décroissance radioactive irréversible N(t) = N₀·e^(-λt) (demi-vie T₁/₂ = ln(2)/λ) à partir de la fermeture du système (cristallisation ou mort).",
            "Méthodes clés : K/Ar (⁴⁰K → ⁴⁰Ar, F₀ = 0), Rb/Sr (⁸⁷Rb → ⁸⁷Sr avec [[isochrone|droite isochrone]] t = ln(a+1)/λ) et U/Pb (droite concordia sur zircons)."
          ],
          arguments: [
            "Inclusion : enclave de péridotite plus ancienne que le basalte qui l'entoure.",
            "Toarcien (Jurassique) défini par des ammonites stratigraphiques.",
            "Volcans d'Auvergne : couplage chronologie relative et datation absolue K/Ar (T₁/₂ = 1,31 Ga) ; ¹⁴C (< 40 000 ans) ; U/Pb (zircons, 4,53 Ga)."
          ],
          quiz: [
            { q: "Une faille recoupe A, B et C mais s'arrête sous D. Elle est :", options: ["Plus ancienne que A", "Postérieure à C et antérieure à D", "Plus récente que D", "Indatable"], answer: 1, exp: "Principes de recoupement et de superposition." },
            { q: "Pourquoi utilise-t-on une droite isochrone pour Rb/Sr ?", options: ["Rb est un gaz", "Les quantités initiales de père et fils sont inconnues", "Demi-vie trop courte", "Pas de Sr dans les roches"], answer: 1, exp: "On mesure plusieurs minéraux d'une même roche et la pente a donne l'âge t = ln(a+1)/λ." },
            { q: "Quel couple date un os âgé de 15 000 ans ?", options: ["U/Pb", "Rb/Sr", "¹⁴C/¹⁴N", "K/Ar"], answer: 2, exp: "Le ¹⁴C (T₁/₂ = 5 730 ans) date la matière organique < 40 000 ans." },
            { q: "Que signifie la « fermeture du système » ?", options: ["Fin de la radioactivité", "Arrêt des échanges chimiques avec l'extérieur (ex. cristallisation)", "Érosion totale", "Apparition d'un fossile"], answer: 1, exp: "C'est l'instant t = 0 à partir duquel les isotopes restent piégés." }
          ]
        },
        {
          id: "t3-c2", num: "Chapitre 2", title: "L'histoire mouvementée de la Terre", animId: "wilson",
          summary: [
            "La lithosphère océanique a moins de 200 Ma alors que la continentale atteint 4,3 Ga. Les chaînes de montagnes (Alpes, chaîne hercynienne) montrent des traces de compression (plis, failles inverses, métamorphisme).",
            "Les [[ophiolite|ophiolites alpines]] (péridotite, gabbro, basalte en coussins, sédiments) prouvent l'existence d'un ancien océan. D'Ouest en Est, les métagabbros montrent un métamorphisme HP-BT croissant.",
            "Les marges passives (failles normales, blocs basculés, sédiments pré-, syn- en éventail et post-rift) témoignent de la fragmentation initiale. L'ensemble forme le [[wilson|cycle de Wilson]]."
          ],
          arguments: [
            "Reconnaissance des faciès : schistes verts (actinote + chlorite verdâtres), schistes bleus (glaucophane bleu en LPNA en auréole autour du pyroxène), éclogites (grenats rouges, toujours noirs en LPA).",
            "Blocs basculés et sédiments syn-rift en éventail retrouvés en altitude dans les Alpes.",
            "Cycle de Wilson en 5 étapes : Rifting → Océanisation → Subduction → Collision → Érosion."
          ],
          quiz: [
            { q: "Quel minéral caractérise le faciès des schistes bleus ?", options: ["Olivine", "Glaucophane", "Calcite", "Quartz"], answer: 1, exp: "Le glaucophane (bleu en LPNA) marque l'enfouissement HP-BT en subduction." },
            { q: "Dans quel ordre se déposent les sédiments d'un rift ?", options: ["Post → Syn → Pré", "Pré-rift → Syn-rift (en éventail) → Post-rift", "Syn → Pré → Post", "Uniquement après collision"], answer: 1, exp: "Les sédiments syn-rift en éventail accompagnent le basculement des blocs." },
            { q: "Quelle est la séquence exacte du cycle de Wilson ?", options: ["Subduction → Rifting → Collision → Érosion → Océanisation", "Rifting → Océanisation → Subduction → Collision → Érosion", "Collision → Érosion → Subduction → Rifting → Océanisation", "Océanisation → Rifting → Érosion → Collision → Subduction"], answer: 1, exp: "Fracturation, ouverture océanique, fermeture par subduction, collision puis érosion." },
            { q: "Comment reconnaît-on un grenat en LPA au microscope polarisant ?", options: ["Bleu vif", "Gros blocs toujours noirs (isotropes) en LPA", "Fibreux vert", "Invisible"], answer: 1, exp: "Le grenat reste toujours éteint (noir) en lumière polarisée analysée." }
          ]
        }
      ]
    },
    {
      id: "t4", num: "Thème 4", title: "L'organisation fonctionnelle des plantes à fleurs", color: "green",
      ideeGenerale: "Comprendre comment la structure, la croissance et le métabolisme photosynthétique des plantes répondent aux contraintes de la vie fixée.",
      planBac: {
        notions: "Appareil végétatif (feuille, racine, xylème, phloème), adaptations (saisons, manque d'eau, prédateurs), développement (mitose et élongation), méristèmes, auxine, photosynthèse (phase claire photochimique, phase sombre cycle de Calvin), devenir de la matière organique (cellulose, lignine, stockage).",
        schemas: "Schéma fonctionnel de l'appareil végétatif (surfaces d'échange + sèves). Coupe de feuille et racine (poils absorbants/mycorhize). Auxine et phototropisme. Schéma complet de la photosynthèse et coupe d'arbre (lignine/cellulose).",
        exemples: "Oyat (cryptes), houx/acacia (épines), séquoia, expérience de Sachs, chromatographie des pigments, EXAO, expérience de Hill, marquage CO₂ (Calvin), ail-lavande / lugol."
      },
      chapters: [
        {
          id: "t4-c1", num: "Chapitre 1", title: "Anatomie, croissance et développement des plantes", animId: "auxine",
          summary: [
            "La plante maximise ses surfaces d'échange : feuilles (cuticule, parenchyme palissadique/lacuneux, stomates surtout en face inférieure) et racines (poils absorbants et mycorhizes symbiotiques).",
            "Deux tissus conducteurs : le [[seves|xylème]] (cellules mortes lignifiées, sève brute ascendante aspirée par transpiration) et le phloème (tubes criblés vivants, sève élaborée).",
            "Croissance grâce aux méristèmes apicaux (mitoses) suivis d'élongation cellulaire et différenciation en phytomères, contrôlés par l'[[auxine|auxine]] (phototropisme, gravitropisme)."
          ],
          arguments: [
            "Densité stomatique : ~500 stomates/mm² sur l'épiderme inférieur contre < 10/mm² au-dessus.",
            "TP soja : un poil absorbant multiplie par 10 la surface d'échange cellulaire racinaire.",
            "Adaptations : oyat (feuille repliée, stomates en cryptes), séquoia (incendies), acacia/houx (épines), ortie (poils urticants), annuelles (graines) vs vivaces (bourgeons à écailles, bulbes).",
            "Expérience de Sachs (traits au feutre sur racine) et culture de soja à l'horizontale (gravitropisme)."
          ],
          quiz: [
            { q: "Quelle est la particularité des vaisseaux du xylème ?", options: ["Cellules vivantes vertes", "Cellules mortes à paroi renforcée par de la lignine", "Transportent uniquement du glucose", "Uniquement dans les fleurs"], answer: 1, exp: "La lignine rigidifie et imperméabilise les parois des cellules mortes du xylème." },
            { q: "Comment l'oyat limite-t-il ses pertes d'eau ?", options: ["Stomates ouverts la nuit", "Feuilles enroulées et stomates protégés dans des cryptes", "Absence de cuticule", "Sans racines"], answer: 1, exp: "Les cryptes et l'enroulement limitent la transpiration en milieu sec et venté." },
            { q: "Que montre l'expérience de Sachs sur une racine ?", options: ["Croissance par la base", "Croissance par élongation cellulaire juste derrière le méristème", "Blocage par l'auxine", "Photosynthèse racinaire"], answer: 1, exp: "Les repères s'écartent spécifiquement dans la zone d'élongation." },
            { q: "Par quel facteur un poil absorbant multiplie-t-il la surface d'échange ?", options: ["Par 2", "Par 10", "Par 100", "Il la réduit"], answer: 1, exp: "Mesuré en TP sur racine de soja : surface multipliée par 10." }
          ]
        },
        {
          id: "t4-c2", num: "Chapitre 2", title: "Production et utilisation de la matière organique", animId: "photosynthese",
          summary: [
            "Autotrophes au carbone : 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂. La [[photosynthese|photosynthèse]] se déroule dans le chloroplaste en deux phases couplées.",
            "Phase photochimique (thylakoïdes) : pigments (80% chlorophylles a/b, 20% caroténoïdes), chlorophylle a centre réactionnel, oxydation de l'eau (2 H₂O + 2 R → 2 RH₂ + O₂), gradient H⁺ et ATP-synthase.",
            "Phase chimique / cycle de Calvin (stroma) : fixation du CO₂ sur le RuBP par la RubisCO → 2 APG réduits en trioses phosphates (18 ATP et 12 RH₂ par glucose). Exportation par phloème, parois (cellulose, lignine/bois), stockage (amidon, saccharose) et molécules d'interaction."
          ],
          arguments: [
            "Chromatographie séparant chlorophylles a/b, xanthophylle et carotène.",
            "Expérience de Hill (chloroplastes éclairés + accepteur R → dégagement d'O₂ sans CO₂) et EXAO.",
            "Expérience ail-lavande et test au lugol révélant l'amidon dans les chloroplastes et tubercules.",
            "Interactions écologiques : tanins toxiques (cerise), nectar attractif, éthylène volatil des acacias."
          ],
          quiz: [
            { q: "Où se déroule la phase photochimique (claire) ?", options: ["Dans le stroma", "Dans la membrane des thylakoïdes", "Dans la paroi", "Dans les mitochondries"], answer: 1, exp: "Photosystèmes et ATP-synthases sont dans la membrane des thylakoïdes." },
            { q: "Quelle enzyme fixe le CO₂ sur le RuBP dans le cycle de Calvin ?", options: ["Amylase", "RubisCO", "Dystrophine", "Insuline"], answer: 1, exp: "La RubisCO catalyse la fixation du carbone minéral dans le stroma." },
            { q: "Combien d'ATP et de RH₂ faut-il pour produire 1 molécule de glucose ?", options: ["2 ATP et 2 RH₂", "6 ATP et 6 RH₂", "18 ATP et 12 RH₂", "36 ATP et 10 RH₂"], answer: 2, exp: "6 tours de cycle de Calvin consomment 18 ATP et 12 RH₂." },
            { q: "Quel réactif colore l'amidon en bleu-violet ?", options: ["Réactif de Hill", "Lugol (eau iodée)", "Fehling à froid", "Bleu de méthylène"], answer: 1, exp: "Le lugol met en évidence les grains d'amidon." }
          ]
        }
      ]
    },
    {
      id: "t5", num: "Thème 5", title: "La reproduction des plantes, entre vie fixée et mobilité", color: "pink",
      ideeGenerale: "Comprendre comment des organismes fixés réalisent la rencontre des gamètes et conquièrent de nouveaux territoires.",
      planBac: {
        notions: "Reproduction asexuée, la fleur (reproduction sexuée), auto-incompatibilité, transport du pollen et coévolution, formation et dispersion des graines, conditions de germination.",
        schemas: "Reproduction asexuée (fraisier/stolon). Structure d'une fleur + diagramme floral + germination tube pollinique. Germination d'une graine (maïs / amylase).",
        exemples: "Stolon fraisier, tubercule pomme de terre, bulbilles kalanchoé, pollinisation zoogame (abeille) / anémogame (peuplier, pissenlit), dispersion (cerise, pissenlit, noix de coco, bardane)."
      },
      chapters: [
        {
          id: "t5-c1", num: "Chapitre 1", title: "Des structures pour former de nouveaux individus", animId: "repro_plante",
          summary: [
            "Reproduction asexuée (végétative) : multiplication rapide et conforme reposant sur la totipotence cellulaire et la croissance indéfinie (clones, vulnérables aux pathogènes).",
            "Reproduction sexuée : la fleur (sépales, pétales, étamines/pollen, pistil/ovules). Le pollen germe sur le stigmate en un tube pollinique jusqu'à l'ovaire.",
            "Des mécanismes (auto-incompatibilité génétique, décalage de maturité) limitent l'autofécondation et favorisent la fécondation croisée et le brassage génétique."
          ],
          arguments: [
            "Stolons du fraisier, tubercules de pomme de terre, bulbilles de kalanchoé, bouturage/marcottage.",
            "Dissection florale, diagramme floral et gènes contrôlant l'organisation florale.",
            "Observation microscopique de la germination d'un tube pollinique."
          ],
          quiz: [
            { q: "Sur quelle propriété cellulaire repose la reproduction asexuée ?", options: ["Polyploïdie", "Totipotence des cellules végétales", "Absence de paroi", "Photosynthèse"], answer: 1, exp: "Les cellules végétales peuvent se dédifférencier et régénérer une plante entière." },
            { q: "Inconvénient majeur de la reproduction asexuée ?", options: ["Trop coûteuse", "Clones tous sensibles aux mêmes pathogènes", "Exige 2 parents", "Empêche la croissance"], answer: 1, exp: "L'absence de diversité génétique fragilise la population face aux aléas." },
            { q: "Quel mécanisme favorise la fécondation croisée ?", options: ["Fermeture des pétales", "Auto-incompatibilité génétique et décalage de maturité", "Stolons", "Absence d'étamines"], answer: 1, exp: "Il empêche l'autopollinisation et assure le brassage génétique." },
            { q: "Qu'est-ce qui conduit le gamète mâle jusqu'à l'ovule ?", options: ["Le xylème", "Le tube pollinique", "Le stolon", "Le sépale"], answer: 1, exp: "Le grain de pollen émet un tube pollinique à travers le style jusqu'à l'ovaire." }
          ]
        },
        {
          id: "t5-c2", num: "Chapitre 2", title: "De nouveaux individus pour de nouveaux territoires", animId: "repro_plante",
          summary: [
            "Pollinisation par le vent (anémogamie) ou par les animaux (zoogamie), fruit d'une [[coevolution|coévolution]] (nectar, anthocyanes).",
            "Après fécondation, l'ovaire devient fruit et les ovules deviennent graines déshydratées. La structure du fruit répond au mode de dispersion (vent, eau, animaux / mutualisme).",
            "Germination : réhydratation (parfois après coup de froid) → signal de l'embryon → synthèse d'amylase → digestion de l'amidon en glucose → croissance de la plantule."
          ],
          arguments: [
            "Zoogamie (abeille, nectar, anthocyanes) vs anémogamie (chatons de peuplier, pollen à ballonnets).",
            "Dispersion : cerise (fruit charnu, mutualisme), pissenlit (vent), noix de coco (eau), bardane (pelage).",
            "Schéma de germination de la graine de maïs (embryon → signal → amylase → glucose)."
          ],
          quiz: [
            { q: "La relation cerisier / oiseau mangeur de cerises est :", options: ["Un parasitisme", "Un mutualisme", "Une compétition", "Une endosymbiose"], answer: 1, exp: "Bénéfice réciproque : nourriture pour l'oiseau, dispersion des noyaux pour l'arbre." },
            { q: "Quelle enzyme digère l'amidon de la graine lors de la germination ?", options: ["RubisCO", "Amylase", "Insuline", "Myosine"], answer: 1, exp: "L'amylase hydrolyse l'amidon de l'albumen en glucose utilisable par la plantule." },
            { q: "Pourquoi placer certaines graines au froid avant semis ?", options: ["Tuer les bactéries", "Lever la dormance en simulant l'hiver", "Augmenter la chlorophylle", "Bloquer l'eau"], answer: 1, exp: "Certaines graines exigent un signal externe (froid, photopériode) pour germer." },
            { q: "La pollinisation par le vent s'appelle :", options: ["Zoogamie", "Anémogamie", "Germination", "Autofécondation"], answer: 1, exp: "Anémogamie = transport du pollen par le vent." }
          ]
        }
      ]
    },
    {
      id: "t6", num: "Thème 6", title: "La domestication des plantes", color: "lime",
      ideeGenerale: "Comprendre comment la sélection humaine a transformé les plantes sauvages en variétés cultivées et ses conséquences sur la diversité génétique.",
      planBac: {
        notions: "Les débuts de la domestication (sélection empirique), généralisation de la domestication (croisements dirigés, hybrides F1, perte de diversité génétique).",
        schemas: "Comparaison plante sauvage / domestiquée (syndrome de domestication et goulot d'étranglement génétique).",
        exemples: "Riz gluant (sélection d'une mutation allélique modifiant l'amidon) et carotte cultivée (racine charnue, perte d'amertume)."
      },
      chapters: [
        {
          id: "t6-c1", num: "Chapitre 1", title: "Les débuts et la généralisation de la domestication", animId: "domestication",
          summary: [
            "Depuis le Néolithique, l'humain sélectionne des mutations favorables : perte de dispersion des graines, gigantisme des organes consommés, baisse de toxicité/amertume ([[domestication|syndrome de domestication]]).",
            "Cette sélection entraîne une baisse de diversité allélique par rapport aux populations sauvages.",
            "L'agriculture moderne généralise cette démarche via les croisements de lignées pures (hybrides F1 à vigueur hybride), la polyploïdisation et les biotechnologies."
          ],
          arguments: [
            "Riz gluant : sélection d'un allèle muté modifiant la composition en amidon du grain.",
            "Carotte cultivée : sélection sur la taille de la racine, la couleur (caroténoïdes) et la perte d'amertume.",
            "Enjeu de conservation des espèces sauvages apparentées (réservoir d'allèles de résistance)."
          ],
          quiz: [
            { q: "Qu'est-ce que le « syndrome de domestication » ?", options: ["Une maladie virale", "Les traits communs sélectionnés par l'humain (taille, non-dispersion, baisse d'amertume)", "Le retour à l'état sauvage", "Le bouturage"], answer: 1, exp: "Ensemble des caractères sélectionnés empiriquement pour faciliter récolte et consommation." },
            { q: "Conséquence génétique majeure de la domestication ?", options: ["Hausse des allèles", "Diminution de la diversité génétique", "Apparition de chloroplastes", "Arrêt de la méiose"], answer: 1, exp: "La sélection directionnelle crée un goulot d'étranglement génétique." },
            { q: "Comment obtient-on des hybrides F1 ?", options: ["Autofécondation", "Croisement de deux lignées pures complémentaires", "Culture à l'obscurité", "Antibiotiques"], answer: 1, exp: "Le croisement de 2 lignées pures homozygotes donne une F1 homogène et vigoureuse." },
            { q: "Le riz gluant illustre :", options: ["Une endosymbiose", "La sélection d'une mutation allélique sur la synthèse d'amidon", "Une zoogamie", "Un métamorphisme"], answer: 1, exp: "Mutation sélectionnée par les agriculteurs pour sa texture collante." }
          ]
        }
      ]
    },
    {
      id: "t7", num: "Thème 7", title: "Les climats de notre planète", color: "sky",
      ideeGenerale: "Reconstituer les climats du passé à différentes échelles de temps, comprendre leurs causes (orbite, tectonique, rétroactions) et envisager les climats futurs.",
      planBac: {
        notions: "Pollens et spectres polliniques, δ¹⁸O (glaces et foraminifères), indice stomatique, paramètres orbitaux (Milankovitch) et rétroactions (albédo, solubilité CO₂), climats aux temps géologiques (Carbonifère, Crétacé, Cénozoïque), réchauffement anthropique et actions.",
        schemas: "Attention aux axes des graphiques (parfois inversés !). Schéma de rétroaction positive (albédo, CO₂). Schéma incluant des indices de terrain (tillite, charbon, évaporite).",
        exemples: "Glaciation Carbonifère (charbon de Saint-Étienne, tillites, orogenèse hercynienne), chaleur Crétacé (évaporites, bauxites, dorsales), refroidissement Cénozoïque (Alpes, courant circumpolaire), EXAO solubilité CO₂, renouée du Japon."
      },
      chapters: [
        {
          id: "t7-c1", num: "Chapitre 1", title: "L'étude des climats du passé", animId: "climat",
          summary: [
            "Sur les 800 000 dernières années : diagrammes polliniques (paléobiomes), [[d18o|δ¹⁸O]] (faible dans la glace froide, élevé dans les foraminifères en période froide), bulles d'air piégées à 80 m (CO₂) et indice stomatique.",
            "Cycles glaciaire/interglaciaire déclenchés par [[milankovitch|Milankovitch]] (100 ka, 43 ka, 23 ka) et amplifiés par les rétroactions positives (albédo des glaces, solubilité océanique du CO₂).",
            "Sur 540 Ma : tectonique et bilan radiatif expliquent la glaciation du Carbonifère, le réchauffement du Crétacé et le refroidissement du Cénozoïque."
          ],
          arguments: [
            "Carbonifère : tillites, roches moutonnées ; baisse CO₂ par altération hercynienne + piégeage de matière organique (charbon de Saint-Étienne) + Pangée.",
            "Crétacé : évaporites, bauxites ; volcanisme intense des dorsales (CO₂ ↑) puis refroidissement par transgression marine et altération.",
            "Cénozoïque : altération alpine + courant circumpolaire antarctique (calotte polaire, albédo fort).",
            "EXAO en classe : mesure de la concentration en CO₂ dissous dans l'eau selon la température."
          ],
          quiz: [
            { q: "En période glaciaire, comment évolue δ¹⁸O dans les glaces et dans les foraminifères ?", options: ["Augmente dans les deux", "Diminue dans les glaces, augmente dans les foraminifères", "Augmente dans les glaces, diminue dans l'océan", "Constant"], answer: 1, exp: "Le ¹⁸O lourd s'évapore peu : il reste concentré dans l'océan et manque dans la neige polaire." },
            { q: "Comment varie l'indice stomatique quand le CO₂ augmente ?", options: ["Il augmente", "Il diminue", "Dépend de l'altitude", "Nul"], answer: 1, exp: "Corrélation négative : plus il y a de CO₂, moins la feuille a besoin de stomates." },
            { q: "Quelle roche atteste d'anciens glaciers au Carbonifère ?", options: ["Bauxite", "Tillite", "Basalte en coussins", "Éclogite"], answer: 1, exp: "Les tillites et roches moutonnées témoignent du passage de glaciers." },
            { q: "Pourquoi l'océan froid amplifie-t-il un refroidissement ?", options: ["Il dissout plus de CO₂ atmosphérique (effet de serre ↓)", "Il libère du méthane", "Il gèle entièrement", "Albédo 100%"], answer: 0, exp: "La solubilité du CO₂ augmente à basse température, retirant du CO₂ de l'atmosphère." }
          ]
        },
        {
          id: "t7-c2", num: "Chapitre 2", title: "Faire face aux climats de demain", animId: "climat",
          summary: [
            "Le réchauffement rapide depuis 150 ans est dû aux combustibles fossiles (CO₂). Modèles dès 1980, GIEC (1988), Kyoto (1997).",
            "Conséquences : effondrement de la biodiversité (habitats détruits, espèces invasives), stress hydrique, baisse des rendements agricoles, déplacements de maladies et migrants climatiques.",
            "Deux leviers : atténuation (baisse GES, transition énergétique, captage CO₂) et adaptation (nouvelles cultures et pratiques)."
          ],
          arguments: [
            "Repères : modèles (1980), création du GIEC (1988), accords de Kyoto (1997).",
            "Espèce invasive en France : renouée du Japon envahissant les bords de rivières.",
            "Distinction atténuation (causes) vs adaptation (conséquences déjà engagées)."
          ],
          quiz: [
            { q: "Année de création du GIEC ?", options: ["1968", "1988", "2005", "2015"], answer: 1, exp: "Le GIEC a été créé en 1988." },
            { q: "Quelle action relève de l'atténuation ?", options: ["Construire une digue", "Remplacer le charbon par des énergies décarbonées", "Climatiser", "Importer de l'eau"], answer: 1, exp: "L'atténuation réduit à la source les émissions de GES." },
            { q: "Espèce invasive citée dans le cours ?", options: ["Séquoia", "Renouée du Japon", "Oyat", "Pois"], answer: 1, exp: "La renouée du Japon colonise les berges et élimine les espèces locales." },
            { q: "Cause principale du réchauffement depuis 150 ans ?", options: ["Excentricité", "Combustion des énergies fossiles", "Baisse solaire", "Orogenèse"], answer: 1, exp: "Le rejet de CO₂ fossile déséquilibre le cycle du carbone." }
          ]
        }
      ]
    },
    {
      id: "t8", num: "Thème 8", title: "Mouvement musculaire et système nerveux", color: "indigo",
      ideeGenerale: "Comprendre les caractéristiques physiologiques permettant au système nerveux de contrôler les mouvements réflexes et volontaires.",
      planBac: {
        notions: "Réflexe myotatique, potentiel d'action, synapse neurone-neurone et neuromusculaire (distinguer potentiel de membrane dendritique, PA axonal et PA musculaire), commande volontaire, intégration PPSE/PPSI, oligodendrocytes et astrocytes, plasticité cérébrale.",
        schemas: "Schéma du réflexe myotatique avec zooms (PA, synapse neurone-neurone, plaque motrice) sur le bout des doigts. Commande volontaire et intégration PPSE/PPSI. Synapse avec drogue.",
        exemples: "Réflexe rotulien/achilléen + antagoniste, expérience de Magendie, axone géant de calmar, conotoxine, muscle de crabe + Ca²⁺, IRMf (AVC, plasticité), alcool et LSD."
      },
      chapters: [
        {
          id: "t8-c1", num: "Chapitre 1", title: "Le réflexe myotatique", animId: "reflexe",
          summary: [
            "Réponse involontaire, rapide et stéréotypée à l'étirement d'un muscle (rotulien/achilléen), avec relâchement du muscle antagoniste.",
            "Arc réflexe monosynaptique : fuseau neuromusculaire → neurone sensitif (ganglion rachidien, racine dorsale) → synapse dans la substance grise de la moelle épinière → motoneurone (racine ventrale) → plaque motrice.",
            "Codage électrique en fréquence de [[pa|potentiels d'action]] (+30 mV, loi du tout ou rien) dans l'axone ; codage chimique en concentration de neurotransmetteurs (acétylcholine à la plaque motrice) déclenchant des PA musculaires puis libération de Ca²⁺."
          ],
          arguments: [
            "Expérience de Magendie : racine dorsale sensitive / racine ventrale motrice.",
            "Axone géant de calmar : mise en évidence du seuil et de la loi du tout ou rien.",
            "Muscle de crabe (+ Ca²⁺ → contraction) et action bloquante de la conotoxine."
          ],
          quiz: [
            { q: "Pourquoi le réflexe myotatique est-il monosynaptique ?", options: ["Un seul muscle", "Une seule synapse entre neurone sensitif et motoneurone dans la moelle épinière", "Passe par le cerveau", "Sans neurotransmetteur"], answer: 1, exp: "Connexion directe sensitif → motoneurone dans la substance grise." },
            { q: "Codage de l'intensité dans l'axone puis dans la synapse ?", options: ["Amplitude puis fréquence", "Fréquence de PA puis concentration en neurotransmetteurs", "Uniquement Ca²⁺", "Vitesse du PA"], answer: 1, exp: "Fréquence de PA dans l'axone, concentration chimique dans la fente synaptique." },
            { q: "Neurotransmetteur de la plaque motrice ?", options: ["Dopamine", "Acétylcholine", "Cortisol", "GABA"], answer: 1, exp: "L'acétylcholine déclenche le PA musculaire et la libération de Ca²⁺." },
            { q: "Par quelle racine sortent les axones moteurs ?", options: ["Racine dorsale", "Racine ventrale", "Ganglion rachidien", "Bulbe"], answer: 1, exp: "Entrée sensitive dorsale, sortie motrice ventrale." }
          ]
        },
        {
          id: "t8-c2", num: "Chapitre 2", title: "Le mouvement volontaire", animId: "sommation",
          summary: [
            "Commandé par les aires motrices du cortex cérébral, soutenues par les cellules gliales : oligodendrocytes (gaine de myéline) et astrocytes (nutrition, régulation).",
            "Les voies motrices croisent au niveau du bulbe rachidien (décussation) : commande controlatérale.",
            "Le motoneurone médullaire réalise une [[sommation|sommation spatiale et temporelle]] des PPSE (+) et PPSI (-) issus du cerveau et des muscles."
          ],
          arguments: [
            "IRMf montrant l'activation des aires motrices controlatérales.",
            "Étude clinique de patients avec AVC (hémiplégie controlatérale) ou lésion de la moelle épinière (paralysie)."
          ],
          quiz: [
            { q: "Pourquoi un AVC à gauche paralyse-t-il le côté droit ?", options: ["Moelle absente", "Décussation des voies motrices au bulbe rachidien (controlatéral)", "Pas d'acétylcholine", "Réflexe inversé"], answer: 1, exp: "Les faisceaux moteurs croisent la ligne médiane au bulbe rachidien." },
            { q: "Rôle des oligodendrocytes ?", options: ["Adrénaline", "Former la gaine de myéline autour des axones", "Contracter le muscle", "Détruire les PA"], answer: 1, exp: "La myéline accélère la conduction des potentiels d'action." },
            { q: "Comment le motoneurone intègre-t-il les messages reçus ?", options: ["Garde le plus lent", "Sommation spatiale et temporelle des PPSE et PPSI", "Divise par 2", "Bloque tout"], answer: 1, exp: "Des PA partent si la somme atteint le seuil d'excitation." },
            { q: "Section complète de la moelle épinière ?", options: ["Paralysie volontaire sous la lésion mais réflexes locaux conservés", "Mort du cortex", "Force doublée", "Aucun effet"], answer: 0, exp: "Les ordres cérébraux ne passent plus, mais l'arc réflexe sous-jacent reste intact." }
          ]
        },
        {
          id: "t8-c3", num: "Chapitre 3", title: "Le cerveau au cours de la vie", animId: null,
          summary: [
            "La plasticité cérébrale permet de réorganiser les réseaux neuronaux lors de l'apprentissage, la mémorisation ou la rééducation post-AVC (elle diminue avec le vieillissement).",
            "Des substances exogènes (alcool, LSD) agissent sur les récepteurs aux neurotransmetteurs et dérèglent le circuit de la récompense (addictions, toxicité)."
          ],
          arguments: [
            "IRMf de réorganisation corticale après rééducation post-AVC.",
            "Action compétitive de l'alcool et du LSD au niveau des synapses."
          ],
          quiz: [
            { q: "Qu'est-ce que la plasticité cérébrale ?", options: ["Rigidité définitive", "Capacité du cerveau à remodeler ses connexions neuronales", "Division infinie des motoneurones", "Action des antibiotiques"], answer: 1, exp: "Remodelage synaptique tout au long de la vie." },
            { q: "Comment le LSD perturbe-t-il la synapse ?", options: ["Détruit la myéline", "Se fixe sur les récepteurs à la place des neurotransmetteurs naturels", "Bloque la respiration", "Coupe le sang"], answer: 1, exp: "Mimétisme moléculaire sur les récepteurs synaptiques." },
            { q: "Évolution de la plasticité avec l'âge ?", options: ["Nulle à 20 ans", "Persiste toute la vie mais diminue progressivement", "Augmente", "Uniquement médullaire"], answer: 1, exp: "Elle diminue avec le vieillissement mais reste stimulable." },
            { q: "Circuit déréglé par les drogues addictives ?", options: ["Fuseau neuromusculaire", "Circuit de la récompense", "Bulbe", "Rétine"], answer: 1, exp: "Suractivation du circuit de la récompense." }
          ]
        }
      ]
    },
    {
      id: "t9", num: "Thème 9", title: "Produire le mouvement", color: "rose",
      ideeGenerale: "Comprendre les mécanismes cellulaires de la contraction musculaire, l'origine de l'énergie (ATP) et la régulation des flux de glucose.",
      planBac: {
        notions: "Organisation du muscle (fibres, sarcomères), rôle ATP et Ca²⁺, respiration cellulaire (mitochondrie), fermentation lactique, aérobie vs anaérobie, diabètes type 1 et 2, régulation de la glycémie (insuline/glucagon, foie, pancréas, muscles).",
        schemas: "Contraction d'un sarcomère et cycle de la myosine. Schéma fonctionnel de la respiration cellulaire sur le bout des doigts. Maintien d'une valeur de consigne (glycémie).",
        exemples: "Myopathie de Duchenne (dystrophine), coupe de muscle, expérience contraction muscle d'huître (ECE), EXAO respiration, pancréas diabétique, expérience du foie lavé."
      },
      chapters: [
        {
          id: "t9-c1", num: "Chapitre 1", title: "La contraction musculaire", animId: "sarcomere",
          summary: [
            "Muscles striés squelettiques reliés aux os par tendons, organisés en faisceaux de fibres plurinucléées contenant des myofibrilles (suite de [[sarcomere|sarcomères]] actine/myosine).",
            "Contraction = glissement des filaments fins d'actine le long des filaments épais de myosine (sans raccourcissement des filaments).",
            "Le Ca²⁺ libère les sites sur l'actine ; la myosine (mécanoenzyme) réalise des cycles attachement – pivotement (hydrolyse ATP → ADP + Pi) – détachement (nouvel ATP)."
          ],
          arguments: [
            "Observation microscopique de fibres striées et mesure de longueur des sarcomères.",
            "ECE muscle d'huître : contraction bloquée sans Ca²⁺ ou avec un inhibiteur de synthèse d'ATP.",
            "Myopathie de Duchenne (mutation dystrophine sur X, 1 garçon/3 500) : perte d'ancrage cytosquelette/matrice → dégénérescence."
          ],
          quiz: [
            { q: "Que font les filaments d'actine et myosine lors de la contraction ?", options: ["Ils raccourcissent de moitié", "Ils coulissent sans changer de longueur", "Myosine dissoute", "Stries Z écartées"], answer: 1, exp: "Glissement relatif des filaments raccourcissant le sarcomère." },
            { q: "Rôle des ions Ca²⁺ ?", options: ["Remplacent l'ATP", "Libèrent les sites de fixation de la myosine sur l'actine", "Détachent la myosine", "Fabriquent la dystrophine"], answer: 1, exp: "Le Ca²⁺ démasque les sites sur l'actine." },
            { q: "Origine de la myopathie de Duchenne ?", options: ["Manque d'insuline", "Mutation du gène de la dystrophine", "Manque de calcium", "Lésion moelle"], answer: 1, exp: "Absence de dystrophine fragilisant la fibre musculaire." },
            { q: "Qu'est-ce qui détache la tête de myosine en fin de cycle ?", options: ["Fixation d'un nouvel ATP", "Sortie du Ca²⁺", "Un PA", "Acide lactique"], answer: 0, exp: "Sans nouvel ATP, la myosine reste accrochée à l'actine." }
          ]
        },
        {
          id: "t9-c2", num: "Chapitre 2", title: "L'origine de l'énergie de la contraction musculaire", animId: "respiration",
          summary: [
            "Hydrolyse de l'ATP (+ H₂O → ADP + Pi + 30,5 kJ/mol). Respiration cellulaire aérobie (C₆H₁₂O₆ + 6 O₂ + 6 H₂O → 6 CO₂ + 12 H₂O + 36 ATP, rendement ~36%) : 1. Glycolyse (hyaloplasme, 2 ATP), 2. Cycle de Krebs (matrice, CO₂ + R'H₂), 3. Chaîne respiratoire (membrane interne, O₂ + ATP-synthase).",
            "Fermentation lactique anaérobie (cytoplasme) : pyruvate → acide lactique régénérant R' (2 ATP, risque de crampes).",
            "À l'effort : ATP libre (quelques s) → phosphocréatine (~30 s) → anaérobie (fibres II, sprint) ou aérobie (fibres I, endurance). Cellules satellites (entraînement) vs danger des stéroïdes dopants."
          ],
          arguments: [
            "EXAO mesurant consommation d'O₂ et rejet de CO₂ (respiration) vs fermentation.",
            "Comparaison des rendements énergétiques : ~36% en respiration contre < 2% en fermentation.",
            "TP huître avec inhibiteur de production d'ATP."
          ],
          quiz: [
            { q: "Où se situe la chaîne respiratoire mitochondriale ?", options: ["Hyaloplasme", "Membrane interne de la mitochondrie", "Noyau", "Réticulum"], answer: 1, exp: "Transporteurs d'électrons et ATP-synthases sont dans la membrane interne." },
            { q: "Accepteur final d'électrons de la respiration ?", options: ["CO₂", "O₂", "Acide lactique", "Glycogène"], answer: 1, exp: "O₂ réoxyde R'H₂ en R' et forme H₂O." },
            { q: "Pourquoi la fermentation produit-elle seulement 2 ATP ?", options: ["Pas de glucose", "Oxydation incomplète du glucose (déchet organique : lactate)", "Dans la mitochondrie", "Trop d'O₂"], answer: 1, exp: "L'énergie chimique reste piégée dans l'acide lactique." },
            { q: "Fibres privilégiées en endurance ?", options: ["Fibres II", "Fibres I (aérobie, riches en mitochondries)", "Phosphocréatine seule", "Adipocytes"], answer: 1, exp: "Les fibres I soutiennent les efforts longs en aérobie." }
          ]
        },
        {
          id: "t9-c3", num: "Chapitre 3", title: "Les flux de glucose", animId: "glycemie",
          summary: [
            "La [[glycemie|glycémie]] est régulée autour de 1 g/L par le pancréas endocrine : insuline (cellules β, hypoglycémiante, canaux GLUT + glycogénogenèse) et glucagon (cellules α, hyperglycémiant, glycogénolyse hépatique).",
            "Seul le foie peut libérer du glucose dans le sang ; le muscle conserve son glycogène pour lui-même.",
            "Diabète de type 1 : destruction auto-immune des cellules β (insulino-dépendant). Diabète de type 2 : perte de sensibilité des récepteurs à l'insuline (insulinorésistance)."
          ],
          arguments: [
            "Expérience du foie lavé (Claude Bernard) prouvant le stockage/libération hépatique du glucose.",
            "Observation microscopique de pancréas de diabétique de type 1 (perte des cellules β)."
          ],
          quiz: [
            { q: "Pourquoi le muscle ne libère-t-il pas de glucose dans le sang ?", options: ["Pas de glycogène", "Pas de récepteurs au glucagon ni de sortie vers le sang", "Non irrigué", "Détruit par l'insuline"], answer: 1, exp: "Seul le foie régule la glycémie sanguine." },
            { q: "Origine du diabète de type 1 ?", options: ["Trop de lipides", "Destruction des cellules β des îlots de Langerhans", "Excès de glucagon", "Dystrophine"], answer: 1, exp: "Disparition des cellules β productrices d'insuline." },
            { q: "Mécanisme du diabète de type 2 ?", options: ["Absence de pancréas", "Insulinorésistance des cellules cibles", "Destruction cellules α", "Excès de GLUT"], answer: 1, exp: "Perte de sensibilité des récepteurs cibles à l'insuline." },
            { q: "Que prouve l'expérience du foie lavé ?", options: ["Foie produit l'insuline", "Foie stocke le glycogène et libère du glucose dans le sang", "Foie détruit les globules", "Foie produit le glucagon"], answer: 1, exp: "Après lavage, le foie hydrolyse son glycogène en glucose libre." }
          ]
        }
      ]
    },
    {
      id: "t10", num: "Thème 10", title: "Le stress", color: "purple",
      ideeGenerale: "Comprendre comment le stress aigu adapte l'organisme puis revient à l'équilibre, et comment le stress chronique déborde ce système.",
      planBac: {
        notions: "Réponse au stress aigu (alarme/adrénaline, résistance/cortisol, résilience/rétrocontrôle négatif), lien cerveau-surrénales (système limbique, hypothalamus NPO/NPV, CRH, hypophyse ACTH), stress chronique et plasticité mal-adaptative, soins.",
        schemas: "Le schéma bilan complet sur le stress (axe hypothalamo-hypophyso-surrénalien et rétrocontrôle négatif).",
        exemples: "Test de Stroop, IRMf (amygdale, hippocampe, cortex préfrontal), benzodiazépines (synapses à GABA), méditation de pleine conscience."
      },
      chapters: [
        {
          id: "t10-c1", num: "Chapitre 1", title: "L'adaptabilité de l'organisme au stress aigu", animId: "stress",
          summary: [
            "Le système limbique perçoit l'agent stresseur et lève l'inhibition du NPO sur le NPV hypothalamique, déclenchant le [[stress_aigu|stress aigu]] en 3 phases.",
            "1. Alarme (rapide, nerveuse) : médullosurrénale (cellules chromaffines) → adrénaline → tachycardie, polypnée, glycogénolyse, dilatation pupille.",
            "2. Résistance (lente, hormonale) : NPV (CRH) → hypophyse (ACTH) → corticosurrénale (spongiocytes) → cortisol → néoglucogenèse et inhibition immunitaire/inflammatoire.",
            "3. Résilience : rétrocontrôle négatif du cortisol sur le complexe hypothalamo-hypophysaire."
          ],
          arguments: [
            "Test de Stroop couplé à l'IRMf (activation amygdale et cortex préfrontal).",
            "Double commande surrénalienne : nerveuse rapide (adrénaline) et hormonale CRH → ACTH → cortisol."
          ],
          quiz: [
            { q: "Première hormone libérée en phase d'alarme ?", options: ["Cortisol", "Adrénaline", "Insuline", "ACTH"], answer: 1, exp: "Libération nerveuse rapide par la médullosurrénale." },
            { q: "Cascade hormonale du cortisol ?", options: ["ACTH → CRH → Cortisol", "CRH → ACTH → Cortisol", "Adrénaline → Glucagon → Cortisol", "GABA → CRH → Cortisol"], answer: 1, exp: "Hypothalamus (CRH) → Hypophyse (ACTH) → Corticosurrénale (Cortisol)." },
            { q: "Mécanisme de la phase de résilience ?", options: ["Destruction surrénales", "Rétrocontrôle négatif du cortisol sur hypothalamus/hypophyse", "Pic d'adrénaline", "Blocage GABA"], answer: 1, exp: "Le cortisol inhibe sa propre chaîne de stimulation." },
            { q: "Effet du cortisol sur l'immunité ?", options: ["Fièvre", "Inhibe la réaction inflammatoire", "Multiplie les lymphocytes", "Aucun"], answer: 1, exp: "Effet anti-inflammatoire (principe de la cortisone)." }
          ]
        },
        {
          id: "t10-c2", num: "Chapitre 2", title: "L'organisme dépassé : le stress chronique", animId: "stress",
          summary: [
            "En cas de stress prolongé, les récepteurs au cortisol se désensibilisent : le rétrocontrôle négatif est débordé et l'hypercortisolémie persiste.",
            "Conséquences : troubles du sommeil, dépression, insulinorésistance, dérèglement immunitaire et plasticité mal-adaptative de l'amygdale et de l'hippocampe.",
            "Prises en charge : benzodiazépines (potentialisent les synapses inhibitrices à GABA, sous contrôle médical) et approches non médicamenteuses (méditation de pleine conscience, sport, TCC, sommeil)."
          ],
          arguments: [
            "Perte de sensibilité des récepteurs au cortisol rompant la résilience.",
            "Action des benzodiazépines sur les récepteurs GABA (effet anxiolytique et myorelaxant).",
            "Méditation de pleine conscience réduisant l'activité de l'amygdale et le cortisol."
          ],
          quiz: [
            { q: "Pourquoi le rétrocontrôle échoue-t-il en stress chronique ?", options: ["Plus de cortisol", "Perte de sensibilité des récepteurs au cortisol", "Hypophyse détruite", "GABA détruit"], answer: 1, exp: "Désensibilisation des récepteurs au cortisol." },
            { q: "Cible synaptique des benzodiazépines ?", options: ["Acétylcholine", "Synapses inhibitrices à GABA", "Plaque motrice", "Insuline"], answer: 1, exp: "Elles augmentent l'affinité du récepteur pour le GABA inhibiteur." },
            { q: "Remodelage néfaste de l'amygdale et l'hippocampe ?", options: ["Plasticité mal-adaptative", "Résilience", "Endosymbiose", "Sommation"], answer: 0, exp: "Plasticité mal-adaptative induite par l'excès durable de cortisol." },
            { q: "Approche non médicamenteuse efficace ?", options: ["Méditation pleine conscience, sport, TCC", "Alcool", "Privation sommeil", "Cortisone libre"], answer: 0, exp: "Ces pratiques régulent l'amygdale et abaissent le cortisol." }
          ]
        }
      ]
    }
  ],

  /* ============================================================================
     LISTE COMPLÈTE DES ECE & TP DU PROGRAMME (18 PROTOCOLES)
     ============================================================================ */
  eceList: [
    { id: "ece1", theme: "Thème 1", title: "Observation de la méiose et des chiasmas (racines d'ail)", outil: "Microscope optique + colorant ADN", protocole: "Observer des cellules en division dans l'extrémité de jeunes racines d'ail colorées afin de repérer prophase I (chiasmas) et anaphase I.", attendu: "Relier les chiasmas au brassage intrachromosomique et la séparation des paires au brassage interchromosomique." },
    { id: "ece2", theme: "Thème 1", title: "Analyse de croisements (drosophiles / pois) & Échiquiers", outil: "Loupe binoculaire / Comptage / Tableau", protocole: "Compter les phénotypes issus d'un test-cross (2 gènes) et comparer les proportions observées à 4 × 25%.", attendu: "4 × 25% = gènes indépendants (brassage inter) ; majorité de parentaux + minorité de recombinés = gènes liés + crossing-over." },
    { id: "ece3", theme: "Thème 2", title: "Observation des nodosités et bactéries Rhizobium", outil: "Loupe + Microscope optique", protocole: "Observer une coupe de nodosité racinaire de Fabacée pour localiser les bactéries intracellulaires.", attendu: "Mettre en évidence une endosymbiose à bénéfice réciproque (fixation N₂ contre sucres)." },
    { id: "ece4", theme: "Thème 3", title: "Datation absolue : droite isochrone Rb/Sr & méthode K/Ar", outil: "Tableur / Graphique", protocole: "Reporter ⁸⁷Sr/⁸⁶Sr en fonction de ⁸⁷Rb/⁸⁶Sr pour plusieurs minéraux d'une même roche, tracer la droite et calculer la pente a.", attendu: "Déduire l'âge t = ln(a + 1) / λ (ou t = ln(1 + ⁴⁰Ar/⁴⁰K) / λ pour K/Ar)." },
    { id: "ece5", theme: "Thème 3", title: "Reconnaissance des métagabbros (LPNA / LPA)", outil: "Microscope polarisant + échantillons", protocole: "Identifier à l'œil nu et en lame mince : schiste vert (actinote + chlorite), schiste bleu (glaucophane bleu en LPNA en auréole autour du pyroxène), éclogite (grenat rouge, toujours noir en LPA).", attendu: "Reconstituer le trajet Pression-Température (métamorphisme HP-BT) et le sens de subduction de l'océan alpin." },
    { id: "ece6", theme: "Thème 4", title: "Comptage des stomates & Coupe de feuille d'oyat", outil: "Microscope optique / Empreinte vernis", protocole: "Comparer la densité stomatique des deux épidermes (~500/mm² dessous vs <10/mm² dessus) et observer les cryptes pileuses de l'oyat.", attendu: "Relier l'anatomie foliaire aux échanges gazeux (CO₂) et à la limitation de la transpiration." },
    { id: "ece7", theme: "Thème 4", title: "Mesure des poils absorbants (soja) & Mycorhizes", outil: "Microscope + Mesurim", protocole: "Mesurer la longueur d'un poil absorbant sur jeune racine de soja par rapport à une cellule épidermique classique.", attendu: "Démontrer que le poil absorbant multiplie la surface d'échange par environ 10." },
    { id: "ece8", theme: "Thème 4", title: "Expérience de Sachs & Gravitropisme (soja)", outil: "Boîtes de Pétri / Feutre indélébile", protocole: "Tracer des repères équidistants sur une jeune racine en croissance ou placer une pousse de soja à l'horizontale.", attendu: "Localiser la zone d'élongation juste derrière le méristème apical et mettre en évidence le rôle de l'auxine." },
    { id: "ece9", theme: "Thème 4", title: "Chromatographie des pigments chlorophylliens", outil: "Papier Whatman + solvant + feuille broyée", protocole: "Déposer un extrait foliaire et laisser migrer les pigments par capillarité à l'abri de la lumière.", attendu: "Séparer 4 bandes : chlorophylles a et b (80%, vertes), xanthophylle (jaune) et carotène (orange, 20%)." },
    { id: "ece10", theme: "Thème 4", title: "EXAO Photosynthèse & Expérience de Hill", outil: "Sondes O₂ / CO₂ + lampe + réactif de Hill", protocole: "Suivre [O₂] et [CO₂] en alternance lumière/obscurité ou éclairer des chloroplastes isolés avec un accepteur R.", attendu: "Prouver la consommation de CO₂ et le dégagement d'O₂ issu de l'oxydation de l'eau à la lumière." },
    { id: "ece11", theme: "Thème 4", title: "Mise en évidence amidon (lugol), cellulose & lignine", outil: "Lugol, carmino-vert, microscope polarisant", protocole: "Tester au lugol une feuille (expérience ail-lavande) ou un tubercule de pomme de terre ; observer cellulose (polarisant) et lignine (colorée dans le xylème).", attendu: "Montrer le stockage (amidon) et le rôle structural (cellulose/lignine) de la matière organique." },
    { id: "ece12", theme: "Thème 5", title: "Dissection florale, diagramme floral & tube pollinique", outil: "Pince fine, loupe, microscope", protocole: "Disposer les 4 verticilles concentriques (sépales, pétales, étamines, pistil) et observer la germination de pollen.", attendu: "Relier l'organisation florale à la fécondation croisée et à la coévolution." },
    { id: "ece13", theme: "Thème 5", title: "Germination de la graine (maïs) & digestion amidon", outil: "Graines hydratées, gélose amidonnée, lugol", protocole: "Placer des demi-graines (avec ou sans embryon) sur gélose à l'amidon puis révéler au lugol.", attendu: "Auréole claire autour de l'embryon prouvant la synthèse d'amylase digérant l'amidon en glucose." },
    { id: "ece14", theme: "Thème 7", title: "Spectre pollinique & Indice stomatique", outil: "Microscope / Clef de détermination / Graphiques", protocole: "Identifier des grains de pollen fossiles ou calculer l'indice stomatique sur épiderme foliaire.", attendu: "Reconstituer un paléobiome et estimer la teneur ancienne en CO₂ atmosphérique (corrélation négative)." },
    { id: "ece15", theme: "Thème 7", title: "EXAO : solubilité du CO₂ dans l'eau selon la température", outil: "Sonde CO₂ + bain chaud/glacé", protocole: "Mesurer la concentration en CO₂ dissous (ou dégazé) dans de l'eau à différentes températures.", attendu: "Démontrer qu'une eau chaude dissout moins de CO₂ → boucle de rétroaction positive climatique." },
    { id: "ece16", theme: "Thème 8", title: "Enregistrement du réflexe myotatique (EXAO) & IRMf", outil: "Marteau réflexe, électrodes EMG / EduAnat2", protocole: "Enregistrer la réponse électrique du muscle étiré et de son antagoniste après choc tendineux ; visualiser des IRMf (AVC / plasticité).", attendu: "Mesurer le délai réflexe, la coordination agoniste/antagoniste et la commande motrice controlatérale." },
    { id: "ece17", theme: "Thème 9", title: "Contraction du muscle d'huître / crabe (Ca²⁺ et ATP)", outil: "Fibres musculaires, solutions ATP / Ca²⁺ / inhibiteur", protocole: "Mesurer la longueur de fibres musculaires avant et après ajout d'ATP, de Ca²⁺ ou d'un inhibiteur d'ATP.", attendu: "Prouver que la contraction exige simultanément Ca²⁺ et hydrolyse d'ATP." },
    { id: "ece18", theme: "Thème 9", title: "EXAO Respiration / Fermentation & Expérience du foie lavé", outil: "Sondes O₂ / CO₂ / Éthanol ; bandelettes glucose", protocole: "Suivre les échanges gazeux cellulaires avec glucose ; tester la libération de glucose par un foie lavé au cours du temps.", attendu: "Distinguer métabolisme aérobie/anaérobie et démontrer la fonction glycogénique du foie." }
  ],

  /* ============================================================================
     15 ANIMATIONS INTERACTIVES POINT PAR POINT (100 % DES 10 THÈMES COUVERTS)
     ============================================================================ */
  animations: [
    {
      id: "meiose",
      themeNum: "Thème 1",
      theme: "Thème 1 • Ch. 1",
      title: "Méiose et brassages génétiques",
      subtitle: "Brassage intrachromosomique + interchromosomique avec suivi des allèles (4 étapes)",
      steps: [
        { num: 1, title: "1. Prophase I — Chiasma & Crossing-over", desc: "Les chromosomes homologues s'apparient et forment des chiasmas : échange de portions de chromatides réalisant le brassage intrachromosomique (nouvelles combinaisons d'allèles Ab et aB)." },
        { num: 2, title: "2. Métaphase I — Alignement aléatoire", desc: "Les paires de chromosomes homologues se disposent de part et d'autre du plan équatorial selon une orientation totalement aléatoire (tirés par le fuseau mitotique)." },
        { num: 3, title: "3. Anaphase I — Disjonction indépendante", desc: "Les chromosomes homologues se séparent vers les deux pôles : c'est le brassage interchromosomique (4 combinaisons équiprobables pour 2 gènes indépendants)." },
        { num: 4, title: "4. Fin de Méiose II — 4 Gamètes haploïdes (n)", desc: "Séparation des chromatides sœurs donnant 4 gamètes haploïdes génétiquement uniques, prêts pour la fécondation." }
      ]
    },
    {
      id: "endosymbiose",
      themeNum: "Thème 2",
      theme: "Thème 2 • Ch. 1",
      title: "Endosymbiose & Transfert horizontal",
      subtitle: "Origine des mitochondries/chloroplastes et échange de plasmides (4 étapes)",
      steps: [
        { num: 1, title: "1. Cellule hôte & bactérie aérobie libre", desc: "Une cellule eucaryote ancestrale coexiste avec des bactéries aérobies (ou cyanobactéries photosynthétiques) possédant leur propre ADN circulaire." },
        { num: 2, title: "2. Endocytose sans digestion", desc: "La cellule hôte englobe la bactérie par invagination membranaire : la bactérie se retrouve entourée d'une double membrane (la sienne + celle de l'hôte)." },
        { num: 3, title: "3. Organite semi-autonome (Mitochondrie / Chloroplaste)", desc: "Association durable à bénéfice réciproque : double membrane, taille bactérienne, ADN circulaire propre et division autonome attestent de l'endosymbiose." },
        { num: 4, title: "4. Transfert horizontal (Conjugaison bactérienne)", desc: "Deux bactéries s'échangent directement un plasmide circulaire (ex. gène de résistance aux antibiotiques) via un pont cytoplasmique, sans reproduction sexuée." }
      ]
    },
    {
      id: "isochrone",
      themeNum: "Thème 3",
      theme: "Thème 3 • Ch. 1",
      title: "Datation Rb/Sr & Droite isochrone",
      subtitle: "De la fermeture du système au calcul de l'âge d'une roche (4 étapes)",
      steps: [
        { num: 1, title: "1. Fermeture du système (t = 0)", desc: "Lors de la cristallisation, différents minéraux (M1, M2, M3) incorporent des quantités variables de ⁸⁷Rb mais le même rapport initial (⁸⁷Sr/⁸⁶Sr)₀ → droite horizontale (pente a = 0)." },
        { num: 2, title: "2. Désintégration radioactive ⁸⁷Rb → ⁸⁷Sr", desc: "Avec le temps, chaque atome de ⁸⁷Rb qui disparaît (déplacement vers la gauche) forme un atome de ⁸⁷Sr (déplacement vers le haut) dans chaque minéral clos." },
        { num: 3, title: "3. Basculement de la droite isochrone", desc: "Au temps t, les points des différents minéraux restent parfaitement alignés sur une droite inclinée (droite isochrone) dont la pente a augmente avec l'âge." },
        { num: 4, title: "4. Calcul de l'âge absolu t = ln(a + 1) / λ", desc: "On mesure le coefficient directeur a de la droite isochrone pour en déduire l'âge absolu de la roche sans avoir besoin de connaître les quantités initiales." }
      ]
    },
    {
      id: "wilson",
      themeNum: "Thème 3",
      theme: "Thème 3 • Ch. 2",
      title: "Le cycle de Wilson & Subduction HP-BT",
      subtitle: "De la fracturation continentale aux ophiolites alpines (5 étapes)",
      steps: [
        { num: 1, title: "1. Rifting (Fracturation continentale)", desc: "Amincissement de la lithosphère continentale, failles normales en marches d'escalier, blocs basculés et dépôt de sédiments syn-rift en éventail." },
        { num: 2, title: "2. Océanisation (Dorsale & Marges passives)", desc: "Fusion partielle du manteau et mise en place de lithosphère océanique (péridotite, gabbro, basalte en coussins). Les blocs basculés forment les marges passives." },
        { num: 3, title: "3. Subduction (Métamorphisme HP-BT)", desc: "Enfouissement de la lithosphère océanique : le gabbro hydraté (schiste vert à actinote/chlorite) devient schiste bleu (glaucophane) puis éclogite (grenat)." },
        { num: 4, title: "4. Collision & Orogenèse (Ophiolites)", desc: "Fermeture complète de l'océan : collision continentale, plis, failles inverses et charriage en altitude de fragments océaniques (ophiolites alpines)." },
        { num: 5, title: "5. Érosion et pénéplanation", desc: "L'altération et l'érosion démantèlent progressivement les reliefs de la chaîne de montagnes (ex. Massif central / chaîne hercynienne)." }
      ]
    },
    {
      id: "auxine",
      themeNum: "Thème 4",
      theme: "Thème 4 • Ch. 1",
      title: "Auxine, phototropisme & sèves",
      subtitle: "Croissance orientée par l'auxine et double circulation végétale (4 étapes)",
      steps: [
        { num: 1, title: "1. Éclairement unilatéral de l'apex", desc: "La lumière frappe un seul côté de la jeune tige. Le méristème apical synthétise l'auxine, hormone de croissance végétale." },
        { num: 2, title: "2. Migration asymétrique de l'auxine", desc: "Sous l'effet de la lumière latérale, l'auxine est redistribuée majoritairement vers la face ombragée de la zone d'élongation." },
        { num: 3, title: "3. Élongation différentielle & courbure", desc: "L'auxine stimule l'élongation des cellules du côté sombre : celles-ci s'allongent davantage que côté éclairé, ce qui courbe la tige vers la lumière (phototropisme positif)." },
        { num: 4, title: "4. Circulation des sèves (Xylème / Phloème)", desc: "Le xylème (cellules mortes lignifiées) fait monter la sève brute (eau + ions minéraux) grâce à la transpiration ; le phloème vivant distribue la sève élaborée (sucres)." }
      ]
    },
    {
      id: "photosynthese",
      themeNum: "Thème 4",
      theme: "Thème 4 • Ch. 2",
      title: "Photosynthèse dans le chloroplaste",
      subtitle: "Couplage phase photochimique (thylakoïde) → cycle de Calvin (stroma)",
      steps: [
        { num: 1, title: "1. Capture de la lumière (Photosystèmes)", desc: "Dans la membrane des thylakoïdes, les pigments (80% chlorophylles a/b, 20% caroténoïdes) absorbent les photons et excitent la chlorophylle a qui perd un électron." },
        { num: 2, title: "2. Photolyse de l'eau (Oxydation)", desc: "L'eau est oxydée (2 H₂O + 2 R → 2 RH₂ + O₂) : elle restitue ses électrons à la chlorophylle, libère du dioxygène (O₂) et réduit les transporteurs R en RH₂." },
        { num: 3, title: "3. Gradient H⁺ & Synthèse d'ATP", desc: "L'accumulation de protons H⁺ dans le thylakoïde alimente l'ATP-synthase qui produit de l'ATP dans le stroma à partir d'ADP + Pi." },
        { num: 4, title: "4. Cycle de Calvin (Stroma)", desc: "La RubisCO fixe le CO₂ sur le RuBP. Grâce aux 18 ATP et 12 RH₂ de la phase claire, le carbone minéral est réduit en glucose (C₆H₁₂O₆), puis stocké en amidon ou exporté." }
      ]
    },
    {
      id: "repro_plante",
      themeNum: "Thème 5",
      theme: "Thème 5 • Ch. 1 & 2",
      title: "Fleur, pollinisation & germination",
      subtitle: "De la rencontre des gamètes à la digestion de l'amidon (4 étapes)",
      steps: [
        { num: 1, title: "1. Pollinisation croisée (Coévolution)", desc: "Un pollinisateur (abeille attirée par nectar/anthocyanes) ou le vent dépose du pollen d'une autre fleur sur le stigmate du pistil (l'auto-incompatibilité limite l'autofécondation)." },
        { num: 2, title: "2. Tube pollinique & fécondation", desc: "Le grain de pollen germe sur le stigmate et allonge un tube pollinique à travers le style pour conduire le gamète mâle jusqu'à l'ovule dans l'ovaire." },
        { num: 3, title: "3. Formation du fruit & dispersion", desc: "Après fécondation, l'ovaire se transforme en fruit (ex. cerise, pissenlit) et les ovules deviennent des graines déshydratées, dispersées par mutualisme, vent ou eau." },
        { num: 4, title: "4. Germination de la graine (Amylase)", desc: "Après réhydratation (et parfois levée de dormance par le froid), l'embryon envoie un signal → synthèse d'amylase → digestion de l'amidon en glucose → croissance de la plantule." }
      ]
    },
    {
      id: "domestication",
      themeNum: "Thème 6",
      theme: "Thème 6 • Ch. 1",
      title: "Domestication & hybrides F1",
      subtitle: "Syndrome de domestication, goulot génétique et vigueur hybride (4 étapes)",
      steps: [
        { num: 1, title: "1. Population sauvage diverse", desc: "La plante sauvage possède une grande diversité d'allèles : organes consommables petits, amertume/toxicité défensive et dispersion spontanée des graines." },
        { num: 2, title: "2. Sélection empirique (Syndrome)", desc: "Depuis le Néolithique, l'humain sélectionne des mutations favorables : perte de dispersion des graines, gigantisme des organes et baisse d'amertume (ex. carotte, riz gluant)." },
        { num: 3, title: "3. Goulot d'étranglement génétique", desc: "En ne conservant qu'une fraction des individus, la sélection directionnelle réduit fortement la diversité allélique par rapport aux espèces sauvages apparentées." },
        { num: 4, title: "4. Croisement dirigé : Hybrides F1", desc: "Le croisement de deux lignées pures homozygotes complémentaires (AAbb × aaBB) produit une génération F1 (AaBb) homogène cumulant les caractères favorables (vigueur hybride)." }
      ]
    },
    {
      id: "climat",
      themeNum: "Thème 7",
      theme: "Thème 7 • Ch. 1",
      title: "δ¹⁸O & Rétroactions climatiques",
      subtitle: "Paramètres de Milankovitch, thermomètre isotopique et boucles positives (4 étapes)",
      steps: [
        { num: 1, title: "1. Déclenchement orbital (Milankovitch)", desc: "Les cycles orbitaux (excentricité 100 ka, obliquité 43 ka, précession 23 ka) modifient légèrement l'insolation estivale aux hautes latitudes, amorçant une entrée en glaciation." },
        { num: 2, title: "2. Thermomètre isotopique δ¹⁸O", desc: "En période froide, l'eau lourde (¹⁸O) précipite vite : la neige polaire s'appauvrit (δ¹⁸O glace ↓) tandis que l'océan et les foraminifères s'enrichissent en ¹⁸O (δ¹⁸O marin ↑)." },
        { num: 3, title: "3. Rétroaction positive : Albédo des glaces", desc: "Le refroidissement étend les calottes glaciaires blanches → davantage d'énergie solaire est réfléchie (albédo ↑) → la planète se refroidit encore plus." },
        { num: 4, title: "4. Rétroaction positive : Solubilité du CO₂", desc: "Un océan plus froid dissout davantage de CO₂ atmosphérique → l'effet de serre diminue → le refroidissement s'amplifie (et inversement lors d'un réchauffement)." }
      ]
    },
    {
      id: "reflexe",
      themeNum: "Thème 8",
      theme: "Thème 8 • Ch. 1",
      title: "L'arc réflexe myotatique",
      subtitle: "Avance pas-à-pas ou lance la lecture auto sur les 6 étapes du trajet nerveux",
      steps: [
        { num: 1, title: "1. Stimulus : étirement du muscle", desc: "Un léger choc sur le tendon (réflexe rotulien ou achilléen) étire brutalement le muscle extenseur." },
        { num: 2, title: "2. Récepteur : fuseau neuromusculaire", desc: "L'étirement est détecté par le fuseau neuromusculaire situé dans le muscle, qui génère un message nerveux sensitif." },
        { num: 3, title: "3. Voie afférente : neurone sensitif (racine dorsale)", desc: "Les potentiels d'action (+30 mV, codés en fréquence) circulent dans l'axone sensitif, passent par le ganglion rachidien et entrent par la corne dorsale de la moelle épinière." },
        { num: 4, title: "4. Centre nerveux : synapse centrale", desc: "Dans la substance grise de la moelle épinière, le neurone sensitif communique directement par une synapse chimique (codage en concentration) avec le motoneurone (réflexe monosynaptique)." },
        { num: 5, title: "5. Voie efférente : motoneurone (racine ventrale)", desc: "Le message moteur quitte la moelle épinière par la racine ventrale vers le muscle étiré (pendant que le muscle antagoniste est inhibé)." },
        { num: 6, title: "6. Effecteur : plaque motrice et contraction", desc: "À la synapse neuromusculaire, l'acétylcholine déclenche des PA musculaires puis la libération d'ions Ca²⁺ par le réticulum sarcoplasmique → contraction du muscle." }
      ]
    },
    {
      id: "sommation",
      themeNum: "Thème 8",
      theme: "Thème 8 • Ch. 2",
      title: "Sommation PPSE/PPSI & commande",
      subtitle: "Décussation bulbaire et intégration des messages par le motoneurone (4 étapes)",
      steps: [
        { num: 1, title: "1. Commande corticale & décussation", desc: "Le cortex moteur (ex. hémisphère gauche) envoie des messages volontaires dont les voies croisent au bulbe rachidien (décussation) pour commander le côté droit." },
        { num: 2, title: "2. Arrivée des PPSE (+) et PPSI (−)", desc: "Dans la moelle épinière, le corps cellulaire du motoneurone reçoit simultanément des synapses excitatrices (PPSE dépolarisants +) et inhibitrices (PPSI hyperpolarisants −)." },
        { num: 3, title: "3. Sommation spatiale et temporelle", desc: "Le motoneurone additionne en permanence l'ensemble des PPSE et PPSI reçus dans l'espace (plusieurs synapses) et dans le temps (salves rapprochées)." },
        { num: 4, title: "4. Franchissement du seuil → Train de PA", desc: "Si la somme dépasse le seuil d'excitation (−55 mV), un train de potentiels d'action (+30 mV) est déclenché et propagé dans l'axone moteur vers le muscle." }
      ]
    },
    {
      id: "sarcomere",
      themeNum: "Thème 9",
      theme: "Thème 9 • Ch. 1",
      title: "Cycle de contraction du sarcomère",
      subtitle: "Glissement actine / myosine piloté par Ca²⁺ et ATP (4 étapes)",
      steps: [
        { num: 1, title: "1. État de repos (sans Ca²⁺)", desc: "Les filaments fins d'actine et épais de myosine sont imbriqués, mais les sites de fixation sur l'actine sont masqués. Le sarcomère est relâché." },
        { num: 2, title: "2. Arrivée du Ca²⁺ & Attachement", desc: "Les ions Ca²⁺ libérés par le réticulum sarcoplasmique démasquent les sites de l'actine : les têtes de myosine (portant ADP + Pi) s'attachent à l'actine." },
        { num: 3, title: "3. Pivotement & Glissement", desc: "La libération d'ADP et de Pi déclenche le pivotement des têtes de myosine (moteur moléculaire) : les filaments d'actine coulissent vers le centre et le sarcomère se raccourcit." },
        { num: 4, title: "4. Détachement & Hydrolyse d'un nouvel ATP", desc: "La fixation d'une nouvelle molécule d'ATP détache la tête de myosine ; son hydrolyse (ATP → ADP + Pi) la réarme pour un nouveau cycle." }
      ]
    },
    {
      id: "respiration",
      themeNum: "Thème 9",
      theme: "Thème 9 • Ch. 2",
      title: "Respiration cellulaire vs Fermentation",
      subtitle: "Production d'ATP aérobie (36 ATP) et anaérobie lactique (2 ATP) (4 étapes)",
      steps: [
        { num: 1, title: "1. Glycolyse (Hyaloplasme — 2 ATP)", desc: "Dans le cytoplasme, 1 molécule de glucose (C₆H₁₂O₆) est oxydée en 2 pyruvates, produisant 2 ATP et des transporteurs réduits R'H₂ (sans O₂)." },
        { num: 2, title: "2. Cycle de Krebs (Matrice mitochondriale)", desc: "En présence d'O₂, le pyruvate entre dans la mitochondrie : son oxydation complète dans la matrice libère 6 CO₂ et charge de nombreux transporteurs R'H₂." },
        { num: 3, title: "3. Chaîne respiratoire (Membrane interne — 36 ATP)", desc: "Les R'H₂ sont réoxydés par O₂ (accepteur final → H₂O), créant un gradient H⁺ qui alimente l'ATP-synthase : bilan total ~36 ATP par glucose (rendement ~36%)." },
        { num: 4, title: "4. Fermentation lactique (Anaérobie — 2 ATP)", desc: "Sans O₂ (effort intense/sprint), le pyruvate est réduit en acide lactique dans le hyaloplasme pour régénérer R' : oxydation incomplète ne fournissant que 2 ATP." }
      ]
    },
    {
      id: "glycemie",
      themeNum: "Thème 9",
      theme: "Thème 9 • Ch. 3",
      title: "Régulation de la glycémie",
      subtitle: "Boucle insuline / glucagon, rôle du foie et diabètes 1 & 2 (4 étapes)",
      steps: [
        { num: 1, title: "1. Homéostasie glycémique (~1 g/L)", desc: "Les îlots de Langerhans du pancréas endocrine mesurent en permanence la concentration de glucose dans le sang (valeur de consigne autour de 1 g/L)." },
        { num: 2, title: "2. Hyperglycémie → Insuline (Cellules β)", desc: "Après un repas, les cellules β sécrètent l'insuline (hypoglycémiante) : recrutement de transporteurs GLUT et stockage en glycogène (foie, muscles) ou triglycérides (tissu adipeux)." },
        { num: 3, title: "3. Hypoglycémie → Glucagon (Cellules α)", desc: "À jeun ou à l'effort, les cellules α sécrètent le glucagon (hyperglycémiant) qui stimule la glycogénolyse UNIQUEMENT dans le foie, seul organe à libérer du glucose dans le sang." },
        { num: 4, title: "4. Diabètes de type 1 vs type 2", desc: "Diabète type 1 : destruction auto-immune des cellules β (absence d'insuline). Diabète type 2 : perte de sensibilité des récepteurs cibles à l'insuline (insulinorésistance)." }
      ]
    },
    {
      id: "stress",
      themeNum: "Thème 10",
      theme: "Thème 10 • Ch. 1",
      title: "Réponse au stress aigu (Axe corticotrope)",
      subtitle: "De la perception limbique au rétrocontrôle négatif (4 étapes)",
      steps: [
        { num: 1, title: "1. Perception & Activation hypothalamique", desc: "Le système limbique (amygdale, hippocampe, cortex préfrontal) perçoit le stresseur et lève l'inhibition du NPO sur le noyau paraventriculaire (NPV) de l'hypothalamus." },
        { num: 2, title: "2. Phase d'alarme : Adrénaline (Rapide)", desc: "Par voie nerveuse rapide, le NPV stimule la médullosurrénale (cellules chromaffines) → adrénaline → tachycardie, polypnée, glycogénolyse et pupilles dilatées." },
        { num: 3, title: "3. Phase de résistance : CRH → ACTH → Cortisol", desc: "Par voie hormonale plus lente, le NPV sécrète la CRH → l'hypophyse libère l'ACTH → la corticosurrénale sécrète le cortisol (néoglucogenèse, freinage immunitaire)." },
        { num: 4, title: "4. Phase de résilience : Rétrocontrôle négatif", desc: "Le cortisol inhibe le complexe hypothalamo-hypophysaire, arrêtant la sécrétion hormonale et ramenant l'organisme à son état d'équilibre." }
      ]
    }
  ]
};

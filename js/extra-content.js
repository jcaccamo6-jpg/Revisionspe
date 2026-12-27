/* ============================================================================
   SVT Terminale — Révisions BAC (v5.2)
   Copyright (c) 2026 Joris Caccamo — Tous droits réservés.
   ENRICHISSEMENT : +80 QCM (160 TOTAL), +34 FLASHCARDS (60 TOTAL),
   MÉTHODOLOGIE BAC/ECE & 20 SUJETS GRAND ORAL
   ============================================================================ */

(function enrichCourseData() {
  if (typeof COURS_DATA === 'undefined') return;

  // 1. Associer un thème aux 26 définitions existantes
  const EXISTING_DEF_THEMES = {
    aneuploidie: "Thème 1",
    brassage: "Thème 1",
    clone: "Thème 1",
    co_inegal: "Thème 1",
    somatique: "Thème 1",
    derive: "Thème 2",
    endosymbiose: "Thème 2",
    hw: "Thème 2",
    phenotype_etendu: "Thème 2",
    thg: "Thème 2",
    chronologie_rel: "Thème 3",
    isochrone: "Thème 3",
    ophiolite: "Thème 3",
    wilson: "Thème 3",
    auxine: "Thème 4",
    photosynthese: "Thème 4",
    seves: "Thème 4",
    coevolution: "Thème 5",
    domestication: "Thème 6",
    d18o: "Thème 7",
    milankovitch: "Thème 7",
    pa: "Thème 8",
    sommation: "Thème 8",
    glycemie: "Thème 9",
    sarcomere: "Thème 9",
    stress_aigu: "Thème 10"
  };

  Object.keys(COURS_DATA.definitions).forEach((k) => {
    COURS_DATA.definitions[k].theme = EXISTING_DEF_THEMES[k] || "Thème 1";
  });

  // 2. +34 nouvelles définitions clés (total = 60 flashcards)
  const EXTRA_DEFINITIONS = {
    test_cross: { theme: "Thème 1", title: "Test-cross (Croisement-test)", text: "Croisement d'un individu de phénotype dominant (génotype inconnu ou F1 hétérozygote) avec un individu double récessif homozygote : les phénotypes de la descendance reflètent directement les gamètes produits par l'individu testé." },
    polyploidisation: { theme: "Thème 1", title: "Polyploïdisation", text: "Multiplication complète du lot chromosomique (passage de 2n à 4n, 6n...) suite à une anomalie de méiose suivie de fécondation ou d'hybridation. Fréquente chez les plantes, elle crée immédiatement une nouvelle espèce fertile." },
    codominance: { theme: "Thème 1", title: "Allèles codominants", text: "Deux allèles s'expriment simultanément dans le phénotype d'un individu hétérozygote (exemple classique : allèles A et B des groupes sanguins donnant le groupe AB)." },
    panmixie: { theme: "Thème 2", title: "Panmixie", text: "Condition du modèle de Hardy-Weinberg dans laquelle les accouplements se font totalement au hasard dans la population, sans choix de partenaire ni consanguinité." },
    speciation: { theme: "Thème 2", title: "Spéciation", text: "Processus évolutif par lequel une espèce ancestrale donne naissance à deux espèces distinctes suite à un isolement reproducteur (géographique, écologique ou comportemental) interrompant durablement les flux de gènes." },
    microbiote: { theme: "Thème 2", title: "Microbiote et symbiose non héréditaire", text: "Ensemble des micro-organismes vivant sur ou dans un hôte (ex. microbiote intestinal acquis à la naissance et par l'alimentation) conférant de nouvelles fonctions sans modifier l'ADN de l'hôte." },
    demi_vie: { theme: "Thème 3", title: "Demi-vie radioactive (T₁/₂)", text: "Durée au bout de laquelle la moitié des isotopes pères radioactifs initialement présents s'est désintégrée en isotopes fils : T₁/₂ = ln(2) / λ. Elle est indépendante de la température et de la pression." },
    stratotype: { theme: "Thème 3", title: "Stratotype & Fossile stratigraphique", text: "Un stratotype est une coupe géologique de référence définissant un étage (ex. Toarcien). Un bon fossile stratigraphique (ex. ammonite) a une grande répartition géographique, une forte abondance et une courte durée d'existence." },
    marge_passive: { theme: "Thème 3", title: "Marge passive", text: "Zone de transition entre croûte continentale et océanique issue d'un ancien rifting : caractérisée par des failles normales, des blocs basculés et des sédiments pré-, syn- (en éventail) et post-rift." },
    meristeme: { theme: "Thème 4", title: "Méristème apical", text: "Zone de cellules indifférenciées située à l'extrémité des tiges et racines où se déroulent d'actives mitoses, suivies d'une zone d'élongation et de différenciation (organogenèse en phytomères)." },
    stomate: { theme: "Thème 4", title: "Stomate", text: "Pore microscopique de l'épiderme foliaire (surtout face inférieure, ~500/mm²) encadré par deux cellules de garde permettant l'entrée du CO₂ et régulant les pertes d'eau par transpiration." },
    rubisco: { theme: "Thème 4", title: "RubisCO", text: "Enzyme clé du stroma des chloroplastes qui catalyse la fixation du CO₂ atmosphérique sur le RuBP (molécule à 5 carbones) lors de la première étape du cycle de Calvin." },
    mycorhize: { theme: "Thème 4", title: "Mycorhize", text: "Association symbiotique entre les racines d'une plante et un champignon du sol : le mycélium augmente considérablement la surface d'absorption d'eau et d'ions minéraux contre des sucres issus de la photosynthèse." },
    totipotence: { theme: "Thème 5", title: "Totipotence cellulaire végétale", text: "Capacité d'une cellule végétale différenciée à se dédifférencier et à régénérer un organisme entier, base biologique de la reproduction asexuée (bouturage, stolons, tubercules)." },
    auto_incompatibilite: { theme: "Thème 5", title: "Auto-incompatibilité génétique", text: "Mécanisme empêchant le pollen d'une fleur de germer sur son propre stigmate, limitant l'autofécondation et favorisant la fécondation croisée et la diversité génétique." },
    amylase_graine: { theme: "Thème 5", title: "Amylase & Germination", text: "Lors de la germination, l'embryon hydraté déclenche la synthèse d'amylase qui hydrolyse l'amidon stocké dans l'albumen en glucose assimilable pour la croissance de la plantule." },
    goulot_etranglement: { theme: "Thème 6", title: "Goulot d'étranglement génétique", text: "Réduction brutale de la diversité allélique d'une population suite à une forte sélection (domestication) ou une réduction drastique d'effectif, augmentant la vulnérabilité aux pathogènes." },
    hybride_f1: { theme: "Thème 6", title: "Hybride F1 & Vigueur hybride", text: "Descendance homogène issue du croisement de deux lignées pures homozygotes complémentaires, cumulant les caractères favorables des deux parents (hétérosis)." },
    albedo: { theme: "Thème 7", title: "Albédo", text: "Fraction de l'énergie solaire incidente réfléchie par une surface (fort pour la neige/glace ~0,8-0,9 ; faible pour l'océan ~0,1). Sa variation crée une puissante boucle de rétroaction positive climatique." },
    indice_stomatique: { theme: "Thème 7", title: "Indice stomatique", text: "Rapport du nombre de stomates sur le nombre total de cellules épidermiques d'une feuille fossile. Il est corrélé négativement au taux de CO₂ atmosphérique ancien." },
    attenuation_adaptation: { theme: "Thème 7", title: "Atténuation vs Adaptation climatique", text: "L'atténuation agit sur les causes en réduisant les émissions de GES (décarbonation, sobriété). L'adaptation limite les dommages face aux changements déjà engagés (digues, nouvelles variétés agricoles)." },
    tillite: { theme: "Thème 7", title: "Indices paléoclimatiques (Tillite / Charbon / Bauxite)", text: "Tillites et roches moutonnées attestent d'anciens glaciers (Carbonifère) ; charbon = climat chaud et humide ; évaporites et bauxites = climats chauds/arides ou tropicaux (Crétacé)." },
    synapse_chimique: { theme: "Thème 8", title: "Synapse chimique", text: "Zone de jonction entre deux neurones (ou neurone/muscle) où le message électrique (fréquence de PA) est converti en message chimique (concentration de neurotransmetteurs libérés par exocytose dans la fente synaptique)." },
    decussation: { theme: "Thème 8", title: "Décussation bulbaire", text: "Croisement des voies motrices volontaires au niveau du bulbe rachidien expliquant la commande controlatérale : l'hémisphère cérébral gauche commande la moitié droite du corps." },
    cellules_gliales: { theme: "Thème 8", title: "Cellules gliales (Oligodendrocytes & Astrocytes)", text: "Cellules non neuronales essentielles au système nerveux : les oligodendrocytes forment la gaine de myéline accélérant les PA ; les astrocytes assurent nutrition, soutien et régulation synaptique." },
    plasticite: { theme: "Thème 8", title: "Plasticité cérébrale", text: "Capacité du cerveau à remodeler ses connexions synaptiques et cartes corticales en fonction des apprentissages, des expériences ou d'une rééducation post-AVC." },
    dystrophine: { theme: "Thème 9", title: "Dystrophine (Myopathie de Duchenne)", text: "Protéine d'ancrage reliant le cytosquelette (actine) de la fibre musculaire à la matrice extracellulaire. Sa mutation (gène sur X) fragilise la membrane et entraîne la dégénérescence musculaire." },
    glycolyse: { theme: "Thème 9", title: "Glycolyse", text: "Première étape commune à la respiration et à la fermentation, se déroulant dans le hyaloplasme (sans O₂) : oxydation de 1 glucose en 2 pyruvates avec production nette de 2 ATP et 2 R'H₂." },
    krebs_chaine: { theme: "Thème 9", title: "Cycle de Krebs & Chaîne respiratoire", text: "Dans la matrice mitochondriale, le cycle de Krebs oxyde le pyruvate en CO₂ + R'H₂. Sur la membrane interne, la chaîne respiratoire réoxyde R'H₂ par O₂ (→ H₂O) et alimente l'ATP-synthase (bilan ~36 ATP)." },
    fermentation: { theme: "Thème 9", title: "Fermentation lactique", text: "Voie métabolique anaérobie (hyaloplasme) réduisant le pyruvate en acide lactique pour régénérer les transporteurs R' : rapide (sprint, fibres II) mais oxydation incomplète ne produisant que 2 ATP." },
    diabete_1_2: { theme: "Thème 9", title: "Diabètes de type 1 et de type 2", text: "Hyperglycémie chronique (> 1,26 g/L à jeun). Type 1 : destruction auto-immune des cellules β pancréatiques (insulino-dépendant). Type 2 : insulinorésistance des cellules cibles." },
    cortisol: { theme: "Thème 10", title: "Cortisol", text: "Hormone stéroïde sécrétée par la corticosurrénale lors de la phase de résistance du stress (cascade CRH → ACTH → cortisol) : stimule la néoglucogenèse, freine l'inflammation et exerce un rétrocontrôle négatif." },
    plasticite_maladaptative: { theme: "Thème 10", title: "Plasticité mal-adaptative (Stress chronique)", text: "Remodelage néfaste des réseaux neuronaux (hypertrophie de l'amygdale, atrophie de l'hippocampe et du cortex préfrontal) induit par un excès prolongé de cortisol et la désensibilisation de ses récepteurs." },
    benzodiazepines: { theme: "Thème 10", title: "Benzodiazépines & GABA", text: "Médicaments anxiolytiques et myorelaxants agissant sur les synapses inhibitrices à GABA : ils augmentent l'affinité du récepteur pour le GABA, renforçant l'inhibition neuronale (usage encadré par un médecin)." }
  };

  Object.assign(COURS_DATA.definitions, EXTRA_DEFINITIONS);

  // 3. +80 nouveaux QCM (4 par chapitre → 8 par chapitre, 160 au total)
  const EXTRA_QUIZZES = {
    "t1-c1": [
      { q: "Pourquoi un individu adulte est-il qualifié de « mosaïque de clones » ?", options: ["Parce qu'il possède deux ADN différents dès la fécondation", "Parce que des erreurs rares de réplication s'accumulent au fil des 10¹⁷ mitoses", "Parce que les cellules somatiques font la méiose", "Parce que tous ses organes viennent d'espèces différentes"], answer: 1, exp: "Chaque mitose comporte un risque infime d'erreur (~1/10⁹ nucléotides), créant des sous-clones génétiquement légèrement distincts." },
      { q: "Dans un test-cross impliquant deux gènes liés, qu'observe-t-on dans la descendance ?", options: ["4 phénotypes strictement à 25 % chacun", "Une majorité de phénotypes parentaux et une minorité de recombinés", "100 % de phénotypes recombinés", "Uniquement des femelles"], answer: 1, exp: "Les gènes étant sur le même chromosome, les crossing-over restent minoritaires : les parentaux dominent nettement les recombinés." },
      { q: "Chez un individu de groupe sanguin AB, les allèles A et B sont :", options: ["Tous deux récessifs", "Codominants", "Portés par le chromosome Y", "Issus d'une trisomie"], answer: 1, exp: "Les deux allèles s'expriment simultanément sur les globules rouges : c'est la codominance." },
      { q: "Dans un croisement monohybride (pois L/r), quelle proportion de pois ridés obtient-on en F2 (F1 × F1) ?", options: ["0 %", "25 %", "50 %", "75 %"], answer: 1, exp: "Le croisement (L//r) × (L//r) donne 1/4 (25 %) d'homozygotes récessifs (r//r) au phénotype ridé." }
    ],
    "t1-c2": [
      { q: "Quelle est la conséquence évolutive majeure d'une polyploïdisation chez les plantes ?", options: ["Mort immédiate de toutes les graines", "Apparition immédiate d'une barrière reproductive (spéciation)", "Perte des chloroplastes", "Passage à l'état haploïde"], answer: 1, exp: "Un individu tétraploïde (4n) ne peut plus se reproduire fertilement avec l'espèce diploïde (2n), créant une nouvelle espèce." },
      { q: "Une translocation correspond à :", options: ["Un échange de fragments entre chromosomes non homologues", "Une perte d'un seul nucléotide", "Une mitose sans cytokinèse", "Un transfert viral"], answer: 0, exp: "La translocation déplace un segment chromosomique vers un chromosome non homologue, modifiant le caryotype." },
      { q: "Quel outil permet de repérer directement une trisomie 21 lors d'un diagnostic prénatal ?", options: ["Le dosage d'insuline", "La réalisation d'un caryotype fœtal", "L'EXAO", "La chromatographie"], answer: 1, exp: "Le caryotype classe les paires de chromosomes et montre la présence de 3 chromosomes 21." },
      { q: "Pourquoi le gène BRCA est-il séquencé chez certaines patientes à antécédents familiaux ?", options: ["Pour détecter une trisomie X", "Pour évaluer un risque génétique accru de cancer du sein ou de l'ovaire", "Pour diagnostiquer la mucoviscidose", "Pour mesurer le δ¹⁸O"], answer: 1, exp: "Certains allèles mutés de BRCA1/BRCA2 augmentent significativement la prédisposition au cancer du sein." }
    ],
    "t2-c1": [
      { q: "Qu'ont démontré les expériences historiques de Griffith (1928) et Avery (1944) ?", options: ["Que la lumière détruit l'ADN", "Que des bactéries peuvent intégrer de l'ADN libre issu d'autres bactéries (transformation)", "Que les virus créent des chloroplastes", "Que la méiose existe chez les bactéries"], answer: 1, exp: "Des bactéries non virulentes deviennent virulentes en intégrant l'ADN libéré par des bactéries mortes (transfert horizontal)." },
      { q: "Quel est l'origine évolutive du gène de la syncytine, essentiel au placenta des mammifères ?", options: ["Un crossing-over inégal des opsines", "Une ancienne intégration d'ADN viral dans le génome", "Une endosymbiose bactérienne", "Une mutation somatique"], answer: 1, exp: "La syncytine provient d'un gène d'enveloppe d'un rétrovirus intégré il y a des millions d'années." },
      { q: "Pourquoi dit-on que la conjugaison bactérienne pose un problème majeur de santé publique ?", options: ["Elle empêche la vaccination", "Elle diffuse rapidement des plasmides de résistance aux antibiotiques entre bactéries", "Elle provoque des trisomies", "Elle détruit le microbiote végétal"], answer: 1, exp: "Les plasmides portent souvent plusieurs gènes de résistance transférables même entre espèces bactériennes différentes." },
      { q: "Quel organite végétal dérive de l'endosymbiose ancienne d'une cyanobactérie photosynthétique ?", options: ["Le noyau", "La vacuole", "Le chloroplaste", "Le ribosome"], answer: 2, exp: "Le chloroplaste possède une double membrane, une taille bactérienne et un ADN circulaire proche des cyanobactéries." }
    ],
    "t2-c2": [
      { q: "Dans une population à l'équilibre de Hardy-Weinberg où f(A) = 0,6 et f(a) = 0,4, quelle est la fréquence attendue des hétérozygotes Aa ?", options: ["0,24", "0,48", "0,36", "0,16"], answer: 1, exp: "À l'équilibre de Hardy-Weinberg, f(Aa) = 2 × p × q = 2 × 0,6 × 0,4 = 0,48." },
      { q: "Comment se manifeste un écart significatif entre fréquences génotypiques observées et modèle de Hardy-Weinberg ?", options: ["La population est infinie", "Au moins une force évolutive (sélection, dérive, migration, choix de partenaire) agit sur la population", "L'ADN ne mute plus", "Il y a forcément endosymbiose"], answer: 1, exp: "Hardy-Weinberg sert de modèle nul : tout écart révèle l'action d'une force évolutive ou l'absence de panmixie." },
      { q: "Chez les souris vivant sur des coulées de lave sombre, la prédominance du pelage foncé s'explique par :", options: ["La dérive génétique seule", "La sélection naturelle face aux prédateurs visuels", "La conjugaison", "L'auto-incompatibilité"], answer: 1, exp: "Les individus camouflés survivent mieux et transmettent davantage leurs allèles (sélection naturelle)." },
      { q: "Quel est l'effet de la dérive génétique sur la diversité allélique d'une petite population isolée ?", options: ["Elle augmente les allèles rares", "Elle tend à fixer certains allèles et à en perdre d'autres au hasard", "Elle maintient les fréquences strictement constantes", "Elle empêche toute spéciation"], answer: 1, exp: "Par effet d'échantillonnage aléatoire, certains allèles disparaissent tandis que d'autres atteignent 100 %." }
    ],
    "t2-c3": [
      { q: "La transmission des techniques de cassage de noix chez les chimpanzés de mère en petit est une transmission :", options: ["Génétique par méiose", "Culturelle verticale (apprentissage)", "Horizontale par plasmide", "Endosymbiotique"], answer: 1, exp: "Le comportement est acquis par observation des parents : c'est une transmission culturelle verticale." },
      { q: "Comment une guêpe parasitoïde manipule-t-elle la coccinelle maculée pour protéger sa larve ?", options: ["Par sélection sexuelle", "En injectant un virus à ARN qui modifie le comportement de la coccinelle", "En fusionnant leurs noyaux", "Par synthèse de pariétine"], answer: 1, exp: "Le virus transmis par la guêpe paralyse partiellement la coccinelle qui couve le cocon (phénotype étendu parasitaire)." },
      { q: "Pourquoi le lichen n'est-il PAS considéré comme une endosymbiose héréditaire ?", options: ["Il ne fait pas de photosynthèse", "L'algue et le champignon conservent des génomes séparés et s'associent sans fusion génétique", "Il n'existe que sous l'eau", "Il ne contient pas d'ADN"], answer: 1, exp: "Les deux partenaires gardent leurs génomes propres mais produisent ensemble des molécules originales comme la pariétine." },
      { q: "Quel facteur peut appauvrir la diversité du microbiote intestinal humain ?", options: ["Une alimentation variée en fibres", "Une prise répétée d'antibiotiques à large spectre", "La respiration cellulaire", "Le sommeil"], answer: 1, exp: "Les antibiotiques détruisent aussi des bactéries commensales bénéfiques du microbiote." }
    ],
    "t3-c1": [
      { q: "D'après le principe d'inclusion, si un basalte renferme une enclave de péridotite, alors :", options: ["La péridotite est plus récente que le basalte", "La péridotite est plus ancienne que le basalte qui l'englobe", "Elles ont exactement le même âge", "Aucune relation d'âge n'est possible"], answer: 1, exp: "Un objet inclus dans une roche existait forcément avant la mise en place de cette roche." },
      { q: "Pourquoi la méthode Potassium/Argon (K/Ar) ne nécessite-t-elle pas de droite isochrone ?", options: ["Parce que l'argon est un gaz qui s'échappe avant la fermeture du système (⁴⁰Ar₀ = 0)", "Parce que le potassium n'est pas radioactif", "Parce que sa demi-vie est de 5 730 ans", "Parce qu'elle ne date que les os"], answer: 0, exp: "Dans le magma liquide, le gaz ⁴⁰Ar dégaze : à la cristallisation (t = 0), la quantité initiale d'isotope fils est nulle." },
      { q: "Quel chronomètre permet de dater les plus vieux zircons terrestres (~4,4 à 4,5 Ga) ?", options: ["¹⁴C / ¹⁴N", "U / Pb (Uranium / Plomb)", "Ammonites du Toarcien", "δ¹⁸O"], answer: 1, exp: "Le couple U/Pb (droite concordia) sur zircons très résistants permet de dater les roches les plus anciennes de la Terre." },
      { q: "Après 2 demi-vies (2 × T₁/₂), quelle fraction de l'isotope père N₀ reste-t-il dans un système clos ?", options: ["50 % (1/2)", "25 % (1/4)", "12,5 % (1/8)", "0 %"], answer: 1, exp: "Chaque demi-vie divise N par 2 : après 2 demi-vies, il reste 1/2 × 1/2 = 1/4 (25 %) de N₀." }
    ],
    "t3-c2": [
      { q: "Pourquoi ne trouve-t-on pas de lithosphère océanique âgée de plus de 200 Ma dans les océans actuels ?", options: ["Les océans sont apparus il y a 200 Ma", "En vieillissant, elle devient dense et plonge dans le manteau par subduction", "Elle fond entièrement en surface", "Elle se transforme en granite"], answer: 1, exp: "Refroidie et épaissie, la lithosphère océanique dépasse la densité de l'asthénosphère et est recyclée en subduction." },
      { q: "Dans les Alpes, la succession Ouest → Est (schiste vert → schiste bleu → éclogite) indique :", options: ["Une augmentation de température à faible pression", "Une augmentation de pression à basse température (métamorphisme HP-BT de subduction)", "Une simple érosion fluviale", "Un volcanisme de point chaud"], answer: 1, exp: "Cette gradient HP-BT prouve l'enfouissement progressif d'une ancienne croûte océanique vers l'Est." },
      { q: "Quelles structures tectoniques témoignent d'un raccourcissement lors d'une collision continentale ?", options: ["Failles normales et blocs basculés", "Plis, failles inverses et chevauchements (nappes de charriage)", "Dorsales océaniques", "Sédiments syn-rift en éventail"], answer: 1, exp: "La convergence compressive raccourcit et épaissit la croûte via plis, failles inverses et chevauchements." },
      { q: "De quels éléments se compose une ophiolite complète ?", options: ["Granite et calcaire uniquement", "Péridotite mantellique, gabbro, basalte en coussins et sédiments pélagiques", "Charbon et tillites", "Zircons et bauxites"], answer: 1, exp: "Une ophiolite est un lambeau complet de lithosphère océanique charrié sur le continent." }
    ],
    "t4-c1": [
      { q: "Sous l'effet d'un éclairement latéral, de quel côté d'une jeune tige l'auxine s'accumule-t-elle ?", options: ["Du côté le plus éclairé", "Du côté ombragé, stimulant davantage l'élongation cellulaire", "Uniquement dans les feuilles", "Dans les vaisseaux morts du xylème"], answer: 1, exp: "L'accumulation d'auxine côté sombre allonge davantage ces cellules, courbant la tige vers la lumière." },
      { q: "Quel est le moteur principal de la montée de la sève brute dans le xylème ?", options: ["Un cœur végétal", "L'aspiration foliaire créée par la transpiration au niveau des stomates", "La gravité", "Le cycle de Calvin"], answer: 1, exp: "L'évaporation d'eau par les stomates crée une dépression qui aspire la colonne d'eau continue depuis les racines." },
      { q: "Quelle est la fonction des mycorhizes au niveau des racines ?", options: ["Bloquer l'absorption d'eau", "Augmenter la surface d'échange racinaire grâce au mycélium fongique symbiotique", "Produire des fleurs", "Détruire l'auxine"], answer: 1, exp: "Le champignon absorbe eau et ions minéraux (phosphore, azote) et reçoit des sucres de la plante." },
      { q: "Pourquoi les stomates sont-ils beaucoup plus nombreux sur la face inférieure des feuilles (~500/mm²) ?", options: ["Pour capter plus de lumière directe", "Pour réaliser les échanges de CO₂ tout en limitant l'évaporation due au soleil direct", "Parce que le xylème n'existe pas au-dessus", "Pour empêcher la photosynthèse"], answer: 1, exp: "La face inférieure, moins exposée au rayonnement direct, limite les pertes d'eau par transpiration." }
    ],
    "t4-c2": [
      { q: "Que prouve l'expérience historique de Hill (chloroplastes isolés éclairés + accepteur R, sans CO₂) ?", options: ["Que l'O₂ provient du CO₂", "Que l'O₂ dégagé provient de l'oxydation photochimique de l'eau (photolyse)", "Que la photosynthèse fonctionne à l'obscurité", "Que la RubisCO produit de l'O₂"], answer: 1, exp: "En l'absence de CO₂, des chloroplastes éclairés dégagent de l'O₂ dès qu'un accepteur d'électrons R est présent : l'O₂ vient de H₂O." },
      { q: "À quoi servent l'ATP et les transporteurs réduits RH₂ produits dans les thylakoïdes ?", options: ["À être rejetés dans l'atmosphère", "À alimenter le cycle de Calvin dans le stroma pour réduire le CO₂ en glucose", "À détruire la chlorophylle", "À fermer les stomates"], answer: 1, exp: "Ils assurent le couplage entre la phase photochimique (claire) et la phase chimique (cycle de Calvin)." },
      { q: "Quel polymère issu de la matière organique rigidifie les vaisseaux du xylème et forme le bois ?", options: ["L'amidon", "La lignine (associée à la cellulose)", "Le glycogène", "La dystrophine"], answer: 1, exp: "La cellulose et la lignine assurent le port dressé et la résistance mécanique des plantes." },
      { q: "En chromatographie foliaire, quels pigments représentent environ 80 % des pigments photosynthétiques ?", options: ["Les anthocyanes rouges", "Les chlorophylles a et b (vertes)", "Le carotène seul", "La mélanine"], answer: 1, exp: "Les chlorophylles a et b représentent ~80 %, complétées par ~20 % de caroténoïdes (xanthophylle et carotène)." }
    ],
    "t5-c1": [
      { q: "Quel est l'avantage écologique principal de la reproduction asexuée (stolons, tubercules) ?", options: ["Un fort brassage génétique", "Une colonisation rapide et peu coûteuse d'un milieu stable", "L'attraction des abeilles", "La dispersion sur 1 000 km"], answer: 1, exp: "Sans dépendre de pollinisateurs ni de partenaires, la plante multiplie rapidement des clones adaptés au milieu local." },
      { q: "Dans une fleur, quels sont les 4 verticilles concentriques de l'extérieur vers l'intérieur ?", options: ["Pistil, étamines, pétales, sépales", "Sépales, pétales, étamines, pistil", "Pétales, sépales, pistil, étamines", "Étamines, sépales, pétales, pistil"], answer: 1, exp: "Calice (sépales) → Corolle (pétales) → Androcée (étamines) → Gynécée (pistil)." },
      { q: "Que produit l'étamine d'une plante à fleurs ?", options: ["Les ovules", "Les grains de pollen (contenant les gamètes mâles)", "Le fruit charnu", "L'amylase"], answer: 1, exp: "Les anthères des étamines libèrent les grains de pollen." },
      { q: "Pourquoi le décalage de maturité entre étamines et pistil d'une même fleur est-il avantageux ?", options: ["Il accélère l'autofécondation", "Il évite l'autofécondation et favorise le brassage génétique par fécondation croisée", "Il empêche la formation de graines", "Il transforme la fleur en stolon"], answer: 1, exp: "Ce décalage temporel oblige la fleur à recevoir du pollen issu d'un autre individu." }
    ],
    "t5-c2": [
      { q: "Quelle est la particularité d'un pollen anémogame (transporté par le vent) ?", options: ["Très lourd et collant", "Produit en énorme quantité, léger (parfois muni de ballonnets) chez des fleurs discrètes", "Associé à un nectar sucré", "Couleur vive grâce aux anthocyanes"], answer: 1, exp: "Le vent étant aléatoire, les plantes anémogames produisent beaucoup de pollen léger sans investir dans le nectar ou des pétales voyants." },
      { q: "Après fécondation chez une plante à fleurs, que deviennent respectivement l'ovaire et les ovules ?", options: ["L'ovaire devient graine et les ovules deviennent fruit", "L'ovaire devient fruit et les ovules deviennent graines", "Les pétales deviennent graines", "Les étamines deviennent fruits"], answer: 1, exp: "La paroi de l'ovaire forme le fruit qui protège et aide à disperser les graines issues des ovules fécondés." },
      { q: "Dans l'ECE sur la graine de maïs posée sur gélose amidonnée, que révèle une auréole claire au lugol autour de l'embryon ?", options: ["La présence de chlorophylle", "La digestion locale de l'amidon par l'amylase sécrétée sous l'effet de l'embryon", "La mort de la graine", "Une contamination bactérienne"], answer: 1, exp: "Le lugol colore l'amidon en bleu-noir : la zone claire prouve que l'amidon a été hydrolysé en glucose par l'amylase." },
      { q: "Comment se dispersent les graines de bardane (munies de crochets) ?", options: ["Par flottaison sur l'océan", "En s'accrochant au pelage des animaux (épizoochorie)", "Par le vent seul", "Par stolons"], answer: 1, exp: "Les crochets se fixent aux poils des mammifères qui transportent les fruits à distance." }
    ],
    "t6-c1": [
      { q: "Pourquoi la perte de dispersion spontanée des graines a-t-elle été sélectionnée dès le Néolithique ?", options: ["Elle empêche les plantes de pousser", "Elle permet aux agriculteurs de récolter les grains encore attachés à l'épi", "Elle augmente la toxicité", "Elle favorise le vent"], answer: 1, exp: "Les épis qui ne s'égrennent pas spontanément sont beaucoup plus faciles à récolter." },
      { q: "Pourquoi les graines issues d'une plante hybride F1 ne sont-elles généralement pas ressemées telles quelles ?", options: ["Elles sont toutes toxiques", "En F2, la méiose sépare les allèles et fait perdre l'homogénéité et la vigueur hybride", "Elles n'ont plus d'ADN", "Elles deviennent des bactéries"], answer: 1, exp: "Le croisement F1 × F1 engendre une génération F2 très hétérogène par brassage méiotique." },
      { q: "Pourquoi est-il crucial de conserver les espèces sauvages apparentées aux plantes cultivées ?", options: ["Pour décorer les champs", "Parce qu'elles constituent un réservoir précieux d'allèles (ex. résistance aux maladies ou sécheresse)", "Pour empêcher la photosynthèse", "Parce qu'elles produisent plus que les F1"], answer: 1, exp: "La domestication ayant réduit la diversité allélique, les espèces sauvages gardent des allèles utiles face aux nouveaux ravageurs et au climat." },
      { q: "Quel caractère du syndrome de domestication observe-t-on chez la carotte cultivée comparée à la carotte sauvage ?", options: ["Racine plus fine et blanche", "Racine volumineuse, charnue, riche en caroténoïdes et moins amère", "Disparition des feuilles", "Production d'épines"], answer: 1, exp: "Gigantisme de l'organe consommé + perte d'amertume + coloration sélectionnée." }
    ],
    "t7-c1": [
      { q: "Quelles sont les trois périodes approximatives des paramètres orbitaux de Milankovitch ?", options: ["10 ans, 100 ans et 1 000 ans", "100 000 ans (excentricité), 43 000 ans (obliquité) et 23 000 ans (précession)", "1 Ma, 10 Ma et 100 Ma", "24 h, 30 j et 365 j"], answer: 1, exp: "Ces trois cycles astronomiques modulent la répartition saisonnière de l'énergie solaire reçue par la Terre." },
      { q: "À quelle profondeur dans une carotte de glace les bulles d'air (CO₂ ancien) sont-elles définitivement piégées ?", options: ["Dès 10 cm de neige", "Vers 80 mètres de profondeur (transformation du névé en glace étanche)", "Uniquement au fond de l'océan", "À 10 km"], answer: 1, exp: "Le névé reste poreux jusqu'à environ 80 m : l'air piégé est donc légèrement plus jeune que la glace qui l'entoure." },
      { q: "Quels facteurs géologiques expliquent la grande glaciation du Carbonifère ?", options: ["Volcanisme intense des dorsales seul", "Piégeage massif de carbone organique (charbon), altération de la chaîne hercynienne et continents groupés au pôle Sud (Pangée)", "Disparition de l'albédo", "Combustion du pétrole"], answer: 1, exp: "L'altération des silicates et la fossilisation du charbon (ex. Saint-Étienne) ont fait chuter le CO₂ atmosphérique." },
      { q: "Pourquoi le Crétacé (ère des dinosaures) fut-il une période globalement très chaude ?", options: ["Très fort albédo polaire", "Activité intense des dorsales océaniques libérant beaucoup de CO₂ (effet de serre fort)", "Absence d'océans", "Formation des Alpes"], answer: 1, exp: "Un volcanisme dorsal massif a élevé la teneur en CO₂ et favorisé un climat chaud (bauxites, évaporites)." }
    ],
    "t7-c2": [
      { q: "Quelle mesure relève de l'ADAPTATION au changement climatique (et non de l'atténuation) ?", options: ["Fermer une centrale à charbon", "Planter des cépages ou variétés agricoles plus résistants à la sécheresse", "Développer le train électrique", "Isoler les bâtiments pour réduire le CO₂"], answer: 1, exp: "L'adaptation ajuste nos sociétés et cultures aux effets déjà en cours, tandis que l'atténuation réduit les émissions de GES." },
      { q: "Quel accord international majeur sur la réduction des gaz à effet de serre a été signé en 1997 ?", options: ["Le traité de Griffith", "Le protocole de Kyoto", "La création du GIEC", "Le modèle de Milankovitch"], answer: 1, exp: "Modèles climatiques (1980) → GIEC (1988) → Protocole de Kyoto (1997)." },
      { q: "Pourquoi le réchauffement climatique favorise-t-il l'extension de certaines maladies infectieuses ?", options: ["Parce que les vaccins fondent", "Parce que les aires de répartition des vecteurs (ex. moustique tigre) s'étendent vers le Nord", "Parce que le CO₂ est un virus", "Parce que la glycémie augmente"], answer: 1, exp: "Des hivers plus doux permettent à des espèces vectrices de s'implanter durablement à de nouvelles latitudes." },
      { q: "Quelle boucle de rétroaction positive menace d'amplifier le réchauffement actuel ?", options: ["L'extension des glaciers", "La fonte des glaces (baisse de l'albédo) et le dégazage de CO₂ par des océans plus chauds", "La baisse du CO₂ atmosphérique", "L'augmentation de l'indice stomatique"], answer: 1, exp: "Moins de glace = moins de réflexion solaire = plus d'absorption thermique, renforcée par un océan chaud qui dissout moins de CO₂." }
    ],
    "t8-c1": [
      { q: "Que démontre l'expérience historique de Magendie sur les racines nerveuses de la moelle épinière ?", options: ["Les deux racines ont le même rôle", "La racine dorsale est exclusivement sensitive et la racine ventrale exclusivement motrice", "Le réflexe passe par le cortex", "La myéline est inutile"], answer: 1, exp: "Section dorsale → perte de sensibilité ; section ventrale → paralysie motrice." },
      { q: "Que signifie la « loi du tout ou rien » pour un potentiel d'action (PA) axonal ?", options: ["Son amplitude double avec le stimulus", "Dès que le seuil est atteint, le PA a toujours la même amplitude (~+30 mV) ; en dessous, rien ne part", "Un neurone ne peut émettre qu'un seul PA par jour", "Tous les muscles se contractent en même temps"], answer: 1, exp: "L'intensité d'un message n'est jamais codée par l'amplitude du PA, mais par sa fréquence." },
      { q: "Lors d'un réflexe myotatique, que devient le muscle antagoniste du muscle étiré ?", options: ["Il se contracte aussi fort", "Il est inhibé (relâché) grâce à un interneurone inhibiteur dans la moelle épinière", "Il se déchire", "Il libère de l'adrénaline"], answer: 1, exp: "L'inhibition réciproque de l'antagoniste permet au mouvement réflexe de se réaliser efficacement." },
      { q: "Comment agit une toxine comme la conotoxine au niveau de la synapse neuromusculaire ?", options: ["Elle accélère le PA", "Elle bloque la transmission synaptique, empêchant la contraction musculaire", "Elle crée de nouveaux sarcomères", "Elle remplace le Ca²⁺"], answer: 1, exp: "Les neurotoxines bloquent les canaux ioniques ou récepteurs synaptiques, provoquant une paralysie." }
    ],
    "t8-c2": [
      { q: "Quel est le rôle des astrocytes dans le système nerveux central ?", options: ["Former la myéline des muscles", "Assurer la nutrition, le soutien et la régulation de l'environnement des neurones", "Sécréter l'insuline", "Déclencher la glycogénolyse"], answer: 1, exp: "Les astrocytes sont des cellules gliales indispensables à l'homéostasie et au métabolisme neuronal." },
      { q: "Quelle est la différence entre un PPSE et un PPSI au niveau du corps cellulaire d'un motoneurone ?", options: ["Le PPSE rapproche du seuil d'excitation (dépolarisation), le PPSI en éloigne (hyperpolarisation)", "Le PPSE est chimique et le PPSI est hormonal", "Le PPSI déclenche toujours un PA", "Aucune différence"], answer: 0, exp: "Le motoneurone somme algébriquement les PPSE (+) et PPSI (−) pour décider d'émettre ou non des PA." },
      { q: "En quoi consiste la sommation temporelle ?", options: ["L'addition de signaux venant de plusieurs neurones à la fois", "L'addition de plusieurs potentiels postsynaptiques arrivant très rapidement sur une même synapse", "Le croisement au bulbe rachidien", "La vitesse du réflexe"], answer: 1, exp: "Sommation spatiale = plusieurs synapses simultanées ; sommation temporelle = salve rapprochée sur une synapse." },
      { q: "Pourquoi une lésion des aires motrices droites du cortex provoque-t-elle une hémiplégie gauche ?", options: ["À cause du réflexe myotatique", "À cause de la décussation (croisement) des voies motrices au niveau du bulbe rachidien", "À cause d'un manque de GABA", "À cause des astrocytes"], answer: 1, exp: "La commande motrice volontaire est controlatérale suite au croisement bulbaire." }
    ],
    "t8-c3": [
      { q: "Après un AVC touchant une aire motrice, comment la rééducation permet-elle de récupérer une partie de la motricité ?", options: ["Par création d'une nouvelle moelle épinière", "Par plasticité cérébrale : des zones corticales voisines recrutent et remodèlent des connexions", "Par prise d'alcool", "Par suppression de la myéline"], answer: 1, exp: "L'IRMf montre que les zones saines adjacentes peuvent prendre le relais grâce à la plasticité synaptique." },
      { q: "Pourquoi la consommation répétée d'une drogue psychoactive conduit-elle à l'addiction ?", options: ["Elle supprime les muscles", "Elle perturbe durablement le circuit de la récompense (dopamine) et modifie les synapses", "Elle augmente la myéline", "Elle stoppe la respiration"], answer: 1, exp: "L'hyperactivation artificielle du circuit de la récompense induit tolérance et dépendance." },
      { q: "Comment agissent les substances exogènes comme le LSD ou l'alcool sur les synapses ?", options: ["Elles détruisent le noyau neuronal", "Elles interfèrent avec les récepteurs aux neurotransmetteurs ou leur libération/recapture", "Elles remplacent l'ATP", "Elles bloquent les stomates"], answer: 1, exp: "Le mimétisme moléculaire ou la modulation des récepteurs fausse la communication synaptique." },
      { q: "Quelle affirmation sur la plasticité cérébrale est exacte ?", options: ["Elle disparaît totalement à 10 ans", "Elle persiste tout au long de la vie mais diminue progressivement avec l'âge", "Elle n'existe que lors du sommeil", "Elle est identique à la mitose musculaire"], answer: 1, exp: "Même si elle ralentit en vieillissant, la plasticité reste active et stimulable par l'apprentissage toute la vie." }
    ],
    "t9-c1": [
      { q: "Lors de la contraction d'un sarcomère, comment évolue la distance entre deux stries Z successives ?", options: ["Elle augmente", "Elle diminue (raccourcissement du sarcomère)", "Elle reste strictement identique", "Les stries Z disparaissent"], answer: 1, exp: "Le glissement des filaments d'actine vers le centre rapproche les deux stries Z." },
      { q: "Que se passe-t-il après la mort lorsqu'il n'y a plus de nouvel ATP produit dans les muscles (rigidité cadavérique) ?", options: ["Les têtes de myosine ne peuvent plus se détacher de l'actine", "L'actine se dissout", "Les muscles s'allongent", "Le Ca²⁺ disparaît instantanément"], answer: 0, exp: "La fixation d'un nouvel ATP est indispensable au détachement de la tête de myosine." },
      { q: "Dans l'ECE sur le muscle d'huître/crabe, que se passe-t-il si on ajoute un chélateur qui bloque le Ca²⁺ ?", options: ["Contraction maximale", "Aucune contraction même en présence d'ATP", "Production de glucose", "Division cellulaire"], answer: 1, exp: "Sans Ca²⁺, les sites de fixation de l'actine restent masqués : le cycle actine-myosine ne peut pas démarrer." },
      { q: "Quel est le rôle normal de la dystrophine dans une fibre musculaire ?", options: ["Hydrolyser l'ATP", "Ancrer le cytosquelette d'actine à la membrane plasmique et à la matrice extracellulaire", "Transporter l'oxygène", "Sécréter l'acétylcholine"], answer: 1, exp: "Sans cet ancrage mécanique, la membrane se déchire lors des contractions (myopathie de Duchenne)." }
    ],
    "t9-c2": [
      { q: "Dans quel ordre les filières énergétiques sont-elles mobilisées au début d'un effort physique intense ?", options: ["Aérobie → Phosphocréatine → ATP libre", "ATP libre (quelques s) → Phosphocréatine (~30 s) → Fermentation anaérobie / Respiration aérobie", "Fermentation seule pendant 2 heures", "Glucagon → Insuline"], answer: 1, exp: "Les réserves immédiates (ATP + phosphocréatine) assurent les premières secondes avant le relais métabolique." },
      { q: "Quel est le bilan global simplifié d'ATP par molécule de glucose en respiration aérobie vs fermentation lactique ?", options: ["2 ATP vs 36 ATP", "Environ 36 ATP en respiration contre seulement 2 ATP en fermentation", "18 ATP dans les deux cas", "100 ATP vs 50 ATP"], answer: 1, exp: "L'oxydation complète du glucose jusqu'au CO₂ + H₂O libère ~18 fois plus d'ATP que la fermentation." },
      { q: "Quel est le rôle des cellules satellites musculaires lors d'un entraînement sportif régulier ?", options: ["Détruire les mitochondries", "Réparer et accroître la masse des fibres musculaires en fusionnant avec elles", "Produire de l'acide lactique", "Bloquer l'ATP"], answer: 1, exp: "L'entraînement stimule naturellement les cellules satellites, contrairement aux stéroïdes dopants très dangereux pour le cœur et le foie." },
      { q: "Où se déroule la glycolyse ?", options: ["Dans la matrice mitochondriale", "Dans le hyaloplasme (cytoplasme)", "Dans la membrane interne mitochondriale", "Dans le noyau"], answer: 1, exp: "La glycolyse est cytosolique et ne nécessite pas de dioxygène." }
    ],
    "t9-c3": [
      { q: "Quelle est la valeur moyenne de consigne de la glycémie à jeun chez un individu sain ?", options: ["0,2 g/L", "Environ 1 g/L (entre 0,8 et 1,1 g/L)", "3,5 g/L", "10 g/L"], answer: 1, exp: "L'homéostasie glycémique maintient la glycémie autour de 1 g/L malgré les repas et les efforts." },
      { q: "Quel est l'effet direct de l'insuline sur la membrane des cellules musculaires et hépatiques ?", options: ["Elle détruit le glycogène", "Elle stimule le recrutement de transporteurs GLUT permettant l'entrée du glucose", "Elle libère du glucagon", "Elle bloque l'entrée du glucose"], answer: 1, exp: "La fixation de l'insuline sur son récepteur déclenche l'exocytose de vésicules portant des canaux GLUT." },
      { q: "Quelles cellules des îlots de Langerhans sécrètent respectivement l'insuline et le glucagon ?", options: ["Cellules α : insuline ; Cellules β : glucagon", "Cellules β : insuline ; Cellules α : glucagon", "Hépatocytes : insuline ; Muscles : glucagon", "Hypophyse : les deux"], answer: 1, exp: "Cellules β → insuline (hypoglycémiante) ; Cellules α → glucagon (hyperglycémiant)." },
      { q: "Pourquoi le diabète de type 2 est-il souvent lié à un excès pondéral et à la sédentarité ?", options: ["Ils détruisent les cellules α", "Ils favorisent l'insulinorésistance des cellules cibles (récepteurs moins sensibles)", "Ils suppriment le foie", "Ils bloquent la respiration"], answer: 1, exp: "L'activité physique et une alimentation équilibrée améliorent la sensibilité des cellules à l'insuline." }
    ],
    "t10-c1": [
      { q: "Quel est le rôle du système limbique (amygdale, hippocampe, cortex préfrontal) dans la réponse au stress ?", options: ["Sécréter directement le cortisol", "Percevoir et évaluer l'agent stresseur puis activer le noyau paraventriculaire (NPV) de l'hypothalamus", "Contracter le muscle cardiaque", "Filtrer le sang"], answer: 1, exp: "Le système limbique lève l'inhibition du NPO sur le NPV hypothalamique, point de départ des axes nerveux et hormonal." },
      { q: "Quelles cellules de la glande surrénale sécrètent l'adrénaline lors de la phase d'alarme ?", options: ["Les cellules β", "Les cellules chromaffines de la médullosurrénale", "Les spongiocytes de la corticosurrénale", "Les oligodendrocytes"], answer: 1, exp: "Médullosurrénale (chromaffines) → adrénaline ; Corticosurrénale (spongiocytes) → cortisol." },
      { q: "Quel est l'effet métabolique principal du cortisol lors de la phase de résistance ?", options: ["Baisse brutale de la glycémie", "Mobilisation d'énergie par néoglucogenèse (hausse du glucose disponible)", "Activation de la digestion", "Ralentissement cardiaque immédiat"], answer: 1, exp: "Le cortisol mobilise du glucose (néoglucogenèse) et freine les fonctions non prioritaires comme l'inflammation." },
      { q: "Pourquoi la phase d'alarme est-elle beaucoup plus rapide que la phase de résistance ?", options: ["Parce que le cortisol voyage plus vite", "Parce que la médullosurrénale est stimulée par voie nerveuse directe (PA) alors que le cortisol passe par une cascade hormonale sanguine", "Parce qu'elle n'implique pas le cerveau", "Parce qu'elle utilise le GABA"], answer: 1, exp: "La commande nerveuse sympathique atteint la médullosurrénale en quelques fractions de seconde." }
    ],
    "t10-c2": [
      { q: "Quelle est la conséquence hormonale directe de la désensibilisation des récepteurs au cortisol en stress chronique ?", options: ["Disparition totale du cortisol", "Rupture du rétrocontrôle négatif → hypercortisolémie persistante", "Sécrétion massive d'insuline", "Destruction de la moelle épinière"], answer: 1, exp: "L'hypothalamus et l'hypophyse ne freinent plus la cascade CRH → ACTH → cortisol." },
      { q: "Quels effets indésirables impose le suivi médical strict des benzodiazépines ?", options: ["Aucun risque", "Risques de somnolence, troubles de la mémoire et dépendance en cas d'usage prolongé", "Hausse de la glycémie immédiate", "Destruction des globules rouges"], answer: 1, exp: "Les benzodiazépines sont efficaces à court terme mais ne doivent pas être prises de manière prolongée sans encadrement médical." },
      { q: "Comment la méditation de pleine conscience agit-elle sur le cerveau selon les études en IRMf ?", options: ["Elle bloque tous les PA", "Elle diminue l'hyperactivité de l'amygdale et favorise la régulation par le cortex préfrontal", "Elle augmente le cortisol", "Elle détruit le GABA"], answer: 1, exp: "Ces pratiques mobilisent la plasticité cérébrale dans un sens adaptatif, réduisant l'anxiété et le cortisol." },
      { q: "Lequel de ces troubles est une conséquence reconnue du stress chronique ?", options: ["Amélioration de l'immunité", "Troubles du sommeil, dépression, dérèglement immunitaire et insulinorésistance", "Hausse de la plasticité hippocampique", "Disparition des réflexes"], answer: 1, exp: "L'excès durable de cortisol perturbe le sommeil, l'humeur, le métabolisme glucidique et l'immunité." }
    ]
  };

  COURS_DATA.themes.forEach((theme) => {
    theme.chapters.forEach((chap) => {
      const extras = EXTRA_QUIZZES[chap.id];
      if (extras && Array.isArray(extras)) {
        chap.quiz = chap.quiz.concat(extras);
      }
    });
  });

  // 4. Méthodologie BAC & ECE
  COURS_DATA.methodology = [
    {
      id: "meth-ex1",
      badge: "Écrit • 6 à 7 pts",
      title: "Exercice 1 — Question de synthèse argumentée",
      color: "emerald",
      steps: [
        "Introduction courte : accroche / définition des termes clés du sujet + problématique précise + annonce du plan.",
        "Développement structuré : privilégier un plan en 2 parties équilibrées avec titres apparents. Chaque paragraphe suit la règle : 1 idée scientifique → explication du mécanisme → 1 exemple ou argument expérimental concret.",
        "Schéma bilan fonctionnel : grand, propre, en couleurs, avec un titre explicite et une légende complète (très valorisé au barème SVT !).",
        "Conclusion : réponse claire et directe à la problématique (sans recopier le cours)."
      ],
      pitfalls: "Éviter le hors-sujet, les blocs de texte sans paragraphes et les schémas minuscules non légendés."
    },
    {
      id: "meth-ex2",
      badge: "Écrit • 8 à 9 pts",
      title: "Exercice 2 — Résolution de problème scientifique (Étude de documents)",
      color: "indigo",
      steps: [
        "Cadrer le problème — Identifier ce qu’on cherche (hypothèse, mécanisme, limite) et la question exacte. Ex. : quelle molécule provoque la baisse de pH ?",
        "Extraire l’utile — Relever uniquement les faits, valeurs, tendances et conditions expérimentales pertinents, avec unités et témoins. Ex. : pH de 7,2 à 5,8 en 10 min avec enzyme X ; témoin stable à 7,2.",
        "Mobiliser la notion ciblée — Appeler uniquement le savoir qui éclaire ce fait, pas la récitation complète du cours. Ex. : catalyse enzymatique pouvant libérer des ions H⁺.",
        "Formuler une déduction intermédiaire — Dire ce que le couple fait + notion permet d’affirmer, en gardant la nuance. Ex. : l’enzyme X est nécessaire à cette acidification in vitro.",
        "Croiser les sources — Mettre en regard plusieurs documents (convergences, écarts, limites) pour construire un faisceau d’arguments. Ex. : doc. 1 (baisse de pH) + doc. 2 (localisation cellulaire).",
        "Conclure et nuancer — Répondre directement à la question de départ, préciser les limites des données et ce qui reste à vérifier."
      ],
      pitfalls: [
        "Paraphraser : recopier le document au lieu d’en trier la donnée clé.",
        "Plaquer le cours : insérer une définition hors sujet ou déconnectée de l’indice.",
        "Sur-interpréter : confondre corrélation et causalité, oublier le témoin.",
        "Juxtaposer : aligner des blocs isolés sans connecteurs logiques."
      ]
    },
    {
      id: "meth-ece",
      badge: "Pratique • 5 pts / 20",
      title: "Épreuve pratique ECE — Les 4 étapes évaluées",
      color: "teal",
      note: "Bon à savoir : il existe d’autres formats de sujets d’ECE ! Selon le sujet tiré, la stratégie expérimentale peut par exemple être déjà fournie (tu n’as alors pas besoin de la proposer toi-même à l’étape A), ou l’épreuve peut privilégier le traitement de données numériques, la modélisation ou l’exploitation d’un logiciel. Lis toujours attentivement la consigne de ton sujet.",
      steps: [
        "Étape A (Stratégie — quand elle est demandée, ~10 min) : dire CE QUE je fais (principe), COMMENT je le fais (protocole + témoin + paramètre mesuré) et CE QUE j'attends (résultats attendus validant ou invalidant l'hypothèse).",
        "Étape B (Manipulation) : sécurité (blouse, lunettes si besoin), propreté, autonomie au microscope / EXAO / logiciel (Mesurim, EduAnat2, Phylogène).",
        "Étape C (Communication) : titre complet, dessin/photo légendé avec échelle ou grossissement, tableau/graphique avec axes nommés et unités.",
        "Étape D (Conclusion) : répondre au problème initial en croisant ton résultat expérimental avec le document de référence + recul critique."
      ],
      pitfalls: [
        "Oublier le lot TÉMOIN lorsqu’une stratégie expérimentale est demandée à l’étape A.",
        "Omettre les titres, légendes, échelles ou unités dans les productions de l’étape C."
      ]
    }
  ];

  // 5. 20 idées de sujets Grand Oral (2 par thème)
  COURS_DATA.grandOral = [
    { theme: "Thème 1", question: "Comment la thérapie génique et le séquençage permettent-ils aujourd'hui de mieux prendre en charge la mucoviscidose (gène CFTR) ?", notions: "Mutations, allèles, bioinformatique, diagnostic génétique." },
    { theme: "Thème 1", question: "Pourquoi la polyploïdisation chez les végétaux est-elle un moteur majeur de la diversité agricole ?", notions: "Méiose, non-disjonction, spéciation immédiate." },
    { theme: "Thème 2", question: "Comment les transferts horizontaux de gènes expliquent-ils la crise mondiale de l'antibiorésistance ?", notions: "Conjugaison, plasmides, sélection naturelle, santé publique." },
    { theme: "Thème 2", question: "Le microbiote intestinal peut-il être considéré comme un second génome qui façonne notre santé ?", notions: "Symbiose non héréditaire, diversification non génétique, immunité." },
    { theme: "Thème 3", question: "Comment les géologues parviennent-ils à dater des roches vieilles de plusieurs milliards d'années grâce à la radioactivité ?", notions: "Demi-vie, fermeture du système, droite isochrone Rb/Sr, U/Pb sur zircons." },
    { theme: "Thème 3", question: "Comment retrouve-t-on aujourd'hui les traces d'un ancien océan au sommet des Alpes ?", notions: "Ophiolites, métamorphisme HP-BT (glaucophane, grenat), cycle de Wilson." },
    { theme: "Thème 4", question: "Comment les plantes des milieux arides optimisent-elles le compromis entre photosynthèse et perte d'eau ?", notions: "Stomates, cryptes (oyat), transpiration, xylème." },
    { theme: "Thème 4", question: "Peut-on s'inspirer de la photosynthèse artificielle pour produire des carburants décarbonés ?", notions: "Photolyse de l'eau, pigments, cycle de Calvin, énergie solaire." },
    { theme: "Thème 5", question: "En quoi le déclin des insectes pollinisateurs menace-t-il directement notre sécurité alimentaire ?", notions: "Coévolution plante-pollinisateur, zoogamie, fécondation croisée, fruits/graines." },
    { theme: "Thème 5", question: "Comment certaines plantes utilisent-elles les feux de forêt ou le froid hivernal pour assurer leur reproduction ?", notions: "Dormance des graines, levée de dormance, amylase, dispersion." },
    { theme: "Thème 6", question: "La sélection variétale moderne (hybrides F1) fragilise-t-elle l'agriculture face au changement climatique ?", notions: "Syndrome de domestication, goulot d'étranglement génétique, espèces sauvages." },
    { theme: "Thème 6", question: "Comment les banques mondiales de semences (comme Svalbard) protègent-elles la biodiversité cultivée ?", notions: "Réservoir d'allèles, perte de diversité allélique, sécurité alimentaire." },
    { theme: "Thème 7", question: "Comment les carottes de glace de l'Antarctique permettent-elles de lire le climat des 800 000 dernières années ?", notions: "δ¹⁸O, bulles de CO₂, paramètres de Milankovitch, rétroactions." },
    { theme: "Thème 7", question: "Pourquoi la fonte de la banquise et le réchauffement des océans risquent-ils d'emballer le climat ?", notions: "Boucles de rétroaction positive, albédo, solubilité du CO₂, GIEC." },
    { theme: "Thème 8", question: "Comment la plasticité cérébrale permet-elle aux victimes d'AVC de réapprendre à marcher ou parler ?", notions: "Commande controlatérale, décussation, IRMf, remodelage synaptique." },
    { theme: "Thème 8", question: "Comment les neurotoxines ou substances psychoactives perturbent-elles la communication entre nos neurones ?", notions: "Synapse chimique, neurotransmetteurs, récepteurs, circuit de la récompense." },
    { theme: "Thème 9", question: "Pourquoi l'entraînement d'un marathonien diffère-t-il biologiquement de celui d'un sprinteur ?", notions: "Fibres I vs II, respiration aérobie (36 ATP) vs fermentation lactique (2 ATP), mitochondries." },
    { theme: "Thème 9", question: "Comment le pancréas artificiel et les capteurs de glycémie améliorent-ils la vie des patients diabétiques de type 1 ?", notions: "Homéostasie glycémique, cellules β, insuline, canaux GLUT, foie." },
    { theme: "Thème 10", question: "À partir de quel moment un stress utile (aigu) devient-il toxique pour le cerveau (stress chronique) ?", notions: "Adrénaline, axe corticotrope, cortisol, désensibilisation des récepteurs, plasticité mal-adaptative." },
    { theme: "Thème 10", question: "Comment le sport ou la méditation de pleine conscience agissent-ils concrètement sur la biologie du stress ?", notions: "Système limbique, amygdale, cortisol, GABA, approches non médicamenteuses." }
  ];

  // 6. 12 Sujets types BAC (Exercice 1 — Connaissances transversales) avec test de mots-clés
  COURS_DATA.bacSubjects = [
    {
      id: "bac1",
      themes: ["Thème 1", "Thème 2"],
      title: "De la diversité génétique à la formation de nouvelles espèces",
      question: "Les individus d’une même espèce présentent une grande diversité de phénotypes et, au cours du temps, des populations issues d’un ancêtre commun peuvent former des espèces distinctes. Expliquer comment la reproduction sexuée, les accidents génétiques et les forces évolutives agissant dans les populations peuvent conduire à la formation de nouvelles espèces.",
      problematique: "Comment la diversité génétique produite à l’échelle des individus se transforme-t-elle, à l’échelle des populations, en divergence évolutive jusqu’à la spéciation ?",
      plan: [
        "I. L’apparition de nouveaux génotypes et caryotypes chez les individus (mutations germinales, brassages méiotiques, fécondation, crossing-over inégal et polyploïdisation).",
        "II. La divergence génétique des populations jusqu’à la spéciation (écart à Hardy-Weinberg : sélection naturelle, dérive génétique et isolement reproducteur interrompant les flux de gènes)."
      ],
      keywords: [
        { label: "Mutations germinales", matches: ["mutation", "mutations", "germinale", "germinales", "erreur replication", "nouveaux alleles"] },
        { label: "Méiose & Brassages (inter/intra)", matches: ["meiose", "brassage", "crossing over", "crossing", "chiasma", "interchromosomique", "intrachromosomique"] },
        { label: "Fécondation", matches: ["fecondation", "gametes", "zygote"] },
        { label: "Crossing-over inégal / Familles multigéniques", matches: ["crossing over inegal", "duplication", "multigenique", "opsine", "opsines"] },
        { label: "Polyploïdisation / Accidents chromosomiques", matches: ["polyploidie", "polyploidisation", "translocation", "caryotype", "non disjonction", "barriere reproductive"] },
        { label: "Équilibre de Hardy-Weinberg", matches: ["hardy weinberg", "hardy", "weinberg", "panmixie", "frequences alleliques"] },
        { label: "Sélection naturelle / sexuelle", matches: ["selection naturelle", "selection sexuelle", "selection", "avantage selectif", "souris"] },
        { label: "Dérive génétique (petit effectif)", matches: ["derive", "derive genetique", "hasard", "petit effectif", "afrikaners"] },
        { label: "Isolement reproducteur (géographique / comportemental)", matches: ["isolement", "isolement reproducteur", "comportemental", "geographique", "pouillots", "chant"] },
        { label: "Rupture des flux de gènes → Spéciation", matches: ["speciation", "flux de genes", "divergence", "nouvelle espece"] }
      ]
    },
    {
      id: "bac2",
      themes: ["Thème 1", "Thème 6"],
      title: "Génétique, sélection humaine et domestication des plantes",
      question: "Expliquer comment la méiose, la fécondation et la sélection humaine permettent de créer de nouvelles variétés cultivées, et discuter leurs conséquences sur la diversité génétique.",
      problematique: "Comment l’humain exploite-t-il les mécanismes génétiques pour domestiquer et améliorer les plantes, et quel en est le coût sur la biodiversité cultivée ?",
      plan: [
        "I. La création de nouvelles variétés végétales : sélection de mutations (syndrome de domestication), croisements dirigés (hybrides F1) et polyploïdisation.",
        "II. Les conséquences sur la diversité génétique (goulot d’étranglement, vulnérabilité) et l’enjeu de conservation des espèces sauvages."
      ],
      keywords: [
        { label: "Mutations favorables", matches: ["mutation", "mutations", "allele mute", "alleles"] },
        { label: "Méiose & Brassages", matches: ["meiose", "brassage", "crossing over", "recombinaison"] },
        { label: "Fécondation / Croisements dirigés", matches: ["fecondation", "croisement", "croisements", "pollinisation dirigee"] },
        { label: "Syndrome de domestication", matches: ["syndrome de domestication", "domestication", "gigantisme", "non dispersion", "amertume", "carotte", "riz gluant"] },
        { label: "Lignées pures (Homozygotes)", matches: ["lignee pure", "lignees pures", "homozygote", "homozygotes"] },
        { label: "Hybrides F1 / Vigueur hybride", matches: ["hybride", "hybrides", "f1", "vigueur hybride", "heterosis", "heterozygote"] },
        { label: "Polyploïdisation", matches: ["polyploidie", "polyploidisation", "ble"] },
        { label: "Goulot d’étranglement / Baisse de diversité", matches: ["goulot", "etranglement", "perte de diversite", "baisse de diversite", "appauvrissement", "diversite allelique"] },
        { label: "Vulnérabilité aux pathogènes", matches: ["vulnerabilite", "pathogene", "pathogenes", "maladie", "ravageur", "fragilite"] },
        { label: "Conservation des espèces sauvages", matches: ["especes sauvages", "sauvage", "reservoir", "conservation", "banque de graines"] }
      ]
    },
    {
      id: "bac3",
      themes: ["Thème 2", "Thème 4"],
      title: "Résoudre le compromis nutrition / vie fixée chez la plante",
      question: "Organismes fixés en milieu aérien, les plantes à fleurs doivent prélever simultanément le CO₂ de l’air ainsi que l’eau et les ions minéraux du sol, tout en limitant leurs pertes d’eau. Expliquer comment l’organisation anatomique de la plante et ses associations symbiotiques lui permettent de résoudre ce compromis et d’assurer sa nutrition.",
      problematique: "Comment la plante à fleurs optimise-t-elle ses échanges gazeux, hydrominéraux et azotés tout en se protégeant de la déshydratation ?",
      plan: [
        "I. Des surfaces d’échange et des symbioses spécialisées pour capter les ressources (stomates/cryptes, chloroplastes endosymbiotiques, poils absorbants, mycorhizes et nodosités à Rhizobium).",
        "II. Une circulation interne couplant nutrition hydrominérale et production de matière organique (sève brute dans le xylème par transpiration, photosynthèse et sève élaborée dans le phloème)."
      ],
      keywords: [
        { label: "Vie fixée & Compromis hydrique", matches: ["vie fixee", "fixee", "deshydratation", "compromis", "surfaces d echange"] },
        { label: "Stomates, cuticule & adaptations (Oyat)", matches: ["stomate", "stomates", "cuticule", "oyat", "crypte", "cryptes", "face inferieure"] },
        { label: "Endosymbiose & Chloroplastes", matches: ["endosymbiose", "chloroplaste", "chloroplastes", "cyanobacterie", "double membrane", "adn circulaire"] },
        { label: "Photosynthèse (CO₂ → Matière organique)", matches: ["photosynthese", "autotrophie", "autotrophe", "glucose", "rubisco", "calvin", "co2"] },
        { label: "Poils absorbants (Surface ×10)", matches: ["poil absorbant", "poils absorbants", "racine", "soja", "surface d echange"] },
        { label: "Mycorhizes (Champignons)", matches: ["mycorhize", "mycorhizes", "champignon", "mycelium"] },
        { label: "Nodosités & Rhizobium (Azote N₂)", matches: ["nodosite", "nodosites", "rhizobium", "fabacee", "fabacees", "azote", "n2"] },
        { label: "Transpiration foliaire", matches: ["transpiration", "aspiration", "evaporation"] },
        { label: "Xylème & Sève brute (Lignine)", matches: ["xyleme", "seve brute", "lignine", "eau", "ions mineraux"] },
        { label: "Phloème & Sève élaborée", matches: ["phloeme", "seve elaboree", "sucres", "tubes cribles"] }
      ]
    },
    {
      id: "bac4",
      themes: ["Thème 3", "Thème 7"],
      title: "Tectonique des plaques et climats depuis 540 Ma",
      question: "Expliquer comment la dynamique tectonique (ouverture océanique, formation et érosion des chaînes de montagnes) a influencé les grandes variations climatiques depuis 540 Ma.",
      problematique: "Comment les mouvements lithosphériques modifient-ils le cycle du carbone et le bilan radiatif terrestre à l’échelle des temps géologiques ?",
      plan: [
        "I. L’activité des dorsales et l’ouverture océanique : un apport de CO₂ favorisant les climats chauds (exemple du Crétacé).",
        "II. La formation des chaînes de montagnes et la position des continents : altération, piégeage du carbone et rétroactions refroidissantes (Carbonifère et Cénozoïque)."
      ],
      keywords: [
        { label: "Cycle de Wilson / Tectonique", matches: ["wilson", "tectonique", "plaques", "lithosphere"] },
        { label: "Dorsales / Volcanisme (CO₂ ↑)", matches: ["dorsale", "dorsales", "volcanisme", "degazage", "oceanisation"] },
        { label: "Effet de serre / CO₂", matches: ["effet de serre", "co2", "dioxyde de carbone", "bilan radiatif"] },
        { label: "Crétacé (climat chaud)", matches: ["cretace", "bauxite", "evaporite", "transgression"] },
        { label: "Orogenèse / Chaînes de montagnes", matches: ["orogenese", "collision", "chaine de montagnes", "hercynienne", "alpes", "himalaya"] },
        { label: "Altération & Érosion des silicates", matches: ["alteration", "erosion", "silicates", "calcaire"] },
        { label: "Carbonifère & Piégeage charbon", matches: ["carbonifere", "charbon", "tillite", "tillites", "pangee", "piegeage"] },
        { label: "Cénozoïque & Courant circumpolaire", matches: ["cenozoique", "circumpolaire", "antarctique", "calotte"] },
        { label: "Albédo (Rétroaction positive)", matches: ["albedo", "retroaction", "glaces", "reflexion"] },
        { label: "Solubilité océanique du CO₂", matches: ["solubilite", "ocean", "dissolution"] }
      ]
    },
    {
      id: "bac5",
      themes: ["Thème 4", "Thème 5"],
      title: "Vie fixée : nutrition, reproduction et dispersion des plantes",
      question: "Montrer comment les plantes à fleurs, bien qu’organismes fixés, parviennent à produire leur matière organique, assurer la rencontre des gamètes et coloniser de nouveaux milieux.",
      problematique: "Quelles adaptations anatomiques, métaboliques et reproductives permettent aux Angiospermes de compenser leur immobilité ?",
      plan: [
        "I. Se nourrir et croître sur place : surfaces d’échange, photosynthèse, circulation des sèves et stockage de matière organique.",
        "II. Se reproduire et conquérir de nouveaux milieux : pollinisation/coévolution, dispersion des fruits et graines, germination et reproduction asexuée."
      ],
      keywords: [
        { label: "Surfaces d’échange (Feuilles / Racines)", matches: ["surface d echange", "surfaces d echange", "stomate", "stomates", "poil absorbant", "mycorhize"] },
        { label: "Photosynthèse & Matière organique", matches: ["photosynthese", "chloroplaste", "calvin", "rubisco", "glucose", "amidon"] },
        { label: "Xylème & Phloème", matches: ["xyleme", "phloeme", "seve", "seves", "transpiration"] },
        { label: "Fleur (Étamines / Pistil)", matches: ["fleur", "etamine", "pistil", "ovule", "pollen", "petale"] },
        { label: "Pollinisation (Zoogamie / Anémogamie)", matches: ["pollinisation", "zoogamie", "anemogamie", "abeille", "vent", "pollinisateur"] },
        { label: "Coévolution (Nectar / Anthocyanes)", matches: ["coevolution", "nectar", "anthocyane", "mutualisme"] },
        { label: "Auto-incompatibilité / Fécondation croisée", matches: ["auto incompatibilite", "fecondation croisee", "tube pollinique"] },
        { label: "Fruit & Graine (Dispersion)", matches: ["fruit", "graine", "graines", "dispersion", "cerise", "pissenlit", "bardane"] },
        { label: "Germination & Amylase", matches: ["germination", "amylase", "dormance", "embryon", "hydratation"] },
        { label: "Reproduction asexuée (Totipotence)", matches: ["asexuee", "vegetative", "totipotence", "stolon", "tubercule", "clone"] }
      ]
    },
    {
      id: "bac6",
      themes: ["Thème 4", "Thème 7"],
      title: "Végétaux, archives climatiques et cycle du carbone",
      question: "Expliquer comment les plantes à fleurs sont à la fois des archives des climats passés et des acteurs majeurs du cycle du carbone face aux changements climatiques.",
      problematique: "Comment les caractéristiques des végétaux permettent-elles de reconstituer les paléoclimats et d’agir sur le carbone atmosphérique ?",
      plan: [
        "I. Les végétaux, archives des climats et des teneurs en CO₂ passés (spectres polliniques, indice stomatique et charbon).",
        "II. Les végétaux, acteurs du cycle du carbone (photosynthèse, stockage en bois/lignine) et enjeux d’atténuation et d’adaptation au réchauffement."
      ],
      keywords: [
        { label: "Photosynthèse (Fixation CO₂)", matches: ["photosynthese", "fixation co2", "rubisco", "calvin", "autotrophie"] },
        { label: "Stomates", matches: ["stomate", "stomates", "echanges gazeux", "transpiration"] },
        { label: "Indice stomatique", matches: ["indice stomatique", "correlation negative"] },
        { label: "Pollens / Spectres polliniques", matches: ["pollen", "pollens", "spectre pollinique", "diagramme pollinique", "paleobiome"] },
        { label: "Stockage matière organique (Bois / Lignine)", matches: ["lignine", "cellulose", "bois", "amidon", "puits de carbone", "matiere organique"] },
        { label: "Charbon / Carbonifère", matches: ["charbon", "carbonifere", "combustibles fossiles", "energies fossiles"] },
        { label: "Effet de serre / Réchauffement", matches: ["effet de serre", "rechauffement", "giec", "co2"] },
        { label: "Biodiversité & Espèces invasives", matches: ["biodiversite", "invasive", "invasives", "renouee du japon", "stress hydrique"] },
        { label: "Atténuation (Baisse GES)", matches: ["attenuation", "ges", "captage", "transition energetique"] },
        { label: "Adaptation agricole", matches: ["adaptation", "rendement", "nouvelles cultures", "secheresse"] }
      ]
    },
    {
      id: "bac7",
      themes: ["Thème 8", "Thème 9"],
      title: "Du message nerveux à la contraction du sarcomère",
      question: "Expliquer comment un stimulus d’étirement ou une commande volontaire déclenche la contraction coordonnée d’un muscle strié squelettique, jusqu’au raccourcissement du sarcomère.",
      problematique: "Comment un message nerveux (réflexe ou volontaire) est-il intégré puis converti en un raccourcissement mécanique des fibres musculaires ?",
      plan: [
        "I. Naissance, intégration et transmission du message nerveux jusqu’au muscle (arc réflexe / commande volontaire, sommation PPSE/PPSI, PA et plaque motrice).",
        "II. Couplage excitation-contraction dans la fibre musculaire (PA musculaire, libération de Ca²⁺, glissement actine/myosine et hydrolyse d’ATP)."
      ],
      keywords: [
        { label: "Réflexe myotatique / Fuseau", matches: ["reflexe", "myotatique", "fuseau", "monosynaptique", "racine dorsale", "racine ventrale"] },
        { label: "Cortex moteur & Décussation", matches: ["cortex", "volontaire", "decussation", "bulbe", "controlateral"] },
        { label: "Sommation PPSE / PPSI", matches: ["sommation", "ppse", "ppsi", "integration", "seuil", "motoneurone"] },
        { label: "Potentiel d’action (PA)", matches: ["pa", "potentiel d action", "frequence", "tout ou rien", "axone", "myeline"] },
        { label: "Plaque motrice / Acétylcholine", matches: ["plaque motrice", "synapse neuromusculaire", "acetylcholine", "ach", "neurotransmetteur"] },
        { label: "PA musculaire", matches: ["pa musculaire", "fibre musculaire", "membrane"] },
        { label: "Ions Ca²⁺ (Réticulum)", matches: ["ca2", "ca2+", "calcium", "reticulum", "sarcoplasmique"] },
        { label: "Sarcomère / Stries Z", matches: ["sarcomere", "strie z", "stries z", "myofibrille"] },
        { label: "Glissement Actine / Myosine", matches: ["actine", "myosine", "glissement", "pivotement", "coulissement"] },
        { label: "ATP (Hydrolyse & Détachement)", matches: ["atp", "hydrolyse", "adp", "detachement", "dystrophine"] }
      ]
    },
    {
      id: "bac8",
      themes: ["Thème 9", "Thème 10"],
      title: "Mobilisation du glucose et de l’ATP à l’effort et en stress aigu",
      question: "Montrer comment, lors d’un effort physique ou d’un stress aigu, l’organisme mobilise le glucose et produit l’ATP nécessaire au fonctionnement musculaire.",
      problematique: "Comment les régulations hormonales du stress et de la glycémie alimentent-elles les filières énergétiques cellulaires productrices d’ATP ?",
      plan: [
        "I. La mobilisation hormonale du glucose sanguin face à l’effort ou au stress aigu (glucagon, adrénaline, cortisol, foie) et le retour à l’équilibre.",
        "II. La conversion du glucose en ATP dans les fibres musculaires (respiration aérobie à 36 ATP vs fermentation lactique à 2 ATP)."
      ],
      keywords: [
        { label: "Glycémie (1 g/L)", matches: ["glycemie", "glucose", "homeostasie", "1 g l"] },
        { label: "Foie (Glycogénolyse)", matches: ["foie", "glycogenolyse", "glycogene", "foie lave"] },
        { label: "Glucagon & Insuline (Pancréas)", matches: ["glucagon", "insuline", "pancreas", "langerhans", "glut", "glycogenogenese"] },
        { label: "Adrénaline (Alarme / Médullosurrénale)", matches: ["adrenaline", "alarme", "medullosurrenale", "tachycardie", "polypnee"] },
        { label: "Cortisol (Résistance / Néoglucogenèse)", matches: ["cortisol", "crh", "acth", "corticosurrenale", "neoglucogenese", "resistance"] },
        { label: "Rétrocontrôle négatif (Résilience)", matches: ["retrocontrole", "resilience", "equilibre", "hypothalamus", "hypophyse"] },
        { label: "ATP & Phosphocréatine", matches: ["atp", "phosphocreatine", "hydrolyse", "energie"] },
        { label: "Glycolyse (Hyaloplasme)", matches: ["glycolyse", "hyaloplasme", "pyruvate"] },
        { label: "Respiration cellulaire (36 ATP / Mitochondrie)", matches: ["respiration", "mitochondrie", "krebs", "chaine respiratoire", "aerobie", "36 atp", "o2", "fibres i"] },
        { label: "Fermentation lactique (2 ATP)", matches: ["fermentation", "lactique", "lactate", "anaerobie", "2 atp", "fibres ii"] }
      ]
    },
    {
      id: "bac9",
      themes: ["Thème 8", "Thème 10"],
      title: "Plasticité cérébrale, stress chronique et substances psychoactives",
      question: "Expliquer comment la plasticité cérébrale permet l’apprentissage et la récupération, mais peut aussi être perturbée par le stress chronique ou les substances psychoactives.",
      problematique: "En quoi la capacité du cerveau à remodeler ses connexions est-elle à la fois un atout adaptatif et une vulnérabilité face au stress prolongé ou aux drogues ?",
      plan: [
        "I. La plasticité cérébrale adaptative : apprentissage, récupération post-AVC et régulation par des approches non médicamenteuses.",
        "II. Les perturbations des réseaux neuronaux : plasticité mal-adaptative du stress chronique et dérèglement synaptique par les substances psychoactives."
      ],
      keywords: [
        { label: "Plasticité cérébrale", matches: ["plasticite", "remodelage", "connexions", "synapses", "apprentissage"] },
        { label: "IRMf & Récupération post-AVC", matches: ["irmf", "avc", "reeducation", "cortex", "aires motrices"] },
        { label: "Système limbique (Amygdale / Hippocampe)", matches: ["limbique", "amygdale", "hippocampe", "prefrontal"] },
        { label: "Stress chronique & Hypercortisolémie", matches: ["stress chronique", "cortisol", "hypercortisolemie"] },
        { label: "Désensibilisation des récepteurs (Rétrocontrôle rompu)", matches: ["desensibilisation", "recepteurs au cortisol", "retrocontrole", "deborde"] },
        { label: "Plasticité mal-adaptative", matches: ["mal adaptative", "maladaptative", "depression", "sommeil"] },
        { label: "Substances exogènes / Mimétisme synaptique", matches: ["drogue", "drogues", "lsd", "alcool", "substance exogene", "recepteurs", "neurotransmetteur"] },
        { label: "Circuit de la récompense & Addiction", matches: ["recompense", "addiction", "dependance", "dopamine"] },
        { label: "GABA & Benzodiazépines", matches: ["gaba", "benzodiazepine", "benzodiazepines", "inhibitrice", "anxiolytique"] },
        { label: "Approches non médicamenteuses", matches: ["meditation", "pleine conscience", "sport", "tcc", "non medicamenteuse"] }
      ]
    },
    {
      id: "bac10",
      themes: ["Thème 9"],
      title: "Régulation de la glycémie et dérèglements diabétiques",
      question: "Chez un individu sain, la glycémie reste maintenue autour de 1 g/L malgré l’alternance des repas et des périodes de jeûne, contrairement aux patients diabétiques. Expliquer comment le pancréas et le foie régulent la glycémie, puis montrer en quoi deux dysfonctionnements distincts conduisent aux diabètes de type 1 et de type 2.",
      problematique: "Comment l’homéostasie glycémique est-elle assurée au quotidien, et quelles défaillances expliquent l’hyperglycémie chronique des diabètes de type 1 et 2 ?",
      plan: [
        "I. Le maintien de l’homéostasie glycémique chez un individu sain (détection pancréatique : insuline/cellules β et stockage après un repas ; glucagon/cellules α et libération hépatique exclusive à jeun).",
        "II. Deux origines distinctes de l’hyperglycémie chronique : destruction auto-immune des cellules β (diabète de type 1) vs insulinorésistance des cellules cibles (diabète de type 2)."
      ],
      keywords: [
        { label: "Glycémie / Valeur de consigne (~1 g/L)", matches: ["glycemie", "1 g l", "homeostasie", "consigne", "glucose"] },
        { label: "Pancréas endocrine (Îlots de Langerhans)", matches: ["pancreas", "langerhans", "ilots", "endocrine"] },
        { label: "Cellules β & Insuline (Hypoglycémiante)", matches: ["cellules b", "cellules beta", "beta", "insuline", "hypoglycemiante"] },
        { label: "Transporteurs GLUT", matches: ["glut", "transporteur", "canaux glut", "entree du glucose"] },
        { label: "Glycogénogenèse (Stockage foie & muscles)", matches: ["glycogenogenese", "glycogene", "stockage", "muscle", "muscles", "adipocytes"] },
        { label: "Cellules α & Glucagon (Hyperglycémiant)", matches: ["cellules a", "cellules alpha", "alpha", "glucagon", "hyperglycemiant"] },
        { label: "Glycogénolyse hépatique exclusive (Foie lavé)", matches: ["glycogenolyse", "foie", "foie lave", "claude bernard", "liberation"] },
        { label: "Hyperglycémie chronique (> 1,26 g/L)", matches: ["hyperglycemie", "diabete", "1 26", "chronique"] },
        { label: "Diabète de type 1 (Destruction auto-immune β)", matches: ["type 1", "dt1", "auto immune", "destruction", "insulino dependant", "absence d insuline"] },
        { label: "Diabète de type 2 (Insulinorésistance)", matches: ["type 2", "dt2", "insulinoresistance", "recepteurs", "sensibilite"] }
      ]
    },
    {
      id: "bac11",
      themes: ["Thème 5", "Thème 6", "Thème 7"],
      title: "Reproduction, domestication et adaptation agricole au climat",
      question: "Montrer comment la maîtrise de la reproduction et de la diversité génétique des plantes constitue un levier d’adaptation de l’agriculture face aux climats de demain.",
      problematique: "Comment les connaissances sur la biologie reproductive et la domestication végétale aident-elles à relever le défi climatique en agriculture ?",
      plan: [
        "I. Vulnérabilité des cultures face au réchauffement climatique (stress hydrique, goulot génétique) et importance du réservoir d’espèces sauvages.",
        "II. Mobilisation de la reproduction (pollinisation, totipotence, germination) et de la sélection (hybrides F1, polyploïdisation) pour adapter l’agriculture."
      ],
      keywords: [
        { label: "Réchauffement climatique / Stress hydrique", matches: ["rechauffement", "stress hydrique", "secheresse", "rendement", "giec"] },
        { label: "Adaptation vs Atténuation", matches: ["adaptation", "attenuation", "ges", "co2"] },
        { label: "Syndrome de domestication", matches: ["domestication", "syndrome", "selection"] },
        { label: "Goulot d’étranglement / Perte de diversité", matches: ["goulot", "diversite genetique", "diversite allelique", "homogene", "vulnerable"] },
        { label: "Réservoir d’espèces sauvages", matches: ["sauvage", "sauvages", "reservoir", "alleles de resistance", "conservation"] },
        { label: "Fécondation croisée & Pollinisation", matches: ["fecondation croisee", "pollinisation", "coevolution", "pollinisateur", "auto incompatibilite"] },
        { label: "Hybrides F1 & Lignées pures", matches: ["hybride", "f1", "lignees pures", "vigueur hybride", "croisement"] },
        { label: "Reproduction asexuée (Totipotence)", matches: ["asexuee", "totipotence", "bouturage", "clone", "clones"] },
        { label: "Dormance & Germination", matches: ["dormance", "germination", "graine", "froid", "amylase"] },
        { label: "Polyploïdisation / Biotechnologies", matches: ["polyploidisation", "polyploidie", "biotechnologie", "varietes"] }
      ]
    },
    {
      id: "bac12",
      themes: ["Thème 3"],
      title: "Reconstituer un ancien océan dans une chaîne de montagnes",
      question: "Expliquer comment le couplage des méthodes de datation (relative et absolue) et des indices de terrain permet de reconstituer l’histoire d’un ancien océan dans une chaîne de montagnes.",
      problematique: "Comment les géologues ordonnent-ils, datent-ils et interprètent-ils les roches alpines pour retracer un cycle de Wilson complet ?",
      plan: [
        "I. Les outils de datation (chronologie relative et datation absolue K/Ar, Rb/Sr) pour ordonner et chiffrer les événements géologiques.",
        "II. Les indices structuraux et pétrologiques (marges passives, ophiolites, métamorphisme HP-BT) permettant de reconstituer un cycle de Wilson complet."
      ],
      keywords: [
        { label: "Chronologie relative (5 principes)", matches: ["chronologie relative", "superposition", "recoupement", "inclusion", "continuite", "stratigraphique", "ammonite"] },
        { label: "Datation absolue & Demi-vie", matches: ["datation absolue", "radioactivite", "demi vie", "fermeture du systeme", "desintegration"] },
        { label: "Droite isochrone Rb/Sr & K/Ar", matches: ["isochrone", "rb sr", "rubidium", "strontium", "k ar", "potassium", "argon", "u pb", "zircon"] },
        { label: "Marges passives (Blocs basculés / Syn-rift)", matches: ["marge passive", "marges passives", "blocs bascules", "faille normale", "failles normales", "syn rift", "rifting"] },
        { label: "Ophiolites (Basalte en coussins / Gabbro / Péridotite)", matches: ["ophiolite", "ophiolites", "basalte en coussins", "gabbro", "peridotite", "lithosphere oceanique"] },
        { label: "Subduction & Métamorphisme HP-BT", matches: ["subduction", "metamorphisme", "hp bt", "haute pression", "enfouissement", "metagabbro"] },
        { label: "Schiste vert (Actinote / Chlorite)", matches: ["schiste vert", "schistes verts", "actinote", "chlorite"] },
        { label: "Schiste bleu (Glaucophane)", matches: ["schiste bleu", "schistes bleus", "glaucophane"] },
        { label: "Éclogite (Grenat)", matches: ["eclogite", "eclogites", "grenat", "lpa"] },
        { label: "Collision (Plis / Failles inverses) & Cycle de Wilson", matches: ["collision", "wilson", "plis", "faille inverse", "failles inverses", "charriage", "erosion", "alpes"] }
      ]
    }
  ];
})();

/* =====================================================================
   CATALOGUE — c'est le seul fichier à modifier pour gérer la boutique.
   - prixLivre  : prix payé par le client, envoi postal compris.
   - prixAuteur : prix en main propre ; c'est aussi le prix des livres
                  suivants dans un même envoi (une seule enveloppe).
   - prixAmazon : prix sur Amazon, pour mémoire (non affiché).
   - stripe     : lien de paiement Stripe du livre (vide = commande par mail).
   - image      : couverture dans le dossier img/ (vide = couverture dessinée).
   - imageDos   : dos de couverture (facultatif), visible dans « Détails ».
   - video      : vidéo de présentation (format vertical) dans le dossier video/.
   - ebookDe    : pour un ebook, l'id du livre broché. Les deux partagent alors
                  une seule fiche, avec les boutons « Broché » et « Ebook ».
   - sansAmazon : true = pas de bouton Amazon dans « Détails ».
   - lienAmazon : page Amazon du livre. Tant qu'il n'est pas vendu ici, la fiche montre
                  son prix Amazon et un bouton « Amazon ».
   - extrait    : PDF gratuit, proposé dans « Détails ».
   - disponible : false = non commandable ; etat = texte affiché à la place
                  (par défaut « Bientôt disponible »).
   ===================================================================== */
window.BOUTIQUE = {
  contact: "contact@fmt-editions.fr",
  // Adresse du service de paiement par carte (Stripe). Vide = commandes par mail uniquement.
  paiement: "https://boite-paiement.vercel.app/api/commande-livres",
  amazon: "https://www.amazon.fr/stores/Gr%C3%A9gory-FUMONT/author/B0HQDBXP1X/allbooks",
  livraison: "Envoi en lettre suivie partout en France métropolitaine. Pour plusieurs livres, une seule enveloppe : seul le premier livre est au prix livré, les suivants au prix auteur.",
  mainPropre: "Remise en main propre gratuite, au prix auteur, selon possibilité : le lieu et l'heure sont convenus avec l'auteur.",
};

window.LIVRES = [
  {
    id: "comme-un-arbre-plante",
    titre: "Comme un arbre planté",
    sousTitre: "52 semaines pour grandir dans l'intimité avec Dieu",
    categorie: "Vie chrétienne",
    format: "Agenda chrétien perpétuel · Broché · 15 × 23 cm · 216 pages",
    prixLivre: null, prixAuteur: null, prixAmazon: 12.99,
    stripe: "", image: "comme-un-arbre-plante.jpg", imageDos: "comme-un-arbre-plante-dos.jpg",
    disponible: false, etat: "Bientôt en vente directe ici",
    lienAmazon: "https://www.amazon.fr/dp/B0HXV8CFGD",
    bandeau: "Nouveau",
    extrait: "comme-un-arbre-plante-4-semaines.pdf",
    accroche: "Un agenda où le temps avec Dieu vient en premier.",
    description: "Chaque semaine s'ouvre sur un verset, une méditation et un pas concret, avec un message audio de Grégory à écouter en visant le QR code. Vous y trouverez aussi un plan de lecture de la Bible, des pages pour vos prières et leurs réponses, 52 pages de notes de prédication et un arbre à colorier, une feuille par semaine. Rien n'est daté : vous commencez quand vous voulez. Et vous pouvez commencer dès maintenant, avec les 4 premières semaines offertes, à imprimer.",
  },
  {
    id: "quiz-bible",
    titre: "À vos Bibles, prêts, jouez !",
    sousTitre: "Le grand quiz de la Bible en famille : 600 questions à jouer sur vos téléphones",
    categorie: "Jeux en famille",
    format: "Livre-jeu · Broché · 15,24 × 22,86 cm · 172 pages",
    prixLivre: null, prixAuteur: null, prixAmazon: null,
    stripe: "", image: "quiz-bible.jpg", imageDos: "quiz-bible-dos.jpg",
    disponible: false, etat: "Bientôt disponible", sansAmazon: true,
    bandeau: "Bientôt disponible",
    accroche: "Qui connaît le mieux la Bible chez vous ?",
    description: "Un joueur lit la question dans le livre, chacun répond sur son téléphone, et les scores s'affichent en direct. 600 questions en 40 manches, de la Genèse à l'Apocalypse, avec trois niveaux pour que petits et grands jouent ensemble. Chaque livre ouvre un espace de jeu privé pour votre famille, vos amis ou votre groupe d'église. À la fin d'une manche, chaque joueur peut revoir ses réponses, avec une explication et le passage de la Bible à relire. On peut aussi jouer sans téléphone.",
  },
  {
    id: "cri-d-un-fils",
    titre: "Le cri d'un fils",
    sousTitre: "Un héritage, une foi, une destinée",
    categorie: "Vie chrétienne",
    format: "Broché · A5 · 98 pages",
    prixLivre: 14.90, prixAuteur: 11.90, prixAmazon: 12.95,
    stripe: "", image: "img/cri.jpg", disponible: true,
    video: "video/cri-d-un-fils-reel.mp4", videoImage: "video/cri-d-un-fils-reel.jpg",
    accroche: "Entre transmission, foi et appel intérieur, la voix d'un fils se lève.",
    description: "Un texte sur ce que l'on reçoit, ce que l'on porte et la destinée qui se dessine lorsque la foi devient un chemin. Un livre personnel et profond sur l'héritage spirituel qu'un père transmet et sur l'appel qu'un fils découvre.",
  },
  {
    id: "cri-ebook",
    titre: "Le cri d'un fils",
    sousTitre: "Ebook · EPUB + PDF",
    categorie: "Vie chrétienne",
    format: "Ebook · EPUB (liseuse, téléphone, tablette) + PDF (ordinateur, impression) · téléchargement immédiat",
    numerique: true, ebookDe: "cri-d-un-fils",
    prixLivre: 7.99, prixAuteur: 7.99, prixAmazon: null,
    stripe: "", image: "img/cri.jpg", disponible: true, badge: "Ebook",
    video: "video/cri-d-un-fils-reel.mp4", videoImage: "video/cri-d-un-fils-reel.jpg",
    accroche: "Le même livre, à lire tout de suite sur votre téléphone, votre tablette ou votre liseuse.",
    description: "La version numérique complète du Cri d'un fils, avec le guide d'étude en groupe. Dès le paiement validé, vous recevez par mail vos liens de téléchargement personnels : le fichier EPUB pour liseuse (Kobo…), téléphone ou tablette (Apple Livres, Google Play Livres), et le PDF pour lire sur ordinateur ou imprimer. Votre exemplaire est personnalisé à votre nom.",
  },
  {
    id: "une-vie-d-impact",
    titre: "Une vie d'impact",
    sousTitre: "par l'intimité avec Dieu — Nouvelle édition enrichie",
    categorie: "Vie chrétienne",
    format: "Broché",
    prixLivre: null, prixAuteur: null, prixAmazon: 9.99,
    stripe: "", image: "une-vie-d-impact-2027.jpg", imageDos: "une-vie-d-impact-2027-dos.jpg",
    disponible: false, etat: "Sortie début 2027", sansAmazon: true,
    bandeau: "Sortie début 2027",
    accroche: "Avant l'éclat, il y a toujours l'intimité.",
    description: "Cette nouvelle édition enrichie vous conduit en deux temps. D'abord aux sources, dans cinq scènes du livre des Actes : l'attente dans la chambre haute, l'assurance de Pierre et Jean, le jeûne d'Antioche, la fermeté d'Étienne, et Pierre chez Corneille. Puis à travers une année entière : douze chapitres, un par mois, pour croître dans l'intimité avec Dieu, la défendre, en porter le fruit et se tenir prêt pour son retour. Chaque chapitre propose une prière, des questions de réflexion et des lignes pour écrire. À lire seul, au rythme des mois, ou en groupe de maison.",
  },
  {
    id: "heros-pas-parfaits",
    titre: "Les héros n'étaient pas parfaits",
    sousTitre: "12 personnages de la Bible qui ont vécu ce que tu vis",
    categorie: "Jeunesse et BD",
    format: "Broché · A5 · 12-15 ans",
    prixLivre: 13.90, prixAuteur: 9.90, prixAmazon: null,
    stripe: "", image: "img/heros-pas-parfaits.jpg", disponible: true,
    accroche: "Joseph a été trahi. David était trop petit. Gédéon avait peur. Jonas a fui. Pierre a renié son meilleur ami. Et pourtant, Dieu a écrit avec eux les plus belles pages de l'histoire.",
    description: "Dans ce livre, les ados rencontrent 12 personnages de la Bible qui ont vécu ce qu'ils vivent : la pression du groupe, le rejet, la peur de parler, le sentiment de ne pas être à la hauteur. Pour chaque héros : son histoire racontée simplement, « Et toi ? » pour faire le lien avec sa vie, un verset à retenir et 3 questions, et un défi de 7 jours à relever. Joseph, David, Daniel, Esther, Gédéon, Samuel, la petite servante, Ruth, Jonas, Myriam, Pierre, Timothée. Un héros par semaine, trois mois pour changer.",
  },
  {
    id: "nativite-bd",
    titre: "La Nativité",
    sousTitre: "De l'annonce de l'ange à la naissance de Jésus — Bande dessinée",
    categorie: "Jeunesse et BD",
    format: "Broché · A4 · couleur",
    prixLivre: 13.90, prixAuteur: 9.50, prixAmazon: null,
    stripe: "", image: "img/nativite-bd.jpg", disponible: true,
    accroche: "Le récit de Noël en bande dessinée, fidèle à la Bible.",
    description: "De la visite de l'ange Gabriel à Marie jusqu'à la naissance de Jésus, avec les bergers, les mages et la colère d'Hérode : le récit de la Nativité raconté en bande dessinée, en couleur, fidèlement au texte biblique, d'après Luc 1-2 et Matthieu 1-2.",
  },
  {
    id: "coloriage-at",
    titre: "Mes histoires de la Bible à colorier",
    sousTitre: "Volume 1 — Ancien Testament",
    categorie: "Coloriage",
    format: "Broché · 21,6 × 27,9 cm · 4-8 ans",
    prixLivre: 12.90, prixAuteur: 9.50, prixAmazon: 9.99,
    stripe: "", image: "img/coloriage-at.jpg", disponible: true,
    accroche: "Découvre, lis et colorie !",
    description: "Suis Noé, Moïse, David, Daniel et bien d'autres héros de l'Ancien Testament ! 20 histoires racontées simplement, avec des dialogues dans des bulles, un verset à retenir, une question pour échanger en famille et une grande page à colorier pour chaque récit.",
  },
  {
    id: "coloriage-nt",
    titre: "Mes histoires de la Bible à colorier",
    sousTitre: "Volume 2 — Nouveau Testament",
    categorie: "Coloriage",
    format: "Broché · 21,6 × 27,9 cm · 4-8 ans",
    prixLivre: 12.90, prixAuteur: 9.50, prixAmazon: 9.99,
    stripe: "", image: "img/coloriage-nt.jpg", disponible: true,
    accroche: "Découvre, lis et colorie !",
    description: "La naissance de Jésus, ses miracles, ses paraboles et la joie de sa résurrection : 20 histoires du Nouveau Testament racontées simplement, avec un verset à retenir, une question pour échanger en famille et une grande page à colorier où les personnages parlent.",
  },
  {
    id: "heros-coloriage",
    titre: "Les héros à colorier",
    sousTitre: "12 héros de la Bible",
    categorie: "Coloriage",
    format: "Broché · A4 · 4-8 ans",
    prixLivre: null, prixAuteur: null, prixAmazon: null,
    stripe: "", image: "img/heros-coloriage.jpg", disponible: false, sansAmazon: true,
    accroche: "Colorie les héros de la Bible !",
    description: "Joseph, David, Esther, Jonas, Pierre… Les enfants découvrent 12 héros de la Bible qui n'étaient pas parfaits, mais qui ont fait confiance à Dieu. Dans ce livre : 12 grands coloriages, un par page ; une histoire simple et un verset par héros ; des petites activités « À toi ! » ; une prière et 2 pages à dessiner.",
  },
  {
    id: "nativite-coloriage",
    titre: "La Nativité à colorier",
    sousTitre: "16 coloriages de la naissance de Jésus",
    categorie: "Coloriage",
    format: "Broché · A4 · 4-8 ans",
    prixLivre: 12.90, prixAuteur: 9.50, prixAmazon: null,
    stripe: "", image: "img/nativite-coloriage.jpg", disponible: true,
    accroche: "Colorie la plus belle histoire de Noël !",
    description: "De la visite de l'ange Gabriel à Marie jusqu'aux cadeaux des mages, les enfants revivent la naissance de Jésus en coloriant 16 grandes images fidèles à la Bible. Dans ce livre : 16 grands coloriages, un par page ; une phrase simple et un verset par image ; des petites activités « À toi ! » ; une prière de Noël et 2 pages à dessiner.",
  },
  {
    id: "francais-6e",
    titre: "Le français avec la Bible",
    sousTitre: "6ème — Grammaire, vocabulaire, orthographe",
    categorie: "Scolaire",
    format: "Broché · 21,6 × 27,9 cm · couleur",
    prixLivre: 19.90, prixAuteur: 16.90, prixAmazon: 17.92,
    stripe: "", image: "img/francais-6e.jpg", disponible: true,
    accroche: "Apprendre le français en lisant la Parole.",
    description: "Un cahier complet pour la classe de 6ème, à la maison comme en classe : grammaire, conjugaison, orthographe et vocabulaire, uniquement à partir de textes de la Bible. Dans chacun des 24 chapitres : une leçon claire, cinq exercices progressifs, une dictée, un mot du jour et une pensée pour méditer. Trois bilans et tous les corrigés à la fin du livre.",
  },
  {
    id: "francais-5e",
    titre: "Le français avec la Bible",
    sousTitre: "5ème — Grammaire, vocabulaire, orthographe",
    categorie: "Scolaire",
    format: "Broché · 21,6 × 27,9 cm · couleur",
    prixLivre: 19.90, prixAuteur: 16.90, prixAmazon: 17.92,
    stripe: "", image: "img/francais-5e.jpg", disponible: true,
    accroche: "Apprendre le français en lisant la Parole.",
    description: "Le cahier de la classe de 5ème : grammaire, conjugaison, orthographe et vocabulaire à partir de textes de la Bible. 24 chapitres avec leçon, exercices progressifs, dictée, mot du jour et pensée à méditer, trois bilans et tous les corrigés.",
  },
  {
    id: "francais-4e",
    titre: "Le français avec la Bible",
    sousTitre: "4ème — Grammaire, vocabulaire, orthographe",
    categorie: "Scolaire",
    format: "Broché · 21,6 × 27,9 cm · couleur",
    prixLivre: 19.90, prixAuteur: 16.90, prixAmazon: 17.92,
    stripe: "", image: "img/francais-4e.jpg", disponible: true,
    accroche: "Apprendre le français en lisant la Parole.",
    description: "Le cahier de la classe de 4ème : grammaire, conjugaison, orthographe et vocabulaire à partir de textes de la Bible. 24 chapitres avec leçon, exercices progressifs, dictée, mot du jour et pensée à méditer, trois bilans et tous les corrigés.",
  },
];

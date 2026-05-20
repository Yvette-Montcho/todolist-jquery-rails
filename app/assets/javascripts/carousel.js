// carousel.js
// Gère le carousel d'images sur la page d'accueil.
// Le carousel affiche une image à la fois et permet de naviguer
// via des flèches gauche/droite ou via des indicateurs circulaires cliquables.
// Il défile automatiquement toutes les 5 secondes.

// On attend que le document HTML soit entièrement chargé avant d'exécuter le code.
$(document).ready(function () {

  // On récupère toutes les slides individuelles dans un tableau jQuery.
  var $slides = $(".carousel-slide");

  // Variable compteur qui suit l'index de la slide actuellement affichée (commence à 0).
  var currentIndex = 0;

  // Durée (en millisecondes) entre chaque avancement automatique du carousel.
  var autoPlayInterval = 5000;

  // Référence à l'intervalle de défilement automatique (pour pouvoir le stopper si besoin).
  var autoPlay;

  // --- Initialisation ---

  // On masque toutes les slides au démarrage.
  $slides.hide();

  // On affiche uniquement la première slide.
  $slides.eq(currentIndex).show();

  // On génère dynamiquement les indicateurs circulaires (un par slide).
  buildDots();

  // On met à jour l'état visuel des indicateurs selon la slide active.
  updateDots();

  // On lance le défilement automatique.
  startAutoPlay();

  // --- Fonctions de navigation ---

  // Affiche la slide dont l'index est passé en paramètre.
  // @param {number} index - Index de la slide à afficher.
  function goToSlide(index) {

    // On masque la slide actuellement affichée avec un fondu sortant.
    $slides.eq(currentIndex).fadeOut(400);

    // On calcule le nouvel index en bouclant (modulo pour rester dans le tableau).
    // Si on dépasse la dernière slide, on revient à la première et vice-versa.
    currentIndex = (index + $slides.length) % $slides.length;

    // On affiche la nouvelle slide avec un fondu entrant après la fin du fadeOut.
    setTimeout(function () {
      $slides.eq(currentIndex).fadeIn(400);

      // On met à jour les indicateurs pour refléter la slide active.
      updateDots();
    }, 400);
  }

  // Avance d'une slide vers la droite (slide suivante).
  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  // Recule d'une slide vers la gauche (slide précédente).
  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  // --- Défilement automatique ---

  // Lance le défilement automatique toutes les `autoPlayInterval` millisecondes.
  function startAutoPlay() {
    // On stocke la référence de l'intervalle pour pouvoir l'arrêter plus tard.
    autoPlay = setInterval(function () {
      nextSlide();
    }, autoPlayInterval);
  }

  // Arrête le défilement automatique (utile lors d'une interaction manuelle).
  function stopAutoPlay() {
    clearInterval(autoPlay);
  }

  // --- Indicateurs circulaires ---

  // Génère les cercles indicateurs sous le carousel (un par slide).
  function buildDots() {
    // On vide le conteneur d'indicateurs au cas où il ne le serait pas.
    $("#carousel-dots").empty();

    // Pour chaque slide, on crée un span cliquable représentant un point.
    $slides.each(function (i) {

      // On crée un élément span qui servira d'indicateur circulaire.
      var $dot = $("<span>").addClass("carousel-dot");

      // On stocke l'index de la slide correspondante comme donnée sur le point.
      $dot.data("index", i);

      // On ajoute le point dans le conteneur d'indicateurs.
      $("#carousel-dots").append($dot);
    });

    // On écoute le clic sur chaque indicateur circulaire.
    $(".carousel-dot").on("click", function () {

      // On récupère l'index de la slide associée à ce point.
      var targetIndex = $(this).data("index");

      // On arrête le défilement automatique pour ne pas interférer.
      stopAutoPlay();

      // On navigue vers la slide demandée.
      goToSlide(targetIndex);

      // On relance le défilement automatique après la navigation manuelle.
      startAutoPlay();
    });
  }

  // Met à jour l'apparence des indicateurs : le point actif reçoit la classe "active".
  function updateDots() {
    // On retire la classe "active" de tous les points.
    $(".carousel-dot").removeClass("active");

    // On ajoute la classe "active" uniquement sur le point correspondant à la slide active.
    $(".carousel-dot").eq(currentIndex).addClass("active");
  }

  // --- Boutons de navigation (flèches) ---

  // On écoute le clic sur la flèche droite pour aller à la slide suivante.
  $("#carousel-next").on("click", function () {

    // On arrête le défilement automatique pour réinitialiser le timer.
    stopAutoPlay();

    // On avance d'une slide.
    nextSlide();

    // On relance le défilement automatique.
    startAutoPlay();
  });

  // On écoute le clic sur la flèche gauche pour aller à la slide précédente.
  $("#carousel-prev").on("click", function () {

    // On arrête le défilement automatique pour réinitialiser le timer.
    stopAutoPlay();

    // On recule d'une slide.
    prevSlide();

    // On relance le défilement automatique.
    startAutoPlay();
  });
});

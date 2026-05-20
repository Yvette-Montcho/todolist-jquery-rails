// tabulation.js
// Gère le système de tabulation sur la page d'accueil.
// Chaque liste de tâches correspond à un onglet (tab) cliquable.
// Cliquer sur un onglet masque toutes les listes et affiche uniquement
// celle qui correspond à l'onglet sélectionné.

// On attend que le document HTML soit entièrement chargé avant d'exécuter le code.
$(document).ready(function () {

  // On masque toutes les sections de listes au démarrage pour n'en afficher qu'une.
  $(".tab-content").hide();

  // On affiche par défaut le contenu du premier onglet au chargement de la page.
  $(".tab-content:first").show();

  // On ajoute la classe "active" sur le premier onglet pour le mettre en surbrillance.
  $(".tab-link:first").addClass("active");

  // On écoute le clic sur chaque lien d'onglet (élément avec la classe "tab-link").
  $(".tab-link").on("click", function (event) {

    // On empêche le comportement par défaut du lien (redirection vers "#").
    event.preventDefault();

    // On retire la classe "active" de tous les onglets pour réinitialiser l'état visuel.
    $(".tab-link").removeClass("active");

    // On ajoute la classe "active" uniquement sur l'onglet qui vient d'être cliqué.
    $(this).addClass("active");

    // On masque tous les contenus de listes avec un effet de fondu sortant.
    $(".tab-content").fadeOut(200);

    // On récupère l'identifiant de la liste cible depuis l'attribut "data-target" de l'onglet.
    var targetId = $(this).data("target");

    // On affiche le contenu de la liste ciblée avec un effet de fondu entrant.
    // Le délai de 200ms correspond à la durée du fadeOut pour éviter les chevauchements.
    setTimeout(function () {
      $("#" + targetId).fadeIn(300);
    }, 200);
  });
});

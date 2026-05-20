// dropdown.js
// Gère le menu déroulant (dropdown) qui s'affiche au clic sur l'avatar utilisateur.
// Le menu expose les liens Login, Sign Up et Logout.
// Un clic en dehors du menu ou sur l'avatar ferme le dropdown.

// On attend que le document HTML soit entièrement chargé avant d'exécuter le code.
$(document).ready(function () {

  // On écoute le clic sur l'élément avatar (bouton déclencheur du dropdown).
  $("#avatar-trigger").on("click", function (event) {

    // On arrête la propagation de l'événement pour ne pas déclencher le listener
    // posé sur le document (qui fermerait immédiatement le menu).
    event.stopPropagation();

    // On bascule la visibilité du menu déroulant avec un effet de slideToggle.
    // Si le menu est caché, il s'ouvre ; s'il est ouvert, il se ferme.
    $("#dropdown-menu").slideToggle(200);
  });

  // On écoute le clic n'importe où sur le document pour fermer le dropdown
  // si l'utilisateur clique en dehors de la zone du menu.
  $(document).on("click", function () {

    // On masque le menu avec un effet de glissement vers le haut (slide up).
    $("#dropdown-menu").slideUp(200);
  });

  // On empêche la propagation du clic à l'intérieur du menu lui-même
  // pour éviter que le menu se ferme quand on clique sur un de ses liens.
  $("#dropdown-menu").on("click", function (event) {
    event.stopPropagation();
  });
});

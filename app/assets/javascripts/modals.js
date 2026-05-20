// modals.js
// Gère les modales de connexion (Login) et d'inscription (Sign Up).
// Les modales sont des div cachées qui apparaissent par-dessus la page
// lorsqu'un lien du dropdown est cliqué.
// Les deux formulaires sont gérés dans la même modale via un système d'onglets internes.

// On attend que le document HTML soit entièrement chargé avant d'exécuter le code.
$(document).ready(function () {

  // --- Ouverture de la modale ---

  // On écoute le clic sur le lien "Login" du dropdown.
  $("#open-login").on("click", function (event) {

    // On empêche la navigation du lien (href="#").
    event.preventDefault();

    // On ferme le dropdown avant d'ouvrir la modale.
    $("#dropdown-menu").slideUp(200);

    // On active l'onglet "Login" dans la modale (masque Sign Up, affiche Login).
    switchModalTab("login");

    // On affiche la modale et son overlay avec un effet de fondu entrant.
    showModal();
  });

  // On écoute le clic sur le lien "Sign Up" du dropdown.
  $("#open-signup").on("click", function (event) {

    // On empêche la navigation du lien (href="#").
    event.preventDefault();

    // On ferme le dropdown avant d'ouvrir la modale.
    $("#dropdown-menu").slideUp(200);

    // On active l'onglet "Sign Up" dans la modale.
    switchModalTab("signup");

    // On affiche la modale avec un effet de fondu entrant.
    showModal();
  });

  // --- Fermeture de la modale ---

  // On ferme la modale quand l'utilisateur clique sur le bouton de fermeture (×).
  $("#modal-close").on("click", function () {
    hideModal();
  });

  // On ferme la modale quand l'utilisateur clique sur l'overlay (fond grisé).
  $("#modal-overlay").on("click", function () {
    hideModal();
  });

  // On empêche la fermeture si l'utilisateur clique à l'intérieur de la modale.
  $("#modal-box").on("click", function (event) {
    event.stopPropagation();
  });

  // --- Navigation entre onglets dans la modale ---

  // On écoute le clic sur l'onglet "Login" à l'intérieur de la modale.
  $("#tab-login").on("click", function () {
    switchModalTab("login");
  });

  // On écoute le clic sur l'onglet "Sign Up" à l'intérieur de la modale.
  $("#tab-signup").on("click", function () {
    switchModalTab("signup");
  });

  // --- Fonctions utilitaires ---

  // Affiche la modale et l'overlay avec un effet de fondu entrant.
  function showModal() {
    // On affiche l'overlay (fond sombre semi-transparent) en fondu.
    $("#modal-overlay").fadeIn(300);

    // On affiche la boîte de dialogue modale en fondu.
    $("#modal-box").fadeIn(300);
  }

  // Masque la modale et l'overlay avec un effet de fondu sortant.
  function hideModal() {
    // On masque la boîte modale en fondu.
    $("#modal-box").fadeOut(200);

    // On masque l'overlay en fondu.
    $("#modal-overlay").fadeOut(200);
  }

  // Bascule l'affichage entre les onglets Login et Sign Up dans la modale.
  // @param {string} tab - Identifiant de l'onglet à activer ("login" ou "signup").
  function switchModalTab(tab) {
    // On masque tous les contenus d'onglets de la modale.
    $(".modal-tab-content").hide();

    // On retire la classe "active" de tous les onglets de la modale.
    $(".modal-tab-btn").removeClass("active");

    // On affiche le contenu de l'onglet demandé.
    $("#modal-content-" + tab).show();

    // On met en surbrillance le bouton de l'onglet actif.
    $("#tab-" + tab).addClass("active");
  }
});

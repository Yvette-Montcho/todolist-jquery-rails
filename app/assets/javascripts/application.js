// application.js
// Point d'entrée principal de l'asset pipeline Rails pour les fichiers JavaScript.
// Ce fichier charge jQuery, les directives Rails UJS et tous les autres fichiers JS
// du dossier app/assets/javascripts via la directive require_tree.

// Charge la version 3 de la bibliothèque jQuery.
//= require jquery3

// Charge jquery_ujs (Unobtrusive JavaScript) pour les helpers Rails (data-method, data-confirm, etc.).
//= require jquery_ujs

// Inclut récursivement tous les fichiers .js présents dans ce dossier et ses sous-dossiers.
// Cela inclut automatiquement tabulation.js, dropdown.js, modals.js et carousel.js.
//= require_tree .

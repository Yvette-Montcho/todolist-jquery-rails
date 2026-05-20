# routes.rb
# Définit toutes les routes de l'application.
# Rails.application.routes.draw est le bloc principal de configuration des routes.

Rails.application.routes.draw do

  # Routes Devise pour la gestion de l'authentification utilisateur.
  # Génère automatiquement les routes pour /users/sign_in, /users/sign_up,
  # /users/sign_out, /users/password, etc.
  devise_for :users

  # Route racine de l'application (GET /) : affiche la page d'accueil.
  # Pointe vers l'action `index` du contrôleur `HomeController`.
  root to: "home#index"
end

# Gemfile
# Liste toutes les dépendances Ruby (gems) de l'application.
# Exécuter `bundle install` après modification de ce fichier.

# Source principale pour télécharger les gems.
source 'https://rubygems.org'

# Version de Ruby utilisée par l'application.
ruby '3.1.2'

# Framework web Rails (version 7).
gem 'rails', '~> 7.0'

# Base de données SQLite uniquement en développement et en test.
gem 'sqlite3', '~> 1.4', group: [:development, :test]

# Base de données PostgreSQL pour la production (Heroku).
gem 'pg', '~> 1.5', group: :production

# Serveur web Puma (serveur par défaut de Rails).
gem 'puma', '~> 5.0'

# Asset pipeline : compile les fichiers CSS/JS (SASS, CoffeeScript).
gem 'sprockets-rails'

# Gem officielle pour intégrer jQuery dans l'asset pipeline Rails.
# Fournit jquery3 et jquery_ujs.
gem 'jquery-rails'

# Gem d'authentification utilisateur (inscription, connexion, récupération de mdp).
gem 'devise'

# Gem pour le chargement automatique des gems par groupe d'environnement.
# Groupe de développement : outils utiles uniquement en local.
group :development, :test do
  # Débogueur interactif pour Rails.
  gem 'byebug', platforms: %i[mri mingw x64_mingw]

  # Gem de tests unitaires.
  gem 'rspec-rails'
end

# Groupe développement uniquement : outils d'aide au développement.
group :development do
  # Recharge la page automatiquement en développement (optionnel).
  gem 'web-console'
end

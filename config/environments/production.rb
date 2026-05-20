# production.rb
# Configuration de Rails pour l'environnement de production (Heroku).
# Ce fichier active les optimisations : compression des assets, logs concis,
# cache HTTP, etc.

Rails.application.configure do

  # Le code est présumé correct en production : pas de rechargement automatique.
  config.cache_classes = true

  # Désactive le mode eager_load en production pour économiser la mémoire.
  # Mettre à true pour de meilleures performances sur une grosse app.
  config.eager_load = true

  # Affiche les erreurs dans les logs, pas dans le navigateur.
  config.consider_all_requests_local = false

  # Active le cache du store HTTP.
  config.action_controller.perform_caching = true

  # Stocke les fichiers uploadés sur le service défini dans config/storage.yml.
  config.active_storage.service = :local

  # Compresse les assets CSS et JS pour réduire la taille des réponses HTTP.
  config.assets.compress = true

  # Génère les digests des assets (ex: application-abc123.js) pour le cache-busting.
  config.assets.digest = true

  # Exige que tous les assets soient précompilés (lance `rails assets:precompile`).
  # Heroku exécute automatiquement cette commande au déploiement.
  config.assets.compile = false

  # Force le protocole HTTPS en production pour sécuriser les échanges.
  config.force_ssl = true

  # Niveau de logs en production : info (moins verbeux que debug).
  config.log_level = :info

  # Préfixe les messages de log avec le niveau de sévérité et l'horodatage.
  config.log_tags = [:request_id]

  # Envoie les logs vers STDOUT : Heroku les capture dans son système de logs.
  config.logger = ActiveSupport::Logger.new(STDOUT)
  config.logger.formatter = config.log_formatter

  # N'inclut pas les migrations dans le code de production.
  config.active_record.dump_schema_after_migration = false

  # Clé secrète lue depuis la variable d'environnement SECRET_KEY_BASE.
  # À définir sur Heroku avec : heroku config:set SECRET_KEY_BASE=$(rails secret)
  # (Rails 7 le gère automatiquement via credentials si config/master.key est présent)
end

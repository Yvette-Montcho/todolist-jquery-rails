# puma.rb
# Configuration du serveur web Puma pour tous les environnements.
# Heroku lit ce fichier via le Procfile pour démarrer le serveur.

# Nombre de threads par worker (entre min et max).
# WEB_CONCURRENCY et RAILS_MAX_THREADS sont injectés par Heroku si définis.
max_threads_count = ENV.fetch("RAILS_MAX_THREADS", 5).to_i
min_threads_count = ENV.fetch("RAILS_MIN_THREADS") { max_threads_count }
threads min_threads_count, max_threads_count

# Port sur lequel Puma écoute.
# Heroku injecte automatiquement la variable $PORT.
port ENV.fetch("PORT", 3000)

# Environnement Rails (development, test, production).
environment ENV.fetch("RAILS_ENV", "development")

# Nombre de workers (processus) en production.
# Sur Heroku, 2 workers permettent de gérer plusieurs requêtes simultanées.
workers ENV.fetch("WEB_CONCURRENCY", 2)

# Permet à Puma de redémarrer les workers en cas d'erreur (fork-based restart).
preload_app!

# Hook exécuté avant chaque fork de worker : ferme les connexions DB héritées
# du processus maître pour éviter les problèmes de pool de connexions partagées.
on_worker_boot do
  ActiveRecord::Base.establish_connection if defined?(ActiveRecord)
end

# Permet à Puma de se redémarrer lui-même en cas de crash critique.
plugin :tmp_restart

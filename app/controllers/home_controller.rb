# home_controller.rb
# Contrôleur de la page d'accueil de l'application.
# Charge les listes et leurs items depuis la base de données pour alimenter
# le système de tabulation affiché sur index.html.erb.

class HomeController < ApplicationController

  # Action correspondant à la route root (GET /).
  # Récupère toutes les listes avec leurs items associés en une seule requête SQL
  # grâce à `includes(:items)` (eager loading) pour éviter le problème N+1.
  def index
    # @lists est accessible dans la vue app/views/home/index.html.erb.
    @lists = List.includes(:items).all
  end
end

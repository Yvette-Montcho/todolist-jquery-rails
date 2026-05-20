# application_controller.rb
# Contrôleur de base dont héritent tous les autres contrôleurs de l'application.
# Contient les helpers Devise exposés à toutes les vues pour permettre le rendu
# des formulaires de connexion et d'inscription dans la modale de la page d'accueil.
# Ces méthodes sont nécessaires car les formulaires Devise utilisent les variables
# `resource`, `resource_name` et `devise_mapping` générées normalement par les
# contrôleurs Devise (qu'on ne veut pas toucher).

class ApplicationController < ActionController::Base

  # Protège contre les attaques CSRF via le token généré dans le layout.
  protect_from_forgery with: :exception

  # Rend les méthodes ci-dessous accessibles directement depuis les vues (ERB).
  helper_method :resource_name, :resource, :devise_mapping, :resource_class

  # Retourne le nom symbolique de la ressource Devise utilisée (ici :user).
  # Utilisé dans les helpers de formulaire Devise : form_for(resource, as: resource_name).
  def resource_name
    :user
  end

  # Retourne l'instance de User utilisée pour construire les formulaires.
  # Le opérateur ||= initialise @resource une seule fois (mémoïsation).
  def resource
    @resource ||= User.new
  end

  # Retourne la classe du modèle de ressource Devise (User).
  def resource_class
    User
  end

  # Retourne le mapping Devise pour la ressource :user.
  # Devise.mappings[:user] contient la configuration du modèle User dans Devise.
  def devise_mapping
    @devise_mapping ||= Devise.mappings[:user]
  end
end

# user.rb
# Modèle représentant un utilisateur de l'application.
# Utilise Devise pour la gestion de l'authentification (inscription, connexion, etc.).
# Un utilisateur peut posséder plusieurs listes de tâches.

class User < ApplicationRecord

  # Modules Devise activés :
  # :database_authenticatable – stocke et vérifie le mot de passe haché en base.
  # :registerable           – permet l'inscription et la suppression de compte.
  # :recoverable            – réinitialisation de mot de passe par e-mail.
  # :rememberable           – cookie "Se souvenir de moi".
  # :validatable            – validations e-mail et mot de passe intégrées.
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable

  # Association : un utilisateur possède plusieurs listes.
  # dependent: :destroy supprime les listes de l'utilisateur si le compte est supprimé.
  has_many :lists, dependent: :destroy
end

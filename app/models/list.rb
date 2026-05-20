# list.rb
# Modèle représentant une liste de tâches.
# Une liste appartient à un utilisateur et possède plusieurs items (tâches).
# La validation garantit qu'une liste possède toujours un nom non vide.

class List < ApplicationRecord

  # Association : une liste est liée à un utilisateur (créateur de la liste).
  belongs_to :user

  # Association : une liste contient plusieurs items (tâches).
  # dependent: :destroy supprime les items liés si la liste est supprimée.
  has_many :items, dependent: :destroy

  # Validation : le nom de la liste est obligatoire et ne peut pas être vide.
  validates :name, presence: true
end

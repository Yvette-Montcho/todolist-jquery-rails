# item.rb
# Modèle représentant une tâche individuelle dans une liste.
# Un item appartient à une liste et possède un nom.
# La validation garantit qu'un item possède toujours un nom non vide.

class Item < ApplicationRecord

  # Association : un item appartient à une liste.
  belongs_to :list

  # Validation : le nom de la tâche est obligatoire.
  validates :name, presence: true
end

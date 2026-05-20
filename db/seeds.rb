# seeds.rb
# Données de départ (seed data) pour peupler la base de données en développement.
# Exécuter avec : rails db:seed
# Ce fichier crée un utilisateur de test, 3 listes et 3 tâches par liste.

# --- Nettoyage des données existantes (évite les doublons) ---

# Supprime tous les items existants avant d'en créer de nouveaux.
Item.destroy_all

# Supprime toutes les listes existantes.
List.destroy_all

# Supprime tous les utilisateurs existants.
User.destroy_all

# --- Création de l'utilisateur de test ---

# Crée un utilisateur de démonstration avec une adresse e-mail et un mot de passe.
user = User.create!(
  email: "demo@todolist.com",
  password: "password123",
  password_confirmation: "password123"
)

puts "Utilisateur créé : #{user.email}"

# --- Création des listes et de leurs tâches ---

# Données des listes avec leurs tâches respectives (tableau de hashes).
lists_data = [
  {
    name: "Conquérir le monde",
    items: ["Réfléchir", "Faire TS4A", "Coder"]
  },
  {
    name: "Projets personnels",
    items: ["Apprendre jQuery", "Créer une app Rails", "Déployer sur Heroku"]
  },
  {
    name: "Courses de la semaine",
    items: ["Acheter du café", "Fruits et légumes", "Pain et viennoiseries"]
  }
]

# Itération sur chaque liste à créer.
lists_data.each do |list_data|

  # Crée la liste associée à l'utilisateur de test.
  list = user.lists.create!(name: list_data[:name])

  # Crée chaque tâche de la liste.
  list_data[:items].each do |item_name|
    list.items.create!(name: item_name)
  end

  puts "Liste créée : '#{list.name}' avec #{list.items.count} tâches."
end

puts "Seed terminé avec succès !"

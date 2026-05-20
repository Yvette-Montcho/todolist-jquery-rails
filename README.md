# TodoList jQuery App

> Application web Ruby on Rails avec animations et interactions front-end en **jQuery**.  
> Projet réalisé dans le cadre du cours **The Hacking Project** – Semaine 9, Jour 2.

---

## Nom suggéré pour le repository GitHub

```
todolist-jquery-rails
```

---

## Description du projet

**TodoList jQuery App** est une application de gestion de listes de tâches construite avec **Ruby on Rails** pour le back-end et **jQuery** pour toutes les interactions front-end.

L'application illustre les principales techniques de manipulation du DOM avec jQuery :

| Fonctionnalité | Description |
|---|---|
| **Système de tabulation** | Affiche les listes de tâches sous forme d'onglets cliquables |
| **Dropdown utilisateur** | Menu déroulant sur l'avatar pour accéder à Login / Sign Up / Logout |
| **Modales Devise** | Fenêtres modales de connexion et d'inscription sans rechargement de page |
| **Carousel d'images** | Diaporama automatique avec flèches de navigation et indicateurs circulaires |

---

## Stack technique

- **Ruby on Rails 7** – Framework MVC back-end
- **jQuery 3** – Bibliothèque JavaScript de manipulation du DOM
- **Devise** – Authentification utilisateur (inscription, connexion)
- **SQLite3** – Base de données de développement
- **Sprockets** – Asset pipeline (compilation CSS/JS)
- **Bootstrap CSS** *(optionnel)* – Mise en forme (le JS Bootstrap n'est pas utilisé)

---

## Structure des fichiers importants

```
app/
├── assets/
│   ├── javascripts/
│   │   ├── application.js      # Point d'entrée JS – charge jQuery + tous les fichiers
│   │   ├── tabulation.js       # Système de tabulation des listes
│   │   ├── dropdown.js         # Menu déroulant avatar
│   │   ├── modals.js           # Modales Login / Sign Up
│   │   └── carousel.js         # Carousel d'images automatique
│   └── stylesheets/
│       ├── application.css     # Point d'entrée CSS
│       └── main.css            # Styles globaux de l'application
├── controllers/
│   ├── application_controller.rb   # Helpers Devise pour les modales
│   └── home_controller.rb          # Charge les listes pour la page d'accueil
├── models/
│   ├── user.rb     # Modèle utilisateur avec Devise
│   ├── list.rb     # Modèle liste de tâches
│   └── item.rb     # Modèle tâche individuelle
└── views/
    ├── layouts/application.html.erb        # Layout principal (nav, modales, yield)
    ├── home/index.html.erb                 # Page d'accueil (carousel + onglets)
    └── devise/
        ├── sessions/_new.html.erb          # Formulaire de connexion (partial)
        └── registrations/_new.html.erb     # Formulaire d'inscription (partial)
config/
└── routes.rb       # Routes de l'application
db/
└── seeds.rb        # Données de départ (3 listes, 9 tâches, 1 utilisateur test)
```

---

## Prérequis

Avant de lancer le projet, assurez-vous d'avoir installé :

- **Ruby** ≥ 3.1 → [ruby-lang.org](https://www.ruby-lang.org/fr/documentation/installation/)
- **Rails** ≥ 7.0 → `gem install rails`
- **Bundler** → `gem install bundler`
- **Git** → [git-scm.com](https://git-scm.com/)
- **Node.js** (requis par l'asset pipeline) → [nodejs.org](https://nodejs.org/)

---

## Installation et exécution avec VS Code

### 1. Cloner le repository

```bash
git clone https://github.com/<votre-username>/todolist-jquery-rails.git
cd todolist-jquery-rails
```

### 2. Ouvrir dans VS Code

```bash
code .
```

### 3. Installer les dépendances Ruby

Dans le terminal intégré VS Code (`Ctrl + `` ` ```) :

```bash
bundle install
```

### 4. Configurer la base de données

```bash
rails db:create
rails db:migrate
rails db:seed
```

Le seed crée automatiquement :
- 1 utilisateur de test : `demo@todolist.com` / `password123`
- 3 listes avec 3 tâches chacune

### 5. Lancer le serveur Rails

```bash
rails server
```

### 6. Ouvrir l'application dans le navigateur

Rendez-vous sur : **[http://localhost:3000](http://localhost:3000)**

---

## Extensions VS Code recommandées

Installez ces extensions avant de travailler sur le projet pour bénéficier de la coloration syntaxique, de l'autocomplétion et du linting.

| Extension | Identifiant | Utilité |
|---|---|---|
| **Ruby LSP** | `Shopify.ruby-lsp` | Autocomplétion et navigation Ruby/Rails |
| **erb** | `CraigMaslowski.erb` | Coloration syntaxique ERB (vues Rails) |
| **Rails** | `bung87.rails` | Snippets et navigation Rails (routes, modèles) |
| **HTML CSS Support** | `ecmel.vscode-html-css` | Autocomplétion CSS dans les fichiers HTML/ERB |
| **JavaScript (ES6+)** | *(intégrée VS Code)* | Support JS natif dans VS Code |
| **jQuery Code Snippets** | `donjayamanne.jquerysnippets` | Snippets jQuery pour accélérer l'écriture |
| **ESLint** | `dbaeumer.vscode-eslint` | Linting JavaScript |
| **Prettier** | `esbenp.prettier-vscode` | Formatage automatique du code JS/CSS/HTML |
| **GitLens** | `eamodio.gitlens` | Visualisation avancée de l'historique Git |
| **Auto Rename Tag** | `formulahendry.auto-rename-tag` | Renommage synchronisé des balises HTML |

### Installation rapide de toutes les extensions

Dans VS Code, ouvrez la palette de commandes (`Ctrl+Shift+P`) et tapez :
```
Extensions: Install Extensions
```
Puis recherchez chaque identifiant listé ci-dessus.

---

## Utilisation

### Système de tabulation
- Les 3 listes apparaissent sous forme d'onglets en haut de la page.
- Cliquer sur un onglet affiche les tâches correspondantes avec un effet de fondu.

### Dropdown utilisateur
- Cliquer sur l'icône 👤 (en haut à droite) ouvre un menu déroulant.
- Non connecté : liens **Connexion** et **Inscription**.
- Connecté : lien **Déconnexion**.

### Modales Login / Sign Up
- Cliquer sur **Connexion** ou **Inscription** dans le dropdown ouvre une fenêtre modale.
- La modale contient deux onglets (Connexion / Inscription) navigables sans fermeture.
- Cliquer à côté de la modale ou sur le bouton **×** la ferme.

### Carousel
- Défile automatiquement toutes les **5 secondes**.
- Les flèches **◀ ▶** permettent la navigation manuelle.
- Les points en bas indiquent la slide active et sont cliquables pour y accéder directement.

---

## Déploiement sur Heroku

```bash
# Connexion à Heroku
heroku login

# Création de l'application
heroku create todolist-jquery-rails

# Déploiement
git push heroku main

# Migration de la base de données en production
heroku run rails db:migrate

# Seed de données (optionnel)
heroku run rails db:seed

# Ouverture dans le navigateur
heroku open
```

> **Note :** Heroku nécessite l'utilisation de PostgreSQL en production.  
> Ajoutez la gem `pg` dans le groupe `:production` du Gemfile et configurez `config/database.yml` en conséquence.

---

## Liens

- **Repository GitHub :** `https://github.com/<votre-username>/todolist-jquery-rails`
- **Application en production (Heroku) :** `https://todolist-jquery-rails.herokuapp.com`

---

## Auteur

Projet réalisé dans le cadre de la formation **The Hacking Project (THP)** – Semaine 9 Jour 2.

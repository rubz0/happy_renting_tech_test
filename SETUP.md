# Guide de démarrage du projet

## Prérequis

- Ruby 3.4.7 (voir `.ruby-version`)
- PostgreSQL
- Node.js 24.11.0 (voir `package.json`)
- pnpm 10.22.0

## Installation

### 1. Installer la bonne version de Ruby

```bash
# Avec rbenv
rbenv install 3.4.7
rbenv local 3.4.7

# Ou avec rvm
rvm install 3.4.7
rvm use 3.4.7
```

### 2. Installer les dépendances Ruby

```bash
bundle install
```

### 3. Installer les dépendances Node.js

```bash
npm install
```

### 4. Préparer la base de données

```bash
# Créer et migrer les bases de données
bin/rails db:create
bin/rails db:migrate
bin/rails db:migrate RAILS_ENV=test

# Optionnel: charger les seeds
bin/rails db:seed
```

## Tests

### Lancer tous les tests RSpec

```bash
bundle exec rspec
```

### Lancer les tests pour un fichier spécifique

```bash
# Tests du modèle Project
bundle exec rspec spec/models/project_spec.rb

# Tests du controller ProjectsController
bundle exec rspec spec/requests/api/web/projects_controller_spec.rb

# Tests du controller UsersController (incluant la recherche)
bundle exec rspec spec/requests/api/web/users_controller_spec.rb
```

## Développement

### Lancer le serveur de développement

```bash
bin/dev
```

Cela lancera simultanément:
- Le serveur Rails (port 3000 par défaut)
- Vite pour le frontend React

### URLs disponibles

- Application: http://localhost:3000
- Users: http://localhost:3000/users
- Projects: http://localhost:3000/projects
- API Users: http://localhost:3000/api/web/users.json
- API Projects: http://localhost:3000/api/web/projects.json

## Structure du projet

### Backend (Rails)

- **Modèles**: `app/models/`
  - `user.rb` - Modèle User
  - `project.rb` - Modèle Project (nouveau)
  
- **Controllers API**: `app/controllers/api/web/`
  - `users_controller.rb` - CRUD Users + recherche par email
  - `projects_controller.rb` - CRUD Projects (nouveau)

- **Serializers**: `app/serializers/api/web/`
  - `user_serializer.rb`
  - `project_serializer.rb` (nouveau)

- **Décorateurs**: `app/decorators/`
  - `user_decorator.rb`
  - `project_decorator.rb` (nouveau)

- **Migrations**: `db/migrate/`
  - `20251114150916_create_users.rb`
  - `20251115000000_create_projects.rb` (nouveau)

### Frontend (React)

- **Pages**: `app/frontend/pages/`
  - `users/` - Gestion des users
  - `projects/` - Gestion des projects (nouveau)

- **Actions**: `app/frontend/actions/`
  - `userActions.js` - Actions API pour users
  - `projectActions.js` - Actions API pour projects (nouveau)

- **Composants**: `app/frontend/components/`
  - Form components (Input, Select, Textarea, Form)
  - UI components (Card, Table, Drawer, Modal, etc.)

### Tests

- **Modèles**: `spec/models/`
  - `user_spec.rb`
  - `project_spec.rb` (nouveau)

- **Controllers**: `spec/requests/api/web/`
  - `users_controller_spec.rb` - Tests Users + recherche
  - `projects_controller_spec.rb` - Tests Projects (nouveau)

- **Factories**: `spec/factories/`
  - `user.rb`
  - `project.rb` (nouveau)

## Fonctionnalités implémentées

### Mission A (Obligatoire) - CRUD Project ✅

- ✅ Migration et modèle Project
- ✅ Controller API avec CRUD complet
- ✅ Serializer pour le JSON
- ✅ Décorateur Project
- ✅ Routes API
- ✅ Frontend React complet:
  - Liste des projects
  - Détail d'un project
  - Création avec formulaire Formik + Yup
  - Édition avec formulaire Formik + Yup
  - Suppression avec modal de confirmation
  - Composant UserSelect pour sélectionner un user

### Mission B (Bonus) - Recherche par email ✅

- ✅ Backend: Filtre par email (recherche partielle avec ILIKE)
- ✅ Frontend: Champ de recherche avec debounce (300ms)
- ✅ Affichage des résultats filtrés en temps réel

### Tests RSpec ✅

- ✅ Tests du modèle Project (validations, associations, DB)
- ✅ Tests du controller ProjectsController (tous les endpoints)
- ✅ Tests de la recherche dans UsersController

## Commandes utiles

```bash
# Linter Ruby
bin/rubocop

# Linter JavaScript
pnpm lint

# Vérification de sécurité
bin/brakeman
bin/bundler-audit

# Lancer tous les checks CI
bin/ci
```



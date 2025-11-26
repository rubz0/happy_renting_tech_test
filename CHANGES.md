# Choix techniques et organisation

## 🎯 Résumé des fonctionnalités implémentées

### Mission A (Obligatoire) - CRUD Project ✅

#### Backend (Ruby on Rails)
- **Migration** : Table `projects` avec `title`, `description`, `user_id` et foreign key
- **Modèle** : `Project` avec `belongs_to :user` et validations de présence
- **Controller API** : `Api::Web::ProjectsController` suivant le même pattern que `UsersController`
- **Serializer** : `Api::Web::ProjectSerializer` pour un rendu JSON cohérent
- **Décorateur** : `ProjectDecorator` (structure créée pour cohérence, vide pour l'instant)
- **Routes** : Ajout dans `config/routes/api.rb` avec namespace cohérent

#### Frontend (React)
- **Actions** : `projectActions.js` avec toutes les méthodes CRUD
- **Décorateur** : `projectDecorator.js` pour formater les dates avec moment
- **Pages React** :
  - Router avec routes imbriquées (liste, détail, création, édition, suppression)
  - Composant `Projects` pour la liste avec Table
  - Composant `Project` pour le détail avec DescriptionList
  - Composants `NewProject` et `EditProject` avec Formik + Yup
  - Composant `DeleteProject` avec Modal de confirmation
  - Formulaire `ProjectForm` réutilisant Input, Textarea et UserSelect
- **Composants réutilisés** : Input, Textarea, Select, Card, Table, Drawer, Modal
- **Navigation** : Ajout du lien "Projects" dans la sidebar (desktop et mobile)

#### Tests RSpec
- Factory `Project` pour les tests
- Tests du modèle (validations, associations, structure DB)
- Tests du controller API (tous les endpoints CRUD)
- Tests de la recherche dans UsersController

### Mission B (Bonus) - Recherche par email sur Users ✅

#### Backend
- Filtrage dans `UsersController#index` avec paramètre `q` et recherche partielle (ILIKE)

#### Frontend
- Champ de recherche dans le composant `Users`
- Debounce de 300ms pour limiter les appels API
- Gestion de l'état de chargement
- Retour automatique à la liste complète quand la recherche est vidée

## 🛠️ Choix techniques

### Patterns suivis
- **Réutilisation maximale** : Tous les composants existants ont été réutilisés (Input, Select, Card, Table, Drawer, Modal)
- **Cohérence avec l'existant** : Structure identique à celle de Users (controllers, serializers, décorateurs)
- **Formik + Yup** : Validation côté client avec messages d'erreur clairs
- **React Router** : Utilisation des loaders pour le chargement initial des données
- **CSS modulaire** : Fichier CSS séparé pour `UserSelect` pour améliorer la lisibilité

### Organisation des fichiers
```
Backend:
├── app/models/project.rb
├── app/controllers/api/web/projects_controller.rb
├── app/serializers/api/web/project_serializer.rb
├── app/decorators/project_decorator.rb
└── db/migrate/20251115000000_create_projects.rb

Frontend:
├── app/frontend/actions/projectActions.js
├── app/frontend/decorators/projectDecorator.js
└── app/frontend/pages/projects/
    ├── router.jsx
    ├── index.jsx
    └── components/
        ├── projects.jsx
        ├── project.jsx
        ├── newProject.jsx
        ├── editProject.jsx
        ├── deleteProject.jsx
        ├── projectForm.jsx
        └── userSelect.jsx (+ userSelect.css)
```

## 💡 Points d'amélioration avec plus de temps

1. **Tests d'intégration** : Ajouter des tests end-to-end avec Capybara pour vérifier le flux complet
2. **Gestion des erreurs** : Améliorer la gestion d'erreurs dans les actions frontend avec des messages plus spécifiques
3. **Optimisations** :
   - Mise en cache des résultats de recherche
   - Pagination pour les listes avec beaucoup d'éléments
   - Loading states plus granulaires (skeleton loaders)
4. **UX** :
   - Toast notifications plus détaillées avec contexte
   - Confirmation avant suppression avec preview des données
   - Filtres supplémentaires (par user pour projects, par role pour users)
5. **Accessibilité** : Ajouter les attributs ARIA manquants, améliorer la navigation au clavier
6. **Performance** : Lazy loading des composants, code splitting plus granulaire
7. **Documentation** : JSDoc pour les fonctions complexes, commentaires sur les patterns utilisés

## 🔍 Points forts de l'implémentation

- **Cohérence totale** avec l'existant : même structure, mêmes patterns
- **Réutilisation maximale** des composants et helpers
- **Tests complets** pour le modèle et le controller
- **Code propre** : respect des conventions, pas de duplication
- **UX soignée** : debounce, loading states, gestion d'erreurs
- **Navigation intégrée** : lien dans la sidebar pour un accès facile


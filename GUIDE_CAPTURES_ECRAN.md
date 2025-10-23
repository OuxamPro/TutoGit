# Guide de Capture d'Écran pour les Tutoriels Git

## 📸 Structure de Base Créée

Vous avez maintenant une structure complète dans `/Users/maxime/ESGI B3/git/git-demo-structure/` avec :

### Commits disponibles :
1. **20e1a0e** - "Initial commit: Setup de base de l'application"
2. **8ff0a76** - "Ajout du middleware d'authentification" 
3. **6c6b3bb** - "Ajout des routes utilisateurs"
4. **cedb496** - "Ajout des tests d'authentification"
5. **8a46f42** - "Ajout du fichier .gitignore"

### Branches disponibles :
- `main` (branche principale)
- `dev` (branche de développement)
- `test` (branche de test)

### Fichiers créés :
- `app.js` - Application Express principale
- `package.json` - Configuration npm
- `middleware/auth.js` - Middleware d'authentification
- `routes/users.js` - Routes utilisateurs
- `tests/auth.test.js` - Tests unitaires
- `.gitignore` - Règles d'ignorance
- `config/database.js` - Configuration BDD (branche dev)
- `config/test.js` - Configuration test (branche test)
- `docs/api.js` - Documentation API (fichier oublié)

---

## 🎯 Tutoriel 1 : Modifier un commit déjà push (pas le plus récent)

### Étapes pour capture d'écran :

1. **Afficher l'historique des commits**
   ```bash
   git log --oneline
   ```
   📸 Capture : Montrer les 5 commits avec leurs hash

2. **Lancer le rebase interactif**
   ```bash
   git rebase -i 6c6b3bb^
   ```
   📸 Capture : Montrer l'éditeur avec les commits listés

3. **Modifier le commit** (changer `pick` en `edit` pour le commit 6c6b3bb)
   📸 Capture : Montrer la modification dans l'éditeur

4. **Apporter des modifications**
   ```bash
   echo "// Commentaire ajouté" >> routes/users.js
   git add routes/users.js
   git commit --amend -m "Ajout des routes utilisateurs avec commentaires"
   ```
   📸 Capture : Montrer la modification du fichier et l'amend

5. **Continuer le rebase**
   ```bash
   git rebase --continue
   ```
   📸 Capture : Montrer le résultat final

6. **Vérifier le résultat**
   ```bash
   git log --oneline
   ```
   📸 Capture : Montrer l'historique modifié

---

## 🎯 Tutoriel 2 : Ajouter un fichier oublié au dernier commit

### Étapes pour capture d'écran :

1. **Vérifier l'état actuel**
   ```bash
   git status
   ```
   📸 Capture : Montrer que docs/api.js n'est pas tracké

2. **Ajouter le fichier oublié**
   ```bash
   git add docs/api.js
   ```
   📸 Capture : Montrer l'ajout du fichier

3. **Amender le dernier commit**
   ```bash
   git commit --amend --no-edit
   ```
   📸 Capture : Montrer la commande et le résultat

4. **Vérifier le résultat**
   ```bash
   git log --oneline -1
   git show --name-only HEAD
   ```
   📸 Capture : Montrer que le fichier est maintenant dans le dernier commit

---

## 🎯 Tutoriel 3 : Résoudre les problèmes avec .gitignore

### Étapes pour capture d'écran :

1. **Montrer les fichiers ignorés**
   ```bash
   ls -la
   git status
   ```
   📸 Capture : Montrer que .env, app.log, temp.tmp, logs/ existent mais sont ignorés

2. **Forcer l'ajout d'un fichier ignoré (simulation du problème)**
   ```bash
   git add -f .env
   git commit -m "Ajout du fichier .env (erreur)"
   ```
   📸 Capture : Montrer que le fichier est maintenant tracké

3. **Supprimer du cache Git**
   ```bash
   git rm --cached .env
   ```
   📸 Capture : Montrer la suppression du cache

4. **Vérifier que le fichier est ignoré**
   ```bash
   git status
   ```
   📸 Capture : Montrer que .env n'apparaît plus dans git status

5. **Commiter la correction**
   ```bash
   git add .gitignore
   git commit -m "Correction: .env maintenant ignoré"
   ```
   📸 Capture : Montrer le commit de correction

---

## 🎯 Tutoriel 4 : Fusionner des commits (squash)

### Étapes pour capture d'écran :

1. **Afficher l'historique avant**
   ```bash
   git log --oneline
   ```
   📸 Capture : Montrer les 5 commits séparés

2. **Lancer le rebase interactif**
   ```bash
   git rebase -i 20e1a0e
   ```
   📸 Capture : Montrer l'éditeur avec tous les commits

3. **Configurer le squash**
   Modifier l'éditeur :
   ```
   pick 8ff0a76 Ajout du middleware d'authentification
   squash 6c6b3bb Ajout des routes utilisateurs
   squash cedb496 Ajout des tests d'authentification
   squash 8a46f42 Ajout du fichier .gitignore
   ```
   📸 Capture : Montrer la configuration du squash

4. **Éditer le message du commit fusionné**
   📸 Capture : Montrer l'éditeur de message combiné

5. **Vérifier le résultat**
   ```bash
   git log --oneline
   ```
   📸 Capture : Montrer l'historique avec les commits fusionnés

---

## 🎯 Tutoriel 5 : Modifier le nom du dernier commit

### Étapes pour capture d'écran :

1. **Afficher le dernier commit**
   ```bash
   git log --oneline -1
   ```
   📸 Capture : Montrer le message actuel

2. **Modifier le message**
   ```bash
   git commit --amend -m "Ajout du fichier .gitignore avec règles complètes"
   ```
   📸 Capture : Montrer la commande et le résultat

3. **Vérifier la modification**
   ```bash
   git log --oneline -1
   ```
   📸 Capture : Montrer le nouveau message

---

## 🎯 Tutoriel 6 : Mettre en place un CD pour merge automatique

### Étapes pour capture d'écran :

1. **Afficher les branches**
   ```bash
   git branch -a
   ```
   📸 Capture : Montrer les branches main, dev, test

2. **Créer le fichier GitHub Actions**
   ```bash
   mkdir -p .github/workflows
   ```
   📸 Capture : Montrer la création du dossier

3. **Créer le fichier de workflow**
   Créer `.github/workflows/cd-dev-to-test.yml` avec le contenu du tutoriel
   📸 Capture : Montrer le contenu du fichier YAML

4. **Simuler un push sur dev**
   ```bash
   git checkout dev
   echo "// Nouvelle fonctionnalité" >> app.js
   git add app.js
   git commit -m "Nouvelle fonctionnalité sur dev"
   ```
   📸 Capture : Montrer le commit sur dev

5. **Montrer le merge manuel (simulation)**
   ```bash
   git checkout test
   git merge dev --no-ff -m "Auto-merge: dev -> test via CD"
   ```
   📸 Capture : Montrer le merge automatique

---

## 📋 Checklist pour les Captures d'Écran

### Avant de commencer :
- [ ] Être dans le bon répertoire (`git-demo-structure`)
- [ ] Avoir un terminal propre et lisible
- [ ] Ajuster la taille de police du terminal
- [ ] Préparer les commandes à exécuter

### Pour chaque capture :
- [ ] Montrer la commande avant l'exécution
- [ ] Montrer le résultat après l'exécution
- [ ] Inclure le prompt du terminal pour le contexte
- [ ] Capturer une zone suffisamment large pour la lisibilité

### Commandes utiles pour les démos :
```bash
# Nettoyer le terminal
clear

# Afficher l'historique de manière claire
git log --oneline --graph --all

# Vérifier l'état
git status

# Voir les différences
git diff

# Voir les branches
git branch -a
```

---

## 🎬 Ordre Recommandé pour les Captures

1. **Tutoriel 2** (le plus simple) - Ajouter fichier oublié
2. **Tutoriel 5** (simple) - Modifier nom du commit
3. **Tutoriel 3** (pratique) - Problème .gitignore
4. **Tutoriel 4** (intermédiaire) - Fusionner commits
5. **Tutoriel 1** (avancé) - Modifier ancien commit
6. **Tutoriel 6** (configuration) - Mettre en place CD

Cet ordre permet de commencer par les plus simples et de progresser vers les plus complexes.

---

*Structure prête pour les captures d'écran - Tous les scénarios sont testables*

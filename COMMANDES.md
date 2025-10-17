# 🛠️ Commandes Utiles - Éditions Germinale

Guide rapide des commandes pour gérer le projet.

---

## 🚀 Démarrage

### Installation des dépendances
```bash
npm install
```

### Lancer le serveur de développement
```bash
npm run dev
```
Le site sera accessible sur : **http://localhost:5173**

---

## 🏗️ Build & Production

### Créer un build de production
```bash
npm run build
```
Les fichiers optimisés seront dans le dossier `dist/`

### Prévisualiser le build de production
```bash
npm run preview
```

---

## 🧹 Qualité du Code

### Linter (vérifier les erreurs)
```bash
npm run lint
```

### Corriger automatiquement les erreurs de lint
```bash
npm run lint -- --fix
```

---

## 📦 Gestion des Dépendances

### Installer une nouvelle dépendance
```bash
npm install nom-du-package
```

### Installer une dépendance de développement
```bash
npm install --save-dev nom-du-package
```

### Mettre à jour les dépendances
```bash
npm update
```

### Vérifier les dépendances obsolètes
```bash
npm outdated
```

---

## 🔍 Diagnostic

### Vérifier les vulnérabilités
```bash
npm audit
```

### Corriger les vulnérabilités automatiquement
```bash
npm audit fix
```

### Nettoyer le cache npm
```bash
npm cache clean --force
```

---

## 🗑️ Nettoyage

### Supprimer node_modules et réinstaller
```bash
rm -rf node_modules
npm install
```

### Supprimer le dossier de build
```bash
rm -rf dist
```

---

## 🔧 Développement

### Lancer en mode développement avec port spécifique
```bash
npm run dev -- --port 3000
```

### Lancer avec le mode host (accessible sur le réseau local)
```bash
npm run dev -- --host
```

---

## 📊 Analyse du Bundle

### Analyser la taille du bundle
```bash
npm run build -- --mode production
```

---

## 🧪 Tests (si configurés)

### Lancer les tests
```bash
npm test
```

### Lancer les tests en mode watch
```bash
npm test -- --watch
```

---

## 🌐 Déploiement

### Build pour production
```bash
npm run build
```

### Déployer sur Vercel (si configuré)
```bash
vercel
```

### Déployer sur Netlify (si configuré)
```bash
netlify deploy --prod
```

---

## 🔄 Git (Gestion de Version)

### Initialiser un dépôt Git
```bash
git init
```

### Ajouter tous les fichiers
```bash
git add .
```

### Créer un commit
```bash
git commit -m "Description des modifications"
```

### Pousser vers GitHub
```bash
git push origin main
```

### Créer une nouvelle branche
```bash
git checkout -b nom-de-la-branche
```

---

## 📝 Commandes Personnalisées

### Créer un nouveau composant (exemple)
```bash
# Créer manuellement dans src/components/
# Ou utiliser un générateur si configuré
```

### Formater le code avec Prettier (si configuré)
```bash
npx prettier --write "src/**/*.{ts,tsx,css}"
```

---

## 🐛 Résolution de Problèmes

### Le serveur ne démarre pas
```bash
# 1. Supprimer node_modules
rm -rf node_modules

# 2. Supprimer package-lock.json
rm package-lock.json

# 3. Réinstaller
npm install

# 4. Relancer
npm run dev
```

### Erreurs de TypeScript
```bash
# Vérifier les erreurs
npm run lint

# Nettoyer le cache TypeScript
rm -rf node_modules/.cache
```

### Port déjà utilisé
```bash
# Tuer le processus sur le port 5173
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:5173 | xargs kill -9

# Ou utiliser un autre port
npm run dev -- --port 3000
```

---

## 📚 Commandes de Documentation

### Générer la documentation (si configuré)
```bash
npm run docs
```

---

## 🎨 Tailwind CSS

### Générer les classes Tailwind
```bash
npx tailwindcss -i ./src/index.css -o ./dist/output.css --watch
```

---

## 🔐 Variables d'Environnement

### Créer un fichier .env
```bash
# Créer le fichier
touch .env

# Ajouter vos variables
VITE_API_URL=https://api.example.com
VITE_APP_NAME=Éditions Germinale
```

### Utiliser dans le code
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 📦 Scripts Personnalisés (package.json)

Vous pouvez ajouter vos propres scripts dans `package.json` :

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint .",
    "format": "prettier --write \"src/**/*.{ts,tsx,css}\"",
    "clean": "rm -rf dist node_modules",
    "reinstall": "npm run clean && npm install"
  }
}
```

---

## 🚀 Commandes Rapides

### Développement quotidien
```bash
npm run dev          # Lancer le serveur
npm run lint         # Vérifier le code
npm run build        # Build de production
```

### Après modification
```bash
git add .
git commit -m "Description"
git push
```

### En cas de problème
```bash
rm -rf node_modules
npm install
npm run dev
```

---

## 📞 Aide

### Afficher l'aide npm
```bash
npm help
```

### Afficher l'aide d'une commande spécifique
```bash
npm help install
```

### Afficher la version de npm
```bash
npm --version
```

### Afficher la version de Node.js
```bash
node --version
```

---

## 🎯 Commandes Essentielles (Mémo)

```bash
# Installation
npm install

# Développement
npm run dev

# Build
npm run build

# Lint
npm run lint

# Nettoyage
rm -rf node_modules && npm install
```

---

**Gardez ce fichier à portée de main pour un accès rapide aux commandes ! 🚀**

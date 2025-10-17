# ⚡ Démarrage Rapide - Éditions Germinale

Guide ultra-rapide pour démarrer avec le site.

---

## 🚀 En 3 Étapes

### 1️⃣ Installation
```bash
npm install
```

### 2️⃣ Lancement
```bash
npm run dev
```

### 3️⃣ Ouvrir le navigateur
```
http://localhost:5173
```

**C'est tout ! Le site est maintenant accessible. 🎉**

---

## 📱 Navigation du Site

### Pages Principales
- **/** - Accueil
- **/collections** - Les 8 collections
- **/catalogue** - Tous les livres
- **/news** - Actualités
- **/bookstore** - Librairie
- **/about** - Notre Maison
- **/contact** - Contact

### Pages Fonctionnelles
- **/subscribe** - Abonnements
- **/submit-manuscript** - Soumettre un manuscrit
- **/cart** - Panier
- **/account** - Compte utilisateur
- **/library** - Bibliothèque personnelle

---

## 🎨 Personnalisation Rapide

### Modifier les Couleurs
📁 `src/index.css` → Section `:root`

### Modifier les Coordonnées
📁 `src/config/site.ts` → Section `contact`

### Ajouter un Livre
📁 `src/data/books.ts` → Tableau `books`

### Ajouter une Actualité
📁 `src/data/news.ts` → Tableau `newsArticles`

---

## 📚 Documentation Complète

- **README_FR.md** → Guide utilisateur complet
- **STRUCTURE.md** → Architecture détaillée
- **GUIDE_MODIFICATIONS.md** → Comment modifier le site
- **CHANGELOG.md** → Historique des modifications
- **COMMANDES.md** → Toutes les commandes utiles
- **RESUME_PROJET.md** → Résumé du projet

---

## 🆘 Problème ?

### Le site ne démarre pas
```bash
rm -rf node_modules
npm install
npm run dev
```

### Erreur de port
```bash
npm run dev -- --port 3000
```

### Erreur TypeScript
```bash
npm run lint
```

---

## 📞 Contact

**Email** : edit.germinale@gmail.com  
**Téléphone** : (+228) 93 43 93 59

---

## ✅ Checklist Avant de Commencer

- [ ] Node.js installé (v18+)
- [ ] npm installé
- [ ] Terminal ouvert dans le dossier du projet
- [ ] `npm install` exécuté
- [ ] `npm run dev` lancé
- [ ] Navigateur ouvert sur http://localhost:5173

---

**Bon développement ! 🚀**

*Les Éditions Germinale - Un label de qualité et de professionnalisme*

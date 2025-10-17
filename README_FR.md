# 📚 Site Web - Éditions Germinale

> Un label de qualité et de professionnalisme

Site React complet pour la maison d'édition **Éditions Germinale**, basée à Lomé, Togo.

---

## 🚀 Démarrage Rapide

### Installation
```bash
npm install
```

### Lancement du serveur de développement
```bash
npm run dev
```

Le site sera accessible sur : http://localhost:5173

### Build de production
```bash
npm run build
```

---

## 📋 Pages du Site

1. **Accueil** (`/`) - Hero, abonnements, collections, sélection du moment
2. **Collections** (`/collections`) - Les 8 collections thématiques
3. **Catalogue** (`/catalogue`) - Tous les livres avec filtres
4. **Notre Maison** (`/about`) - Qui sommes-nous, mot du directeur, ligne éditoriale, événements
5. **Actualités** (`/news`) - Nouveautés, événements, distinctions, blog
6. **Librairie** (`/bookstore`) - Librairie physique et e-librairie
7. **Soumettre un manuscrit** (`/submit-manuscript`) - Formulaire de soumission
8. **Abonnements** (`/subscribe`) - Formules d'abonnement
9. **Contact** (`/contact`) - Formulaire et coordonnées

---

## 🎨 Personnalisation

### Modifier les couleurs
Fichier : `src/index.css`

```css
:root {
  --background: 0 0% 7%;      /* Noir profond #121212 */
  --card: 0 0% 18%;           /* Gris anthracite #2E2E2E */
  --primary: 43 42% 57%;      /* Or mat #C9A95A */
}
```

### Modifier les coordonnées
Fichier : `src/config/site.ts`

```typescript
export const siteConfig = {
  contact: {
    address: { ... },
    phone: { ... },
    email: "edit.germinale@gmail.com",
  },
  social: {
    tiktok: "...",
    facebook: "...",
    // ...
  }
};
```

### Modifier la durée du preloader
Fichier : `src/components/Preloader.tsx`

```typescript
const PRELOADER_DURATION_MS = 3000; // 3 secondes
```

### Ajouter des livres
Fichier : `src/data/books.ts`

```typescript
export const books: Book[] = [
  {
    id: '7',
    title: 'Nouveau Livre',
    author: 'Nom Auteur',
    category: 'roman',
    price: 8500, // Prix en FCFA
    cover: '/path/to/cover.jpg',
    description: '...',
    // ...
  }
];
```

### Ajouter des actualités
Fichier : `src/data/news.ts`

```typescript
export const newsArticles: NewsArticle[] = [
  {
    id: '7',
    title: 'Nouvelle actualité',
    category: 'nouveaute', // ou 'evenement', 'distinction', 'blog'
    date: '2025-10-16',
    excerpt: '...',
    content: '...',
    image: '/path/to/image.jpg',
  }
];
```

---

## 📁 Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── ui/             # Composants UI (shadcn)
│   ├── Header.tsx      # Navigation
│   ├── Footer.tsx      # Pied de page
│   └── ...
├── pages/              # Pages du site
│   ├── Home.tsx
│   ├── Collections.tsx
│   ├── Catalogue.tsx
│   └── ...
├── data/               # Données (livres, collections, actualités)
│   ├── books.ts
│   ├── collections.ts
│   └── news.ts
├── config/             # Configuration du site
│   └── site.ts
├── contexts/           # Contextes React (Auth, Cart)
└── App.tsx             # Composant principal
```

---

## 🎯 Fonctionnalités

### ✅ Implémentées
- [x] Preloader (3 secondes)
- [x] Navigation responsive
- [x] 8 Collections thématiques
- [x] Catalogue avec filtres par genre
- [x] Système d'authentification
- [x] Panier d'achat (localStorage)
- [x] Abonnements (Mensuel/Trimestriel/Annuel)
- [x] Lecteur de livres (extrait/complet)
- [x] Protection anti-téléchargement
- [x] Formulaire de soumission de manuscrit
- [x] Page actualités avec 4 catégories
- [x] Librairie physique + e-librairie
- [x] Packs numériques avec réductions
- [x] Réseaux sociaux intégrés
- [x] Design responsive (mobile/tablette/desktop)
- [x] Accessibilité (ARIA, focus visible)

### 🔜 À venir (suggestions)
- [ ] Intégration paiement Mobile Money
- [ ] Dashboard admin avec Google Sheets
- [ ] Système de notation des livres
- [ ] Recommandations personnalisées
- [ ] Mode sombre/clair
- [ ] Application mobile

---

## 📞 Coordonnées - Éditions Germinale

**Adresse** : Agoè Fiovi, Lomé - BP : 20BP238 Lomé - Togo  
**Téléphone** : (+228) 93 43 93 59  
**Email** : edit.germinale@gmail.com

**Horaires** :
- Lundi - Vendredi : 9h - 18h
- Samedi : 10h - 16h
- Dimanche : Fermé

**Réseaux sociaux** :
- [TikTok](https://www.tiktok.com/@les.editions.germinale)
- [Facebook](https://www.facebook.com/germinaledition)
- [LinkedIn](https://www.linkedin.com/company/les-editions-germinale1)
- [Instagram](https://www.instagram.com/edit.germinale)

---

## 🛠️ Technologies Utilisées

- **React 18** - Framework JavaScript
- **TypeScript** - Typage statique
- **Vite** - Build tool ultra-rapide
- **Tailwind CSS** - Framework CSS utility-first
- **shadcn/ui** - Composants UI élégants
- **React Router** - Navigation
- **Lucide React** - Icônes
- **Sonner** - Notifications toast
- **React Hook Form** - Gestion des formulaires
- **Zod** - Validation de schémas

---

## 📝 Notes Importantes

1. **Prix en FCFA** : Tous les prix sont affichés en Francs CFA
2. **Coordonnées réelles** : Les coordonnées sont celles de la vraie maison d'édition à Lomé
3. **Code commenté** : Tous les composants sont commentés en français
4. **Modulaire** : Chaque section est un composant React distinct
5. **Responsive** : Fonctionne sur mobile, tablette et desktop
6. **Accessible** : Respect des normes d'accessibilité web

---

## 🐛 Résolution de Problèmes

### Le site ne démarre pas
```bash
# Supprimez node_modules et réinstallez
rm -rf node_modules
npm install
npm run dev
```

### Erreurs de compilation TypeScript
```bash
# Vérifiez les diagnostics
npm run lint
```

### Le preloader ne s'affiche pas
Vérifiez la durée dans `src/components/Preloader.tsx` :
```typescript
const PRELOADER_DURATION_MS = 3000;
```

---

## 📚 Documentation Complète

Consultez `STRUCTURE.md` pour une documentation détaillée de l'architecture du site.

---

## 🤝 Contribution

Pour toute question ou suggestion, contactez :
**edit.germinale@gmail.com**

---

**Développé avec ❤️ pour les Éditions Germinale**

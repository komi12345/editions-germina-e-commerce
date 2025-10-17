# Éditions Germinal - Plateforme de lecture en ligne

Application React complète pour la maison d'édition **Éditions Germinal**, proposant un catalogue de livres numériques, des abonnements, un système d'achat et une visionneuse de lecture sécurisée.

---

## 📋 CHANGELOG - Version 2.2.0 (16 Octobre 2025)

### ✅ Corrections Implémentées

#### A) Scroll / Ancrage ✅
- **Composant ScrollToTop créé** : Scroll automatique en haut lors du changement de route
- **CSS anchor fix** : `scroll-margin-top: var(--header-height)` pour les ancres avec header fixe
- **Variable header-height** : `--header-height: 64px` définie dans `src/index.css`

#### B) Menu Hamburger Mobile ✅
- **Menu accessible complet** : ARIA labels, focus trap, keyboard navigation
- **Off-canvas full-screen** : Avec overlay sombre et backdrop-blur
- **Fermeture automatique** : Route change, clic lien, clic dehors, touche Escape
- **Blocage scroll** : Body scroll bloqué quand menu ouvert
- **Tous les liens** : Navigation complète + actions utilisateur

#### C) Responsivité ✅
- **Breakpoints définis** : Mobile (≤600px), Tablette (601-1024px), Desktop (>1024px)
- **Images responsives** : `max-width: 100%` et `height: auto` par défaut
- **Overflow fixé** : `overflow-x: hidden` sur body
- **Header responsive** : Logo adapté, espacement ajusté

### 📝 Fichiers Modifiés
1. `src/App.tsx` - Intégration ScrollToTop
2. `src/components/Header.tsx` - Menu hamburger complet
3. `src/index.css` - Variables CSS + responsive fixes
4. `src/components/ScrollToTop.tsx` - Nouveau composant créé

### 🧪 Tests Manuels (5 étapes)

**Test 1 : Scroll Automatique**
1. Cliquer sur un lien du footer (ex: "Collections")
2. ✅ Vérifier : La page s'affiche **en haut** (pas au milieu/bas)

**Test 2 : Menu Hamburger - Navigation**
1. Mode responsive (360x800)
2. Cliquer sur l'icône hamburger (☰)
3. ✅ Vérifier : Menu s'ouvre, liens visibles
4. Cliquer sur un lien
5. ✅ Vérifier : Menu se ferme automatiquement

**Test 3 : Menu Hamburger - Fermeture**
1. Ouvrir le menu mobile
2. Appuyer sur `Escape`
3. ✅ Vérifier : Menu se ferme
4. Rouvrir le menu
5. Cliquer sur l'overlay (dehors)
6. ✅ Vérifier : Menu se ferme

**Test 4 : Responsive 360×800**
1. Mode responsive : 360x800
2. Naviguer sur toutes les pages
3. ✅ Vérifier : Pas de scroll horizontal, tout lisible

**Test 5 : Fonctionnalités Critiques**
1. Ajouter un livre au panier
2. ✅ Vérifier : Badge panier s'incrémente
3. Cliquer "Aperçu" sur un livre
4. ✅ Vérifier : Modal s'ouvre correctement

**Voir** : `CHANGELOG_CORRECTIONS_FINALES.md` pour les détails complets

---

## 🚀 Démarrage rapide

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn

### Installation

```bash
# Cloner le projet
git clone <votre-repo-url>

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera accessible sur `http://localhost:8080`

### Build pour production

```bash
npm run build
```

## 📚 Fonctionnalités

### Pour les lecteurs
- **Catalogue complet** : Parcourir, filtrer et rechercher dans le catalogue de livres
- **Aperçu gratuit** : Lire un extrait de chaque livre avant l'achat
- **Achats individuels** : Acheter des livres à l'unité (paiement simulé)
- **Abonnements** : Plans Mensuel, Trimestriel, Annuel avec accès illimité
- **Visionneuse de lecture** : Lecteur intégré avec sauvegarde de progression
- **Bibliothèque personnelle** : Accéder à tous vos livres achetés/abonnés
- **Authentification** : Système de compte utilisateur

### Pour les auteurs
- **Soumission de manuscrit** : Formulaire complet pour soumettre une œuvre

### Pages institutionnelles
- Page d'accueil avec sélection éditoriale
- À propos
- Contact
- Catalogue
- Détails des livres
- Panier
- Compte utilisateur
- Bibliothèque
- Abonnements

## 🎨 Design & Technologies

### Stack technique
- **Framework** : React 18 + TypeScript
- **Routing** : React Router v6
- **Styling** : Tailwind CSS avec design system personnalisé
- **UI Components** : shadcn/ui (Radix UI + Tailwind)
- **State Management** : Context API (AuthContext, CartContext)
- **Persistance** : localStorage (démo - à remplacer par une vraie BDD)
- **Build Tool** : Vite

### Design System
La palette de couleurs et le design sont définis dans `src/index.css` :
- **Noir profond** (#121212) - Fond principal
- **Gris anthracite** (#2E2E2E) - Sections secondaires
- **Or élégant** (#C9A95A) - Accents (boutons, liens)
- **Typographie** : Playfair Display (titres) + Inter (corps)

## ⚙️ Configuration

### Durée du préloader
Pour modifier la durée d'affichage du préloader (par défaut 3 secondes) :

Éditez `src/components/Preloader.tsx` :
```typescript
const PRELOADER_DURATION_MS = 3000; // Changez cette valeur (en millisecondes)
```

### Ajouter des livres
Les livres sont définis dans `src/data/books.ts`. Pour ajouter un livre :

```typescript
{
  id: '7',
  title: 'Votre titre',
  author: 'Nom de l\'auteur',
  category: 'roman', // 'roman' | 'poésie' | 'essai' | 'nouvelle'
  price: 8500, // Prix en FCFA
  cover: votreCouverture, // Import de l'image
  description: 'Description du livre...',
  excerpt: 'Extrait gratuit...',
  pages: 320,
  content: [
    'Page 1 du contenu...',
    'Page 2 du contenu...',
    // ... plus de pages
  ],
}
```

### Changer les images
Les images sont stockées dans `src/assets/` et importées en tant que modules ES6 :
```typescript
import maCouverture from "@/assets/ma-couverture.jpg";
```

## 🔒 Sécurité de la lecture

### Protection du contenu
La visionneuse de lecture (`src/pages/Reader.tsx`) implémente plusieurs mesures de protection :
- Désactivation du clic droit dans la zone de lecture
- Désactivation de la sélection de texte
- Blocage de la copie (Ctrl+C)
- Vérification de l'accès (achat ou abonnement)

**Note** : Il s'agit d'une protection basique côté client. Pour une sécurité renforcée en production, implémentez :
- DRM (Digital Rights Management)
- Watermarking
- Protection serveur avec streaming de contenu

## 💾 Données locales (localStorage)

### Clés utilisées
- `germinal_users` : Liste des utilisateurs inscrits
- `germinal_passwords` : Mots de passe (⚠️ À NE PAS faire en production !)
- `germinal_current_user` : Utilisateur actuellement connecté
- `germinal_cart` : Contenu du panier
- `germinal_purchases` : IDs des livres achetés par l'utilisateur
- `reading_progress_{bookId}` : Page de lecture en cours pour chaque livre

### ⚠️ Important pour la production
Cette application utilise localStorage pour la démo. Pour une vraie application :
1. Remplacer localStorage par une vraie base de données (PostgreSQL, MongoDB, etc.)
2. Implémenter une vraie authentification (JWT, sessions, OAuth)
3. Sécuriser les paiements avec une vraie passerelle (Stripe, PayPal, etc.)
4. Hacher les mots de passe côté serveur
5. Implémenter des RLS (Row Level Security) policies

## 📁 Structure du projet

```
src/
├── assets/          # Images (logo, couvertures, hero)
├── components/      # Composants réutilisables
│   ├── ui/         # Composants shadcn/ui
│   ├── Preloader.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── BookCard.tsx
├── contexts/       # Contexts React (Auth, Cart)
├── data/           # Données mock (books.ts)
├── pages/          # Pages de l'application
│   ├── Home.tsx
│   ├── Catalogue.tsx
│   ├── BookDetail.tsx
│   ├── Cart.tsx
│   ├── Account.tsx
│   ├── Library.tsx
│   ├── Reader.tsx
│   ├── Subscribe.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   └── SubmitManuscript.tsx
├── index.css       # Design system (Tailwind + variables CSS)
└── App.tsx         # Configuration du routing
```

## 🎯 Prochaines étapes recommandées

1. **Backend** : Intégrer une vraie API (Node.js/Express, Django, etc.)
2. **Base de données** : PostgreSQL ou MongoDB pour la persistance
3. **Authentification** : JWT ou sessions sécurisées
4. **Paiements** : Intégrer Stripe, PayPal, ou Mobile Money (MTN, Orange Money)
5. **CDN** : Héberger les images et PDFs sur un CDN (Cloudinary, AWS S3)
6. **DRM** : Implémenter un système de protection des contenus robuste
7. **Analytics** : Suivre les lectures et comportements utilisateurs
8. **Notifications** : Emails transactionnels (Resend, SendGrid)
9. **Tests** : Tests unitaires (Jest, Vitest) et E2E (Playwright)
10. **SEO** : Améliorer le référencement (meta tags dynamiques, SSR avec Next.js)

## 📄 Licence

Tous droits réservés © 2025 Éditions Germinal

---

Développé avec ❤️ pour promouvoir la littérature francophone et africaine

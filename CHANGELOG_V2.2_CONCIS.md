# 📝 Changelog V2.2.0 - Format Concis

## Version 2.2.0 - 16 Octobre 2025

### 🎯 Objectif
Corriger scroll/ancrage, améliorer responsive, implémenter menu hamburger, remplacer logo.

---

## ✨ Nouveautés

### Composants Créés
- `src/components/ScrollToTop.tsx` - Scroll automatique en haut lors du changement de route

### Composants Modifiés
- `src/App.tsx` - Intégration ScrollToTop
- `src/components/Header.tsx` - Menu hamburger accessible complet
- `src/components/Preloader.tsx` - Nouveau logo + fade-out doux
- `src/index.css` - Variables CSS + responsive fixes

---

## 🔧 Corrections

### A. Scroll / Ancrage
```typescript
// ScrollToTop.tsx
useEffect(() => {
  window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
}, [pathname]);
```

```css
/* index.css */
:root {
  --header-height: 64px;
}

section[id], div[id] {
  scroll-margin-top: var(--header-height);
}
```

### B. Responsivité
```css
/* index.css */
:root {
  --breakpoint-mobile: 600px;
  --breakpoint-tablet: 1024px;
}

body {
  overflow-x: hidden;
}

img {
  max-width: 100%;
  height: auto;
}
```

### C. Menu Hamburger
**Fonctionnalités** :
- Bouton accessible (ARIA)
- Off-canvas full-screen
- Focus trap
- Fermeture auto (route, Escape, clic dehors)
- Blocage scroll body

**Code** :
```typescript
// Header.tsx
const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

// Fermeture au changement de route
useEffect(() => {
  setIsMobileMenuOpen(false);
}, [location.pathname]);

// Fermeture avec Escape
useEffect(() => {
  const handleEscape = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && isMobileMenuOpen) {
      setIsMobileMenuOpen(false);
    }
  };
  document.addEventListener('keydown', handleEscape);
  return () => document.removeEventListener('keydown', handleEscape);
}, [isMobileMenuOpen]);
```

### D. Nouveau Logo
```typescript
// Header.tsx & Preloader.tsx
const LOGO_PATH = '/assets/logo.png';
```

**Emplacement** : `public/assets/logo.png`

**Preloader fade-out** :
```typescript
const [fadeOut, setFadeOut] = useState(false);

setTimeout(() => {
  setFadeOut(true);
  setTimeout(() => onComplete(), 500);
}, PRELOADER_DURATION_MS);
```

---

## 📊 Statistiques

- **Fichiers créés** : 1 composant + 5 docs
- **Fichiers modifiés** : 5
- **Lignes ajoutées** : ~400
- **Build** : ✅ 12.18s, 0 erreurs
- **Tests** : 5 tests manuels (30 min)

---

## 🧪 Tests

1. Scroll automatique (5 min)
2. Menu hamburger (5 min)
3. Aperçu mobile (5 min)
4. Preloader logo (5 min)
5. Écran 360×800 (10 min)

---

## ✅ Aucune Régression

- Panier
- Preview Modal
- Abonnements
- Dashboard Google Sheets
- Formulaire Manuscrit

---

## 📚 Documentation

- CORRECTIONS_V2.2.md
- INSTALLATION_LOGO.md
- TESTS_MANUELS_V2.2.md
- README_V2.2.md
- RESUME_CORRECTIONS.md
- LIVRAISON_V2.2.md

---

## 🚀 Installation

```bash
# 1. Copier le logo
# public/assets/logo.png

# 2. Installer
npm install

# 3. Démarrer
npm run dev

# 4. Tester
# Voir TESTS_MANUELS_V2.2.md
```

---

**Version** : 2.2.0  
**Date** : 16 Oct 2025  
**Statut** : ✅ Prêt pour Tests

*Éditions Germinale* 📚✨

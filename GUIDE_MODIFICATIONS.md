# 📝 Guide des Modifications - Éditions Germinale

Ce guide vous explique comment modifier facilement les différents éléments du site.

---

## 🎨 Modifier les Couleurs

### Fichier : `src/index.css`

```css
:root {
  /* Couleur de fond principale */
  --background: 0 0% 7%;  /* #121212 - Noir profond */
  
  /* Couleur des cartes et zones secondaires */
  --card: 0 0% 18%;  /* #2E2E2E - Gris anthracite */
  
  /* Couleur d'accent (boutons, liens) */
  --primary: 43 42% 57%;  /* #C9A95A - Or mat */
  
  /* Couleur du texte */
  --foreground: 0 0% 95%;  /* Texte clair */
}
```

**Pour changer une couleur** :
1. Convertissez votre couleur en format HSL
2. Remplacez les valeurs (teinte saturation luminosité)
3. Sauvegardez et rechargez la page

---

## 📞 Modifier les Coordonnées

### Fichier : `src/config/site.ts`

```typescript
export const siteConfig = {
  contact: {
    address: {
      street: "Agoè Fiovi",           // ← Modifier ici
      city: "Lomé",                    // ← Modifier ici
      postalBox: "BP : 20BP238 Lomé",  // ← Modifier ici
      country: "Togo",                 // ← Modifier ici
    },
    phone: {
      display: "(+228) 93 43 93 59",   // ← Affichage
      link: "+22893439359"             // ← Lien tel:
    },
    email: "edit.germinale@gmail.com", // ← Modifier ici
  }
};
```

---

## 🌐 Modifier les Réseaux Sociaux

### Fichier : `src/config/site.ts`

```typescript
social: {
  tiktok: "https://www.tiktok.com/@les.editions.germinale",
  facebook: "https://www.facebook.com/germinaledition",
  linkedin: "https://www.linkedin.com/company/les-editions-germinale1",
  instagram: "https://www.instagram.com/edit.germinale"
}
```

**Remplacez les URLs** par vos propres liens de réseaux sociaux.

---

## ⏱️ Modifier la Durée du Preloader

### Fichier : `src/components/Preloader.tsx`

```typescript
// Configuration: Changez la durée ici (en millisecondes)
const PRELOADER_DURATION_MS = 3000; // 3 secondes

// Exemples :
// 2 secondes → 2000
// 5 secondes → 5000
// Désactiver → 0
```

---

## 📚 Ajouter un Livre

### Fichier : `src/data/books.ts`

```typescript
export const books: Book[] = [
  // ... livres existants
  {
    id: '7',                          // ID unique
    title: 'Titre du Livre',          // Titre
    author: 'Nom de l\'Auteur',       // Auteur
    category: 'roman',                // Genre (voir liste ci-dessous)
    price: 8500,                      // Prix en FCFA
    cover: book7,                     // Image de couverture
    description: 'Description...',    // Description complète
    excerpt: 'Extrait...',            // Extrait gratuit
    pages: 324,                       // Nombre de pages
    collection: 'germinale',          // Collection (optionnel)
    content: [                        // Contenu du livre
      'Page 1...',
      'Page 2...',
    ],
  }
];
```

**Genres disponibles** :
- `'roman'`
- `'poésie'`
- `'essai'`
- `'nouvelle'`
- `'théâtre'`
- `'conte'`
- `'développement-personnel'`
- `'autobiographie'`
- `'autre'`

**Collections disponibles** :
- `'germinale'`
- `'vie-et-espoir'`
- `'jeunesse'`
- `'continuite'`
- `'sauveur'`
- `'reussite-osee'`
- `'masques-et-paroles'`
- `'voix-insoumises'`

---

## 📰 Ajouter une Actualité

### Fichier : `src/data/news.ts`

```typescript
export const newsArticles: NewsArticle[] = [
  // ... actualités existantes
  {
    id: '7',                          // ID unique
    title: 'Titre de l\'actualité',   // Titre
    category: 'nouveaute',            // Catégorie (voir ci-dessous)
    date: '2025-10-16',               // Date (format YYYY-MM-DD)
    excerpt: 'Résumé court...',       // Résumé
    content: 'Contenu complet...',    // Contenu complet
    image: '/placeholder.svg',        // Image
    author: 'Nom Auteur',             // Auteur (optionnel)
  }
];
```

**Catégories disponibles** :
- `'nouveaute'` - Nouvelles publications
- `'evenement'` - Salons, ateliers, rencontres
- `'distinction'` - Prix et reconnaissances
- `'blog'` - Articles et réflexions

---

## 🏷️ Modifier une Collection

### Fichier : `src/data/collections.ts`

```typescript
export const collections: Collection[] = [
  {
    id: 'germinale',                  // ID unique (slug)
    name: 'Germinale',                // Nom affiché
    description: 'Description...',    // Description
    image: '/placeholder.svg',        // Image
    bookCount: 24,                    // Nombre de livres
  },
  // ... autres collections
];
```

---

## 💰 Modifier les Packs Numériques

### Fichier : `src/pages/Bookstore.tsx`

Cherchez la section `digitalPacks` :

```typescript
const digitalPacks = [
  {
    id: 'pack-decouverte',
    name: 'Pack Découverte',
    description: '5 livres numériques de votre choix',
    price: 35000,              // Prix final en FCFA
    discount: 15,              // Pourcentage de réduction
    originalPrice: 42500,      // Prix original en FCFA
  },
  // ... autres packs
];
```

---

## 📝 Modifier les Textes de la Page d'Accueil

### Fichier : `src/pages/Home.tsx`

#### Hero Section
```typescript
<h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">
  Les Éditions Germinale
  <br />
  <span className="gradient-text">
    Un label de qualité et de professionnalisme  {/* ← Modifier ici */}
  </span>
</h1>
<p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
  Romans, poésie, essais, théâtre...  {/* ← Modifier ici */}
</p>
```

#### Section Abonnements
```typescript
<h2 className="font-playfair text-4xl font-bold mb-4">
  Découvrir nos abonnements  {/* ← Modifier ici */}
</h2>
<p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
  Accédez à l'intégralité...  {/* ← Modifier ici */}
</p>
```

---

## 🏢 Modifier la Page "Notre Maison"

### Fichier : `src/pages/About.tsx`

Chaque onglet contient du texte modifiable :

#### Qui sommes-nous
```typescript
<TabsContent value="qui-sommes-nous">
  <p className="text-lg leading-relaxed mb-4">
    Fondées en 2020...  {/* ← Modifier ici */}
  </p>
</TabsContent>
```

#### Mot du Directeur
```typescript
<TabsContent value="mot-directeur">
  <p className="text-lg leading-relaxed mb-4">
    C'est avec une immense fierté...  {/* ← Modifier ici */}
  </p>
  <p className="text-muted-foreground mt-6">
    [Nom du Directeur]  {/* ← Remplacer par le vrai nom */}
  </p>
</TabsContent>
```

---

## 📧 Modifier l'Email de Soumission de Manuscrit

### Fichier : `src/pages/SubmitManuscript.tsx`

L'email est défini dans la configuration du site (`src/config/site.ts`), mais vous pouvez aussi le modifier directement :

```typescript
const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  // Logique d'envoi vers edit.germinale@gmail.com
  toast.success('Manuscrit soumis avec succès !');
};
```

---

## 🖼️ Ajouter des Images

### 1. Placez vos images dans `src/assets/`

```
src/assets/
├── hero-bg.jpg
├── logo.png
├── book-1.jpg
├── book-2.jpg
└── nouvelle-image.jpg  ← Votre nouvelle image
```

### 2. Importez l'image dans votre composant

```typescript
import nouvelleImage from '@/assets/nouvelle-image.jpg';

// Utilisez-la
<img src={nouvelleImage} alt="Description" />
```

---

## 🎯 Modifier les Horaires d'Ouverture

### Fichier : `src/config/site.ts`

```typescript
hours: {
  weekdays: "Lundi - Vendredi : 9h - 18h",  // ← Modifier ici
  saturday: "Samedi : 10h - 16h",           // ← Modifier ici
  sunday: "Dimanche : Fermé"                // ← Modifier ici
}
```

---

## 🔗 Ajouter une Nouvelle Page

### 1. Créez le fichier de la page

`src/pages/NouvellePage.tsx` :

```typescript
export const NouvellePage = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="container">
        <h1 className="font-playfair text-5xl font-bold mb-4">
          Nouvelle Page
        </h1>
        <p>Contenu de votre nouvelle page...</p>
      </div>
    </div>
  );
};
```

### 2. Ajoutez la route dans `src/App.tsx`

```typescript
import { NouvellePage } from "./pages/NouvellePage";

// Dans le composant Routes :
<Route path="/nouvelle-page" element={<NouvellePage />} />
```

### 3. Ajoutez le lien dans le Header

`src/components/Header.tsx` :

```typescript
<Link to="/nouvelle-page" className="text-sm font-medium hover:text-primary">
  Nouvelle Page
</Link>
```

---

## 🎨 Modifier les Polices

### Fichier : `src/index.css`

```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');

/* Pour changer les polices, remplacez les URLs ci-dessus */
/* Puis modifiez les règles CSS : */

body {
  font-family: 'Inter', sans-serif;  /* ← Police du corps de texte */
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Playfair Display', serif;  /* ← Police des titres */
}
```

---

## 🔧 Conseils Généraux

### Après chaque modification :
1. **Sauvegardez le fichier** (Ctrl+S / Cmd+S)
2. **Le site se recharge automatiquement** (Hot Module Replacement)
3. **Vérifiez dans le navigateur** que tout fonctionne

### En cas d'erreur :
1. **Consultez la console** du navigateur (F12)
2. **Lisez le message d'erreur** (souvent très explicite)
3. **Vérifiez la syntaxe** (virgules, guillemets, accolades)

### Bonnes pratiques :
- **Commentez vos modifications** pour vous y retrouver
- **Testez sur mobile** après chaque changement important
- **Faites des sauvegardes** régulières du projet
- **Utilisez Git** pour versionner vos modifications

---

## 📞 Besoin d'Aide ?

Contactez : **edit.germinale@gmail.com**

---

**Bon développement ! 🚀**

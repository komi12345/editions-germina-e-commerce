# Structure du Site - Éditions Germinale

## 📋 Vue d'ensemble

Site React complet pour la maison d'édition **Éditions Germinale**, basée à Lomé, Togo.
Un label de qualité et de professionnalisme dédié à la littérature francophone et africaine.

---

## 🎨 Design System

### Palette de couleurs
- **Noir profond** : `#121212` → Fond principal
- **Gris anthracite** : `#2E2E2E` → Zones secondaires  
- **Or mat** : `#C9A95A` → Accents (boutons, liens, détails)

### Typographie
- **Titres** : Playfair Display (serif élégant)
- **Corps de texte** : Inter (sans-serif moderne)

---

## 📁 Structure des Pages

### 1. **Accueil** (`/`)
Ordre des sections :
1. **Hero Section** - Image symbolisant la connaissance et les livres
2. **Découvrir nos abonnements** - Section CTA
3. **Collections** - Aperçu des 4 premières collections
4. **Sélection du moment** - Livres phares mis en avant
5. **Notre maison** - Aperçu des valeurs

**Slogan** : "Les Éditions Germinale, un label de qualité et de professionnalisme !"

**Réseaux sociaux** (affichés dans le Hero) :
- TikTok : https://www.tiktok.com/@les.editions.germinale
- Facebook : https://www.facebook.com/germinaledition
- LinkedIn : https://www.linkedin.com/company/les-editions-germinale1
- Instagram : https://www.instagram.com/edit.germinale

---

### 2. **Collections** (`/collections`)
Présente les 8 collections thématiques :
1. **Germinale** - Collection phare, voix émergentes
2. **Vie et Espoir** - Récits inspirants et résilience
3. **Jeunesse** - Littérature jeunesse et young adult
4. **Continuité** - Liens entre passé et présent
5. **Sauveur** - Transformation et quête spirituelle
6. **Réussite Osée** - Développement personnel et success stories
7. **Masques et Paroles** - Théâtre contemporain et classique
8. **Voix Insoumises** - Littérature engagée

Chaque collection affiche :
- Nom et description
- Nombre d'ouvrages
- Lien vers le catalogue filtré

---

### 3. **Catalogue** (`/catalogue`)
Filtrage par genres :
- Roman
- Poésie
- Essai
- Théâtre
- Nouvelles
- Contes
- Développement personnel
- Autobiographie
- Autres

**Prix affichés en FCFA** (ex: 8 500 FCFA)

Fonctionnalités :
- Recherche par titre/auteur
- Filtrage par catégorie
- Ajout au panier
- Aperçu du livre

---

### 4. **Notre Maison** (`/about`)
4 sous-sections en onglets :

#### a) **Qui sommes-nous**
Histoire et mission des Éditions Germinale

#### b) **Mot du Directeur**
Message personnel du directeur

#### c) **Ligne éditoriale**
- Excellence littéraire
- Diversité des voix
- Ancrage africain
- Engagement social

#### d) **Événements**
- Salons du livre
- Rencontres avec les auteurs
- Ateliers d'écriture
- Prix littéraires

---

### 5. **Actualités** (`/news`)
4 catégories d'articles :
- **Nouveautés** - Nouvelles publications
- **Événements** - Salons, ateliers, rencontres
- **Distinctions** - Prix et reconnaissances
- **Blog** - Articles et réflexions

Chaque article affiche :
- Titre et image
- Catégorie et date
- Auteur (si applicable)
- Extrait et lien "Lire la suite"

---

### 6. **Librairie** (`/bookstore`)
Deux modes d'achat :

#### a) **Librairie Physique**
Coordonnées :
- **Adresse** : Agoè Fiovi, Lomé - BP : 20BP238 Lomé - Togo
- **Téléphone** : (+228) 93 43 93 59
- **Email** : edit.germinale@gmail.com
- **Horaires** : Lun-Ven 9h-18h, Sam 10h-16h

#### b) **E-Librairie**
3 packs numériques :
- **Pack Découverte** : 5 livres - 35 000 FCFA (-15%)
- **Pack Passion** : 10 livres + 2 offerts - 65 000 FCFA (-20%)
- **Pack Collection** : 20 livres + 5 offerts - 120 000 FCFA (-25%)

---

### 7. **Soumettre un manuscrit** (`/submit-manuscript`)
Formulaire complet avec :
- Informations auteur (nom, email, téléphone)
- Détails de l'œuvre (titre, genre, nombre de mots)
- Synopsis (1-2 pages)
- Note d'intention
- Upload du manuscrit (PDF/DOCX)

**Email de soumission** : edit.germinale@gmail.com

**Délai de réponse** : 4 à 6 semaines

---

### 8. **Abonnements** (`/subscribe`)
3 formules :
- **Mensuel** - Accès illimité au catalogue
- **Trimestriel** - Économies + avantages
- **Annuel** - Meilleur rapport qualité/prix

Avantages :
- Lecture illimitée
- Nouveautés en avant-première
- Pas de publicité
- Support multi-appareils

---

### 9. **Contact** (`/contact`)
Formulaire de contact + coordonnées complètes

**Coordonnées** :
- **Adresse** : Agoè Fiovi, Lomé - BP : 20BP238 Lomé - Togo
- **Téléphone** : (+228) 93 43 93 59
- **Email** : edit.germinale@gmail.com
- **Horaires** : Lun-Ven 9h-18h, Sam 10h-16h

**Réseaux sociaux** :
- TikTok, Facebook, LinkedIn, Instagram

---

## 🔧 Fonctionnalités Techniques

### Authentification
- Connexion / Inscription
- Gestion du profil utilisateur
- Déconnexion

### Panier
- Ajout/suppression de livres
- Persistance via localStorage
- Calcul du total en FCFA

### Abonnements
- Choix de la formule
- Gestion de l'abonnement actif
- Accès au catalogue complet

### Lecteur de livres
- Lecture d'extrait (gratuit)
- Lecture complète (après achat/abonnement)
- Protection anti-téléchargement
- Navigation entre les pages

### Dashboard Admin
- Connecté à Google Sheets
- Suivi des soumissions de manuscrits
- Gestion des livres
- Suivi des abonnés

---

## 📱 Responsive Design

Le site est entièrement responsive :
- **Mobile** : < 768px
- **Tablette** : 768px - 1024px
- **Desktop** : > 1024px

---

## ♿ Accessibilité

- Attributs ARIA sur les éléments interactifs
- Focus visible sur les éléments cliquables
- Sémantique HTML correcte
- Contraste de couleurs respecté

---

## 🎬 Preloader

Durée configurable : **3 secondes** par défaut
Variable : `PRELOADER_DURATION_MS` dans `src/components/Preloader.tsx`

---

## 📦 Structure des Composants

```
src/
├── components/
│   ├── ui/              # Composants UI réutilisables (shadcn)
│   ├── Header.tsx       # Navigation principale
│   ├── Footer.tsx       # Pied de page
│   ├── Preloader.tsx    # Écran de chargement
│   └── BookCard.tsx     # Carte de livre
├── pages/
│   ├── Home.tsx         # Page d'accueil
│   ├── Collections.tsx  # Page des collections
│   ├── Catalogue.tsx    # Catalogue de livres
│   ├── About.tsx        # Notre maison
│   ├── News.tsx         # Actualités
│   ├── Bookstore.tsx    # Librairie physique/numérique
│   ├── SubmitManuscript.tsx  # Soumission de manuscrit
│   ├── Subscribe.tsx    # Abonnements
│   ├── Contact.tsx      # Contact
│   ├── BookDetail.tsx   # Détail d'un livre
│   ├── Cart.tsx         # Panier
│   ├── Account.tsx      # Compte utilisateur
│   ├── Library.tsx      # Bibliothèque personnelle
│   └── Reader.tsx       # Lecteur de livres
├── data/
│   ├── books.ts         # Données des livres
│   ├── collections.ts   # Données des collections
│   └── news.ts          # Données des actualités
├── contexts/
│   ├── AuthContext.tsx  # Contexte d'authentification
│   └── CartContext.tsx  # Contexte du panier
└── App.tsx              # Composant principal
```

---

## 🚀 Commandes

```bash
# Installation des dépendances
npm install

# Lancement du serveur de développement
npm run dev

# Build de production
npm run build

# Prévisualisation du build
npm run preview

# Linting
npm run lint
```

---

## 📝 Notes Importantes

1. **Tous les textes sont modifiables** facilement dans les fichiers de composants
2. **Les prix sont en FCFA** (Franc CFA)
3. **Les coordonnées sont réelles** : Agoè Fiovi, Lomé, Togo
4. **Le code est bien commenté** en français
5. **Architecture modulaire** : chaque section = un composant distinct
6. **Aucune régression** du site original

---

## 🎯 Prochaines Étapes Possibles

- Intégration d'un système de paiement (Mobile Money, Carte bancaire)
- Connexion réelle à Google Sheets pour le dashboard admin
- Système de notation et avis sur les livres
- Recommandations personnalisées basées sur l'historique
- Application mobile (React Native)
- Mode sombre/clair (déjà préparé avec next-themes)

---

**Développé avec ❤️ pour les Éditions Germinale**

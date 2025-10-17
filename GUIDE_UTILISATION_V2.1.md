# 📖 Guide d'Utilisation - Version 2.1.0

## 🚀 Démarrage Rapide

```bash
npm install
npm run dev
```

Ouvrir : **http://localhost:5173**

---

## 🎯 Nouvelles Fonctionnalités - Comment les Utiliser

### 1. Explorer une Collection 🗂️

**Depuis la page d'accueil** :
1. Scrollez jusqu'à la section "Nos Collections"
2. Cliquez sur une collection
3. Sur la page Collections, cliquez sur "Découvrir la collection"

**Depuis la page Collections** :
1. Allez sur `/collections`
2. Cliquez sur "Découvrir la collection" sur n'importe quelle carte

**Sur la page de collection** :
- **Filtrer** : Utilisez le dropdown "Filtrer par auteur"
- **Trier** : Utilisez le dropdown "Trier par"
- **Aperçu** : Cliquez sur "Aperçu" sous un livre
- **Acheter** : Cliquez sur "Ajouter au panier" sur la carte du livre

---

### 2. Voir l'Aperçu d'un Livre 👁️

**Depuis la page de collection** :
1. Cliquez sur le bouton "Aperçu" sous un livre
2. Une modal s'ouvre avec les 2 premières pages
3. Le texte n'est pas sélectionnable (protection)
4. Cliquez sur "Acheter ce livre" ou "Voir les abonnements"
5. Fermez avec le bouton X ou en cliquant à l'extérieur

**Protection du contenu** :
- ❌ Impossible de sélectionner le texte
- ❌ Impossible de copier
- ❌ Clic droit désactivé
- ✅ Lecture uniquement

---

### 3. Commander des Livres Papier 📚

**Sur la page d'accueil** :
1. Scrollez jusqu'à "Librairie Papier"
2. Parcourez les livres disponibles
3. Vérifiez le stock (badge vert = en stock)
4. Cliquez sur "Commander"
5. Le livre est ajouté au panier
6. Un indicateur "Ajouté" apparaît pendant 2 secondes

**Informations affichées** :
- ✅ Couverture
- ✅ Titre et auteur
- ✅ Prix en FCFA
- ✅ Nombre de pages
- ✅ Stock disponible
- ✅ Badge "Nouveauté" si applicable

---

### 4. Découvrir la Maison d'Édition 🏛️

**Sur la page d'accueil** :
1. Scrollez jusqu'à "Notre Maison d'Édition"
2. 4 cartes sont affichées :

#### a) Notre Maison
- Présentation de la maison d'édition
- Cliquez sur "En savoir plus" → Page About complète

#### b) Mot du Directeur
- Citation inspirante du directeur
- Cliquez sur "Lire le message complet" → Page About

#### c) Ligne Éditoriale
- 3 points clés de notre vision
- Cliquez sur "Découvrir notre vision" → Page About

#### d) Événements
- 2 événements à venir
- Date, lieu, type d'événement
- Cliquez sur "Voir tous les événements" → Page Actualités (filtrée)

---

### 5. Soumettre un Manuscrit ✍️

**Sur la page d'accueil** :
1. Scrollez jusqu'à "Soumettre un manuscrit"
2. Remplissez le formulaire :
   - Nom complet *
   - Email *
   - Titre du manuscrit *
   - Genre * (dropdown)
   - Résumé * (max 3000 caractères)
3. Cliquez sur "Envoyer par email"
4. Votre client email s'ouvre avec le message pré-rempli
5. Envoyez le message
6. Le formulaire se réinitialise automatiquement

**Formats acceptés** :
- Document Word (.doc ou .docx)
- Format A4
- Interligne simple
- Police taille 12 (Times New Roman ou Arial)

**Alternative** :
- Cliquez sur "Formulaire complet" pour accéder à `/submit-manuscript`

---

## 🎨 Badges et Indicateurs

### Badges sur les Livres

**Nouveauté** (Badge bleu) :
- Livre récemment publié
- Affiché en haut à droite de la couverture

**À paraître** (Badge gris) :
- Livre en pré-commande
- Date de publication affichée

**En stock** (Badge vert) :
- Livre physique disponible
- Nombre d'exemplaires indiqué

**Épuisé** (Badge rouge) :
- Livre physique non disponible
- Bouton "Commander" désactivé

---

## 🛒 Panier et Commandes

### Ajouter au Panier

**Depuis plusieurs endroits** :
1. Page de collection → Bouton sur BookCard
2. Librairie papier (home) → Bouton "Commander"
3. Page de détail du livre → Bouton "Ajouter au panier"

**Indicateurs** :
- Toast de confirmation : "Livre ajouté au panier"
- Badge sur l'icône panier (header) : Nombre d'articles
- Indicateur "Ajouté" sur le bouton (2 secondes)

### Voir le Panier

1. Cliquez sur l'icône panier dans le header
2. Ou allez sur `/cart`
3. Modifiez les quantités
4. Supprimez des articles
5. Procédez au paiement

---

## 🔍 Filtres et Tri

### Sur la Page de Collection

**Filtrer par auteur** :
- Dropdown avec tous les auteurs de la collection
- Option "Tous les auteurs" pour réinitialiser

**Trier par** :
- Titre (A-Z)
- Auteur (A-Z)
- Prix croissant
- Prix décroissant
- Nouveautés (livres avec badge "Nouveauté" en premier)

**Résultats** :
- Affichage en grille responsive
- Message si aucun résultat

---

## 📱 Navigation Mobile

### Menu Burger (< 768px)

1. Cliquez sur l'icône menu (☰)
2. Menu déroulant avec toutes les pages
3. Cliquez sur une page pour naviguer
4. Le menu se ferme automatiquement

### Grilles Responsive

**Desktop** (> 1024px) :
- Collections : 3 colonnes
- Livres : 4 colonnes
- Contenus maison : 2x2

**Tablette** (768px - 1024px) :
- Collections : 2 colonnes
- Livres : 3 colonnes
- Contenus maison : 2 colonnes

**Mobile** (< 768px) :
- Tout en 1 colonne
- Cartes pleine largeur

---

## 🎯 Parcours Utilisateur Recommandés

### Parcours 1 : Découvrir une Collection
1. Page d'accueil
2. Section "Nos Collections"
3. Cliquer sur une collection
4. Page Collections
5. "Découvrir la collection"
6. Page CollectionDetail
7. Filtrer/Trier
8. "Aperçu" d'un livre
9. "Ajouter au panier"
10. Panier → Paiement

### Parcours 2 : Commander un Livre Papier
1. Page d'accueil
2. Section "Librairie Papier"
3. Vérifier le stock
4. "Commander"
5. Panier
6. Paiement

### Parcours 3 : Soumettre un Manuscrit
1. Page d'accueil
2. Section "Soumettre un manuscrit"
3. Remplir le formulaire
4. "Envoyer par email"
5. Client email s'ouvre
6. Envoyer le message

### Parcours 4 : En Savoir Plus sur la Maison
1. Page d'accueil
2. Section "Notre Maison d'Édition"
3. Lire les 4 cartes
4. Cliquer sur "En savoir plus"
5. Page About complète
6. Onglets : Qui sommes-nous, Mot du Directeur, Ligne éditoriale, Événements

---

## 🔧 Personnalisation

### Modifier les Événements

**Fichier** : `src/components/EventsPreview.tsx`

```typescript
const upcomingEvents = [
  {
    id: '1',
    title: 'Votre événement',
    date: 'Date',
    location: 'Lieu',
    type: 'Type',
  },
  // Ajoutez plus d'événements
];
```

### Modifier le Mot du Directeur

**Fichier** : `src/components/DirectorNote.tsx`

Modifiez le contenu de la `<blockquote>`.

### Ajouter des Livres Physiques

**Fichier** : `src/data/books.ts`

Ajoutez `stock: nombre` à vos livres :

```typescript
{
  id: '7',
  title: 'Nouveau Livre',
  // ... autres champs
  stock: 25, // Nombre d'exemplaires
  isNew: true, // Badge "Nouveauté"
}
```

---

## 🐛 Dépannage

### Le PreviewModal ne s'ouvre pas
- Vérifiez que le livre a du contenu (`content` array)
- Vérifiez la console pour les erreurs

### Les livres physiques ne s'affichent pas
- Vérifiez que les livres ont `stock > 0`
- Au moins 1 livre doit avoir du stock

### Le formulaire manuscrit ne fonctionne pas
- Vérifiez que tous les champs requis sont remplis
- Vérifiez que votre client email est configuré

### Les filtres ne fonctionnent pas
- Vérifiez que les livres ont le champ `collection`
- Vérifiez que l'ID de collection correspond

---

## 📞 Support

**Email** : edit.germinale@gmail.com  
**Téléphone** : (+228) 93 43 93 59

---

## 🎉 Bon Usage !

Toutes les fonctionnalités sont maintenant opérationnelles. Profitez de votre site amélioré ! 🚀

*Les Éditions Germinale - Un label de qualité et de professionnalisme !* 📚✨

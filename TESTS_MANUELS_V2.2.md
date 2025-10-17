# 🧪 Tests Manuels - Version 2.2.0

## 📋 Guide de Test Complet

**Durée estimée** : 20-30 minutes  
**Prérequis** : `npm run dev` lancé

---

## Test 1 : Scroll Automatique en Haut de Page ⬆️

### Objectif
Vérifier que chaque changement de route scroll automatiquement en haut de la page.

### Étapes

1. **Ouvrir le site**
   ```
   http://localhost:5173
   ```

2. **Scroller vers le bas de la page d'accueil**
   - Utiliser la molette ou le scroll tactile
   - Descendre jusqu'au footer

3. **Cliquer sur "Collections" dans le header**
   - Observer le comportement

4. **Vérifier**
   - ✅ La page Collections s'affiche **en haut**
   - ✅ Pas besoin de scroller manuellement
   - ✅ Transition douce (smooth scroll)

5. **Répéter pour chaque lien du menu**
   - Catalogue
   - Abonnements
   - Librairie
   - Actualités
   - Notre Maison
   - Contact

6. **Tester le bouton "Retour" du navigateur**
   - Cliquer sur "Retour"
   - Vérifier que la page précédente s'affiche en haut

### Résultat Attendu
✅ **SUCCÈS** : Toutes les pages s'affichent en haut automatiquement  
❌ **ÉCHEC** : Une page s'affiche au milieu ou en bas

---

## Test 2 : Menu Hamburger Mobile 🍔

### Objectif
Vérifier le fonctionnement complet du menu mobile accessible.

### Préparation
1. Ouvrir les DevTools (F12)
2. Activer le mode responsive (Ctrl+Shift+M)
3. Sélectionner "iPhone SE" ou définir 360x800

### Étapes

#### 2.1 : Ouverture du Menu

1. **Vérifier l'affichage initial**
   - ✅ Icône hamburger (☰) visible en haut à droite
   - ✅ Menu desktop caché
   - ✅ Logo visible et adapté

2. **Cliquer sur l'icône hamburger**
   - Observer l'animation

3. **Vérifier l'état ouvert**
   - ✅ Overlay sombre visible
   - ✅ Menu panel occupe l'écran
   - ✅ Icône change en X
   - ✅ Tous les liens visibles :
     - Accueil
     - Collections
     - Catalogue
     - Abonnements
     - Librairie
     - Actualités
     - Notre Maison
     - Contact
     - Connexion (ou Mon Compte si connecté)

#### 2.2 : Navigation depuis le Menu

4. **Cliquer sur "Collections"**
   - Observer le comportement

5. **Vérifier**
   - ✅ Menu se ferme automatiquement
   - ✅ Page Collections s'affiche
   - ✅ Scroll en haut de la page

#### 2.3 : Fermeture avec Escape

6. **Rouvrir le menu** (clic sur ☰)

7. **Appuyer sur la touche `Escape`**

8. **Vérifier**
   - ✅ Menu se ferme
   - ✅ Focus revient sur le bouton hamburger

#### 2.4 : Fermeture par Clic Extérieur

9. **Rouvrir le menu**

10. **Cliquer sur l'overlay sombre** (en dehors du menu)

11. **Vérifier**
    - ✅ Menu se ferme

#### 2.5 : Blocage du Scroll

12. **Rouvrir le menu**

13. **Tenter de scroller la page en arrière-plan**

14. **Vérifier**
    - ✅ Scroll bloqué (page ne bouge pas)
    - ✅ Seul le menu peut scroller si contenu long

#### 2.6 : Focus Trap

15. **Rouvrir le menu**

16. **Appuyer sur Tab plusieurs fois**

17. **Vérifier**
    - ✅ Focus reste dans le menu
    - ✅ Focus ne va pas sur les éléments en arrière-plan

### Résultat Attendu
✅ **SUCCÈS** : Toutes les fonctionnalités du menu fonctionnent  
❌ **ÉCHEC** : Une fonctionnalité ne fonctionne pas

---

## Test 3 : Aperçu Livre depuis Collection Mobile 📱

### Objectif
Vérifier que la fonctionnalité d'aperçu fonctionne correctement sur mobile.

### Préparation
Mode responsive : 360x800

### Étapes

1. **Naviguer vers Collections**
   - Cliquer sur "Collections" dans le menu mobile

2. **Choisir une collection**
   - Cliquer sur "Découvrir la collection" (ex: Germinale)

3. **Vérifier l'affichage de la page collection**
   - ✅ Livres affichés en 1 colonne
   - ✅ Filtres visibles et utilisables
   - ✅ Boutons "Aperçu" et "Ajouter au panier" visibles

4. **Cliquer sur "Aperçu" d'un livre**

5. **Vérifier la modal**
   - ✅ Modal s'ouvre en plein écran
   - ✅ Contenu lisible (2 premières pages)
   - ✅ Texte non sélectionnable
   - ✅ Boutons "Acheter" et "Abonnements" visibles
   - ✅ Bouton X pour fermer visible

6. **Fermer la modal**

7. **Cliquer sur "Ajouter au panier"**

8. **Vérifier**
   - ✅ Toast de confirmation apparaît
   - ✅ Badge panier s'incrémente (header)

9. **Naviguer vers le panier**
   - Cliquer sur l'icône panier

10. **Vérifier**
    - ✅ Livre ajouté visible dans le panier
    - ✅ Affichage responsive correct

### Résultat Attendu
✅ **SUCCÈS** : Toutes les fonctionnalités fonctionnent sur mobile  
❌ **ÉCHEC** : Une fonctionnalité ne fonctionne pas

---

## Test 4 : Preloader avec Nouveau Logo 🎨

### Objectif
Vérifier que le nouveau logo s'affiche dans le preloader avec transition douce.

### Préparation
**Important** : Le logo doit être copié dans `public/assets/logo.png`

### Étapes

1. **Vider le cache du navigateur**
   - Ctrl+Shift+Delete
   - Cocher "Images et fichiers en cache"
   - Cliquer sur "Effacer les données"

2. **Recharger la page** (F5)

3. **Observer le preloader**
   - Durée : 3 secondes

4. **Vérifier**
   - ✅ **Nouveau logo** des Éditions Germinale s'affiche
   - ✅ Logo centré
   - ✅ Animation pulse sur le logo
   - ✅ Barre de progression en dessous
   - ✅ Texte "Chargement..." visible

5. **Attendre la fin (3 secondes)**

6. **Observer la transition**
   - ✅ Fade-out doux (500ms)
   - ✅ Pas de saut brusque
   - ✅ Site s'affiche progressivement

7. **Vérifier le header**
   - ✅ **Nouveau logo** visible en haut à gauche
   - ✅ Logo cliquable (retour à l'accueil)

### Test Responsive du Logo

8. **Mode mobile (360x800)**
   - ✅ Logo preloader : 192px de largeur
   - ✅ Logo header : 32px de hauteur

9. **Mode tablette (768x1024)**
   - ✅ Logo preloader : 256px de largeur
   - ✅ Logo header : 40px de hauteur

10. **Mode desktop (1920x1080)**
    - ✅ Logo preloader : 288px de largeur
    - ✅ Logo header : 40px de hauteur

### Résultat Attendu
✅ **SUCCÈS** : Nouveau logo visible partout avec transitions douces  
❌ **ÉCHEC** : Ancien logo ou pas de logo

---

## Test 5 : Affichage sur Écran 360×800 📱

### Objectif
Vérifier que tout le site s'affiche correctement sur un petit écran mobile.

### Préparation
1. DevTools (F12)
2. Mode responsive
3. Définir : 360px × 800px

### Pages à Tester

#### 5.1 : Page d'Accueil

1. **Naviguer vers** : `http://localhost:5173`

2. **Vérifier**
   - ✅ Pas de scroll horizontal
   - ✅ Hero section visible et lisible
   - ✅ Boutons cliquables (taille suffisante)
   - ✅ Section Abonnements : Cartes empilées (1 colonne)
   - ✅ Section Collections : Cartes empilées (1 colonne)
   - ✅ Section Sélection : Livres empilés (1 colonne)
   - ✅ Section Librairie Papier : Cartes empilées (1 colonne)
   - ✅ Section Maison : Cartes empilées (1 colonne)
   - ✅ Formulaire Manuscrit : Champs empilés
   - ✅ Footer : Contenu empilé et lisible

#### 5.2 : Page Collections

3. **Naviguer vers** : Collections

4. **Vérifier**
   - ✅ Titre lisible
   - ✅ Cartes collections empilées (1 colonne)
   - ✅ Boutons "Découvrir" cliquables
   - ✅ Images adaptées

#### 5.3 : Page Collection Détail

5. **Cliquer sur** : "Découvrir la collection"

6. **Vérifier**
   - ✅ Breadcrumb visible
   - ✅ Filtres empilés verticalement
   - ✅ Livres empilés (1 colonne)
   - ✅ Boutons "Aperçu" et "Ajouter au panier" visibles

#### 5.4 : Page Catalogue

7. **Naviguer vers** : Catalogue

8. **Vérifier**
   - ✅ Filtres accessibles
   - ✅ Livres empilés (1 colonne)
   - ✅ Pagination visible

#### 5.5 : Page Librairie

9. **Naviguer vers** : Librairie

10. **Vérifier**
    - ✅ Onglets empilés ou scrollables
    - ✅ Contenu lisible
    - ✅ Packs numériques empilés (1 colonne)

#### 5.6 : Page Actualités

11. **Naviguer vers** : Actualités

12. **Vérifier**
    - ✅ Filtres catégories accessibles
    - ✅ Articles empilés (1 colonne)
    - ✅ Images adaptées

#### 5.7 : Page Notre Maison

13. **Naviguer vers** : Notre Maison

14. **Vérifier**
    - ✅ Onglets scrollables horizontalement
    - ✅ Contenu de chaque onglet lisible
    - ✅ Cartes empilées

#### 5.8 : Page Contact

15. **Naviguer vers** : Contact

16. **Vérifier**
    - ✅ Formulaire : Champs empilés
    - ✅ Labels lisibles
    - ✅ Bouton "Envoyer" cliquable
    - ✅ Coordonnées lisibles

### Résultat Attendu
✅ **SUCCÈS** : Toutes les pages s'affichent correctement  
❌ **ÉCHEC** : Une page a un problème d'affichage

---

## 📊 Tableau Récapitulatif

| Test | Objectif | Durée | Statut |
|------|----------|-------|--------|
| 1 | Scroll automatique | 5 min | ⬜ |
| 2 | Menu hamburger | 5 min | ⬜ |
| 3 | Aperçu mobile | 5 min | ⬜ |
| 4 | Preloader logo | 5 min | ⬜ |
| 5 | Écran 360×800 | 10 min | ⬜ |

**Total** : 30 minutes

---

## 🐛 Problèmes Courants

### Problème 1 : Logo ne s'affiche pas
**Solution** : Vérifier que `public/assets/logo.png` existe

### Problème 2 : Menu ne se ferme pas
**Solution** : Vider le cache et recharger

### Problème 3 : Scroll horizontal sur mobile
**Solution** : Vérifier `overflow-x: hidden` dans le CSS

### Problème 4 : Preloader ne disparaît pas
**Solution** : Vérifier la console pour les erreurs

---

## ✅ Validation Finale

Tous les tests doivent être **✅ SUCCÈS** avant de passer en production.

Si un test échoue :
1. Noter le problème
2. Vérifier la console (F12)
3. Contacter le support

---

## 📞 Support

**Email** : edit.germinale@gmail.com  
**Téléphone** : (+228) 93 43 93 59

---

**Version** : 2.2.0  
**Date** : 16 Octobre 2025

*Les Éditions Germinale - Un label de qualité et de professionnalisme !* 📚✨

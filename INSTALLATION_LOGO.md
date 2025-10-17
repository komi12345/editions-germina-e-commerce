# 📝 Installation du Nouveau Logo

## 🎯 Objectif

Remplacer le logo actuel par le nouveau logo des Éditions Germinale dans le Header et le Preloader.

---

## 📁 Emplacement du Logo

Le logo doit être placé dans :
```
public/assets/logo.png
```

---

## 🔧 Étapes d'Installation

### Méthode 1 : Copie Manuelle (Recommandée)

1. **Localiser le fichier logo fourni**
   - Le logo a été téléversé dans le chat
   - Nom du fichier : `logo.png` ou similaire

2. **Créer le dossier assets (si nécessaire)**
   ```bash
   mkdir public\assets
   ```

3. **Copier le logo**
   - Copier le fichier logo dans `public/assets/`
   - Renommer en `logo.png` si nécessaire

4. **Vérifier**
   - Le fichier doit être : `public/assets/logo.png`
   - Taille recommandée : 1024x1024px ou ratio similaire
   - Format : PNG avec fond transparent (recommandé)

---

### Méthode 2 : Via PowerShell

```powershell
# Créer le dossier
New-Item -ItemType Directory -Force -Path "public\assets"

# Copier le logo (remplacer SOURCE par le chemin du logo)
Copy-Item "SOURCE\logo.png" -Destination "public\assets\logo.png"
```

---

## ✅ Vérification

### 1. Vérifier que le fichier existe
```powershell
Test-Path "public\assets\logo.png"
```

**Résultat attendu** : `True`

### 2. Démarrer le serveur
```bash
npm run dev
```

### 3. Vérifier dans le navigateur

**URL du logo** :
```
http://localhost:5173/assets/logo.png
```

**Résultat attendu** : Le logo s'affiche

### 4. Vérifier dans l'application

**Header** :
- Ouvrir `http://localhost:5173`
- Le logo doit apparaître en haut à gauche

**Preloader** :
- Vider le cache (Ctrl+Shift+Delete)
- Recharger la page (F5)
- Le logo doit apparaître au centre pendant 3 secondes

---

## 🎨 Spécifications du Logo

### Format Recommandé
- **Type** : PNG
- **Fond** : Transparent
- **Taille** : 1024x1024px (ou ratio similaire)
- **Poids** : < 500 KB

### Dimensions d'Affichage

**Header** :
- Mobile : 32px de hauteur
- Desktop : 40px de hauteur
- Largeur : Auto (ratio préservé)

**Preloader** :
- Mobile : 192px de largeur
- Tablette : 256px de largeur
- Desktop : 288px de largeur
- Hauteur : Auto (ratio préservé)

---

## 🐛 Dépannage

### Le logo ne s'affiche pas

**Problème 1 : Fichier introuvable**
```
Solution : Vérifier que le fichier est bien dans public/assets/logo.png
```

**Problème 2 : Cache du navigateur**
```
Solution : Vider le cache (Ctrl+Shift+Delete) et recharger (F5)
```

**Problème 3 : Serveur non redémarré**
```
Solution : Arrêter (Ctrl+C) et relancer npm run dev
```

**Problème 4 : Chemin incorrect**
```
Solution : Le fichier DOIT être dans public/assets/logo.png
         Pas dans src/assets/
```

---

## 📝 Fichiers Modifiés

Les fichiers suivants utilisent le nouveau logo :

1. **src/components/Header.tsx**
   ```typescript
   const LOGO_PATH = '/assets/logo.png';
   ```

2. **src/components/Preloader.tsx**
   ```typescript
   const LOGO_PATH = '/assets/logo.png';
   ```

---

## 🔄 Mise à Jour du Logo

Pour changer le logo à l'avenir :

1. Remplacer `public/assets/logo.png` par le nouveau fichier
2. Garder le même nom : `logo.png`
3. Vider le cache du navigateur
4. Recharger la page

**Aucune modification de code nécessaire** ✅

---

## 📞 Support

Si le logo ne s'affiche toujours pas après ces étapes :

**Email** : edit.germinale@gmail.com  
**Téléphone** : (+228) 93 43 93 59

---

## ✅ Checklist

- [ ] Dossier `public/assets/` créé
- [ ] Logo copié dans `public/assets/logo.png`
- [ ] Fichier accessible à `http://localhost:5173/assets/logo.png`
- [ ] Logo visible dans le Header
- [ ] Logo visible dans le Preloader
- [ ] Cache navigateur vidé
- [ ] Tests effectués

---

**Version** : 2.2.0  
**Date** : 16 Octobre 2025

*Les Éditions Germinale - Un label de qualité et de professionnalisme !* 📚✨

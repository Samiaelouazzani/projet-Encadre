# Présentation 3D - Informatique Responsable

## 📋 Description

Présentation interactive 3D complète sur le thème **"Consommation et Production Responsable en Informatique"** - Objectif de Développement Durable n°12.

Cette présentation utilise Three.js pour créer un environnement 3D immersif avec des animations de particules, des formes géométriques animées et une navigation fluide entre 12 diapositives détaillées.

## 🎯 Contenu de la Présentation

### Diapositive 1 : Introduction
- Titre principal : Informatique Responsable
- Sous-titre : Consommation et Production Durable
- Objectif de Développement Durable n°12

### Diapositive 2 : L'Impact du Numérique
- 4% des émissions mondiales de GES
- 10% de l'électricité mondiale
- 53,6 Mt de déchets électroniques en 2019
- 70% de l'impact dû à la fabrication

### Diapositive 3 : Les Enjeux Environnementaux
- Épuisement des ressources (métaux rares, extraction minière)
- Pollution (déchets électroniques, eau, sols, CO2)
- Consommation énergétique (data centers, refroidissement, réseaux)

### Diapositive 4 : Cycle de Vie d'un Équipement
- Extraction (Impact très élevé)
- Fabrication (70% de l'empreinte)
- Transport (Impact moyen)
- Utilisation (20% de l'empreinte)
- Fin de vie (Impact variable)

### Diapositive 5 : Principes de l'Informatique Responsable
- Économie Circulaire (réutilisation, reconditionnement, recyclage)
- Efficacité Énergétique (optimisation, green hosting, virtualisation)
- Sobriété Numérique (limiter le superflu, allonger la durée de vie)
- Éco-conception (design minimaliste, accessibilité, performance)

### Diapositive 6 : Bonnes Pratiques - Matériel
- Achat Responsable (reconditionné, labels, réparabilité)
- Utilisation Optimale (extinction, économie d'énergie, maintenance)
- Fin de Vie (don, recyclage, effacement des données)

### Diapositive 7 : Bonnes Pratiques - Logiciels
- Développement (code optimisé, compression, lazy loading)
- Hébergement (serveurs verts, CDN, optimisation)
- Utilisation (fermer onglets, cache, désinstallation)

### Diapositive 8 : Bonnes Pratiques - Données
- Emails (suppression, désabonnement, liens de partage)
- Cloud & Stockage (supprimer doublons, archivage local)
- Streaming & Vidéo (réduire qualité, désactiver autoplay)

### Diapositive 9 : Informatique Responsable en Entreprise
- Stratégie (politique Green IT, objectifs, audit)
- Infrastructure (data centers éco-conçus, virtualisation)
- Équipements (parc optimisé, reconditionnement)
- Sensibilisation (formation, guides, challenges)

### Diapositive 10 : Normes et Certifications
- ISO 14001 (Management environnemental)
- ISO 50001 (Management de l'énergie)
- EPEAT, Energy Star, TCO Certified
- Blue Angel, GR491, B Corp

### Diapositive 11 : Objectifs et Actions Concrètes
- Court Terme (0-6 mois) : Audit, sensibilisation, bonnes pratiques
- Moyen Terme (6-18 mois) : Politique d'achat, hébergement vert
- Long Terme (18+ mois) : Certification, bilan carbone, innovation

### Diapositive 12 : Conclusion
- Message clé : L'informatique responsable est un enjeu majeur
- Impact collectif, innovation, bénéfices
- Ressources utiles (GreenIT.fr, INR, ADEME, The Shift Project)

## 🚀 Fonctionnalités

### Navigation
- **Boutons Suivant/Précédent** : Navigation entre les diapositives
- **Compteur de diapositives** : Affichage de la position actuelle (X/12)
- **Navigation au clavier** :
  - Flèche droite ou Espace : Diapositive suivante
  - Flèche gauche : Diapositive précédente
  - Touche F : Plein écran
  - Touche P : Pause/Reprendre rotation
- **Navigation tactile** : Swipe gauche/droite sur mobile

### Effets 3D
- **Particules animées** : 2000 particules colorées en mouvement
- **Formes géométriques** :
  - 5 sphères wireframe animées
  - 3 cubes wireframe animés
  - 1 torus wireframe animé
- **Rotation automatique** : Toutes les formes tournent en continu
- **Changement de couleurs** : Les couleurs changent selon la diapositive
- **Éclairage dynamique** : 3 lumières ponctuelles colorées

### Contrôles
- **Pause/Reprendre Rotation** : Arrêter ou reprendre l'animation 3D
- **Plein Écran** : Mode plein écran pour une meilleure immersion

### Design
- **Responsive** : S'adapte à tous les écrans (desktop, tablette, mobile)
- **Dégradés modernes** : Couleurs vertes et bleues pour le thème écologique
- **Typographie Google Fonts** : Poppins et Roboto
- **Animations fluides** : Transitions CSS et animations Three.js
- **Backdrop blur** : Effet de flou sur les panneaux de contenu
- **Scrollbar personnalisée** : Design cohérent avec le thème

## 🛠️ Technologies Utilisées

- **HTML5** : Structure de la page
- **CSS3** : Styles, animations, responsive design
- **JavaScript (ES6+)** : Logique de navigation et interactions
- **Three.js (r128)** : Rendu 3D et animations
- **Google Fonts** : Poppins et Roboto

## 📦 Installation et Utilisation

### Méthode 1 : Serveur HTTP Python
```bash
cd presentation
python3 -m http.server 8888
```
Puis ouvrir : http://localhost:8888/index.html

### Méthode 2 : Serveur HTTP Node.js
```bash
cd presentation
npx http-server -p 8888
```
Puis ouvrir : http://localhost:8888/index.html

### Méthode 3 : Ouvrir directement
Double-cliquer sur `index.html` (peut avoir des limitations avec Three.js selon le navigateur)

## 📁 Structure des Fichiers

```
presentation/
├── index.html      # Structure HTML et contenu des diapositives
├── styles.css      # Styles CSS et animations
├── script.js       # Logique JavaScript et Three.js
└── README.md       # Documentation (ce fichier)
```

## 🎨 Personnalisation

### Modifier les couleurs
Dans `styles.css`, rechercher les variables de couleurs :
- `#10b981` : Vert principal
- `#3b82f6` : Bleu principal
- `#fbbf24` : Jaune/Orange pour les alertes

### Ajouter des diapositives
1. Dans `index.html`, ajouter un nouveau bloc `<div class="slide-content" data-slide="X">`
2. Dans `script.js`, modifier `totalSlides` à la ligne 3
3. Ajouter une couleur dans le tableau `colors` de la fonction `updateSceneForSlide()`

### Modifier les animations 3D
Dans `script.js`, fonction `animate()` :
- Ajuster les vitesses de rotation (valeurs `+= 0.00X`)
- Modifier les mouvements (fonctions `Math.sin()` et `Math.cos()`)

## 🌐 Compatibilité Navigateurs

- ✅ Chrome/Chromium (recommandé)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Nécessite WebGL pour le rendu 3D

## 📱 Responsive Design

La présentation s'adapte automatiquement :
- **Desktop** : Grille multi-colonnes, grands textes
- **Tablette** : Grille adaptée, textes moyens
- **Mobile** : Colonne unique, textes réduits, navigation tactile

## 🎓 Utilisation Pédagogique

Cette présentation est idéale pour :
- Cours d'informatique responsable
- Sensibilisation au développement durable
- Formations Green IT
- Conférences sur l'impact environnemental du numérique
- Ateliers d'éco-conception

## 📚 Ressources Complémentaires

- **GreenIT.fr** : Communauté des acteurs du numérique responsable
- **Institut du Numérique Responsable (INR)** : Formations et certifications
- **ADEME** : Guide pratique écoresponsable
- **The Shift Project** : Rapports sur l'impact environnemental du numérique

## 📄 Licence

Cette présentation est fournie à des fins éducatives et peut être librement utilisée et modifiée.

## 👨‍💻 Auteur

Créé avec ❤️ pour promouvoir l'informatique responsable et le développement durable.

---

**Note** : Pour une expérience optimale, utilisez un navigateur moderne avec support WebGL et une connexion internet pour charger Three.js et Google Fonts.

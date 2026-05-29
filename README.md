# Les Madeleines de Mireille — Site Vitrine

> Site web one-page pour une marque de madeleines artisanales premium basée à Nice, Côte d'Azur.

---

## 🎯 Objectif du projet

Créer une vitrine digitale élégante et émotionnelle pour la marque **Les Madeleines de Mireille** — une pâtissière artisanale niçoise. Le site doit incarner la chaleur provençale, l'élégance de la Riviera et l'authenticité d'un savoir-faire transmis de génération en génération.

---

## ✅ Fonctionnalités implémentées

### Structure & navigation
- **Navigation fixe transparente** → devient opaque cream au scroll, avec logo script animé
- **Menu mobile hamburger** avec overlay navy plein écran, fermeture au clic sur lien
- **Smooth scroll** entre toutes les sections (CSS natif + JS polyfill Safari)
- **Single HTML file** entièrement responsive mobile-first

### Section 1 — Héro
- Image poster vintage plein viewport (`images/hero-poster.jpg`)
- **Effet parallax** léger sur l'image de fond au scroll
- Titre en script `Great Vibes`, sous-titre en italic serif
- **CTA doré** avec hover effect
- Flèche de scroll animée en bas de page
- Animations d'entrée séquentielles (fadeUp, 4 éléments)

### Section 2 — L'Histoire de Mireille
- **Layout 2 colonnes** : médaillon logo (gauche) + texte histoire (droite)
- **Médaillon avec halo doré rotatif** et hover zoom/rotation
- Texte narratif en Cormorant Garamond, italic terracotta sur mots-clés
- Citation encadrée avec bordure dorée
- Signature manuscrite en `Great Vibes`

### Section 3 — Nos Saveurs
- **Grille 2×3** de 6 cartes saveurs
- **Hover lift effect** : translateY(-8px) + shadow + barre dorée animée en haut de carte
- Badge de certification (AOC, IGP…) pour chaque saveur
- Emojis illustratifs, nom serif, description italique

### Section 4 — Nos Engagements
- **Fond navy** avec dégradés turquoise/or subtils en arrière-plan
- **4 cartes sourcing** en grille horizontale
- Hover effect doré sur les cartes
- Citation italique en signature

### Section 5 — Où Nous Trouver
- **2 cartes** côte à côte : marchés / commandes
- Barre accent gauche dégradé or→terracotta
- Lien Google Maps pour Cours Saleya
- Lien mailto pour les commandes

### Section 6 — Footer
- Logo médaillon centré avec hover rotatif
- Liens de navigation footer
- Lien Instagram avec icône SVG inline
- Copyright, mentions légales discrètes

### Accessibilité & SEO
- `lang="fr"`, `meta description`, `meta keywords`
- `aria-label` sur tous les éléments interactifs et images
- `role="list"` / `role="listitem"` sur les grilles
- `aria-labelledby` sur chaque section
- `aria-expanded` dynamique sur le bouton hamburger
- Hiérarchie des titres `h1 → h2 → h3` respectée
- `loading="lazy"` sur les images non-hero

### Performance & animations
- **Reveal on scroll** via `IntersectionObserver` (sans bibliothèque)
- Délais de révélation séquentiels (4 niveaux)
- **Aucun framework JS**, aucune dépendance externe sauf Google Fonts
- Fonts : Cormorant Garamond, Great Vibes, Lato (3 familles)

---

## 📂 Structure des fichiers

```
index.html              ← Site complet (single file)
images/
  ├── hero-poster.jpg   ← Affiche vintage Mireille (poster illustration)
  └── medallion-logo.png ← Médaillon portrait avec madeleines (logo)
README.md
```

---

## 🎨 Palette de couleurs

| Rôle | Nom | Hex |
|------|-----|-----|
| Primary | Terracotta stone | `#C4956A` |
| Secondary | Turquoise méditerranéen | `#4AADBC` |
| Accent | Or antique | `#C9A84C` |
| Dark | Navy profond | `#1B3A6B` |
| Background | Crème ivoire | `#FAF6EF` |
| Text | Charbon | `#2C2C2C` |

---

## 🖋️ Typographie

| Usage | Police | Style |
|-------|--------|-------|
| Titres & corps serif | Cormorant Garamond | Regular 400, Light 300 |
| Corps & UI | Lato | Regular 400, Light 300 |
| Script émotionnel | Great Vibes | Regular (signatures, hero) |

---

## 📱 Breakpoints responsive

| Breakpoint | Comportement |
|-----------|-------------|
| `> 1024px` | Layout desktop complet, 3 colonnes saveurs, 4 colonnes engagements |
| `≤ 1024px` | Histoire en 1 colonne centrée, engagements 2×2 |
| `≤ 768px` | Menu mobile hamburger, saveurs 2×3→2×2 |
| `≤ 480px` | Saveurs 1 colonne, hero title plus petit |

---

## 🔗 Liens fonctionnels

| Type | Adresse |
|------|---------|
| Email contact | `contact@madeleinesmireille.fr` |
| Instagram | `@madeleinesmireille` |
| Google Maps | Cours Saleya, Vieux-Nice |

---

## 🚧 Fonctionnalités non implémentées (suggestions)

- [ ] Formulaire de commande en ligne
- [ ] Boutique e-commerce (commande + paiement)
- [ ] Page de confirmation de commande
- [ ] Galerie photo des marchés et de l'atelier
- [ ] Newsletter / liste d'emails
- [ ] Page "Coffrets Cadeaux" dédiée
- [ ] Blog / Recettes avec les madeleines

---

## 💡 Prochaines étapes recommandées

1. **Ajouter un formulaire de contact** léger (Formspree ou Netlify Forms)
2. **Photographier les madeleines** pour enrichir la section saveurs avec de vraies photos
3. **Ajouter une bannière saisonnière** (fêtes, Noël, Saint-Valentin)
4. **Intégrer un widget Instagram** pour afficher le feed live
5. **Optimiser les images** : convertir en WebP pour de meilleures performances
6. **Déployer** via l'onglet Publish du projet

---

*Site réalisé avec HTML5, CSS3 et JavaScript vanilla. Aucun framework. Construit avec amour et beurre noisette 🧈*

# 🚗 Site Web Dépannage & Carrosserie Montpellier

Site web professionnel pour un service de dépannage et carrosserie automobile à Montpellier. Design moderne avec effet "liquid glass", animations fluides et optimisé pour le SEO.

## ✨ Fonctionnalités

- **Design Moderne** : Palette de couleurs sombres avec nuances de bleu
- **Effet Liquid Glass** : Header avec effet de verre liquide animé
- **Animations Stylées** : Transitions fluides et animations sur scroll
- **Responsive** : Compatible mobile, tablette et desktop
- **SEO Optimisé** : Balises meta, structure sémantique, alt texts
- **Formulaire de Contact** : Validation en temps réel et message de confirmation
- **Google Maps** : Intégration de la carte pour localiser l'atelier
- **Performance** : Images optimisées, lazy loading, code moderne

## 📁 Structure du Projet

```
Site-Web-Depannage/
│
├── index.html          # Structure HTML5 du site
├── styles.css          # Styles CSS3 avec animations
├── script.js           # JavaScript pour l'interactivité
├── images/             # Dossier pour les images
│   ├── depanneuse.jpg  # Image de dépanneuse (à ajouter)
│   └── atelier.jpg     # Image d'atelier (à ajouter)
└── README.md           # Documentation
```

## 🚀 Installation et Utilisation

### Prérequis

- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Un éditeur de code (VS Code recommandé)
- Optionnel : Un serveur web local (Live Server, XAMPP, etc.)

### Installation

1. **Cloner ou télécharger le projet**
   ```bash
   git clone [url-du-repo]
   ```

2. **Ajouter les images**
   
   Placez vos images dans le dossier `images/` :
   - `depanneuse.jpg` : Image d'une dépanneuse (ratio recommandé : 16:9)
   - `atelier.jpg` : Image de l'atelier (ratio recommandé : 4:3)
   
   **Recommandations pour les images :**
   - Format : JPEG ou WebP pour les photos
   - Résolution : Maximum 1920px de largeur
   - Poids : Compressées (< 500 KB par image)
   - Outils de compression : [TinyPNG](https://tinypng.com/), [Squoosh](https://squoosh.app/)

3. **Ouvrir le site**
   
   Option A : Double-cliquer sur `index.html`
   
   Option B : Utiliser Live Server (VS Code)
   - Installer l'extension "Live Server"
   - Clic droit sur `index.html` → "Open with Live Server"

## 🎨 Personnalisation

### Couleurs

Les couleurs sont définies dans les variables CSS au début de `styles.css` :

```css
:root {
    --color-dark-bg: #0a0e27;
    --color-blue-primary: #1e3a8a;
    --color-blue-accent: #2563eb;
    /* ... autres couleurs */
}
```

### Contenu

#### Modifier les textes

Éditez le fichier `index.html` pour changer :
- Les titres et sous-titres
- Les descriptions des services
- Les informations de contact

#### Modifier les coordonnées

Dans `index.html`, section contact :
```html
<p>115 Rue de la Font de la Banquière<br>34000 Montpellier, France</p>
```

#### Google Maps

L'URL de la carte est dans `index.html`. Pour personnaliser :
1. Allez sur [Google Maps](https://maps.google.com)
2. Recherchez votre adresse
3. Cliquez sur "Partager" → "Intégrer une carte"
4. Copiez le code et remplacez l'URL dans l'iframe

### Animations

Pour modifier les animations, éditez `styles.css` :
- Durée : Changez les valeurs dans `animation: fadeInUp 1s...`
- Délais : Modifiez `animation-delay`
- Effet : Créez de nouvelles `@keyframes`

## 📧 Configuration du Formulaire

Le formulaire utilise actuellement une simulation. Pour l'intégrer à un service d'envoi :

### Option 1 : EmailJS (Gratuit)

1. Créez un compte sur [EmailJS](https://www.emailjs.com/)
2. Configurez un service email
3. Dans `script.js`, remplacez la fonction `simulateFormSubmission()` :

```javascript
function simulateFormSubmission() {
    return emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    });
}
```

### Option 2 : Backend personnalisé

Dans `script.js`, décommentez et adaptez le code fetch() :

```javascript
fetch('/api/contact', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
    },
    body: JSON.stringify({ /* données */ })
})
```

### Option 3 : Service tiers (Formspree, Netlify Forms, etc.)

Modifiez l'attribut `action` du formulaire dans `index.html`.

## 🔍 SEO

### Mots-clés ciblés
- Dépannage Montpellier
- Carrosserie Montpellier
- Dépanneuse Montpellier
- Réparation automobile Montpellier

### Optimisations incluses
- ✅ Balises meta title et description
- ✅ Structure HTML5 sémantique
- ✅ Hiérarchie des titres (H1, H2, H3)
- ✅ Attributs alt sur toutes les images
- ✅ Schema.org (à ajouter pour améliorer)
- ✅ Sitemap XML (à générer)
- ✅ Robots.txt (à créer)

### Amélioration SEO supplémentaire

Créez un fichier `robots.txt` à la racine :
```
User-agent: *
Allow: /
Sitemap: https://votredomaine.com/sitemap.xml
```

## 📱 Responsive

Le site est optimisé pour :
- 📱 Mobile : < 640px
- 📱 Tablette : 640px - 968px
- 💻 Desktop : > 968px

## ⚡ Performance

### Optimisations appliquées
- Lazy loading des images
- CSS minifié (en production)
- JavaScript moderne (ES6+)
- Animations GPU-accelerated
- Debounce sur les événements scroll

### Pour la production

1. **Minifier le CSS et JavaScript**
   - Utilisez un outil comme [CSS Minifier](https://cssminifier.com/)
   - Ou un bundler comme Webpack/Vite

2. **Optimiser les images**
   - Convertir en WebP
   - Utiliser srcset pour responsive images
   - Compresser avec TinyPNG

3. **Ajouter un CDN**
   - Cloudflare, Netlify, Vercel

## 🌐 Hébergement

### Options recommandées

1. **Netlify** (Gratuit)
   - Drag & drop des fichiers
   - HTTPS automatique
   - Formulaires intégrés

2. **Vercel** (Gratuit)
   - Déploiement Git
   - Performance optimale

3. **GitHub Pages** (Gratuit)
   - Hébergement depuis un repo Git

4. **Hébergement traditionnel**
   - OVH, O2Switch, Hostinger
   - Transférer via FTP

## 🛠️ Technologies Utilisées

- **HTML5** : Structure sémantique moderne
- **CSS3** : Animations, Grid, Flexbox, Variables CSS
- **JavaScript (ES6+)** : Vanilla JS, modules modernes
- **Google Fonts** : Poppins
- **Google Maps** : API d'intégration de carte

## ✅ Checklist avant mise en ligne

- [ ] Ajouter les images (depanneuse.jpg, atelier.jpg)
- [ ] Modifier les coordonnées (adresse, téléphone, email)
- [ ] Configurer le formulaire de contact
- [ ] Tester sur mobile et desktop
- [ ] Vérifier les liens de navigation
- [ ] Configurer Google Analytics (optionnel)
- [ ] Créer favicon.ico
- [ ] Tester la vitesse (Google PageSpeed Insights)
- [ ] Valider le HTML (W3C Validator)
- [ ] Vérifier le SEO (Google Search Console)

## 📞 Support

Pour toute question ou assistance :
- 📧 Email : contact@depannage-montpellier.fr
- 📍 Adresse : 115 Rue de la Font de la Banquière, 34000 Montpellier

## 📄 Licence

© 2025 Dépannage & Carrosserie Montpellier. Tous droits réservés.

---

**Développé avec ❤️ et du code moderne**

Site optimisé pour les performances, l'accessibilité et le référencement naturel.



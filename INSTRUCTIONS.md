# 📋 Instructions de Configuration Rapide

Ce document vous guide pas à pas pour mettre en ligne votre site web.

## 🎯 Étape 1 : Préparation des Images

### Images obligatoires
1. **depanneuse.jpg** 
   - Téléchargez ou prenez une photo de votre dépanneuse
   - Compressez-la sur [TinyPNG](https://tinypng.com/)
   - Placez-la dans le dossier `images/`

2. **atelier.jpg**
   - Photo de votre atelier de carrosserie
   - Compressez-la
   - Placez-la dans le dossier `images/`

### Images optionnelles (pour PWA)
3. **icon-192.png** et **icon-512.png**
   - Créez un logo carré pour votre entreprise
   - Exportez en 192x192px et 512x512px
   - Placez-les dans `images/`

## 🎯 Étape 2 : Personnalisation du Contenu

### A. Informations de contact

Ouvrez `index.html` et modifiez :

**Ligne ~162** : Adresse
```html
<p>VOTRE ADRESSE<br>VOTRE CODE POSTAL VOTRE VILLE</p>
```

**Ligne ~171** : Téléphone
```html
<p>VOTRE NUMÉRO DE TÉLÉPHONE</p>
```

**Ligne ~181** : Email
```html
<p>VOTRE@EMAIL.com</p>
```

### B. Google Maps

1. Allez sur [Google Maps](https://www.google.com/maps)
2. Recherchez votre adresse : "115 Rue de la Font de la Banquière, 34000 Montpellier"
3. Cliquez sur "Partager" → "Intégrer une carte"
4. Copiez le code
5. Dans `index.html` **ligne ~191**, remplacez l'URL dans l'iframe

### C. Titre et descriptions

**Ligne 12** : Titre du site
```html
<title>VOTRE ENTREPRISE - Description</title>
```

**Ligne 5** : Meta description
```html
<meta name="description" content="VOTRE DESCRIPTION">
```

## 🎯 Étape 3 : Configuration du Formulaire

### Option simple : EmailJS (gratuit, recommandé)

1. Créez un compte sur [EmailJS.com](https://www.emailjs.com/)
2. Créez un service email (Gmail, Outlook, etc.)
3. Créez un template d'email
4. Notez votre Service ID et Template ID
5. Ajoutez avant `</body>` dans `index.html` :

```html
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
<script>
    emailjs.init('VOTRE_PUBLIC_KEY');
</script>
```

6. Dans `script.js`, ligne ~85, modifiez :

```javascript
function simulateFormSubmission() {
    return emailjs.send('VOTRE_SERVICE_ID', 'VOTRE_TEMPLATE_ID', {
        from_name: document.getElementById('name').value,
        from_email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        message: document.getElementById('message').value
    });
}
```

### Alternative : Formspree (encore plus simple)

1. Allez sur [Formspree.io](https://formspree.io/)
2. Créez un formulaire
3. Copiez l'URL du formulaire
4. Dans `index.html`, ligne ~112, ajoutez :

```html
<form id="contactForm" action="VOTRE_URL_FORMSPREE" method="POST">
```

## 🎯 Étape 4 : Test Local

1. **Double-cliquez sur `index.html`** OU
2. **Utilisez Live Server dans VS Code** :
   - Installez l'extension "Live Server"
   - Clic droit sur `index.html` → "Open with Live Server"

### Checklist de test
- [ ] Le site s'affiche correctement
- [ ] Les images apparaissent
- [ ] Les animations fonctionnent
- [ ] Le menu mobile fonctionne (testez sur petit écran)
- [ ] Le formulaire affiche des erreurs si champs vides
- [ ] La carte Google Maps s'affiche
- [ ] Les liens de navigation fonctionnent

## 🎯 Étape 5 : Optimisation SEO

### A. Fichier sitemap.xml
Ouvrez `sitemap.xml` et remplacez toutes les occurrences de :
```
https://www.votredomaine.com/
```
par votre vraie URL.

### B. Fichier robots.txt
Ouvrez `robots.txt` et remplacez :
```
Sitemap: https://www.votredomaine.com/sitemap.xml
```

### C. Balises Open Graph
Dans `index.html`, lignes 9-11, ajoutez votre URL :
```html
<meta property="og:url" content="https://votredomaine.com">
<meta property="og:image" content="https://votredomaine.com/images/depanneuse.jpg">
```

## 🎯 Étape 6 : Mise en ligne

### Option A : Netlify (Recommandé - Gratuit)

1. Allez sur [Netlify.com](https://www.netlify.com/)
2. Créez un compte
3. Drag & drop tout votre dossier dans Netlify
4. Configurez un nom de domaine personnalisé
5. ✅ Votre site est en ligne avec HTTPS !

### Option B : GitHub Pages (Gratuit)

1. Créez un compte [GitHub](https://github.com/)
2. Créez un nouveau repository
3. Uploadez tous vos fichiers
4. Allez dans Settings → Pages
5. Activez GitHub Pages
6. ✅ Site accessible sur `votreusername.github.io/nom-repo`

### Option C : Hébergement traditionnel (OVH, O2Switch, etc.)

1. Achetez un nom de domaine et un hébergement
2. Téléchargez FileZilla (client FTP)
3. Connectez-vous avec vos identifiants FTP
4. Uploadez tous les fichiers dans le dossier `public_html` ou `www`
5. ✅ Site accessible sur votre domaine

## 🎯 Étape 7 : Après la mise en ligne

### A. Google Search Console
1. Allez sur [Google Search Console](https://search.google.com/search-console)
2. Ajoutez votre propriété (votre site)
3. Vérifiez la propriété
4. Soumettez votre sitemap : `https://votredomaine.com/sitemap.xml`

### B. Google Analytics (optionnel)
1. Créez un compte [Google Analytics](https://analytics.google.com/)
2. Créez une propriété
3. Copiez le code de suivi
4. Ajoutez-le dans `index.html` avant `</head>`

### C. Google My Business
1. Créez/revendiquez votre fiche Google Business
2. Ajoutez toutes vos informations
3. Liez votre site web
4. Demandez des avis clients

## 🎯 Maintenance

### Mises à jour régulières
- [ ] Vérifiez les liens (tous les mois)
- [ ] Mettez à jour les photos (tous les 6 mois)
- [ ] Ajoutez du contenu (articles, actualités)
- [ ] Vérifiez les performances sur [PageSpeed Insights](https://pagespeed.web.dev/)

### Backups
- Sauvegardez votre site tous les mois
- Gardez une copie locale
- Utilisez le versioning Git

## 📞 Besoin d'aide ?

Si vous rencontrez des difficultés :
1. Vérifiez la console du navigateur (F12)
2. Consultez le fichier README.md
3. Recherchez l'erreur sur Google
4. Contactez un développeur web local

## 🎉 Félicitations !

Votre site est maintenant en ligne et optimisé pour le référencement !

N'oubliez pas :
- ✅ Partagez votre site sur les réseaux sociaux
- ✅ Ajoutez le lien dans vos signatures d'email
- ✅ Imprimez-le sur vos cartes de visite
- ✅ Demandez des avis à vos clients satisfaits

---

**Bonne chance avec votre nouveau site web ! 🚀**





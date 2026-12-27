# Guide — Protéger tes droits, diffuser gratuitement aux élèves et publier sur Google Play

*(Document pratique — ne remplace pas un conseil juridique personnalisé.)*

---

## 1. Protéger tes droits dès maintenant (avant diffusion large)

### Déjà intégré dans la v5
- **Fichier `LICENSE`** : licence propriétaire « Tous droits réservés » (interdiction de copier, modifier, redistribuer ou revendre).
- **En-têtes copyright** dans `index.html`, `css/styles.css`, `js/data.js`, `js/animations.js`, `js/app.js`, `sw.js` et `<metadata>` copyright dans chaque schéma SVG.
- **Écran « Mentions légales & Confidentialité »** dans l'application (conforme RGPD et aux exigences du Google Play Store car aucune donnée personnelle n'est envoyée sur un serveur).

### Démarches recommandées hors code
1. **Preuve d'antériorité (horodatage)** :
   - Crée une archive `.zip` complète du dossier `svt-terminale-pwa-v5`.
   - Dépose-la en ligne via une **enveloppe e-Soleau sur le site de l'INPI** (~15 €, valable 5 ans renouvelables).
   - Si tu vises une exploitation commerciale à plus grande échelle, un dépôt à l'**APP (Agence pour la Protection des Programmes)** est la référence logicielle en France.
2. **Nom commercial & icône avant passage sur le Play Store** :
   - Choisis un nom de marque original (vérifie sur le Play Store et la base marques de l'INPI qu'il est libre) et dépose la marque à l'INPI si tu souhaites l'exclusivité commerciale.
   - **Point important sur le logo actuel** : ton icône affiche *« ACADÉMIE DE LYON »*. C'est parfait pour un usage gratuit avec tes élèves, mais **retire la mention « Académie de Lyon »** avant toute publication publique/commerciale sur le Google Play Store afin d'éviter toute confusion avec un service officiel de l'Éducation nationale.
   - **Point de vigilance statut** : développe et maintiens l'application sur ton temps personnel et ton matériel personnel ; en cas de monétisation future, vérifie les règles de cumul d'activité / création d'œuvre de l'esprit auprès de ton administration.

---

## 2. Diffuser gratuitement aux élèves en gardant le code PRIVÉ

> **Évite GitHub Pages sur compte gratuit** : cela impose de mettre ton dépôt en **Public**, permettant à n'importe qui de cloner tout ton code et tes cours.

### Méthode gratuite et privée (Cloudflare Pages ou Netlify)
1. Crée un dépôt **GitHub PRIVÉ** contenant les fichiers de `svt-terminale-pwa-v5`.
2. Connecte ce dépôt privé à **Cloudflare Pages** (https://pages.cloudflare.com) ou **Netlify** (https://www.netlify.com) — tous deux gratuits.
   - Build command : *(laisser vide)*
   - Publish directory : `.` (racine)
3. Tu obtiens une adresse HTTPS sécurisée (`https://ton-appli.pages.dev`).
4. Partage le lien ou un QR code à tes élèves : ils peuvent l'installer en 1 clic sur Android et iPhone !

---

## 3. Passer sur le Google Play Store (étape suivante)

Cette v5 est déjà architecturée pour être transformée en **vraie application Android (`.aab`)** sans réécrire le code :

1. **Installer Node.js (LTS)** sur ton ordinateur (https://nodejs.org) et **Android Studio**.
2. **Emballer la v5 avec Capacitor** :
   ```bash
   npm init -y
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap init "SVT Pocket" "fr.joriscaccamo.svtpocket" --web-dir="."
   npx cap add android
   npx cap open android
   ```
3. *(Optionnel pour protéger le web gratuit)* : ajouter `vite` + `javascript-obfuscator` pour minifier et obfusquer le JavaScript avant déploiement web.
4. **Créer un compte Google Play Console** (frais uniques : 25 $), renseigner la politique de confidentialité (aucune donnée collectée), puis téléverser le fichier `.aab` signé généré par Android Studio.

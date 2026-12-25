# Armel Swith — Portfolio (HTML / CSS / JS)

Portfolio personnel de **Armel Swith**, développeur web & mobile et **vibe coder** à Abidjan : site **100 % statique**, sans dépendance externe, sans cookie et prêt à être hébergé gratuitement (Netlify, Cloudflare Pages, Vercel, GitHub Pages ou Apache).

## 1. Ouvrir le portfolio sur ton ordinateur

Double-clique sur `index.html`. Pour le tester comme en ligne (polices, liens, formulaire) :

```powershell
npx serve .
```

Puis ouvre l'adresse affichée (par exemple `http://localhost:3000`). Un simple `python -m http.server 8765` fonctionne aussi.

## 2. Structure du dossier

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page principale : en-tête, hero (portrait + statut vibe coder), 2 dossiers flottants en verre (« Mes projets » / « Mes réalisations ») qui affichent les 5 projets au clic, compétences, contact, signature « Le mot d'Armel » (photo du bas), pied de page |
| `styles.css` | Tout le design (variables en haut dans `:root`, dossiers en verre dépoli, responsive, animations, impression du CV) |
| `script.js` | Menu mobile, lien de navigation actif, apparition au défilement, ouverture/fermeture des dossiers et ancres projets, flottement au défilement, formulaire de contact |
| `cv.html` | Version imprimable du CV (source du PDF) |
| `mentions-legales.html` | Mentions légales (éditeur, hébergement, propriété intellectuelle, données) |
| `assets/cv/Armel-Swith-CV.pdf` | CV téléchargeable (1 page A4, avec photo) |
| `assets/fonts/` | Polices auto-hébergées : Plus Jakarta Sans, Inter, JetBrains Mono (`.woff2` + `fonts.css`) |
| `assets/img/armel-swith.jpg` | Portrait studio : arrière-plan du hero (en haut) et photo du CV (sert aussi à l'image Open Graph) |
| `assets/img/armel-swith-vibe.jpg` | Photo « maillot vert » avec citation : arrière-plan de la section Signature (en bas), avec fondu transparent vers le bas |
| `assets/img/projet-*.jpg` | Captures de présentation des 5 projets (Garba Choco, LEO VITRIE, ARMELcode, DIDI B, Benelux Note), aussi utilisées en arrière-plan derrière le verre des dossiers |
| `assets/img/og-armel-swith.jpg` | Image de partage Open Graph / Twitter (1200 × 630) |
| `robots.txt` | Autorise l'indexation par les moteurs de recherche |
| `_headers` | En-têtes de sécurité et cache pour Netlify / Cloudflare Pages |
| `vercel.json` | Mêmes en-têtes pour Vercel |
| `.htaccess` | Mêmes en-têtes + redirection HTTPS pour Apache |

## 3. Ce qui est déjà renseigné

- **Email** : `armelswith@gmail.com` (hero, contact, pied de page, formulaire `mailto:`, CV, mentions légales)
- **Téléphone / WhatsApp** : `+225 05 55 32 45 25` (section contact, hero, pied de page, CV, mentions légales, JSON-LD)
- **GitHub** : `https://github.com/armelswith`
- **Localisation** : Abidjan, Côte d'Ivoire · à distance
- **Positionnement** : développeur web & mobile, **vibe coder** (IA générative et vibe coding mis en avant dans le hero, les compétences, le CV, les métadonnées et le JSON-LD)
- **Photos** : les deux photos sont sur le portfolio — le portrait studio `armel-swith.jpg` en arrière-plan du hero **en haut** (et en tête du CV), et la photo `armel-swith-vibe.jpg` (maillot vert, téléphone et citation) en arrière-plan de la section « Le mot d'Armel » **en bas**, juste avant le pied de page, avec un fondu transparent vers le bas (desktop, tablette et mobile)
- **Projets** : 5 projets rangés dans **2 dossiers flottants en verre** — un appui sur « Mes projets » ou « Mes réalisations » ouvre le dossier et affiche ses projets (un seul dossier ouvert à la fois, bouton « Fermer », ancres `#projet-*` du pied de page qui ouvrent automatiquement le bon dossier) :
  - **Dossier « Mes projets » (3 projets)** :
    - **Garba Choco** — application web de commandes, espace admin et paiement Stripe : `https://fresh-garbadeschoco.base44.app/`
    - **LEO VITRIE** — site vitrine pour un artisan vitrier : `https://leovitrie-io.netlify.app/`
    - **ARMELcode** — jeu de frappe spatial pour apprendre à taper sans regarder son clavier (4 langues, modes Apprentissage adaptatif et Arcade, clavier physique ou tactile, 1 fichier autonome jouable hors-ligne) : `https://armelcode.netlify.app/` — code source : `https://github.com/armelswith/ARMELcode`
  - **Dossier « Mes réalisations » (2 réalisations)** :
    - **DIDI B** — site de fans non officiel (rap ivoire, trap & afrobeat) : `https://didi-b-fan.base44.app/`
    - **Benelux Note** — librairie indépendante en ligne à Abidjan : `https://benelux-book.base44.app/`

## 4. À personnaliser (rapidement)

### a. Compétences

La liste des technologies a été construite à partir des projets et de ton positionnement (front-end, back-end, mobile, vibe coding). Ajuste les badges dans la section `#competences` de `index.html` (et dans `cv.html` si besoin) pour retirer celles que tu n'utilises pas ou en ajouter d'autres. Pense à mettre à jour `knowsAbout` dans le JSON-LD en haut de `index.html`.

### b. CV

Le PDF `assets/cv/Armel-Swith-CV.pdf` a été généré depuis `cv.html`. Pour le modifier :

1. Édite `cv.html` (contenu factuel uniquement : pas de diplôme ni d'expérience inventés).
2. Régénère le PDF avec Chrome :

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="D:\Temp\opencode\cv.pdf" --user-data-dir="D:\Temp\opencode\chrome-cv-prof" "http://127.0.0.1:8765/cv.html"
Copy-Item "D:\Temp\opencode\cv.pdf" "portfolio\assets\cv\Armel-Swith-CV.pdf" -Force
```

> Si OneDrive verrouille le fichier de destination, copie-le à la place avec l'Explorateur Windows ou `node -e "require('fs').copyFileSync('D:/Temp/opencode/cv.pdf','portfolio/assets/cv/Armel-Swith-CV.pdf')"`.
> Si tu ajoutes une expérience ou une formation, insère une nouvelle section `.cv__section` dans `cv.html` et vérifie que le PDF tient toujours sur **1 page**.

### c. Photo de profil et image de partage

- **Portrait du haut (hero + CV)** : remplace `assets/img/armel-swith.jpg` (format paysage/carré, ~770 px de large). Le fondu du hero est géré par `.hero__portrait` dans `styles.css` ; le CV l'affiche via `.cv__photo` dans `cv.html`.
- **Photo du bas (section Signature)** : remplace `assets/img/armel-swith-vibe.jpg` (format portrait vertical, ~1026 px de large). Le cadrage, le fondu à gauche et le fondu transparent vers le bas sont gérés par `.closing__photo` et `.closing__photo img` dans `styles.css` (propriété `mask-image`). La section se trouve dans `index.html` juste après `#contact` (`section.closing#signature`) ; son texte est `.closing__content`.
- **Image Open Graph** : si tu changes la photo, le nom ou les projets, régénère `assets/img/og-armel-swith.jpg` (1200 × 630) pour qu'elle reste cohérente.

## 5. Mettre le portfolio en ligne

### En ligne : Netlify (site principal) + GitHub Pages (miroir)

Le portfolio est publié sur **Netlify** :

- **Site** : https://armelswith.netlify.app/
- **Projet Netlify** : `armelswith` (ID `2c87fcf7-b008-4a30-aee8-f389a98deed6`)
- **En-têtes** : `_headers` (CSP, HSTS, cache) appliqués automatiquement par Netlify

Une copie miroir est publiée sur **GitHub Pages** :

- **Site** : https://armelswith.github.io/
- **Dépôt** : https://github.com/armelswith/armelswith.github.io (branche `main`, dossier racine)

Pour mettre à jour le site : modifier les fichiers de `portfolio/`, pousser sur la branche `main` du dépôt (GitHub Pages se met à jour en une minute environ), puis redéployer sur Netlify (glisser-déposer le dossier `portfolio` dans le tableau de bord Netlify, ou commande `netlify deploy --prod --dir portfolio`).

### Autres solutions (si besoin)

- **Cloudflare Pages** : https://pages.cloudflare.com (glisser-déposer le dossier ou le ZIP).
- **Vercel** : https://vercel.com (les en-têtes de `vercel.json` sont pris en compte).
- **Apache** (OVH, Ionos, cPanel…) : envoyer le contenu du dossier à la racine via FTP ; `.htaccess` s'occupe de la sécurité, du cache et de la redirection HTTPS.

### Déjà configuré pour la mise en ligne

- URL absolues de partage dans `index.html` : `og:url`, `og:image`, `twitter:image`, `link rel="canonical"`, données structurées JSON-LD (adresse principale : `https://armelswith.netlify.app/`) ;
- `sitemap.xml` créé et référencé dans `robots.txt` ;
- section **Hébergement** de `mentions-legales.html` complétée (Netlify + miroir GitHub Pages).

Si tu changes de domaine plus tard (par exemple `armelswith.io`), remplace `https://armelswith.netlify.app/` par la nouvelle adresse dans `index.html`, `robots.txt`, `sitemap.xml` et `mentions-legales.html`.

## 6. Formulaire de contact

Le formulaire ne dépend d'aucun serveur :

- validation côté navigateur (nom 2–80 caractères, email valide, message 10–2000 caractères) avec messages d'erreur accessibles ;
- champ leurre invisible (`#site_web`) pour limiter les robots ;
- à l'envoi, il ouvre la messagerie du visiteur avec un email **déjà rédigé** vers `armelswith@gmail.com` (objet `[Portfolio] <type de projet> — <nom>`) ;
- un encart de confirmation propose aussi **« Ouvrir dans ma messagerie »** et **« Copier le message »** (avec repli si le presse-papiers n'est pas disponible) ;
- le script gère aussi des boutons de préremplissage (`data-prefill-subject` / `data-prefill-message`), réutilisables si tu veux ajouter plus tard un bouton « Demander une démo » sur un projet.

Aucune donnée n'est stockée ni envoyée à un serveur tiers : tout reste dans le navigateur du visiteur.

## 7. Sécurité & accessibilité

- **CSP stricte** : `default-src 'self'` ; aucun script ni style inline, aucune ressource externe.
- **Polices locales** : aucun appel à Google Fonts (RGPD-friendly et plus rapide).
- **En-têtes de sécurité** : CSP, HSTS, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CORP` dans `_headers`, `vercel.json` et `.htaccess`.
- **Liens externes** en `rel="noopener noreferrer"`.
- **Accessibilité** : lien d'évitement, focus visible, `aria-*` sur les menus, les dossiers (`aria-expanded`, `aria-controls`, `role="region"`) et le formulaire, contrastes vérifiés (bleu `#2563EB` pour les boutons/liens sur fond clair, ambre `#B45309` pour le texte sur clair), respect de `prefers-reduced-motion` (les animations de flottement, d'apparition et d'ouverture des dossiers sont désactivées), animations d'apparition ajoutées uniquement si JS est actif (le contenu reste visible sans JavaScript ; l'ouverture des dossiers et les ancres `#projet-*` nécessitent JavaScript).
- **Responsive** : testé de 320 px à 1440 px et plus ; sur mobile, les deux dossiers s'empilent en pleine largeur et leur flottement est renforcé pour rester bien visible ; la maquette Garba Choco s'adapte à la largeur disponible de la carte grâce aux *container queries*, et les maquettes mobiles DIDI B / Benelux Note utilisent un cadre de téléphone en CSS qui se réduit sur petits écrans.

## 8. Design system

Variables centralisées en haut de `styles.css` (`:root`) :

- **Bleu nuit** `#0F172A` — titres, fonds sombres, pied de page ;
- **Ardoise** `#1E293B` — cartes sombres, textes secondaires foncés ;
- **Bleu électrique** `#3B82F6` — accents, icônes, points, dégradés (déclinaison `#2563EB` pour les boutons et liens sur fond clair) ;
- **Ambre** `#F59E0B` — accents chauds, badges, soulignements (déclinaison `#B45309` pour le texte sur fond clair) ;
- **Fond clair** `#F8FAFC` ;
- **Typographie** : Plus Jakarta Sans (titres, poids 700/800), Inter (texte et interfaces), JetBrains Mono (code, badges et étiquettes techniques) ; toutes les tailles utilisent `clamp()` pour s'adapter du mobile (320 px) au grand écran ;
- **Grille** : espacements sur une base de 8 px (`--space-1` à `--space-14`), conteneur `1180px`, coins arrondis `8 / 12 / 16 / 24 / 32 px` ;
- **Dossiers flottants en verre** : les deux dossiers « Mes projets » et « Mes réalisations » flottent en continu (`folderFloat`, décalés l'un par rapport à l'autre) et sont construits comme de vrais dossiers : onglet coloré, dos, poche avant en verre dépoli (`backdrop-filter: blur` + dégradés irisés et reflet diagonal) et images des projets en arrière-plan, floutées derrière un voile de givre (`folderImgFloat` pour un léger flottement interne). Au clic, le dossier passe en état ouvert (légère rotation 3D, halo coloré, chevron retourné) et le panneau de ses projets apparaît avec une animation en cascade (`panelOpen`, `panelItemIn`).
- **Projets flottants** : chaque carte de projet lévite doucement au-dessus de son ombre (animations `cardFloat` et `groundFloat`, décalées d'une carte à l'autre), et les éléments internes (téléphone, navigateur, cartes d'info) flottent à leur propre rythme. Le tout est désactivé avec `prefers-reduced-motion`.
- **Flottement au défilement** : les images (portrait du hero, photo de la section Signature) et les cartes d'information (dossiers, projets, compétences, liens de contact, formulaire) sont marquées `data-float` avec une amplitude `data-float-amp`. `script.js` calcule leur position par rapport au centre de l'écran et fait varier la propriété CSS `--float-y` (utilisée par `translate`) avec un léger lissage : les éléments flottent doucement à contre-sens du défilement, que l'on descende ou que l'on remonte. Les photos combinent ce flottement avec un balancement (`photoFloat`). Sur mobile (≤ 760 px), le mouvement est renforcé (facteur 0,85, amplitude des photos 14–16 px, durée raccourcie) pour être bien visible ; il est totalement désactivé si `prefers-reduced-motion` est actif (sur téléphone : « Réduire les animations » dans les réglages d'accessibilité).

## 9. Crédits

- Polices **Plus Jakarta Sans**, **Inter** et **JetBrains Mono** : distribuées sous licence SIL Open Font License 1.1, auto-hébergées dans `assets/fonts/`.
- Captures des projets **Garba Choco** (`https://fresh-garbadeschoco.base44.app/`), **LEO VITRIE** (`https://leovitrie-io.netlify.app/`), **ARMELcode** (`https://armelcode.netlify.app/`), **DIDI B** (`https://didi-b-fan.base44.app/`) et **Benelux Note** (`https://benelux-book.base44.app/`) : réalisées sur les sites en ligne et utilisées à titre de présentation des projets.
- **DIDI B** est un site de fans non officiel, sans affiliation avec l'artiste ni avec ses labels.

# Portfolio — SAÉ Développement Web (Le Dé Rouge)

## Auto-évaluation des apprentissages critiques

| Apprentissage critique | Mon niveau | Ma preuve |
| :--- | :--- | :--- |
| **AC14.01** · Exploiter de manière autonome un environnement de développement efficace et productif | Acquis | Organisation rigoureuse de l'arborescence du projet (`medias/img`, `medias/icones`, `style.css`, `script.js`), utilisation des variables CSS (`:root`) issues des tokens Figma et suivi régulier de l'avancement via Git et `NOTES.md`. |
| **AC14.02** · Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace | Acquis | Intégration des 7 pages du site (`index.html`, `jeux.html`, `lanterne.html`, `archipel.html`, `la-ludotheque.html`, `contact.html`, `mentions-legales.html`, `404.html`) avec un balisage HTML5 sémantique (`<header>`, `<main>`, `<section>`, `<article>`, `<dialog>`, `popover`), des propriétés logiques CSS et des attributs d'accessibilité (`alt`, `aria-describedby`, sous-titres `.vtt`). |
| **AC14.03** · Générer des pages Web ou vues à partir de données structurées incluant des interactions simples | En cours d'acquisition | Mise en place de la galerie photo interactive (lightbox via `<dialog>`) dans `script.js` permettant d'agrandir les images grâce aux attributs `data-full-img`, de récupérer dynamiquement la légende `<figcaption>` et de naviguer au clic ou au clavier, ainsi que l'ajout d'un script de masquage automatique du bandeau selon la date. |
| **AC14.04** · Mettre en ligne une application Web en utilisant une solution d’hébergement standard | Acquis | Déploiement du site sur Netlify et configuration d'un sous-domaine personnalisé (`le-de-rouge-1.heloisemichel.fr`) via la zone DNS d'Infomaniak (création d'un enregistrement `CNAME`, vérification de propriété par enregistrement `TXT` et activation du certificat HTTPS). |

---

## Trace réflexive

En fin de semaine, sur la page de fiche jeu (`lanterne.html`) et dans `script.js`, j’ai dû implémenter la demande client permettant d’agrandir les photos de la fiche au clic tout en conservant leur légende et une navigation clavier complète.

J’ai choisi d’utiliser la balise HTML native `<dialog>` associée à des attributs personnalisés `data-full-img` plutôt qu’une superposition codée uniquement en CSS, afin de bénéficier nativement du fond assombri (`::backdrop`) et du blocage du focus. Pour relier la photo agrandie à sa légende sans dupliquer le texte dans le HTML, j’ai utilisé JavaScript pour remonter dans le DOM (`closest("figure")`) et extraire le contenu du `<figcaption>`, tout en ajoutant les événements clavier (`ArrowLeft`, `ArrowRight`, `Enter`) et le retour du focus sur la miniature à la fermeture. Avec le recul, je structurerais dès le départ mes noms de classes et mes attributs `data-*` avant d'écrire le JavaScript, ce qui m'éviterait de devoir réaligner les sélecteurs HTML ensuite.

**Composante essentielle illustrée :** Produire des pages Web statiques et fluides utilisant un balisage sémantique efficace et intégrant des interactions accessibles.

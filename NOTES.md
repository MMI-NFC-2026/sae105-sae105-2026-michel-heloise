# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

Certaines modifications ont été complexes, notamment la mise en place et la gestion de la grille, l’utilisation de l’auto layout qui déplace tous les éléments, ainsi que celle des espaces.

## Le HTML

J’ai eu un peu de mal à débuter la page, ne sachant pas trop par où commencer ni quelles balises choisir, mais une fois la structure de départ bien posée, la suite est venue toute seule. La principale difficulté a parfois été de savoir quand utiliser <article> plutôt que <section> pour découper certains blocs de contenu. J’ai aussi intégré des balises natives comme popover pour le menu mobile et <dialog> pour la galerie photo, tout en vérifiant régulièrement la validité de mon code (comme des balises mal fermées).

## Le CSS

J’ai eu beaucoup plus de mal avec le CSS qu’avec le HTML : comprendre comment bien cibler et sélectionner les bons éléments a été compliqué, tout comme la mise en place de notions plus techniques comme le carrousel. Il a aussi été difficile de devoir décliner et assembler la mise en page sur toutes les pages du site tout en gardant une cohérence globale. 

## Le défi de ma charte

Le principal défi de ma charte graphique a été de reproduire le fond quadrillé ainsi que le dégradé de couleurs sur les titres. Au départ, je ne savais pas comment coder ces effets visuels, mais avec l’aide de l’IA, j’ai compris assez vite comment les mettre en forme directement en CSS (avec linear-gradient et background-clip: text), tout en gardant un rendu lisible et cohérent avec l’univers de la ludothèque.

## L’accessibilité

J’ai veillé à rendre le site accessible en rédigeant des descriptions claires et précises dans l’attribut alt pour toutes les photos informatives, tout en laissant un alt="" vide sur les icônes et logos décoratifs pour ne pas surcharger la lecture. J’ai également relié chaque <label> à son champ dans les formulaires (avec autocomplete et aria-describedby pour les textes d’aide) et prévu des sous-titres (.vtt) pour la vidéo de présentation.


## Le poids des pages


J’ai bien pensé à exporter mes images au bon format léger (.webp) et à utiliser le chargement différé (loading="lazy") pour éviter de ralentir l’affichage. En revanche, je n’ai pas réussi à convertir et intégrer mes polices au format .woff2, ce qui m’a obligé à utiliser un format de fichier plus lourd qui alourdit davantage le poids global des pages.

## Le JavaScript

Comme je débute en JavaScript, j’ai travaillé sur le fonctionnement du carrousel (et de la galerie photo dans la balise <dialog>) pour permettre d’ouvrir les images en grand, d’afficher leur légende automatiquement et de naviguer avec les boutons précédent, suivant et fermer. J’ai aussi intégré la gestion du clavier (flèches gauche et droite, touches Entrée et Espace) ainsi que le retour du focus sur l’image cliquée à la fermeture,

## L’IA

L’IA m’a aidé dans quasiment tous les domaines du projet : aussi bien sur la maquette Figma, lorsque je bloquais sur le déplacement ou l’agencement de certains éléments, que dans le code pour repérer des erreurs, corriger des bugs ou me donner des pistes concrètes sur la démarche à suivre. J’ai toutefois veillé à adapter ses propositions pour rester fidèle aux notions vues en cours.

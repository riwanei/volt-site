# VOLT · Studio web indépendant

Site vitrine du studio VOLT. Le visiteur peut explorer dix maquettes, suivre les étapes d’une création et estimer son budget.

[Tester Nacre dans la galerie VOLT](https://volt-studio-fr.vercel.app/?maquette=nacre#projets)

## À essayer

- Sur l’accueil, observer le logo et l’orage en boucle sans interruption de la navigation.
- Dans « Maquettes », filtrer les projets par niveau et ouvrir les démonstrations interactives.
- Dans « Méthode », parcourir les étapes de création d’une maquette.
- Dans « Tarifs », choisir le nombre d’options puis vérifier le récapitulatif sur douze mois avant de préparer un message. L’envoi reste manuel.

Les exemples de la galerie sont des concepts de démonstration, sans affiliation aux marques représentées.

## Technique

HTML, CSS, JavaScript natif, Canvas et SVG. Les images WebP et polices WOFF sont partagées entre les démonstrations pour éviter les téléchargements en double. Les licences des polices sont dans `assets`. Aucun accès au tableau de bord, aux données clients ou au système de paiement.

Servir ce dossier avec `python -m http.server 8000`, puis ouvrir [localhost](http://localhost:8000/). Pour Vercel, utiliser `vitrine` comme répertoire racine et le préréglage statique sans compilation.

## Boutons et liens VOLT

Utiliser des libellés sans flèche décorative, y compris au survol, dans les simulateurs et dans les nouveaux modèles exportés. Garder les contrôles utiles de navigation.

# VOLT · Studio web indépendant

Site vitrine du studio VOLT. Le visiteur peut explorer dix maquettes, suivre les étapes d’une création et comparer les trois offres.

[Tester Autonome dans la galerie VOLT](https://volt-studio-fr.vercel.app/?maquette=autonome#projets)

## À essayer

- Sur l’accueil, passer ou rejouer l’introduction et observer l’orage animé.
- Dans « Maquettes », filtrer les projets par niveau et ouvrir les démonstrations interactives.
- Dans « Méthode », parcourir les étapes de création d’une maquette.
- Dans « Offres », choisir une formule puis préparer un message. L’envoi reste manuel.

Les exemples de la galerie sont des concepts de démonstration, sans affiliation aux marques représentées.

## Technique

HTML, CSS, JavaScript natif, Canvas et SVG. Les images WebP et polices WOFF sont partagées entre les démonstrations pour éviter les téléchargements en double. Les licences des polices sont dans `assets`. Aucun accès au tableau de bord, aux données clients ou au système de paiement.

Servir ce dossier avec `python -m http.server 8000`, puis ouvrir [localhost](http://localhost:8000/). Pour Vercel, utiliser `vitrine` comme répertoire racine et le préréglage statique sans compilation.

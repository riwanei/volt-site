# Auto-École Autonome · Étude de refonte VOLT

Projet personnel de design et de développement front-end. Cette démonstration indépendante reprend des informations publiques de [l’auto-école](https://autoecoleautonome.com/) consultées le 21 décembre 2026. Elle ne permet ni inscription ni paiement.

## Parcours à tester

1. Sélectionner Belleville et vérifier les lieux des cours de code.
2. Choisir « Code déjà obtenu » puis la boîte automatique.
3. Ajouter deux heures au forfait de 900 €. Le budget estimé passe à 1 010 €.
4. Cocher les pièces disponibles puis imprimer la fiche.

Le lien « Le projet » explique les choix de conception. La présentation est également accessible par `#proposition`.

## Architecture

HTML sémantique, CSS responsive, JavaScript natif. Le changement d’agence, la comparaison des six forfaits, les échéances et la préparation du dossier sont gérés dans le navigateur. Aucun serveur applicatif, stockage persistant, suivi publicitaire ou compte requis.

Ouvrir `index.html` depuis ce dossier ou exécuter `python -m http.server 8000` puis consulter [localhost](http://localhost:8000/). Sur Vercel, utiliser ce dossier comme racine du projet statique, sans étape de compilation.

## Ressources

Les polices DM Sans et Lora sont accompagnées de leurs licences dans `assets/`. L’image d’illustration a été générée par IA et ne représente pas l’équipe de l’école. Les tarifs sont indicatifs. L’échéancier de conduite accompagnée manuelle reste à confirmer par l’école.

# Partage de Facture 💸

Une petite application Web (HTML/CSS/JS) pour partager une addition au restaurant en mode "glassmorphism".

**Description**
- Calculateur simple pour diviser une addition entre personnes et couples.
- Mode "Couples & Solos" : un couple compte pour 2 parts, une personne seule pour 1 part.
- Pourboire saisi en montant fixe (non calculé automatiquement).

**Fonctionnalités**
- Design sombre avec effet glass (backdrop-filter).
- Mode de partage « Couples & Solos » et mode « Personnes ».
- Affichage clair : total, prix par couple (si pertinent) et prix par personne.
- Bouton pour copier le résumé dans le presse-papier.

**Usage / Installation**
1. Ouvrez le dossier du projet.
2. Ouvrez [index.html](index.html) dans votre navigateur (double-clic ou glisser-déposer).

Aucune dépendance extérieure n'est requise — c'est une app statique en HTML/CSS/JS.

**Utilisation**
- `Montant Total` : saisissez le montant de l'addition.
- `Pourboire` : saisissez le montant fixe du pourboire (si applicable).
- `Comment partager ?` : choisissez le mode
	- **Couples & Solos** : indiquez le nombre de `Couples` (chaque couple = 2 parts) et le nombre de `Personnes Seules` (1 part chacune).
	- **Personnes** : indiquez simplement le nombre total de personnes.
- Les résultats affichent :
	- **Total à Payer** (montant + pourboire)
	- **Par Couple** (si mode Couples & Solos) — montant pour un couple (2 parts)
	- **Par Personne** — montant pour une personne (1 part)
- Utilisez `📋 Copier les résultats` pour mettre le résumé dans le presse-papier.

**Exemple rapide**
- Facture = 100€, Pourboire = 0€
- 1 couple + 2 personnes seules → parts = 2 (couple) + 1 + 1 = 4 parts
- 100€ ÷ 4 = 25€ par part → Couple = 50€, Chaque personne = 25€

**Comment le calcul fonctionne**
- On convertit chaque compte en "parts" : couple = 2 parts, personne = 1 part.
- Total à payer (montant + pourboire) ÷ nombre total de parts = montant par part.
- Prix par couple = montant par part × 2 ; prix par personne = montant par part × 1.

**Structure des fichiers**
- [index.html](index.html) — interface principale
- [style.css](style.css) — styles et responsive
- [script.js](script.js) — logique de calcul et interactions

**Auteurs & Contact**
Créé par Douach Ryad — <douach.ryad@gmail.com>


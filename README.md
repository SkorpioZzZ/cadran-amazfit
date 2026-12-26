# Cadran tactique pour Amazfit Active 3 Premium

Cadran de montre connectée développé en JavaScript pour Zepp OS, avec un anneau qui se remplit au fil des minutes et une ligne de statut qui affiche l'information la plus importante du moment.

<img src="docs/cadran.jpg" alt="Le cadran affiché sur la montre" width="400">

## Fonctionnalités

- Heure et date en français
- Anneau de 60 segments, un par minute
- Fréquence cardiaque, pas, batterie, météo et température
- Icônes de batterie et de météo qui changent selon les données
- Ligne de statut contextuelle : batterie faible, objectif de pas atteint, repos conseillé
- Mode toujours allumé simplifié : seulement l'heure, en contour

## Technique

- JavaScript, Zepp OS (API 2.1 ou supérieure), Zeus CLI
- Écran rond de 466 x 466 pixels
- Testé sur une Amazfit Active 3 Premium

| Fichier | Rôle |
|---|---|
| `app.json` | Configuration : montre visée, version d'API, autorisations |
| `watchface/index.js` | Code du cadran |
| `watchface/anneau.js` | Positions des 60 segments de l'anneau |
| `assets/active-3-premium/` | Images et polices |

### Choix de conception

- **Mise à jour à la minute et au réveil de l'écran**, plutôt qu'en continu, pour économiser la batterie.
- **Dernière mesure cardiaque enregistrée**, plutôt qu'une mesure lancée par le cadran.
- **Une seule fonction `creer()`** pour réserver les éléments au mode actif, sans répéter ce réglage dans chaque widget.

## Installation

Il faut Node.js, un compte Zepp et une montre associée à l'application Zepp.

```bash
npm i @zeppos/zeus-cli -g
git clone https://github.com/SkorpioZzZ/cadran-amazfit.git
cd cadran-amazfit
zeus login
zeus preview
```

Scanner ensuite le QR code avec le mode développeur de l'application Zepp.

Pour une autre montre, adapter `deviceSource` et `designWidth` dans `app.json`, ainsi que les positions et les images.

## Pistes d'évolution

- Afficher les prochains événements de l'agenda dans la ligne de statut
- Ajouter un repère pour les secondes

## Crédits

- Projet personnel d'apprentissage, réalisé avec l'aide de Claude (Anthropic) pour la maquette, les images et l'accompagnement sur le code
- Police [Barlow Condensed](https://github.com/jpt/barlow), sous licence SIL Open Font License 1.1

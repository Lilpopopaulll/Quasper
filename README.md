# Quasper

Quasper est une petite appli Windows qui tourne en arrière-plan. Tu appuies sur **Ctrl+M** : elle capture ton écran, demande à Claude de répondre au QCM qu'elle y voit, et affiche la réponse dans une mini-fenêtre en bas à droite de l'écran (par exemple `B`, `A, C` ou `2`, une ligne par question).

Pas de fenêtre au démarrage, pas d'icône dans la barre des tâches : seulement une icône près de l'horloge.

États de la mini-fenêtre :

- `…` : analyse en cours
- `∅` : aucun QCM détecté sur l'écran
- `!` : erreur (le détail est en haut du menu clic droit de l'icône)
- `–` : aucune réponse pour l'instant

## Prérequis

- Windows 10 ou 11
- Un abonnement Claude **Pro** ou **Max**
- Une connexion internet

## Installation (3 étapes)

**1. Installer Claude Code et t'y connecter**

Ouvre PowerShell (menu Démarrer, tape « PowerShell ») et colle :

```
irm https://claude.ai/install.ps1 | iex
```

Puis tape `claude` et connecte-toi avec ton compte Claude quand il te le demande. Ferme ensuite le terminal.

**2. Télécharger Quasper**

Sur la page https://github.com/Lilpopopaulll/Quasper, clique sur le bouton vert **Code** puis **Download ZIP**, et extrais le ZIP où tu veux (clic droit > Extraire tout). Garde ce dossier : l'appli y reste.

Si tu connais git : `git clone https://github.com/Lilpopopaulll/Quasper.git`

**3. Lancer l'installeur**

Double-clique sur **`Installer Quasper.cmd`** dans le dossier. Il installe ce qui manque (Node.js si besoin, les dépendances), crée un raccourci « Quasper » dans le menu Démarrer (et sur le Bureau si tu le souhaites) puis lance l'appli.

Ensuite, pour relancer Quasper un autre jour : menu Démarrer > « Quasper » (ou double-clic sur `Quasper.vbs`).

## Utilisation

- **Ctrl+M** ou **Alt+X** : capture l'écran sous le curseur, l'envoie à Claude, affiche la réponse. Une ligne par question.
- **Ctrl+I** ou **Alt+W** : affiche ou masque la mini-fenêtre. Quand tu l'as masquée, elle le reste, même après un nouveau Ctrl+M.
- **Clic droit sur l'icône** (près de l'horloge, parfois cachée dans la flèche `^`) :
  - état (dernière réponse, erreur éventuelle), en grisé
  - Analyser l'écran (Ctrl+M ou Alt+X)
  - Afficher / masquer (Ctrl+I ou Alt+W)
  - Modèle
  - Lancer au démarrage de Windows
  - Quitter

Une seule analyse à la fois : Ctrl+M est ignoré pendant qu'une analyse tourne (délai maximum 2 minutes). Les réglages sont dans `%APPDATA%\Quasper\settings.json`.

## Modèle utilisé

Par défaut Quasper utilise le modèle **sonnet**. Tu peux en changer dans le menu clic droit > Modèle. Chaque analyse **consomme le quota de ton abonnement Claude** (Quasper n'utilise jamais de clé API : il passe par ta connexion Claude Code).

## Fiches de cours

Si tu veux que Claude s'appuie sur tes cours, mets-les dans le dossier `cours/`, un sous-dossier par matière :

```
cours/
  ma-matiere/
    chapitre-1.md
    chapitre-2.md
```

- Un fichier `.md` (texte simple) par chapitre.
- Les fiches sont lues **au démarrage** : quitte Quasper (clic droit > Quitter) et relance-le après un ajout ou une modification.
- Des fiches d'exemple sont fournies dans `cours/software-engineering/`.

Plus les fiches sont courtes et précises, mieux c'est : elles sont envoyées à chaque analyse.

## Dépannage

- **Je ne vois pas l'icône** : clique sur la flèche `^` près de l'horloge (icônes cachées). Tu peux faire glisser l'icône Quasper vers la barre pour la garder visible.
- **La mini-fenêtre affiche `!`** : fais un clic droit sur l'icône, l'erreur est écrite en haut du menu.
- **« Claude Code introuvable » ou erreur de connexion** : refais l'étape 1 (installation puis `claude` et connexion). Vérifie qu'en tapant `claude` dans un terminal, il démarre sans te redemander de te connecter.
- **« Raccourci indisponible »** : une autre appli utilise déjà un des raccourcis (Ctrl+M, Ctrl+I, Alt+X, Alt+W). Les autres continuent de marcher. Ferme-la ou change son raccourci, puis relance Quasper.
- **Windows SmartScreen affiche « Windows a protégé votre ordinateur »** : clique sur « Informations complémentaires » puis « Exécuter quand même ».
- **« L'exécution de scripts est désactivée » (ExecutionPolicy)** : lance l'installation avec `Installer Quasper.cmd` (il contourne ce réglage pour l'installeur seulement), pas en ouvrant `install.ps1` directement.
- **L'installeur dit que Node.js est introuvable** : installe la version LTS depuis https://nodejs.org puis relance l'installeur.

## Désinstallation

1. Clic droit sur l'icône : décoche « Lancer au démarrage de Windows », puis clique sur **Quitter**.
2. Supprime le dossier de Quasper.
3. Supprime les raccourcis « Quasper » du menu Démarrer et du Bureau.
4. Supprime le dossier `%APPDATA%\Quasper` (colle ce chemin dans la barre de l'Explorateur).

## Mettre à jour

Re-télécharge le ZIP (ou fais `git pull` si tu as cloné), puis relance `Installer Quasper.cmd`. Si tu as ajouté tes propres fiches dans `cours/`, sauvegarde-les avant de remplacer le dossier.

## Développement

```
npm install
npm start     # lance l'appli
npm test      # lance les tests
```

Limites connues : la mini-fenêtre est toujours sur l'écran principal (la capture vise l'écran sous le curseur) ; les applis en plein écran exclusif peuvent la masquer ; la fiabilité dépend de la lisibilité de la capture.

## Avertissement

Quasper est un outil d'aide à l'étude : pour réviser, vérifier une correction, s'entraîner. Ne l'utilise pas pendant un examen ou un quiz noté : cela peut être considéré comme de la triche et te mettre en difficulté.

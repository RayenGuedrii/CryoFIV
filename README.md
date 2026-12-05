# CryoFIV

Application de bureau Windows (Electron) pour la **gestion des cuves de cryoconservation de sperme** dans un laboratoire de PMA. Elle fonctionne **entièrement hors ligne**, avec une base de données **Excel locale** sauvegardée automatiquement à chaque modification.

## Fonctionnalités

- **Tableau de bord** : occupation des cuves et des canisters.
- **Cuves / Paillettes / Patients** : ajout, déplacement et suivi des paillettes. Recherche par nom ou par numéro de dossier.
- **Relances** : alertes quand la congélation dépasse 5 ans.
- **Mouvements** : historique horodaté de toutes les actions, avec le nom de l'utilisateur connecté.
- **PHS supprimées** et **Rapports**.
- **Import / Export Excel** : fusion des anciens fichiers (`feuille_E9.xlsx` → cuve E, canister 9) et export de la base.
- **Connexion par compte**, avec confirmation par mot de passe pour les actions sensibles.

## Installation (développement)

Prérequis : **Node.js 18+**.

```bash
npm install
cp src/users.example.js src/users.js   # puis définissez vos identifiants
npm start                              # lance l'application
```

> `src/users.js` contient les identifiants de connexion. Il est **exclu du dépôt** : chaque installation définit ses propres comptes.

## Générer l'installateur .exe

```bash
npm run dist            # installateur NSIS dans dist/
npm run dist:portable   # .exe portable, sans installation
```

Sous Windows, vous pouvez aussi double-cliquer sur **`INSTALLER.bat`**, qui installe les dépendances et construit l'application. Le guide pas à pas se trouve dans `LISEZ-MOI.txt`.

## Données

La base `database.xlsx` (feuilles `Donnees` et `Mouvements`) est créée dans le dossier de données de l'application :

```
C:\Users\<VotreNom>\AppData\Roaming\CryoFIV\database.xlsx
```

Le chemin exact est affiché dans la page **Import/Export Excel**.

**Aucune donnée patient n'est incluse dans ce dépôt** (les fichiers `.xlsx` sont ignorés).

## Structure

```
├── main.js              # Processus principal Electron : lecture/écriture Excel, dialogues
├── preload.js           # Pont sécurisé exposé à l'interface (window.cryoDB)
├── package.json         # Dépendances + configuration electron-builder
├── INSTALLER.bat        # Construction en un clic
├── build/icon.ico
└── src/
    ├── index.html       # Interface complète
    ├── users.example.js # Modèle des comptes de connexion
    └── vendor/          # Tailwind, SheetJS, Lucide (embarqués, hors ligne)
```

## Technologies

Electron · SheetJS (xlsx) · Tailwind CSS · Lucide

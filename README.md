# ma-todo

Ce mini-projet Node.js affiche une liste de tâches dans le terminal. Une case `[x]` indique une tâche terminée.

Avec Node.js et npm installés, lance le projet depuis ce dossier.

```sh
npm start
```

La liste est recréée en mémoire à chaque lancement. Pour la personnaliser, modifie le tableau `taches` dans `index.js`.
Donne à chaque tâche un identifiant entier `id` unique. Pour retirer une tâche, ajoute `supprimerTache(2);` juste avant `afficherTaches();` dans le bloc `if (require.main === module)`. Remplace `2` par l’identifiant de la tâche à retirer.

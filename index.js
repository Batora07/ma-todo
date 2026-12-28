const taches = [
  { id: 1, titre: "Arroser les plantes", terminee: true },
  { id: 2, titre: "Faire les courses", terminee: false },
  { id: 3, titre: "Rendre les livres à la bibliothèque", terminee: false },
];

function supprimerTache(id) {
  const index = taches.findIndex((tache) => tache.id === id);
  if (index !== -1) {
    taches.splice(index, 1);
  }
}

function renommerTache(id, titre) {
  const tache = taches.find((tache) => tache.id === id);
  if (!tache) {
    throw new Error("Aucune tâche ne correspond à cet identifiant.");
  }
  if (typeof titre !== "string" || titre.trim() === "") {
    throw new TypeError("Le titre doit être une chaîne non vide.");
  }

  tache.titre = titre;
}

function marquerFaite(id) {
  const tache = taches.find((tache) => tache.id === id);
  if (!tache) {
    throw new Error("Aucune tâche ne correspond à cet identifiant.");
  }

  tache.terminee = true;
}

function compterRestantes() {
  return taches.filter((tache) => !tache.terminee).length;
}

function afficherTaches() {
  const restantes = compterRestantes();
  const terminees = taches.length - restantes;

  console.log("\nMes tâches");
  console.log("──────────");

  if (taches.length === 0) {
    console.log("  Aucune tâche pour le moment.");
  } else {
    const tachesTriees = [...taches].sort((a, b) => a.terminee - b.terminee);
    for (const tache of tachesTriees) {
      console.log(`  [${tache.terminee ? "x" : " "}] ${tache.titre}`);
    }

    const progression = Math.round((10 * terminees) / taches.length);
    const barre = "█".repeat(progression) + "░".repeat(10 - progression);
    console.log(
      `\n${barre}  ${terminees}/${taches.length} terminée${terminees > 1 ? "s" : ""}`,
    );
  }

  const pluriel = restantes > 1 ? "s" : "";
  console.log(`${restantes} tâche${pluriel} restante${pluriel}`);
}

module.exports = {
  taches,
  supprimerTache,
  renommerTache,
  marquerFaite,
  compterRestantes,
};

if (require.main === module) {
  afficherTaches();
}

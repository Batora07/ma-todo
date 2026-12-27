const taches = [
  { titre: "Arroser les plantes", terminee: true },
  { titre: "Faire les courses", terminee: false },
  { titre: "Rendre les livres à la bibliothèque", terminee: false },
];

const restantes = taches.filter(tache => !tache.terminee).length;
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

  const progression = Math.round(10 * terminees / taches.length);
  const barre = "█".repeat(progression) + "░".repeat(10 - progression);
  console.log(`\n${barre}  ${terminees}/${taches.length} terminée${terminees > 1 ? "s" : ""}`);
}

console.log(`Tâches restantes : ${restantes}`);

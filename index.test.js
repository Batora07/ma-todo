const { test, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const { taches, supprimerTache } = require("./index.js");

const initiales = structuredClone(taches);

afterEach(() => {
  taches.splice(0, taches.length, ...structuredClone(initiales));
});

test("chaque tâche possède un identifiant unique", () => {
  const ids = taches.map(tache => tache.id);
  assert.ok(ids.every(id => Number.isInteger(id)));
  assert.equal(new Set(ids).size, ids.length);
});

test("supprime uniquement la tâche demandée et conserve l’ordre", () => {
  supprimerTache(initiales[1].id);
  assert.deepEqual(taches, initiales.filter((_, index) => index !== 1));
});

test("un identifiant inconnu laisse la liste intacte", () => {
  supprimerTache(Math.max(...initiales.map(tache => tache.id)) + 1);
  assert.deepEqual(taches, initiales);
});

test("les identifiants restent valides après suppression, même jusqu’à la liste vide", () => {
  for (const tache of initiales) {
    supprimerTache(tache.id);
  }
  supprimerTache(initiales[0].id);
  assert.deepEqual(taches, []);
});

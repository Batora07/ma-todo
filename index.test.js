const { test, afterEach } = require("node:test");
const assert = require("node:assert/strict");
const { taches, supprimerTache, renommerTache } = require("./index.js");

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

test("renommerTache modifie uniquement le titre ciblé après une suppression", () => {
  supprimerTache(initiales[0].id);
  const attendues = structuredClone(initiales.slice(1));
  attendues[0].titre = "Réserver le train";

  renommerTache(attendues[0].id, attendues[0].titre);

  assert.deepEqual(taches, attendues);
});

for (const titre of ["", " \t\n", null, 42, undefined]) {
  test(`renommerTache refuse le titre ${JSON.stringify(titre)} sans modifier la liste`, () => {
    assert.throws(() => renommerTache(initiales[0].id, titre), TypeError);
    assert.deepEqual(taches, initiales);
  });
}

const idInconnu = Math.max(...initiales.map(tache => tache.id)) + 1;
for (const id of [idInconnu, undefined]) {
  test(`renommerTache signale l’identifiant ${id} sans modifier la liste`, () => {
    assert.throws(() => renommerTache(id, "Appeler Léa"), /identifiant/);
    assert.deepEqual(taches, initiales);
  });
}

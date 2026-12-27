// Exemple avec react, react-dom et tsx : node --import tsx --test components/TodoList.test.jsx
import assert from "node:assert/strict";
import { test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import TodoList from "./TodoList.jsx";

test("TodoList affiche chaque tâche dans l’ordre fourni", () => {
  const taches = [
    { id: 1, titre: "Arroser les plantes", terminee: true },
    { id: 2, titre: "Faire les courses", terminee: false },
  ];
  const html = renderToStaticMarkup(<TodoList taches={taches} />);

  assert.equal(html.match(/<li>/g)?.length, 2);
  assert.match(html, /Arroser les plantes — Terminée.*Faire les courses — À faire/);
});

test("TodoList indique que la liste est vide", () => {
  const html = renderToStaticMarkup(<TodoList taches={[]} />);
  assert.equal(html, "<p>Aucune tâche pour le moment.</p>");
});

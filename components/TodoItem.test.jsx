// Exemple avec react, react-dom et tsx : node --import tsx --test components/TodoItem.test.jsx
import assert from "node:assert/strict";
import { test } from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import TodoItem from "./TodoItem.jsx";

for (const [terminee, marqueur, statut] of [
  [true, "[x]", "Terminée"],
  [false, "[ ]", "À faire"],
]) {
  test(`TodoItem affiche le titre et le statut « ${statut} »`, () => {
    const html = renderToStaticMarkup(
      <TodoItem titre="Faire les courses" terminee={terminee} />
    );
    assert.ok(html.includes(marqueur));
    assert.ok(html.includes(`Faire les courses — ${statut}`));
  });
}

import React from "react";
import TodoItem from "./TodoItem.jsx";

/** @param {{ taches: { id: number, titre: string, terminee: boolean }[] }} props */
export default function TodoList({ taches }) {
  if (taches.length === 0) {
    return <p>Aucune tâche pour le moment.</p>;
  }

  return (
    <ul>
      {taches.map((tache) => (
        <TodoItem key={tache.id} titre={tache.titre} terminee={tache.terminee} />
      ))}
    </ul>
  );
}

import React from "react";

/** @param {{ titre: string, terminee: boolean }} props */
export default function TodoItem({ titre, terminee }) {
  return (
    <li>
      <span aria-hidden="true">{terminee ? "[x]" : "[ ]"}</span>{" "}
      {titre} — {terminee ? "Terminée" : "À faire"}
    </li>
  );
}

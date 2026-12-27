const fs = require("node:fs");
const { spawnSync } = require("node:child_process");

let entree;
try {
  entree = JSON.parse(fs.readFileSync(0, "utf8"));
} catch {
  console.log("{}");
  return;
}
const { last_assistant_message, stop_hook_active } = entree ?? {};
if (
  (last_assistant_message !== null &&
    typeof last_assistant_message !== "string") ||
  typeof stop_hook_active !== "boolean"
) {
  console.log("{}");
  return;
}
const derniereLigne = (last_assistant_message ?? "")
  .trimEnd()
  .split("\n")
  .pop();

if (!stop_hook_active && /^\s*Reste à faire\s*:\s*\S/i.test(derniereLigne)) {
  console.log(
    JSON.stringify({
      decision: "block",
      reason:
        "Termine le travail signalé sur la dernière ligne de ta réponse précédente, dans les limites de la demande initiale.",
    }),
  );
} else {
  spawnSync(
    "/usr/bin/osascript",
    [
      "-e",
      'display notification "Codex a terminé son travail" with title "Codex"',
    ],
    { stdio: "ignore" },
  );
  console.log("{}");
}

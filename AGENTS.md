## Formatting

Use `apply_patch` for file creation and edits so the Prettier hook runs.
If the hook is inactive or a shell command writes files, run
`node .codex/format.cjs <changed files>` from the project root immediately
afterward. Pass only files changed by your operation. Verify formatting.

# Repository Guidelines

## Project Structure

`index.js` contains the entire Node.js command-line app. It defines the `taches` array, prints each task, and counts unfinished tasks. Each task has a string `titre` and a boolean `terminee`. The app recreates the list in memory on every run.

`package.json` defines the start script. Keep the French instructions in `README.md` current when changing how users run the app or customize the list. There are no separate source, test, or asset directories.

## Local Development

Run commands from the project root with Node.js and npm installed. The app has no external dependencies or build step.

- `npm start` runs the app through the package script.
- `node index.js` prints only the app output, which is useful for comparing runs.
- `node --check index.js` checks JavaScript syntax without running the app.

## Coding Style and Naming

Use two-space indentation, double-quoted strings, semicolons, and trailing commas in multiline arrays. Prefer `const` for bindings that stay fixed. Follow the existing French naming pattern, using plural `taches` for the collection and singular `tache` for each entry. Preserve accents in terminal output. No formatter or linter is configured.

## Manual Testing

There is no automated test suite, test script, or coverage threshold. Run `node index.js` and verify that the default list shows one `[x]`, two `[ ]` markers, and a final line of `Tâches restantes : 2`.

For counting changes, temporarily try an empty array and an all-completed list. Both should report zero remaining tasks. Restore the sample data afterward.

## Commits and Pull Requests

Git history is unavailable in this checkout. Use a short imperative subject such as `Fix remaining task count`. In the pull request, describe the behavior change, link any related issue, and list the checks you ran. Include before-and-after terminal output for visible changes.

## Automatic reviews

The main agent must delegate these reviews without waiting for a user request.

- After any change to user input handling, secrets management, or dependencies, launch `security-auditor` in read-only mode. Never include secret values in the review context.
- Whenever a JSX, TSX, or HTML UI component changes, always launch `accessibility-checker` in the background. Include the relevant source excerpts and line numbers so it can review them without shell access. Continue independent work while it runs.

Collect applicable findings before the final response. Review agents must not delegate further.

# Session status & debrief convention

Every project keeps a **`docs/STATUS.md`** as the living state + dated session log. `CLAUDE.md` stays
the **stable guide** (how we work); volatile status lives in `STATUS.md` so a fresh session — even a
different AI — lands on the current state. At session end the AI bumps **Current status**, updates
**Queued**, and prepends a dated **Session log** entry (the lightweight debrief).

Why split them: a guide that's edited every session stops being a reliable guide. Keeping "where we
are now" in its own doc means CLAUDE.md stays stable and STATUS.md is the single place to look for the
latest update.

## The hook (`.claude/hooks/status-debrief.sh`) — install once per machine, globally

It **no-ops in any repo without `docs/STATUS.md`**, so it's safe to install globally and it only
activates in projects that have adopted the convention.

1. `mkdir -p ~/.claude/hooks && cp .claude/hooks/status-debrief.sh ~/.claude/hooks/ && chmod +x ~/.claude/hooks/status-debrief.sh`
2. Add to `~/.claude/settings.json` (merge with existing keys):

```json
"hooks": {
  "SessionStart": [ { "hooks": [ { "type": "command", "command": "bash ~/.claude/hooks/status-debrief.sh" } ] } ],
  "Stop":         [ { "hooks": [ { "type": "command", "command": "bash ~/.claude/hooks/status-debrief.sh" } ] } ]
}
```

- **SessionStart** → injects a reminder to read `docs/STATUS.md` now and update it before finishing.
- **Stop** → **once per session**, if the working tree is clean and commits have landed since
  `docs/STATUS.md` was last updated (i.e. STATUS is behind the work), it asks for the debrief.
  Safeguards: no-ops without `docs/STATUS.md`; respects `stop_hook_active` (never loops); marker in
  `$TMPDIR` (never pollutes the repo); **every non-nudge path exits 0**, so a failure can never trap
  a session.

## Adopting the convention in a project

1. Copy `docs/STATUS.md.template` → the project's `docs/STATUS.md`, fill in **Current status**.
2. Add a one-line pointer at the top of `CLAUDE.md`:
   *"Status & session log → read `docs/STATUS.md` FIRST; bump it + prepend a dated entry at session end."*
3. The global hook does the rest (reminds at start, nudges at end). New repos from this kit inherit it.

---
name: self-written-check
description: >-
  Audit blog posts, bios, and portfolio copy in this repository for AI-sounding
  prose, uncurated details (customer segments, internal teams, excluded products),
  and optionally verify authorship with Pangram before publishing. Use whenever
  drafting, editing, or reviewing prose in src/content/ or src/pages/.
---

# Self-Written & Curation Check

Audit prose in `putrip.blog` so posts and bio copy reflect curated public details and the author's own voice.

## Ground Rules

- **Author owns authenticity.** Flag AI-sounding patterns and Pangram scores honestly so the author can rewrite passages in their own words. Never run "humanizer" tricks or try to game detectors.
- **No uncurated work details.** Flag customer segments (`enterprise`, `greenfield`, `smb`, `mid-market`, `startup`, `public sector`), internal program/team names (`content security guardian`), or excluded product callouts (`bedrock` unless the author explicitly asks to mention it).
- **Never commit secrets.** Read `PANGRAM_API_KEY` from the environment only; never write keys into files or ask the user to paste keys in chat.

## Workflow

### 1. Run local voice & curation check

```bash
python3 .agents/skills/self-written-check/scripts/check_prose.py <file1> [file2 ...]
```

Checks performed locally (Python stdlib only):
- Word count (notes if under 50 words, since Pangram 4 needs at least ~50 words of connected prose).
- Privacy/curation pattern hits with line context.
- Common AI-style tells: em-dash density, cliché buzzwords/fillers, antithesis templates (`not just X, it's Y`), and unusually uniform sentence lengths.

Use `--strict` to exit with status `1` when any flag is raised.

### 2. Run Pangram check (when ready to publish)

- **API mode (if `PANGRAM_API_KEY` is set):**
  ```bash
  python3 .agents/skills/self-written-check/scripts/check_prose.py --pangram <file1> [file2 ...]
  ```
  Calls Pangram's v4 REST API (`POST https://text.external-api.pangram.com/task`, polls `GET /task/{task_id}`) and flags any file where `prediction_short != "Human"` or any window labeled `AI-Generated` or `AI-Assisted`.
  - If the key is missing inside Antigravity, ask the user for it via a secure credential card (`env-var="PANGRAM_API_KEY"`, `allowed-hosts="text.external-api.pangram.com"`).
- **Manual web check (no API key needed):**
  ```bash
  python3 .agents/skills/self-written-check/scripts/check_prose.py --extract <file>
  ```
  Prints cleaned prose with frontmatter, code blocks, and Markdown markup stripped so the author can paste it directly into https://www.pangram.com/ (offers 20 free checks/day on a free account).

### 3. Report flags concisely

Return a short table listing:
- File & word count
- Curation/privacy flags (with line/snippet)
- AI-tell flags (with line/snippet)
- Pangram verdict (`Human`, `Mixed`, `AI`, or `Not run`) plus any flagged segments

Point the author to exact lines to rewrite in their own words before committing.

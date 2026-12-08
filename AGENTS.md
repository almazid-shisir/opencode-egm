# AGENTS.md

This repository is **`opencode-egm`**: an OpenCode V2 plugin port of Google's
[Elephant-Goldfish Model](https://github.com/google/elephant-goldfish-model)
(spec-driven design with fresh-context Goldfish reviewers). The plugin entry
point is `index.ts`; vendored EGM content lives in `bundle/`
(`bundle/skills`, `bundle/agents`, `bundle/resources`).

## Updating from upstream — read this first

To sync this repo from the official upstream, use the single sync skill:
**`skills/sync-from-upstream/SKILL.md`**. It covers fetching upstream,
copying the bundle, the OpenCode rewrites, plugin invariants, verification,
and commit conventions. Do not invent a different sync method.

## Invariants (do not regress)

- `index.ts` resolves `GUIDE`/`BUNDLE` for both the source layout (repo root)
  and the built `dist/` layout. The published package once pointed at a
  missing `dist/README.md` — always verify the built layout too.
- Reviewer subagents: read-only, `grep` denied (it would bypass `.env` read
  rules), `.env`/`*.env.*` reads denied, fresh session per review.
- `bundle/agents/*.md` are all loaded as personas — never put a `README.md`
  in that directory. The only plugin-added persona is
  `bundle/agents/goldfish_explorer.md` (bootstrap scout, with `files_read`).
- `bundle/` text must contain no foreign-host wording (see
  `scripts/validate-bundle.mjs`); run `npm run validate` after any bundle edit.

## Verify before committing

```sh
npm run validate && npm run build && npm test
```

Never commit `node_modules/`. `dist/` is committed prebuilt (git installs run no build toolchain) — rebuild it in the same commit when `index.ts` or `bundle/` changes.

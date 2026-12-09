<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# MCPs

- Playwright Screenshots y cualquier cosa relacionada a Playwright tienen que estar en la carpeta de playwright-mcp.
- Context7 Usaremos este MCP para traer la documentación actualizada del framework.

# Repo notes (verified)

- Stack: Next.js 16.5.1 App Router + React 19.3.1. `package.json` scripts are only `dev` (`next dev`), `build`, `start`, `lint` (`eslint`). **There is no test script, no typecheck script, and no test framework installed** — don't invent `npm test`. Verify with `npm run lint` and `npx tsc --noEmit` (tsconfig has `noEmit`).
- App Router only, single app: entrypoints are `app/layout.tsx` and `app/page.tsx`; `app/globals.css` is the only stylesheet. `LayoutProps<"/">` in the layout is a generated global type from `.next/types` — do not "fix" it as undefined.
- Tailwind CSS v4 is wired through the `@tailwindcss/turbopack` loader in `next.config.ts` (`turbopack.rules["*.css"]`). There is **no** `tailwind.config.*` or `postcss.config.*` — don't create one; add styles via `@theme` in `app/globals.css`.
- `next.config.ts` enables `cacheComponents` + `partialPrefetching`. These change `<Link>` prefetch behavior and force URL-dependent data behind Suspense. Read `node_modules/next/dist/docs/app/guides/adopting-partial-prefetching.md` before touching links/data fetching.
- `experimental.agentFeedback` and upgrade reminders cause `next dev` to rewrite the three managed blocks at the top of this file. Leave them intact; committing them with your work keeps the tree clean.
- Skills: `spec` and `spec-impl` live in `.agents/skills/` (pinned via `skills-lock.json`, source Klerith/fernando-skills). Both are `disable-model-invocation: true` — only run when the user invokes `/spec` or `/spec-impl`. They write to `specs/NN-slug.md` (currently no `specs/` dir) and read/create `specs/.spec-config.yml` (`AutoCreateBranch` default true, `AutoCommitSteps` default false). `/spec-impl` requires the spec status to mean "Approved" and creates a `spec-NN-slug` branch.
- `references/pantallas/*.dc.html` are the UI mockups and `references/screenshots/*.png` the visual references for the daycare app (feed, niños, avisos, cuentas, etc.). Use them as the design source of truth when building screens.
- Playwright MCP is configured in `opencode.json`; all Playwright artifacts belong in `.playwright-mcp/` (gitignored).

## Spec Driven Development - Skills

- /spec Usaremos esta habilidad para crear las especificaciones.
- /spec-impl Usaremos esta skill para hacer las implementaciones.

## Spec Driven Development - Agentes

- `@spec-verificador-aceptacion` — Subagente ubicado en `.opencode/agents/spec-verificador-aceptacion.md` (nombre interno: `verificador-aceptacion`, modelo con visión `opencode/nemotron-3.5-super-vl-free`). Revisa, corrige y marca los checks de "Acceptance criteria" de un spec. Usa Context7 (Next.js), Playwright MCP (pantallas) y visión para comparar screenshots contra los mockups.
- Comando de verificación de spec: invocar al agente con `@spec-verificador-aceptacion` indicando la ruta del spec (p. ej. `specs/01-feed-home.md`). Actualiza los checkboxes a `[x]` (cumplido), `[ ]` (no cumplido) o `[~]` (parcial) y entrega un reporte con evidencias y correcciones. No inventa comandos de prueba: usa `npm run lint` y `npx tsc --noEmit`.

## Reglas de código

- Usar código limpio, nombre, varibales, funciones, etc. en inglés.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->


## Shared formatting

- Use `formatNumber` and `formatDate` from `@/lib/formatters` everywhere numbers or dates are displayed.
- Do not instantiate `Intl.NumberFormat` or `Intl.DateTimeFormat` in components or pages. Extend the shared utility when another formatting style is needed.
- Preserve Persian digits, the Persian calendar, and the `Asia/Tehran` timezone by default.

## Shared finance storage

- Use FinanceProvider and useFinance for all financial data reads and writes; do not access localStorage directly in pages or forms.
- Validate data through lib/storage/finance-data.ts. Only the storage adapter owns the mandeh-planner-v1 key.
- Import replaces all app data only after confirmation; deletion must also be confirmed. Never clear unrelated localStorage keys.
- do not create any test file and any .mjs files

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

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->


## Shared form controls

- Reuse Input, AmountInput, FormLabel, Select, Textarea, and PersianDatePicker from components/ui for all form elements, including file inputs.
- Do not create raw input/select/textarea elements or duplicate date-dropdown implementations outside these primitives.
- Put shared control styles in app/form-controls.css; keep page layouts in their page stylesheet.

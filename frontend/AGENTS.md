<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Required frontend stack

- Use TypeScript, Tailwind CSS v4, shadcn/ui (Radix Nova), and Lucide React.
- Reuse components from `components/ui` before creating new UI primitives.
- Add shadcn components with `npx shadcn add <component>`. Keep the aliases and
  Lucide icon library configured in `components.json`.
- Use `mergeClassNames` from `@/lib/utils` for conditional Tailwind classes.
  Rename generated `cn` imports to this helper; do not weaken lint rules for
  generated components.
- Prefer Tailwind utilities and the semantic theme tokens in `app/globals.css`.
- Preserve automatic dark mode through `prefers-color-scheme`; both theme tokens
  and Tailwind's `dark:` utilities follow the operating system preference.
- Import icons from `lucide-react`. Give icon-only controls an accessible name
  and mark purely decorative icons with `aria-hidden`.

## Strict code standards

- Write code identifiers, comments, and documentation in English.
- All local bindings (including variables, callback parameters, caught errors,
  functions, imports, and type names) must have descriptive names of at least three
  characters. One- and two-character names are forbidden, including `_`.
  External property names such as `id` and `sm` can remain unchanged; alias
  short destructured bindings and named imports to descriptive local names.
- Do not use `console.log`, `console.debug`, `console.info`, or debugging
  statements. `console.warn` and `console.error` are allowed for actionable
  diagnostics; never log secrets or personal data.
  Call these methods directly; do not alias or destructure `console`.
- Keep TypeScript strict. Type-aware ESLint rejects explicit `any`, unsafe
  operations, unhandled promises, and non-null assertions.
- Use type-only imports, strict equality, block braces, and `const` unless
  reassignment is required. Remove unused variables and parameters.
- Do not disable or bypass lint rules, including in generated shadcn components.
  Inline ESLint configuration is disabled and warnings fail lint.
- Run `npm run check` after changes and `npm run build` before delivery.
  The build runs ESLint before compiling.
- Run `npm run doctor` for React Doctor diagnostics when changing React code.
  Keep the existing ESLint and TypeScript checks; React Doctor complements them.
  Use the project script to keep telemetry and remote checks disabled.

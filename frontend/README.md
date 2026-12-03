# BTG Markt frontend

Next.js App Router with strict TypeScript, Tailwind CSS v4, shadcn/ui
(Radix Nova), and Lucide React icons.

## Development

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

The home page is a German-language expiration dashboard mockup. Its figures
and batches are example data evaluated against a fixed sample date; it is not
connected to the backend.

## Quality checks

```bash
npm run lint
npm run test:lint
npm run typecheck
npm run doctor
npm run check
npm run build
```

Lint allows no warnings and runs before production builds. Type-aware rules
reject unsafe TypeScript and unhandled promises. Variables, parameters, and
functions require at least three characters. `console.log` and other debug
output are forbidden; `console.warn` and `console.error` remain available for
actionable diagnostics. Inline ESLint overrides are disabled.

React Doctor is installed locally as a development dependency. Run
`npm run doctor` to inspect React-specific health diagnostics. The command
disables telemetry, remote scoring, and external dependency-health checks.

## UI conventions

- Use Tailwind utilities and semantic tokens from `app/globals.css`.
- Reuse shadcn components from `components/ui`.
- Add components with `npx shadcn add <component>`.
- Use `mergeClassNames` from `@/lib/utils` instead of short `cn` bindings in
  generated components.
- Import icons from `lucide-react`; label icon-only controls accessibly.
- Dark mode follows the operating system preference, preserving the existing
  behavior for both theme tokens and Tailwind's `dark:` utilities.
- Keep all documentation and code comments in English.

See [AGENTS.md](./AGENTS.md) for contributor and agent requirements. Read the
installed guides in `node_modules/next/dist/docs` before changing Next.js code.

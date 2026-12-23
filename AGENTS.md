# AGENTS.md

## Commands
- `bun dev` - Start dev server
- `bun build` - Build for production
- `bun lint` - Run ESLint
- `bun start` - Start production server

## Style Guidelines
- **Imports**: Use `@/` alias for src/ imports
- **Types**: Strict TypeScript enabled
- **Styling**: Tailwind CSS with gruvbox colors
- **Components**: Default exports, PascalCase
- **Files**: kebab-case for files, camelCase for functions
- **Error Handling**: Use ESLint rules from next/core-web-vitals + next/typescript
- **Formatting**: No semicolons, single quotes, 2-space indent
- **Structure**: App Router with (main) and (legal) route groups

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Harbor

Private desk for clients, projects and invoices. Everything stays in the browser.

## Run

Needs Node 20+ and pnpm.

```bash
pnpm install
pnpm dev
```

## Scripts

| | |
| --- | --- |
| `pnpm dev` | Vite |
| `pnpm build` | typecheck + production build |
| `pnpm test` | Vitest |
| `pnpm e2e` | Playwright |
| `pnpm lint` | ESLint |

First Playwright run: `pnpm exec playwright install chromium`

## Notes

Data lives under `harbor-desk` in localStorage. Clearing site data wipes the workspace. Nothing is sent anywhere.

Invoice preview prints from the browser. There is no PDF export, the print dialog is enough.

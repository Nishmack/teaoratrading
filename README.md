# Teaora Landing

Teaora Traders marketing site — Vite, React, TypeScript, Tailwind CSS v4.

## Requirements

- [pnpm](https://pnpm.io/) 9+ (this repo uses **pnpm** only; do not use `npm install` here)

Enable Corepack once (optional, uses the version in `package.json`):

```bash
corepack enable
```

## Setup

```bash
pnpm install
```

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `pnpm dev`     | Start dev server         |
| `pnpm build`   | Typecheck + production build |
| `pnpm preview` | Preview production build |
| `pnpm lint`    | Run Oxlint               |

Dev URL: [http://localhost:5173/](http://localhost:5173/)

If Vite reports **another dev process** on port 5173, stop that terminal or end the old `node` process, then run `pnpm dev` again. Only one dev server per project should run at a time.
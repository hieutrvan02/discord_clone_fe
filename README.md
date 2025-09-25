# discord-web

Vite + React + TS starter with a clean folder structure and path aliases.

## Folder structure

```
src/
  assets/
  components/
    index.ts
  features/
    index.ts
  hooks/
    index.ts
  layouts/
    index.ts
  lib/
    index.ts
  pages/
    HomePage.tsx
    index.ts
  store/
    index.ts
  types/
    index.ts
  utils/
    index.ts
```

## Path aliases

- `@/*` → `src/*`
- `@components/*` → `src/components/*`
- `@pages/*` → `src/pages/*`
- `@layouts/*`, `@features/*`, `@hooks/*`, `@lib/*`, `@store/*`, `@types/*`, `@utils/*`

Configured in `tsconfig.app.json` and `vite.config.ts`.

## Example usage

```tsx
import { Button } from '@components'
import HomePage from '@pages/HomePage'
```

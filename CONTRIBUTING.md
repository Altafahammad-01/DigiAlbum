# Contributing

Thanks for helping out! 

## Setup

```bash
npm install
npm test          # run unit tests
npm run typecheck # strict TypeScript check
```

## Ground rules

- **Keep `src/core` pure.** No DOM, no `window`, no network. Browser-only code goes in `src/browser`.
- **Escape everything user-supplied** (titles, captions, file names) with `escapeHtml`, and validate image sources with `isSafeImageDataUrl`.
- **Add tests** for every change to the exporter or templates.
- Use [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`, `test:`, `chore:`).
- Update `CHANGELOG.md` under `[Unreleased]`.

## Pull requests

1. Fork and branch from `main`.
2. Make sure `npm test` and `npm run typecheck` pass.
3. Describe what changed and why.

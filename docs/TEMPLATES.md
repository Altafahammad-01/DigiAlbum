# Writing a template

A template is an object with four fields:

```ts
interface Template {
  id: string;                      // stable identifier, used in saved albums
  name: string;                    // label shown in the UI
  css: string;                     // CSS for the exported page
  renderBody(album: Album): string; // HTML for <body>
}
```

## Rules

- Escape all text with `escapeHtml`.
- Only emit `<img src>` for photos that pass `isSafeImageDataUrl`.
- No external resources: no remote fonts, images, or scripts.
- Keep CSS self-contained and responsive.

## Adding one

1. Create `src/core/templates/my-template.ts` exporting a `Template`.
2. Register it in `src/core/templates/index.ts`.
3. Add a test in `tests/` that renders a sample album and checks the output.

# Architecture

## Principles

1. **The exported file is the product.** It must be a single, offline-capable HTML file.
2. **A pure core.** Everything that turns an album into HTML is a plain function with no DOM access, so it is easy to test.
3. **Safe by default.** User text is escaped, image sources are validated, and exported files carry a strict Content-Security-Policy.

## Layout

```
src/
  core/               pure logic (runs in Node and the browser)
    types.ts          Album, Photo, Template
    escape.ts         escapeHtml, isSafeImageDataUrl
    size.ts           fitWithin (resize maths)
    exporter.ts       exportAlbum(album) -> full HTML document
    templates/        one file per template + registry
  browser/            (planned) canvas compression, file input, IndexedDB
  ui/                 Svelte components (App.svelte is the shell)
  main.ts             mounts the Svelte app into index.html
tests/                Vitest unit tests
```

## Data flow

```
files -> [browser] compress to WebP data URLs -> Album { photos, title, template }
      -> [core] exportAlbum -> HTML string -> Blob -> download
```

## Export document

`exportAlbum` builds the page shell (doctype, meta, CSP, title) and delegates the body and CSS to the selected template. The default CSP is:

```
default-src 'none'; img-src data:; style-src 'unsafe-inline'
```

Templates that need scripts (for example a flipbook) are planned; they will require a hash-based `script-src` rather than `unsafe-inline`.

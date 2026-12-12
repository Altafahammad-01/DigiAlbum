# DigiAlbum

Turn a pile of photos into a **single-file HTML photo album** that opens anywhere, works offline, and has no external dependencies.

> **Status:** early development (v0.1). The export engine is in place; the editor UI is next. See the [roadmap](docs/ROADMAP.md).

## Why

Most gallery tools need a server, a build step, or a folder of loose files. DigiAlbum produces one `.html` file you can email, archive, or host anywhere. The file is self-contained: images are embedded, styles are inline, and a strict Content-Security-Policy blocks everything else.

## Features

- Single-file export, no network access needed to view it
- Template system: Grid Gallery and Polaroid Stack today, flipbook planned
- Captions and album title, all HTML-escaped on export
- Strict CSP in every exported file
- Pure, unit-tested export engine (no DOM required)

## Quick start

```bash
git clone https://github.com/Altafahammad-01/DigiAlbum.git
cd DigiAlbum
npm install
npm run dev      # start the app locally
npm test         # run unit tests
npm run build    # production build into dist/
```

## Using the export engine

```ts
import { exportAlbum } from './src/core';

const html = exportAlbum({
  title: 'Summer 2026',
  template: 'polaroid',
  photos: [{ id: '1', name: 'beach.jpg', dataUrl: 'data:image/webp;base64,...', caption: 'Day one' }],
});
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Writing a template](docs/TEMPLATES.md)
- [Roadmap](docs/ROADMAP.md)
- [Contributing](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

## License

[MIT](LICENSE)

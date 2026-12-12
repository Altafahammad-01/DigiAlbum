export interface Photo {
  id: string;
  /** Original file name, used as a fallback alt text. */
  name: string;
  /** Embedded image, e.g. `data:image/webp;base64,...`. */
  dataUrl: string;
  caption?: string;
}

export interface Album {
  title: string;
  /** Template id, see `templates/index.ts`. */
  template: string;
  photos: Photo[];
}

export interface Template {
  id: string;
  name: string;
  /** CSS for the exported page. */
  css: string;
  /** HTML for the page body. Must escape all user text. */
  renderBody(album: Album): string;
}

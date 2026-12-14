/** One photograph in the gallery. Files live in public/images/photos/. */
export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  category: string;
};

/**
 * Mohan's own photographs. Empty until real work is added
 * (docs/PROJECT_REQUIREMENTS.md, decision D7). While it is empty the
 * Photography page shows a film-strip placeholder instead of a gallery.
 */
export const photos: Photo[] = [];

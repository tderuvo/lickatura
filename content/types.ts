export type Track = {
  /** Track number on the album, starting at 1. */
  number: number;
  /** URL-safe id, used for /lyrics/[album]/[track]. */
  slug: string;
  title: string;
  /** Path under /public, e.g. "/albums/album-one/audio/01-song.mp3". Leave empty until the file is added. */
  src?: string;
  /** Plain-text lyrics. Blank lines separate verses. Leave undefined for instrumentals. */
  lyrics?: string;
};

export type Album = {
  /** URL-safe id, used for /music/[album] and /lyrics/[album]. */
  slug: string;
  title: string;
  year: number;
  /** Path under /public, e.g. "/albums/album-one/cover.jpg". */
  cover?: string;
  description?: string;
  tracks: Track[];
};

export type Photo = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

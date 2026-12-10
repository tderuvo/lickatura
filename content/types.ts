export type Track = {
  /** Track number on the album, starting at 1. */
  number: number;
  /** URL-safe id, used for /<album>/lyrics/<track>. */
  slug: string;
  title: string;
  /** Record side, as printed on the back cover, e.g. "Lado A" or "Side B". */
  side?: string;
  /** Path under /public, e.g. "/albums/album-one/audio/01-song.mp3". Leave empty until the file is added. */
  src?: string;
  /** Plain-text lyrics. Blank lines separate verses. Leave undefined for instrumentals. */
  lyrics?: string;
};

export type Album = {
  /** URL-safe id: the album lives at /<slug>, its media in /public/albums/<slug>/. */
  slug: string;
  title: string;
  year: number;
  /** Path under /public, e.g. "/albums/album-one/cover.jpg". */
  cover?: string;
  /** Back cover, path under /public. Unfolds to the left of the front when the album opens. */
  backCover?: string;
  /** Colour of the record label on the vinyl that slides out on the landing page. */
  labelColor: string;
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

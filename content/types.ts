export type Track = {
  /** Track number on the album, starting at 1. */
  number: number;
  /** URL-safe id, used for /<album>/lyrics/<track>. Lyrics live in content/lyrics/<album>/<NN>-<slug>.txt. */
  slug: string;
  title: string;
  /** Record side, as printed on the back cover, e.g. "Lado A" or "Side B". */
  side?: string;
  /** Path under /public, e.g. "/albums/album-one/audio/01-song.mp3". Leave empty until the file is added. */
  src?: string;
};

export type BandMember = {
  /** URL-safe id; photos are /public/albums/<album>/band/<slug>.jpg (the full card) and <slug>-portrait.jpg (cropped). */
  slug: string;
  /** Given name(s) and surname, without the nickname, e.g. "Vincenzo Cavallero". */
  name: string;
  /** As printed on the card, e.g. "El Coronel". */
  nickname?: string;
  /** Instrument, as printed on the card, e.g. "Charango". */
  role: string;
};

export type Band = {
  name: string;
  members: BandMember[];
};

export type GalleryPhoto = {
  /** URL-safe id; the photo is /public/albums/<album>/galleria/<slug>.jpg. */
  slug: string;
  /** Written under the print, like a note on the back of a photo. */
  caption: string;
  /** Pixel size of the file, so the print keeps its shape. */
  width: number;
  height: number;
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
  /** The album's band, shown below the fold on the album page. */
  band?: Band;
  /** Band snapshots, shown in the Galleria below the band. */
  gallery?: GalleryPhoto[];
  tracks: Track[];
};

/** An album with its own website elsewhere, shown on the landing page and linking out. */
export type ElsewhereAlbum = {
  slug: string;
  title: string;
  artist: string;
  /** Path under /public, e.g. "/elsewhere/<slug>.jpg". */
  cover: string;
  href: string;
  labelColor: string;
};

export type Photo = {
  src: string;
  alt: string;
  caption?: string;
  width: number;
  height: number;
};

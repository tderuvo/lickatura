import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Album, Track } from '@/content/types';

/*
  Lyrics live as raw Suno text in content/lyrics/<album>/<NN>-<track>.txt
  (see content/lyrics/README.md). Server only: read at build time.
*/

export type LyricLine = {
  text: string;
  /** From an inline "[Call — Sonero]" / "[Response — Coro]" prefix. */
  role?: 'call' | 'response';
  /** From an inline "[Spoken interjection, ...]" prefix: this one line is spoken. */
  spoken?: boolean;
};

export type Stanza = {
  /** A Suno note calling for spoken word came right before it. */
  spoken?: boolean;
  lines: LyricLine[];
};

export type LyricSection = {
  /** Suno's tag, e.g. "Verse 1", "Chorus". Undefined for lines before any tag. */
  label?: string;
  /** A name Suno gave the section after a dash or colon: "[Bridge — El Pregón de los Nueve Hermanos]". */
  title?: string;
  kind: 'chorus' | 'instrumental' | 'other';
  stanzas: Stanza[];
};

// A section tag is short, has no commas, and names a part of the song anywhere in it
// ("[Verse 1]", "[Percussion & Brass Montuno Break]"); a name may follow a dash or colon.
// Production notes are long descriptions, usually with commas.
const SECTION =
  /\b(intro|outro|verse|pre-?chorus|post-?chorus|chorus|refrain|hook|bridge|interlude|instrumental|break|breakdown|solo|drop|coda|end|vamp|montuno)\b/i;
const INSTRUMENTAL = /instrumental|solo|interlude|break|drop|vamp|montuno/i;

function sectionTag(inner: string) {
  if (inner.length > 60 || inner.includes(',')) return undefined; // notes are long and full of commas
  const named = inner.match(/^(.*?)(?:\s+[—–-]\s+|:\s+)(.+)$/);
  const head = (named ? named[1] : inner).trim();
  if (head.length > 40 || !SECTION.test(head)) return undefined;
  return { label: head, title: named?.[2].trim() || undefined };
}

/** "[Response — Coro]", "[Sung response]" → response; "[Call — Sonero]", "[Rhythmic spoken-sung call]" → call. */
function roleOf(label: string): LyricLine['role'] {
  if (/response|coro|choir/i.test(label)) return 'response';
  if (/\bcall\b|\bsonero\b|\blead\b/i.test(label)) return 'call';
  return undefined;
}

function lyricsFile(album: Album, track: Track) {
  return path.join(process.cwd(), 'content/lyrics', album.slug, `${String(track.number).padStart(2, '0')}-${track.slug}.txt`);
}

/** The raw text as pasted from Suno, or undefined if the song has none yet. */
export function getRawLyrics(album: Album, track: Track): string | undefined {
  try {
    const text = readFileSync(lyricsFile(album, track), 'utf8').trim();
    return text || undefined;
  } catch {
    return undefined;
  }
}

/** Suno text into sections and stanzas: tags give the shape, production notes are dropped. */
export function parseLyrics(raw: string): LyricSection[] {
  const sections: LyricSection[] = [];
  let section: LyricSection | undefined;
  let stanza: Stanza | undefined;
  let spokenNext = false;
  let roleNext: LyricLine['role'];

  for (const line of raw.split(/\r?\n/).map((l) => l.trim())) {
    if (!line) {
      stanza = undefined; // a blank line ends the stanza
      continue;
    }

    const whole = line.match(/^\[(.+)\]$/);
    if (whole) {
      const inner = whole[1].trim();
      const tag = sectionTag(inner);
      if (tag) {
        const chorus = /chorus|refrain|hook/i.test(tag.label) && !/pre-?chorus/i.test(tag.label);
        section = { ...tag, kind: chorus ? 'chorus' : 'other', stanzas: [] };
        sections.push(section);
        stanza = undefined;
        spokenNext = false;
        roleNext = undefined;
      } else if (inner.length <= 40 && !inner.includes(',') && roleOf(inner)) {
        // A short label on its own line, like "[Rhythmic spoken-sung call]": the role of the next line only.
        roleNext = roleOf(inner);
      } else {
        // A production note: never shown, but it breaks the stanza (a new musical moment).
        // One calling for spoken word marks the stanza that follows.
        stanza = undefined;
        if (/spoken|recited|narrat/i.test(inner)) spokenNext = true;
      }
      continue;
    }

    // An inline prefix like "[Call — Sonero] ¡...!" sets the line's role and isn't shown.
    let text = line;
    let role = roleNext;
    let spoken: boolean | undefined;
    roleNext = undefined;
    const prefix = line.match(/^\[([^\]]+)\]\s*(.+)$/);
    if (prefix) {
      text = prefix[2];
      role = roleOf(prefix[1]) ?? role;
      if (/spoken|whisper|interjection/i.test(prefix[1])) spoken = true;
    }

    if (!section) {
      section = { kind: 'other', stanzas: [] };
      sections.push(section);
    }
    if (!stanza) {
      stanza = { spoken: spokenNext || undefined, lines: [] };
      section.stanzas.push(stanza);
      spokenNext = false;
    }
    stanza.lines.push({ text, role, spoken });
  }

  // Wordless instrumental sections show as a quiet marker; other empty ones are dropped.
  return sections.flatMap((s) => {
    if (s.stanzas.length) return [s];
    if (s.label && INSTRUMENTAL.test(s.label)) return [{ ...s, kind: 'instrumental' as const }];
    return [];
  });
}

export function getLyrics(album: Album, track: Track) {
  const raw = getRawLyrics(album, track);
  return raw ? parseLyrics(raw) : undefined;
}

/** Every song's lyrics on an album, by track slug (songs without lyrics are left out). */
export function getAlbumLyrics(album: Album) {
  const out: Record<string, LyricSection[]> = {};
  for (const t of album.tracks) {
    const sections = getLyrics(album, t);
    if (sections) out[t.slug] = sections;
  }
  return out;
}

/** Track slugs that have lyrics, for lists and prev/next links. */
export function tracksWithLyrics(album: Album) {
  return new Set(album.tracks.filter((t) => getRawLyrics(album, t)).map((t) => t.slug));
}

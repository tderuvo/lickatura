import { readFileSync } from 'node:fs';
import path from 'node:path';
import type { Album, Track } from '@/content/types';

/*
  Lyrics live as raw Suno text in content/lyrics/<album>/<NN>-<track>.txt
  (see content/lyrics/README.md). Server only: read at build time.
*/

export type LyricSection = {
  /** Suno's tag, e.g. "Verse 1", "Chorus". Undefined for lines before any tag. */
  label?: string;
  /** 'spoken' when Suno's notes for the section call for spoken word. */
  kind: 'chorus' | 'spoken' | 'instrumental' | 'other';
  lines: string[];
};

const SECTION =
  /^(intro|outro|verse|pre-?chorus|post-?chorus|chorus|refrain|hook|bridge|interlude|instrumental|break|breakdown|solo|drop|coda|end|final chorus)\b/i;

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

/** Suno text into sections: section tags give the shape, production notes are dropped. */
export function parseLyrics(raw: string): LyricSection[] {
  const sections: LyricSection[] = [];
  let current: LyricSection | undefined;

  for (const line of raw.split(/\r?\n/).map((l) => l.trim())) {
    const tag = line.match(/^\[(.+)\]$/);
    if (tag) {
      const inner = tag[1].trim();
      if (inner.length <= 30 && SECTION.test(inner)) {
        current = {
          label: inner,
          kind: /chorus|refrain|hook/i.test(inner) && !/pre-?chorus/i.test(inner) ? 'chorus' : 'other',
          lines: [],
        };
        sections.push(current);
      }
      // A production note: kept in the file, never shown. One calling for spoken word marks its section.
      if (current && !current.lines.length && /spoken|recited|narrat/i.test(inner)) current.kind = 'spoken';
      continue;
    }
    if (!line) continue;
    if (!current) {
      current = { kind: 'other', lines: [] };
      sections.push(current);
    }
    current.lines.push(line);
  }

  // Wordless instrumental sections show as a quiet marker; other empty ones are dropped.
  return sections.flatMap((s) => {
    if (s.lines.length) return [s];
    if (s.label && /instrumental|solo|interlude|break|drop/i.test(s.label)) return [{ ...s, kind: 'instrumental' as const }];
    return [];
  });
}

export function getLyrics(album: Album, track: Track) {
  const raw = getRawLyrics(album, track);
  return raw ? parseLyrics(raw) : undefined;
}

/** Track slugs that have lyrics, for lists and prev/next links. */
export function tracksWithLyrics(album: Album) {
  return new Set(album.tracks.filter((t) => getRawLyrics(album, t)).map((t) => t.slug));
}

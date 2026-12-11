# Lyrics

One plain-text file per song, pasted straight from Suno, exactly as it comes:

    content/lyrics/<album-slug>/<NN>-<track-slug>.txt

e.g. `noche-cubana/01-viviendo-a-traves-de-los-anos.txt`. The number and slug
match the track in `content/albums.ts`. A song without a file shows as
"coming soon" on its album's lyrics pages.

Keep Suno's brackets as they are; the site reads them (`lib/lyrics.ts`):

- **Section tags** such as `[Intro]`, `[Verse 1]`, `[Chorus]`, `[Bridge]`,
  `[Instrumental Break]` and `[Outro]` give the song its shape. They aren't
  printed: choruses are set apart, and wordless sections show as a quiet
  "instrumental".
- **Production notes**, any other bracketed line such as
  `[Bright Cuban tres guitar riff, ...]`, are kept in the file for the record
  but never shown. One exception: a note asking for spoken word (e.g.
  `[Spoken word, ...]`) right under a section tag marks that section as
  spoken, and the stanza after it is set apart from the sung lines.
- **Named sections** like `[Bridge — El Pregón de los Nueve Hermanos]` show
  their name ("El Pregón de los Nueve Hermanos") but not the tag.
- **Call and response**: lines starting `[Call — Sonero]` or
  `[Response — Coro]` lose the bracket, and the coro's answers are styled
  apart. A short label on its own line (`[Rhythmic spoken-sung call]`) sets
  the role of the line after it. Blank lines between stanzas are kept.
- **Spoken lines**: a line starting with a note like
  `[Spoken interjection, teasing giggle]` loses the bracket and is set in the
  spoken style, between the sung lines around it.

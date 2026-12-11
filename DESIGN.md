# Lickatura Project: design strategy

## The idea: the house and its guests

The Lickatura Project works like The Alan Parsons Project: one constant, with genres and musicians all over the place. The site follows the same idea.

- **The house** stays the same everywhere: crisp white paper, black ink and the fig. It's quiet, so any genre can hang on it.
- **The guests** are the albums, and each one is fully bespoke. There's no album template. Each album brings its own fonts, colours, layout and wordmark, matched to its genre and artwork.

This is a creative outlet, not a product. Any rule here can be broken whenever an album calls for it.

## The fig

- The fig is the project's mark, the way the Lips are the Stones'. Keep it simple: skin, stem, flesh, a dark heart and six seeds. It's cheeky by design (a double wink).
- The house version lives in `components/Fig.tsx`. It's drawn in `currentColor`, so it takes the colour of whatever page it sits on.
- Albums may redraw or restyle it. A different fig per album is welcome.
- The fig doesn't move: no animation on the mark. One deliberate exception (Tony's call): when the fresco fig on the landing page is unlocked, it gives a single one-second shake before Off The Menu opens.
- The favicon (`app/icon.svg`) is a simplified fig, without seeds and with heavier lines.

## There's no house wordmark

Each album gets its own lettering for "The Lickatura Project", matched to the album's vibe. The house has one wordmark of its own, used only on the landing page: *the* **Lickatura** PROJECT, set in Fraunces italic with its SOFT and WONK axes turned up (round, juicy, a little cheeky, like the fig).

## The landing page (`/`)

The landing page has white paper, the fig, the house wordmark and the album covers on the first screen, with no menus. Below the fold is a short "about" (the words live in `site.about` in `content/site.ts`), a first draft that will grow.

The covers are objects on a table, tilted as if just put down. On phones they zigzag down the page with the record peeking out of the sleeve. On laptops they sit side by side, and the record rolls out on hover. Each album sets its record label colour with `labelColor` in `content/albums.ts`. Covers can move; the fig can't.

**The fresco fig:** Off The Menu has no sleeve on the table. In its place a halved fig is sketched straight onto the wall (`components/FrescoFig.tsx`), in loose greyscale pen-and-ink after the fig drawn on the wall in the Noche Cubana cover photo. It has no frame and no ground, so it sits on whatever the page background is; its ink is `currentColor`, set by the wrapper's text colour. It's the same size and in the same spot as the sleeve, but untilted and without a shadow, because it's on the wall, not on the table. Only the fig's core (the seed cavity) opens Off The Menu, and it has to be coaxed: press on it and rub up and down, two full up-and-downs (four strokes of about 16px), by finger or mouse. Each stroke darkens the core a step, and letting go resets it. A tap or plain click does nothing. Once unlocked, the fig shakes for one second (`.fig-shake` in `app/globals.css`), then the album opens (`components/CoreDoor.tsx`). Keyboard and screen-reader activation (Enter) still opens it. The rest is just a drawing. It's permanent. Apart from that one shake it doesn't move; the core only darkens on hover and as it's rubbed. `FIG_DOOR` in `app/page.tsx` names the album behind it.

**Albums that live elsewhere:** an album with its own website goes on the table after the fig, as a sleeve with the record peeking out, just like the others. It links out in a new tab instead of opening an album world: no cover flight and no page here. These albums are listed in `content/elsewhere.ts` (title, artist, cover, link and `labelColor`), with covers in `public/elsewhere/`. The first is Echoes From The Past by The Shpacones, which links to shpacones.com.

**Opening an album:** clicking a sleeve opens it like a CD booklet. The front cover flies from the table to the top of the album page, using React `<ViewTransition>` with a shared name. Meanwhile the back cover unfolds out from behind it on the spine and settles flat on the left, giving the spread back | front. This lives in `components/CoverSpread.tsx` plus `.unfold-back` in `app/globals.css`. It's the one shared mechanic every album page opens with; set `backCover` in `content/albums.ts`. Clicking the fig flies the cover back to its sleeve.

## Album worlds (`/<slug>`)

Each album world is its own folder in `app/<slug>/`, containing:

- `layout.tsx`: the album's fonts, colours, theme colour, and the fig stamp that links home.
- `page.tsx`: the album's front page.
- Its own track list component (for example the cabaret programme or the menu).
- `lyrics/[track]/page.tsx`: lyrics, styled for that album.

What's shared is behaviour and data, not looks:

- `content/albums.ts`: titles, tracks, audio paths, lyrics.
- `hooks/useAlbumPlayer.ts`: a headless player. The album draws its own track list and controls.
- `components/AlbumCover.tsx`, `Verses.tsx`, `Vinyl.tsx`, `HomeFig.tsx`: unstyled or self-contained pieces.

| Album | World |
| --- | --- |
| Noche Cubana | A night in Havana. Bone on black, Bodoni italics, the track list as a cabaret programme. |
| Off The Menu | A summer night at the corner bar. Cream on burnt orange, Archivo Black, the track list as a menu with dotted leaders. |

## Adding an album

1. Put the cover and audio in `public/albums/<slug>/`.
2. Add an entry to `content/albums.ts`, including `labelColor`.
3. Create `app/<slug>/` and design its world from scratch. Copying another album's folder is fine as scaffolding; just make it its own.

## Later

Credits and liner notes, photo galleries for each album, an album-specific fig for each world, and custom audio controls in place of the native ones.

## Bands

An album can have a band (`band` in `content/albums.ts`: name plus members with nickname and instrument). Noche Cubana's is **Los Amantes de Fica**. Below the fold on the album page, the members are photos tacked to a Havana bar wall (`app/noche-cubana/Banda.tsx`): slightly crooked portraits with a bone border, the nickname in Caslon italic, and the name and instrument set like the programme. Selecting one opens the full sepia card in a dialog (arrows, swipe, Esc). "Banda" under "Lyrics" in the header jumps there. The photos are in `public/albums/<album>/band/`: `<slug>.jpg` is the full card, `<slug>-portrait.jpg` the cropped portrait. The Buena Vista Social Club photo in the source folder is mood reference only and is not used.

**Galleria:** an album can also have band snapshots (`gallery` in `content/albums.ts`: slug, caption, pixel size). On Noche Cubana they sit below the band, headed "Galleria / On the Road", as prints from an old photo album (`app/noche-cubana/Galleria.tsx`). Each print has a bone border with a deep bottom edge, its caption written there in Caslon italic, and sits slightly crooked. Wide prints take two thirds of a row and tall ones a third; two wide prints in a row share it half and half, and a print left alone in its row is centred. The photos stay as shot, sepia and colour mixed, like a real album. Selecting a print opens the same viewer as the band wall (`PhotoViewer.tsx`), with the caption under the photo. "Galleria" under "Banda" in the header jumps there. The files are `public/albums/<album>/galleria/<slug>.jpg`, at most 1600px on the long side.

## Lyrics

Lyrics are kept as raw Suno text, one file per song, in `content/lyrics/<album>/<NN>-<track>.txt` (see `content/lyrics/README.md`). `lib/lyrics.ts` reads them at build time. Suno's section tags give a song its shape, and its production notes are kept in the file but never shown. `components/LyricSheet.tsx` renders the sections, and each album styles them.

Each album has the word "Lyrics" in its header, set in the album's own type, that leads to the album's lyrics index at `/<album>/lyrics`. On Noche Cubana that's the *Cancionero*; on Off The Menu it's a menu card. Every song has its own page at `/<album>/lyrics/<track>`, with previous/next links. Songs without lyrics yet show as "pronto" or "soon". This is the plain first version that gets the words captured; synced lines are still to be explored.

**English translations (Noche Cubana):** each song can have `<NN>-<track>.en.txt` next to it. It's the English meaning of the Spanish (not the Off The Menu versions, which Tony rewrote), repeating the Spanish section tags with one English line per Spanish line. `lib/lyrics.ts` pairs them, and the build fails, naming the song, if the counts drift apart. A switch, "Español · Both · English", sits above the lyrics on the song pages and in the read-along. It defaults to **Both** (English under each Spanish line, smaller and quieter) and is remembered across songs and visits (`hooks/useLyricLang.ts`). Songs without a translation show no switch.

**Read-along on the album page:** next to the track list, the playing song's lyrics show automatically: the *Cancionero* page on Noche Cubana and a "Now serving" card on Off The Menu. They sit side by side on laptops and one above the other on phones. `components/ReadAlong.tsx` scrolls them in proportion to how far through the song it is (`progress` from `useAlbumPlayer`). That's an approximation without timestamps, so it drifts in long solos. Scrolling by hand pauses the following for 5 seconds. Each album's lyric styling lives in `app/<album>/lyricStyle.ts`, shared by the read-along and the song pages.

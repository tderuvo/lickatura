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
- The fig doesn't move: no animation on the mark.
- The favicon (`app/icon.svg`) is a simplified fig, without seeds and with heavier lines.

## There's no house wordmark

Each album gets its own lettering for "The Lickatura Project", matched to the album's vibe. The house speaks only through the fig.

## The landing page (`/`)

The landing page has white paper, the fig and the album covers. There are no menus and no words.

The covers are objects on a table, tilted as if just put down. On phones they zigzag down the page with the record peeking out of the sleeve. On laptops they sit side by side, and the record rolls out on hover. Each album sets its record label colour with `labelColor` in `content/albums.ts`. Covers can move; the fig can't.

**The fresco fig:** Off The Menu has no sleeve on the table. In its place hangs a fresco fig (`components/FrescoFig.tsx`): a broken fragment of Pompeian wall plaster, with the house fig ripe and split open between two leaves. It's the same size and in the same spot as the sleeve it replaced. Only the fig's dark heart is a link, a secret door into Off The Menu; the rest is just a painting. It's permanent. Like every fig it doesn't move, and only the heart's colour answers a hover. `FIG_DOOR` in `app/page.tsx` names the album behind it.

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

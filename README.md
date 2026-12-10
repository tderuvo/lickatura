# Lickatura Project

Site for the Lickatura Project, a solo album project. Next.js 16 (App Router) + Tailwind v4, deployed on Netlify from `main`.

```bash
npm install
npm run dev   # http://localhost:3000
```

## Where things live

| What | Where |
| --- | --- |
| Site name, tagline, nav | `content/site.ts` |
| Albums, track lists, lyrics | `content/albums.ts` (newest first) |
| Gallery photos | `content/gallery.ts` + image files in `public/gallery/` |
| Album audio and covers | `public/albums/<album-slug>/` (`cover.jpg`, `audio/*.mp3`) |
| Colors and fonts | `@theme` block in `app/globals.css` |

## Routes

- `/` home, featuring the latest album
- `/music` all albums; `/music/[album]` album page with the player
- `/lyrics` all lyrics; `/lyrics/[album]/[track]` one song
- `/gallery` photos
- `/about`

## Adding an album

1. Add files under `public/albums/<slug>/`.
2. Add an entry at the top of `albums` in `content/albums.ts`, with `src` and `lyrics` per track.

Album and lyrics pages are prerendered at build time from that list.

## Deploying

Pushing to `main` deploys to production on Netlify.

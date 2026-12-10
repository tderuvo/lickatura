# Lickatura Project

Site for the Lickatura Project, a solo album project. Next.js 16 (App Router) + Tailwind v4, deployed on Netlify from `main`.

```bash
npm install
npm run dev   # http://localhost:3000
```

## How it's built

See **[DESIGN.md](DESIGN.md)** for the design strategy. In short: the landing page is white paper, the fig and the album covers. Each album has its own bespoke world in `app/<slug>/`.

| What | Where |
| --- | --- |
| Albums, track lists, lyrics, label colours | `content/albums.ts` |
| Album covers and audio | `public/albums/<slug>/` (`cover.jpg`, `audio/*.mp3`) |
| The fig (logo) | `components/Fig.tsx`, favicon in `app/icon.svg` |
| An album's world | `app/<slug>/` (layout, page, track list, lyrics) |
| Shared player behaviour | `hooks/useAlbumPlayer.ts` |
| House colours | `@theme` block in `app/globals.css` |

## Routes

- `/` landing page: the fig and the album covers
- `/noche-cubana`, `/off-the-menu` album worlds
- `/<album>/lyrics/<track>` lyrics for one song

## Deploying

Pushing to `main` deploys to production on Netlify.

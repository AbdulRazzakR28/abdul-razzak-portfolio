# Abdul Razzak R · Portfolio 2

Run `npm ci` and `npm run dev` in this directory. Open http://localhost:3000. Run `npm run build` to generate the static export in `out/`. Serve that folder at the root of a static web host, or preview it with `python3 -m http.server 3188 --directory out`.

The résumé, original ten-second introduction in MP4 and WebM formats and portrait are bundled under public. Watch intro opens the video on demand. The source clip is framed from the torso up. The optional Python media builder requires ffmpeg, ffprobe and NumPy. For a new clip, run `python3 scripts/build-hero-assets.py intro.mov --crop 768:602:255:0 --photo portrait.jpg` after adjusting the crop to your footage. Back up current media before rebuilding.

Edit src/lib/data.ts for projects, job history, skills and achievements. The page composition and introduction are in src/components/Studio.tsx. The interactive Three.js technology spiral and shader are in Sculpture.tsx. The palette, responsive layouts, flips and perspective transitions are in src/app/studio.css. The header motion control and system preference reduce decorative movement. A static logo grid appears when WebGL2 is unavailable.

The About card flips, Skills switches categories, Work opens a project detail panel, Experience and Achievements use perspective transitions, and Contact features a rotating symbol. The original résumé contains no certifications or personal GitHub URL.

Self-hosted Inter Tight, Instrument Serif and JetBrains Mono licenses are in src/fonts. Simple Icons source license is in public/logos. Trademarks belong to their respective owners.

## GitHub Pages

Run `npm ci` and `sh scripts/pages.sh` on macOS or Linux with rsync. Commit docs/ alongside source changes and push to main. Pages serves /docs with .nojekyll.

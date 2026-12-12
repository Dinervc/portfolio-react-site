# Adrian Petrovic

The compact, bilingual edition of my portfolio. The featured images are real MoteKit and Horizon renders. This site uses stills so the projects are accessible without WebGPU.

Run `npm ci` with Node 24, then `npm run dev`. Run `npm run lint` and `npm run build` before sending changes. Vite writes the static site to `dist/`.

## Updating the site

- Keep the project order, year, stack and links in `src/content/projects.json`. A project with an image appears in the featured pair. Put the image in `public/project-images/`.
- Give each project a matching name and description in both language files. The language switch remembers the selection when storage is available.
- The shared palette and spacing live in `src/vendor/motekit/theme.css`, copied from MoteKit's `web/theme.css` with its MIT licence. Keep page layout in `src/App.css`.

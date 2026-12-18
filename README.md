# Mote Linux website

Static GitHub Pages site. Run `npm run build` with Node.js 20+ and commit the generated index.html alongside sources. No dependency installation or runtime server required.

- Page structure: build.mjs, HTML sections in src/sections. Use data-en on leaf elements for translations.
- Interaction: site.js, including the native mote-gallery Web Component.
- Wallpaper metadata: src/catalog.mjs. Supply art/<id>.webp for previews and art/<id>.png for 4K downloads.
- To regenerate the glass series from mote.svg, run `node src/art.mjs`, then use rsvg-convert for PNG and pipe its 1600px-wide output to cwebp for previews.

Design page: src/sections/design.mjs, src/design.css. Copy the versioned files, LICENSE and SHA256SUMS into downloads/<version>/ before building. Set version in src/sections/design.mjs. The font URL follows that version. Cursor thumbnails and hotspots live in design-assets/pointers and pointers.json, and individual SVG files in design-assets/icons.

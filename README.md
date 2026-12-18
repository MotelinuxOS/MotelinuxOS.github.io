# Mote Linux website

Static GitHub Pages site. Run `npm run build` with Node.js 20+ and commit the generated `index.html`, `desktop.html`, `innovation.html`, `design.html`, `progress.html`, `faq.html` and their `en/` counterparts alongside sources. No dependency installation or runtime server required.

- Page structure: build.mjs, HTML sections in src/sections. The site is multipage: Overview (`index.html` + terminal illustration), Desktop (`desktop.html`), Innovations (`innovation.html`, rendered by `src/sections/innovation.mjs`), Design (`design.html` + wallpapers), Progress (`progress.html`, rendered by `src/sections/progress.mjs` with roadmap diagrams and goal band) and FAQ (`faq.html`); each is rendered at build time for every locale.
- Progress copy lives in `src/locales/*.json` (`progress.*`). Sync status wording with the repository before publishing; VM/hardware acceptance items must not be described as released.
- Copy/i18n: all text lives in `src/locales/zh.json` and `src/locales/en.json` with the same flat key set (missing/extra keys fail the build). Templates use `{{t:key}}` placeholders (HTML-escaped) and `{{base}}` for relative paths. Dynamic sections (`design.mjs`, `walls.mjs`) receive a `t(key, vars)` translator and escape every value. Chinese pages are written to the site root, English pages to `en/`; the language switch is a plain link between them (site.js preserves the current hash). There is no runtime DOM translation.
- Build checks: checksum verification for `downloads/<version>/`, locale key parity, `data-en` regression guard, Mote Display SC glyph coverage for all locale copy and rendered text, and local `href`/`src`/CSS `url()` target validation for every generated page.
- Typography: Mote Display SC 0.4 is applied site-wide through `fonts/MoteDisplaySC-Web.woff2` (compact subset); the terminal demo and ASCII art keep a monospace stack for alignment. Full font bundle: `fonts/MoteDisplaySC-0.4.zip`; regenerate the subset from `../mote-design` with `python3 src/display/web-subset.py --site ../mote-site` after build/HTML text changes. The build fails if copy uses a character missing from `fonts/MoteDisplaySC-Web.coverage.json`.
- Interaction: site.js, including the native mote-gallery Web Component and mobile menu.
- Wallpaper metadata: src/catalog.mjs (ids plus localized display names). Supply art/<id>.webp for previews and art/<id>.png for 4K downloads.
- To regenerate the glass series from mote.svg, run `node src/art.mjs`, then use rsvg-convert for PNG and pipe its 1600px-wide output to cwebp for previews.

Design page: src/sections/design.mjs, src/design.css. Copy the versioned files, LICENSE and SHA256SUMS into downloads/<version>/ before building. Set version in src/sections/design.mjs. Mote Display SC 0.4 lives under fonts/ with its notice and OFL license (`MoteDisplaySC-NOTICE.txt`, `OFL-1.1.txt`). Cursor thumbnails and hotspots live in design-assets/pointers and pointers.json, and individual SVG files in design-assets/icons.

## 授权与界面

本次网格版起，Mote 自有且有权授权的新增代码与设计采用 [Mote 自研内容许可 1.0](MOTE-LICENSE.txt)。不改变已有授权，特别是 downloads/ 下的 0.1.0、0.2.0 及其源素材仍适用原 MIT 许可。不得用新条款覆盖旧包。
页面采用近黑底、暖白字、蓝紫强调、细线网格、直角控件，不使用圆角卡片或胶囊按钮。

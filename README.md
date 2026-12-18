# Mote Linux website

Static GitHub Pages site. Run `npm run build` with Node.js 20+ and commit the generated index.html alongside sources. No dependency installation or runtime server required.

- Page structure: build.mjs, HTML sections in src/sections. Use data-en on leaf elements for translations.
- Interaction: site.js, including the native mote-gallery Web Component.
- Wallpaper metadata: src/catalog.mjs. Supply art/<id>.webp for previews and art/<id>.png for 4K downloads.
- To regenerate the glass series from mote.svg, run `node src/art.mjs`, then use rsvg-convert for PNG and pipe its 1600px-wide output to cwebp for previews.

Design page: src/sections/design.mjs, src/design.css. Copy the versioned files, LICENSE and SHA256SUMS into downloads/<version>/ before building. Set version in src/sections/design.mjs. The SC font preview is separately licensed and stored under fonts/ Cursor thumbnails and hotspots live in design-assets/pointers and pointers.json, and individual SVG files in design-assets/icons.

## 授权与界面

本次网格版起，Mote 自有且有权授权的新增代码与设计采用 [Mote 自研内容许可 1.0](MOTE-LICENSE.txt)。不改变已有授权，特别是 downloads/ 下的 0.1.0、0.2.0 及其源素材仍适用原 MIT 许可。不得用新条款覆盖旧包。
页面采用近黑底、暖白字、蓝紫强调、细线网格、直角控件，不使用圆角卡片或胶囊按钮。

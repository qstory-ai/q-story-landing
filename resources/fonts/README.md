# Landing font source

The source is Pretendard Variable 1.3.9, distributed under the SIL Open Font License in `OFL.txt`.

- Upstream: https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/variable/woff2/PretendardVariable.woff2
- Original SHA-256: `9599f12fd42fc0bce1cd50b47a0c022e108d7aa64dd0d1bb0ed44f3282d900b4`
- `qstory-ui-source.woff2` has only the font names changed to **QStory UI** / **QStoryUI** using fontTools. Glyphs, metrics and variation axes are unchanged. The renamed source permits distributing generated subsets without using the reserved font name for a modified font.
- `pretendard-fallback.css` is the upstream 1.3.9 dynamic subset stylesheet with relative URLs resolved to the pinned upstream CDN. It is bundled into our stylesheet; no external stylesheet is requested. These original font files are fetched only for characters absent from the landing subset, such as arbitrary text typed in the inquiry form.

`npm run fonts:build` uses the vendored source, without fetching fonts, to generate a WOFF2 for text in both HTML pages and source JS/CSS. Vite fingerprints the generated font for caching. The full source font is not shipped to visitors. The font license is copied to `/fonts/OFL.txt`.

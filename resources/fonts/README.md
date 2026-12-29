# Landing font source

## Current Figma design

The landing uses the original NanumSquareRound glyphs at weights 400/700/800
and Nanum Gothic at 800. Their SIL Open Font License is in `Nanum-OFL.txt`.
The source fonts below have only their name records changed to **QStory Round**
and **QStory Gothic** with fontTools, to respect the reserved font names when
distributing subsets. Glyph shapes and metrics are unchanged.

| Vendored source | Upstream | Original SHA-256 |
| --- | --- | --- |
| `round-regular-source.woff2` | https://hangeul.pstatic.net/hangeul_static/webfont/NanumSquareRound/NanumSquareRoundR.woff2 | `3127eb6b4cf10a0a840d204d613f610bbbd7f8a7ce82c0f81d04713760f81758` |
| `round-bold-source.woff2` | https://hangeul.pstatic.net/hangeul_static/webfont/NanumSquareRound/NanumSquareRoundB.woff2 | `4e8692a08d6c323f1bffb3641c7276d9c4bc8fa2891d78b02acc972776228600` |
| `round-extrabold-source.woff2` | https://hangeul.pstatic.net/hangeul_static/webfont/NanumSquareRound/NanumSquareRoundEB.woff2 | `31257cefdd0cec677b8278086e1d43fdfffb004ab40f96bd1aceda2e8d2f8e42` |
| `gothic-extrabold-source.woff2` | https://github.com/google/fonts/blob/main/ofl/nanumgothic/NanumGothic-ExtraBold.ttf | `5c4568e5295a8c52bc30e7efa1ea6d2de43556268ef42daba93540a1ece691ae` |

`npm run fonts:build` uses these vendored sources without network access. It
includes the characters in both HTML pages and source JS/CSS in generated WOFF2
files. Vite fingerprints the fonts, and both pages preload the two main weights.
The original NanumSquareRound is fetched only for characters outside that subset,
such as text typed into the inquiry form. Symbols absent from the original font
fall through to the system font without downloading the full original first.
The license is served at `/fonts/Nanum-OFL.txt`. Naver's current copyright notice
is from https://help.naver.com/service/30016/contents/18088?lang=ko&osType=PC;
the Nanum Gothic notice and OFL text are from Google Fonts' `ofl/nanumgothic/OFL.txt`.

## Winter banner (Figma 3443:12239, 2026-12-28)

The second hero slide uses two more OFL fonts. Like the files above, only their
name records were changed with fontTools: Cafe24 Ssurround Bold became
**QStory Title** and Nanum Pen Script became **QStory Pen**. Glyphs and metrics
are unchanged. The app's winter detail page uses the same pair
(FE `docs/adr/2026-12-28-겨울-상세-글꼴.md`). Gmarket Sans is replaced by
QStory Round for the same reason.

Since 2026-12-29 the handwriting follows Figma: the envelope names use Ownglyph
PDH (온글잎 박다현체) and the book cover title uses Ownglyph ryurue (온글잎 류류체).
QStory Pen stays next in the font stack as a fallback.

These two are not OFL. The noonnu license notice forbids modifying, copying,
redistributing or selling the font files, so the files are kept byte for byte as
downloaded: no subsetting, no renaming, no conversion. `fonts:build` does not touch
them. `src/home.css` declares them with `font-display: swap` and Vite serves the
original files under a hashed name. They are not preloaded. Do not run them through
`subset-font` or fontTools.

| File | Upstream | SHA-256 |
| --- | --- | --- |
| `Ownglyph_ParkDaHyun.woff2` | noonnu jsDelivr distribution (user approved, 2026-12-29) | `7bff40b561f5da1129b247e4e0834cc6cfa31059e8c992d5bd56d8afdfad4544` |
| `Ownglyph_ryurue-Rg.woff2` | noonnu original (user approved, 2026-12-29) | `7b6071ab97a538b51b499a5e7c7356822856d212d877f70cdf026794efca2403` |

## Earlier Pretendard design (unused sources retained)

The source is Pretendard Variable 1.3.9, distributed under the SIL Open Font License in `OFL.txt`.

- Upstream: https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/packages/pretendard/dist/web/variable/woff2/PretendardVariable.woff2
- Original SHA-256: `9599f12fd42fc0bce1cd50b47a0c022e108d7aa64dd0d1bb0ed44f3282d900b4`
- `qstory-ui-source.woff2` has only the font names changed to **QStory UI** / **QStoryUI** using fontTools. Glyphs, metrics and variation axes are unchanged. The renamed source permits distributing generated subsets without using the reserved font name for a modified font.
- `pretendard-fallback.css` is the upstream 1.3.9 dynamic subset stylesheet with relative URLs resolved to the pinned upstream CDN. It is bundled into our stylesheet; no external stylesheet is requested. These original font files are fetched only for characters absent from the landing subset, such as arbitrary text typed in the inquiry form.

These Pretendard files are retained for the earlier design; the current build
does not include or preload them.

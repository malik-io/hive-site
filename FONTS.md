# Fonts — Twilight Hive (Dec 5, 2026 rebuild)

Self-hosted, $0, open licenses only. No external font services at runtime.

| Role | Face | File(s) | License | Why |
|---|---|---|---|---|
| Display / covers / headlines | **Libre Franklin** (variable, wght 100–900) | `assets/fonts/librefranklin.woff2` | SIL OFL 1.1 (Libre Franklin is an OFL revival of Franklin Gothic) | Wide American grotesk with a recognizable silhouette — the R and G have actual character; reads as editorial, not as a printer-offline dialog. |
| Reading / Journal story text | **Newsreader** (variable, wght + optical size, roman + italic) | `assets/fonts/newsreader.woff2`, `assets/fonts/newsreader-italic.woff2` | SIL OFL 1.1 | Warm editorial serif built for long reading at text sizes. |
| Controls / UI | System sans stack (inherited) | — | — | Quiet, native, fast. Controls should not perform. |
| Data | `ui-monospace` stack | — | — | Dates, measurements, and source IDs only. It no longer has custody of the jokes. |

Files are the Google Fonts latin subsets of the variable fonts, downloaded
Dec 5, 2026 and committed to the repo; the sites make no request to
fonts.googleapis.com or fonts.gstatic.com at runtime.

License texts ship in the repo next to the fonts:
`assets/fonts/LibreFranklin-OFL.txt` (for librefranklin.woff2) and
`assets/fonts/Newsreader-OFL.txt` (for newsreader.woff2 and
newsreader-italic.woff2), each carrying the font's own copyright line as
read from the font files' name tables.

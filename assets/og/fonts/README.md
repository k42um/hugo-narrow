# Social card fonts

These are build inputs. Hugo renders the text into PNGs without sending font files to readers.

| Asset | Upstream | Preparation |
| --- | --- | --- |
| inter.ttf | [Inter](https://github.com/google/fonts/tree/main/ofl/inter) | FontTools 4.69.1 static instance, wght 700, default opsz |
| noto.ttf | [Noto Sans JP](https://github.com/google/fonts/tree/main/ofl/notosansjp) | FontTools 4.69.1 static instance, wght 850 |
| biz.ttf | [BIZ UDPGothic](https://github.com/google/fonts/tree/main/ofl/bizudpgothic) | Regular, weight 400 |

Retain each corresponding OFL file when distributing the fonts.

The keys in `widths.json` are Unicode characters. Values are horizontal advances from the font's best cmap and hmtx table, rounded to thousandths of an em. For Inter, include code points U+0020 through U+024F. For the Japanese fonts, include non-default advances from U+0020 through U+30FF. Other characters are estimated at one em. Regenerate the metrics when changing fonts.

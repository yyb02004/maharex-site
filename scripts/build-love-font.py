"""Subset a licensed font for the invitation's fixed copy.

Usage: python scripts/build-love-font.py /path/to/GowunBatang-Regular.ttf
Requires fonttools and brotli. Run again when the invitation copy changes.
"""

from pathlib import Path
import re
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

root = Path(__file__).resolve().parents[1]
text = "".join(path.read_text(encoding="utf-8") for path in (root / "app/love").glob("*.tsx"))
source = Path(sys.argv[1])
font = TTFont(source)
family = {
    "GowunBatang-Regular": "GowunBatang",
    "NanumBrushScript-Regular": "SpringLetter",
    "Allura-Regular": "Allura",
}[source.stem]
if family == "SpringLetter":
    # Only the cover and section headings use the brush lettering.
    headings = re.findall(r"<(h[12]|SectionHeading)\b[^>]*>(.*?)</\1>", text, re.DOTALL)
    text = "".join(copy for _, copy in headings)
characters = set(map(ord, text)) | set(range(32, 127))
options = subset.Options()
options.flavor = "woff2"
options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 13, 14]
options.name_legacy = True
subsetter = subset.Subsetter(options=options)
subsetter.populate(unicodes=characters)
subsetter.subset(font)
if family == "SpringLetter":
    # A subset is a modified font. Keep the original copyright and license,
    # but give it its own name to respect the reserved font names in the OFL.
    names = font["name"]
    renamed = {
        1: "Spring Letter",
        3: "SpringLetter-Regular",
        4: "Spring Letter Regular",
        6: "SpringLetter-Regular",
    }
    for record in names.names:
        if record.nameID in renamed:
            record.string = renamed[record.nameID].encode(record.getEncoding())
font.flavor = "woff2"
destination = root / "public/love/fonts" / f"{family}-Regular.woff2"
font.save(destination)
print(f"Saved {destination.name}: {destination.stat().st_size:,} bytes")

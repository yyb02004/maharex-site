# Invitation fonts

Gowun Batang Regular is from the [Google Fonts source repository](https://github.com/google/fonts/tree/main/ofl/gowunbatang), licensed under the SIL Open Font License in `OFL-GowunBatang.txt`.

Gowun Batang is used for Korean names, dates and invitation prose. Visitor-written content and form controls use the system sans-serif font.

`SpringLetter-Regular.woff2` is the locally renamed subset of [Nanum Brush Script](https://github.com/google/fonts/tree/main/ofl/nanumbrushscript) used for the announcement and Korean headings. Its original license is in `OFL-NanumBrushScript.txt`.

The English names and closing signature use [Allura](https://github.com/google/fonts/tree/main/ofl/allura), with the license in `OFL-Allura.txt`.

After changing the fixed copy, regenerate the corresponding web fonts with fonttools and brotli installed. The script includes ASCII and characters from the invitation source files. Spring Letter uses only ASCII and the text inside `h1`, `h2` and `SectionHeading` elements.

```sh
python scripts/build-love-font.py /path/to/GowunBatang-Regular.ttf
python scripts/build-love-font.py /path/to/NanumBrushScript-Regular.ttf
python scripts/build-love-font.py /path/to/Allura-Regular.ttf
```

The existing Cormorant Garamond files use the license in `OFL-CormorantGaramond.txt`.

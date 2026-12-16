"""Rebuild kanji-draw/strokes.js from animCJK data.

Usage (from the repo root):
    curl -O https://raw.githubusercontent.com/parsimonhi/animCJK/master/graphicsJa.txt
    python3 tools/build-strokes.py graphicsJa.txt

Picks every kanji listed in kanji/data.js and keeps only what Hanzi Writer needs
(stroke outlines and median lines). The data is under the Arphic Public License.
"""
import json
import re
import sys

source = sys.argv[1]
data_js = open('kanji/data.js', encoding='utf-8').read()
wanted = set(re.findall(r"\['(.)','", data_js))

strokes = {}
for line in open(source, encoding='utf-8'):
    entry = json.loads(line)
    if entry['character'] in wanted:
        strokes[entry['character']] = {'strokes': entry['strokes'], 'medians': entry['medians']}

missing = sorted(wanted - strokes.keys())
if missing:
    print('No stroke data for:', ''.join(missing))

lines = [f'  {json.dumps(k, ensure_ascii=False)}: {json.dumps(v, separators=(",", ":"))}' for k, v in strokes.items()]
with open('kanji-draw/strokes.js', 'w', encoding='utf-8') as out:
    out.write('// Stroke shapes for the kanji in ../kanji/data.js, in Hanzi Writer format.\n')
    out.write('// Source: animCJK graphicsJa.txt (github.com/parsimonhi/animCJK), derived from Arphic fonts.\n')
    out.write('// License: Arphic Public License, see LICENSE-strokes.txt. Rebuild with tools/build-strokes.py.\n')
    out.write('window.KANJI_STROKES = {\n' + ',\n'.join(lines) + '\n};\n')
print(f'Wrote {len(strokes)} kanji.')

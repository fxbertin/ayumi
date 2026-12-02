#!/usr/bin/env python3
# Gera data/kana-tracos.js a partir do KanjiVG (https://kanjivg.tagaini.net, github.com/KanjiVG/kanjivg).
# KanjiVG: © Ulrich Apel, licença CC BY-SA 3.0. O arquivo gerado herda essa licença.
# Uso (da raiz do projeto): python3 tools/gen-kana-tracos.py
import re, json, urllib.request, sys
HI = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをんがぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽゃゅょっ"
KA = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンガギグゲゴザジズゼゾダヂヅデドバビブベボパピプペポャュョッー"
URL = "https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/%05x.svg"
out = {}
for ch in HI + KA:
    svg = urllib.request.urlopen(URL % ord(ch), timeout=30).read().decode("utf8")
    g = svg.split('<g id="kvg:StrokeNumbers')[0]
    paths = re.findall(r'<path id="kvg:%05x-s(\d+)"[^>]*? d="([^"]+)"' % ord(ch), g)
    paths.sort(key=lambda p: int(p[0]))
    assert [int(p[0]) for p in paths] == list(range(1, len(paths) + 1)), ch
    out[ch] = [p[1] for p in paths]
head = """// Traços de hiragana e katakana (ordem e caminho de cada traço), no espaço 109x109 do KanjiVG.
// Origem: KanjiVG (https://kanjivg.tagaini.net, https://github.com/KanjiVG/kanjivg), copyright © 2009-2011 Ulrich Apel.
// Licença: Creative Commons Attribution-Share Alike 3.0 (https://creativecommons.org/licenses/by-sa/3.0/).
// Este arquivo é uma adaptação (só os caminhos dos traços, sem os números) e é distribuído sob a mesma licença CC BY-SA 3.0.
// Gerado por tools/gen-kana-tracos.py; não editar à mão.
"""
body = "const KANA_TRACOS={\n" + ",\n".join(json.dumps(k, ensure_ascii=False) + ":" + json.dumps(v, ensure_ascii=False, separators=(",", ":")) for k, v in out.items()) + "\n};\n"
open("data/kana-tracos.js", "w", encoding="utf8").write(head + body)
print(len(out), "caracteres,", sum(len(v) for v in out.values()), "traços")

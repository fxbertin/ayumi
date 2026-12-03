#!/usr/bin/env python3
# Gera data/kanji-tracos-<nivel>.js (traços do KanjiVG) para os kanji de um nível de data/kanji.js.
# KanjiVG: https://kanjivg.tagaini.net, © Ulrich Apel, licença CC BY-SA 3.0. O arquivo gerado herda essa licença.
# Uso (da raiz do projeto): python3 tools/gen-kanji-tracos.py N5   (N5, N4, N3, N2 ou N1; precisa de rede)
import re, json, sys, urllib.request, concurrent.futures as cf
lv = (sys.argv[1] if len(sys.argv) > 1 else "N5").upper()
src = open("data/kanji.js", encoding="utf8").read()
chars = re.findall(r'^\["(.)","%s"' % lv, src, flags=re.M)
if not chars: sys.exit("nenhum kanji no nível " + lv)
URL = "https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/%05x.svg"
def get(ch):
    for _ in range(3):
        try:
            svg = urllib.request.urlopen(URL % ord(ch), timeout=30).read().decode("utf8")
            g = svg.split('<g id="kvg:StrokeNumbers')[0]
            ps = sorted(re.findall(r'<path id="kvg:%05x-s(\d+)"[^>]*? d="([^"]+)"' % ord(ch), g), key=lambda p: int(p[0]))
            assert [int(p[0]) for p in ps] == list(range(1, len(ps) + 1)), ch
            return ch, [p[1] for p in ps]
        except Exception as e: err = e
    sys.exit("falhou em %s: %s" % (ch, err))
with cf.ThreadPoolExecutor(8) as ex: out = dict(ex.map(get, chars))
head = """// Traços de kanji %s (ordem e caminho de cada traço), no espaço 109x109 do KanjiVG.
// Origem: KanjiVG (https://kanjivg.tagaini.net, https://github.com/KanjiVG/kanjivg), copyright © 2009-2011 Ulrich Apel.
// Licença: Creative Commons Attribution-Share Alike 3.0 (https://creativecommons.org/licenses/by-sa/3.0/).
// Este arquivo é uma adaptação (só os caminhos dos traços, sem os números) e é distribuído sob a mesma licença CC BY-SA 3.0.
// Gerado por tools/gen-kanji-tracos.py %s; não editar à mão.
""" % (lv, lv)
body = "const KANJI_TRACOS_%s={\n" % lv + ",\n".join(json.dumps(k, ensure_ascii=False) + ":" + json.dumps(v, ensure_ascii=False, separators=(",", ":")) for k, v in out.items()) + "\n};\n"
open("data/kanji-tracos-%s.js" % lv.lower(), "w", encoding="utf8").write(head + body)
print(lv, len(out), "kanji,", sum(len(v) for v in out.values()), "traços")

// Valida data/aventura.js (aventura.html). Uso: node valaventura.js (deve terminar com "erros 0").
// Confere: linhas (leitura nos kanji, significado nas palavras), objetos e verbos em data/words.js, regras e saídas coerentes,
// e explora TODOS os estados alcançáveis (BFS): o fim precisa ser alcançável de qualquer estado e todo objeto precisa poder ser usado.
const fs = require("fs"), path = require("path");
const A = require("./data/aventura.js");
const C = new Function(fs.readFileSync(path.join(__dirname, "data/words.js"), "utf8") + ";return CATEGORIES")();
const widx = new Set(); C.forEach(c => c.words.forEach(w => widx.add(w[0] + "|" + w[1])));
let erros = 0; const err = m => { erros++; console.log("ERRO: " + m); };
const KAN = /[\u4e00-\u9faf]/;
A.VERBS.forEach(v => { if (!widx.has(v[0] + "|" + v[1])) err("verbo fora de words.js: " + v[0] + "|" + v[1]); });
let linhas = 0, palavras = 0;
const linha = (s, onde) => {
  if (typeof s !== "string" || !s) return err("linha vazia em " + onde);
  linhas++;
  A.parse(s).forEach(w => {
    palavras++; const t = A.strip(w.t);
    if (!t) err("palavra vazia em " + onde);
    if (!w.r && KAN.test(t)) err(`kanji sem leitura "${t}" em ${onde}`);
    if (!w.m && !A.FW[t]) err(`"${t}" sem significado e fora de FW em ${onde}`);
  });
};
linha(A.FAIL, "FAIL"); linha(A.LOCKED, "LOCKED");
const ids = A.SCENES.map(s => s.id), flagsUsadas = new Set(), flagsDadas = new Set();
A.SCENES.forEach(sc => {
  const w = sc.id;
  linha(sc.goal, w + ".goal"); if (!sc.goalPt) err("sem goalPt em " + w);
  if (sc.hints.length < 2 || sc.hints.length > 3) err(`${w}: 2 ou 3 pistas (tem ${sc.hints.length})`);
  sc.hints.forEach((h, i) => linha(h, `${w}.hints[${i}]`));
  const oid = new Set();
  sc.objs.forEach(o => {
    if (oid.has(o.id)) err(`objeto repetido ${o.id} em ${w}`); oid.add(o.id);
    if (!widx.has(o.w)) err(`objeto fora de words.js: ${o.w} (${w})`);
    if (o.x < 0 || o.y < 0 || o.x + o.wd > 400 || o.y + o.h > 240) err(`objeto fora do quadro 400x240: ${o.id} (${w})`);
    linha(o.look, `${w}.${o.id}.look`);
    if (o.go && !ids.includes(o.go)) err("cena inexistente: " + o.go);
    if (o.go && o.lock) flagsUsadas.add(o.lock);
    if (o.show) flagsUsadas.add(o.show);
    if (o.take) flagsDadas.add("got:" + o.id);
    [o.art, o.art2].forEach(g => { if (g !== undefined && (typeof g !== "string" || /<svg|<script|href|url\((?!#)|\son[a-z]+=|<image/i.test(g) || !g.includes("<"))) err(`arte inválida em ${w}.${o.id}`); });
    if (o.art2 && !o.on) err(`art2 sem marca "on" em ${w}.${o.id}`); if (o.on) flagsUsadas.add(o.on);
  });
  sc.rules.forEach((r, i) => {
    const x = `${w}.rules[${i}]`; linha(r.say, x + ".say");
    const v = A.VERBS.find(q => q[0] === r.v);
    if (!v) err("verbo inválido em " + x);
    if (r.o && !sc.objs.some(o => o.id === r.o)) err(`objeto ${r.o} não existe em ${x}`);
    if (r.it && !A.find(r.it)) err(`item ${r.it} não existe em ${x}`); else if (r.it && !A.find(r.it).take) err(`item ${r.it} não pode ir à mochila (${x})`);
    if (v && r.it && !v[3].includes("i")) err(`verbo ${r.v} não é de item (${x})`);
    if (v && !r.it && !v[3].includes("o") && r.o) err(`verbo ${r.v} não é de objeto (${x})`);
    (r.need || []).concat(r.not || []).forEach(f => flagsUsadas.add(f)); (r.set || []).forEach(f => flagsDadas.add(f));
  });
  if (sc.done) { flagsUsadas.add(sc.done); if (!sc.rules.some(r => (r.set || []).includes(sc.done))) err(`ninguém marca "${sc.done}" em ${w}`); }
  if (sc.dark) flagsUsadas.add(sc.dark);
  if (sc.bg !== undefined && (typeof sc.bg !== "string" || /<svg|<script|href|url\((?!#)|\son[a-z]+=|<image/i.test(sc.bg) || !sc.bg.includes("<"))) err(`bg inválido em ${w} (só SVG interno, sem script, link ou imagem externa)`);
});
flagsUsadas.forEach(f => { if (!flagsDadas.has(f)) err(`marca "${f}" é exigida, mas nenhuma regra a dá`); });
// BFS sobre os estados alcançáveis: toda ação possível (verbo x objeto visível x item da mochila)
const key = s => [s.sc, s.fl.slice().sort().join(","), s.inv.slice().sort().join(","), s.end].join("|");
const acoes = s => {
  const sc = A.scene(s.sc), out = [], obj = A.shown(sc, s);
  A.VERBS.forEach(v => {
    if (v[3].includes("o")) obj.forEach(o => out.push({ v: v[0], o: o.id }));
    if (v[3].includes("i")) s.inv.forEach(i => { out.push({ v: v[0], it: i }); obj.forEach(o => out.push({ v: v[0], o: o.id, it: i })); });
  });
  return out;
};
const seen = new Map(), fila = [A.init()], usados = new Set(), cenas = new Set(); let jogadasMax = 0, fins = 0;
seen.set(key(fila[0]), { s: fila[0], d: 0, next: [] });
for (let i = 0; i < fila.length; i++) {
  const s = fila[i], me = seen.get(key(s)); cenas.add(s.sc);
  if (s.end) { fins++; continue; }
  acoes(s).forEach(a => {
    const r = A.play(s, a);
    if (!r.ok) return;
    if (r.state === undefined) return err("ação ok sem estado");
    if (a.o && !r.look) usados.add(s.sc + "." + a.o);
    const k = key(r.state);
    me.next.push(k);
    if (!seen.has(k)) { seen.set(k, { s: r.state, d: me.d + 1, next: [] }); fila.push(r.state); jogadasMax = Math.max(jogadasMax, me.d + 1); }
  });
  if (fila.length > 20000) { err("estados demais (>20000)"); break; }
}
// o fim precisa ser alcançável de qualquer estado (sem becos)
const bom = new Set([...seen].filter(([k, v]) => v.s.end).map(([k]) => k));
for (let mudou = true; mudou;) { mudou = false; seen.forEach((v, k) => { if (!bom.has(k) && v.next.some(n => bom.has(n))) { bom.add(k); mudou = true; } }); }
seen.forEach((v, k) => { if (!bom.has(k)) err("estado sem saída para o fim: " + k); });
if (!fins) err("a missão não chega ao fim");
cenas.forEach(() => {}); ids.forEach(id => { if (!cenas.has(id)) err("cena inalcançável: " + id); });
A.SCENES.forEach(sc => sc.objs.forEach(o => { if (!o.take && !o.look) err("sem look: " + o.id); }));
const tocados = new Set([...seen.values()].flatMap(v => A.shown(A.scene(v.s.sc), v.s).map(o => v.s.sc + "." + o.id)));
A.SCENES.forEach(sc => sc.objs.forEach(o => { if (!tocados.has(sc.id + "." + o.id)) err(`objeto nunca aparece: ${sc.id}.${o.id}`); }));
// abertura: legendas, SVG seguro e classes com CSS em aventura.html
const I = A.INTRO, html = fs.readFileSync(path.join(__dirname, "aventura.html"), "utf8");
if (I.lines.length !== I.delays.length) err("INTRO: uma linha de atraso por legenda");
I.lines.forEach((l, i) => { linha(l.jp, "INTRO.lines[" + i + "]"); if (!l.pt) err("INTRO: sem pt na legenda " + i); });
if (/<script|href|url\((?!#)|\son[a-z]+=|<image/i.test(I.svg + A.ALIEN)) err("INTRO: SVG com script, link ou imagem externa");
const cls = new Set(); (I.svg.match(/class="[^"]+"/g) || []).forEach(c => c.slice(7, -1).split(" ").forEach(x => cls.add(x)));
cls.forEach(c => { if (!html.includes("#intro ." + c)) err(`INTRO: classe "${c}" sem CSS em aventura.html`); });
if (!html.includes("kd-aventura-intro")) err("aventura.html não usa kd-aventura-intro");
// ações erradas e estado imutável
const s0 = A.init(), c0 = JSON.stringify(s0); A.play(s0, { v: "取る", o: "ie" }); if (JSON.stringify(s0) !== c0) err("play() mudou o estado de entrada");
if (A.play(s0, { v: "寝る", o: "ie" }).ok) err("ação errada aceita");
// caminho resolvido (guia): precisa chegar ao fim jogando só ações válidas
const guia = [["行く","ie"],["開ける","mon"],["行く","gen"],["見る","kutsu"],["取る","kagi"],["使う","doa","kagi"],["行く","ima"],["取る","zokin"],["使う","yuka","zokin"],["行く","dai"],["取る","koppu"],["使う","jaguchi","koppu"],["飲む","","koppu"],["行く","heya"],["つける","denki"],["寝る","beddo"]];
let g = A.init();
guia.forEach(([v, o, it], n) => { const r = A.play(g, { v, o: o || undefined, it: it || undefined }); if (!r.ok) err(`caminho guia recusado no passo ${n + 1}: ${v} ${o}`); else g = r.state; });
if (!g.end) err("o caminho guia não terminou");
console.log(`cenas ${A.SCENES.length} | linhas ${linhas} | palavras ${palavras} | estados ${seen.size} | fins ${fins} | profundidade ${jogadasMax} | caminho guia ${guia.length} jogadas | verbos ${A.VERBS.length} | erros ${erros}`);
process.exit(erros ? 1 : 0);

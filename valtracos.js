// Valida data/kana-tracos.js e o motor data/tracos.js (rodar da raiz: node valtracos.js).
// Os "desenhos do usuário" são sintéticos (modelo com tremor, escala, deslocamento e giro); não substituem um teste com o dedo.
const fs = require("fs");
const KANA_TRACOS = new Function(fs.readFileSync("data/kana-tracos.js", "utf8") + ";return KANA_TRACOS")();
const T = require("./data/tracos.js");
T.setData(KANA_TRACOS);
let erros = 0; const err = m => { erros++; console.log("ERRO: " + m); };

// 1. estrutura
const chars = Object.keys(KANA_TRACOS);
for (const ch of chars) {
  const r = T.ref(ch);
  if (!r || !r.strokes.length) { err("sem traços: " + ch); continue; }
  const b = r.bbox;
  if (b.x0 < 0 || b.y0 < 0 || b.x1 > 109 || b.y1 > 109) err("fora de 0..109: " + ch);
}
// dakuten = base + 2 traços; handakuten = base + 1
const VOI = { が: "か", ぎ: "き", ぐ: "く", げ: "け", ご: "こ", ざ: "さ", じ: "し", ず: "す", ぜ: "せ", ぞ: "そ", だ: "た", ぢ: "ち", づ: "つ", で: "て", ど: "と", ば: "は", び: "ひ", ぶ: "ふ", べ: "へ", ぼ: "ほ" };
const SEMI = { ぱ: "は", ぴ: "ひ", ぷ: "ふ", ぺ: "へ", ぽ: "ほ" };
const toK = s => s.replace(/[\u3041-\u3096]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
let marcas = 0;
for (const [v, b] of Object.entries(VOI)) for (const f of [x => x, toK]) { marcas++; if (KANA_TRACOS[f(v)].length !== KANA_TRACOS[f(b)].length + 2) err(`${f(v)} deveria ter ${KANA_TRACOS[f(b)].length + 2} traços`); }
for (const [v, b] of Object.entries(SEMI)) for (const f of [x => x, toK]) { marcas++; if (KANA_TRACOS[f(v)].length !== KANA_TRACOS[f(b)].length + 1) err(`${f(v)} deveria ter ${KANA_TRACOS[f(b)].length + 1} traços`); }
console.log(`estrutura: ${chars.length} caracteres, ${chars.reduce((a, c) => a + KANA_TRACOS[c].length, 0)} traços, ${marcas} conferências de dakuten/handakuten`);

// 2. desenhos sintéticos
let seed = 12345;
const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
const PERFIS = {
  bom:   { sig: 1.5, rot: 3,  esc: [0.85, 1.2],  asp: 0.05, off: 6,  trim: 0.04 },
  medio: { sig: 3,   rot: 6,  esc: [0.75, 1.3],  asp: 0.10, off: 10, trim: 0.07 },
  ruim:  { sig: 5,   rot: 9,  esc: [0.7, 1.4],   asp: 0.15, off: 12, trim: 0.10 },
};
function noiseFn(L, sig) { // ruído suave ao longo do traço
  const k = Math.max(2, Math.ceil(L / 14)), cx = [], cy = [];
  for (let i = 0; i <= k; i++) { cx.push(gauss() * sig); cy.push(gauss() * sig); }
  return t => { const f = t * k, i = Math.min(k - 1, Math.floor(f)), a = f - i; return [cx[i] * (1 - a) + cx[i + 1] * a, cy[i] * (1 - a) + cy[i + 1] * a]; };
}
function desenho(ch, p, opts) {
  opts = opts || {};
  const R = T.ref(ch), th = (rnd() * 2 - 1) * p.rot * Math.PI / 180;
  const sc = p.esc[0] + rnd() * (p.esc[1] - p.esc[0]), ax = 1 + (rnd() * 2 - 1) * p.asp, ay = 1 + (rnd() * 2 - 1) * p.asp;
  const ox = (rnd() * 2 - 1) * p.off, oy = (rnd() * 2 - 1) * p.off;
  const out = [];
  for (const dense of R.dense) {
    const L = T.length(dense), t0 = rnd() * p.trim, t1 = 1 - rnd() * p.trim, npts = 14 + Math.floor(rnd() * 30);
    const base = T.resample(dense, 200), nz = noiseFn(L, p.sig), pts = [];
    for (let i = 0; i < npts; i++) {
      const t = t0 + (t1 - t0) * (i / (npts - 1)), q = base[Math.round(t * 199)], e = nz(i / (npts - 1));
      let x = (q[0] - 54.5) * ax * sc + e[0], y = (q[1] - 54.5) * ay * sc + e[1];
      const xr = x * Math.cos(th) - y * Math.sin(th), yr = x * Math.sin(th) + y * Math.cos(th);
      pts.push([xr + 54.5 + ox, yr + 54.5 + oy]);
    }
    out.push(pts);
  }
  return out;
}
const pct = (a, b) => (100 * a / b).toFixed(1) + "%";
const NSIM = 20, LIMITES = { facil: { bom: 99, medio: 95 }, normal: { bom: 98, medio: 90 }, rigido: { bom: 90, medio: 60 } };
for (const tol of ["facil", "normal", "rigido"]) {
  const linha = [];
  for (const perfil of ["bom", "medio", "ruim"]) {
    let ok = 0, tot = 0;
    for (const ch of chars) for (let i = 0; i < NSIM; i++) { tot++; if (T.compare(desenho(ch, PERFIS[perfil]), ch, tol).verdict !== "erro") ok++; }
    linha.push(`${perfil} ${pct(ok, tot)}`);
    const lim = LIMITES[tol][perfil]; if (lim && 100 * ok / tot < lim) err(`${tol}/${perfil}: aceitos ${pct(ok, tot)} (mínimo ${lim}%)`);
  }
  console.log(`desenho certo aceito (não "erro") em ${tol}: ${linha.join(" | ")}`);
}
// "ok" exato (sem "quase") no perfil bom, tolerância normal
{ let ok = 0, tot = 0; for (const ch of chars) for (let i = 0; i < NSIM; i++) { tot++; if (T.compare(desenho(ch, PERFIS.bom), ch, "normal").verdict === "ok") ok++; } console.log(`perfil bom, normal: "Certo" exato ${pct(ok, tot)}`); if (100 * ok / tot < 90) err("Certo exato baixo"); }

// 3. erros que têm de ser pegos (tolerância normal, perfil bom)
function taxa(nome, fn, minimo) {
  let pego = 0, tot = 0;
  for (const ch of chars) for (let i = 0; i < NSIM; i++) { const r = fn(ch, desenho(ch, PERFIS.bom)); if (r === null) continue; tot++; if (r) pego++; }
  console.log(`${nome}: pegos ${pct(pego, tot)} de ${tot}`);
  if (100 * pego / tot < minimo) err(`${nome}: pegos ${pct(pego, tot)} (mínimo ${minimo}%)`);
}
const v = (u, ch) => T.compare(u, ch, "normal");
taxa("traço faltando (sem o último)", (ch, u) => u.length < 2 ? null : v(u.slice(0, -1), ch).verdict === "erro", 100);
taxa("traço a mais", (ch, u) => v(u.concat([u[0]]), ch).verdict === "erro", 100);
taxa("um traço ao contrário (traço longo, >=30)", (ch, u) => { const R = T.ref(ch), j = R.strokes.findIndex(s => s.len >= 30); if (j < 0) return null; u[j] = u[j].slice().reverse(); return v(u, ch).verdict !== "ok"; }, 97);
taxa("ordem trocada dos dois primeiros traços (não é \"Certo\")", (ch, u) => { if (u.length < 2) return null; const R = T.ref(ch); const a = R.strokes[0].pts, b = R.strokes[1].pts; if (T.cmpStroke(a, { pts: b, len: R.strokes[1].len, chord: R.strokes[1].chord }, T.TOL.facil).ok && R.strokes[0].len < 20) return null; [u[0], u[1]] = [u[1], u[0]]; return v(u, ch).verdict !== "ok"; }, 95);

// 4. pares parecidos: o desenho de X não pode valer como Y (mesmo silabário)
const PARES = ["シツ", "ソン", "ぬめ", "われ", "ねれ", "さち", "るろ", "はほ", "いり", "こに", "ノメ", "ウフ", "クタ", "コユ", "ミニ", "ラフ", "ワウ", "チテ", "ヌス", "ばぱ", "バパ", "ぢじ", "ヂジ", "ぬね"];
let bloq = 0, tot = 0; const vaza = [];
for (const par of PARES) for (const [a, b] of [[par[0], par[1]], [par[1], par[0]]]) {
  if (!T.has(a) || !T.has(b)) continue;
  for (let i = 0; i < NSIM; i++) { tot++; const r = T.compare(desenho(a, PERFIS.bom), b, "normal"); if (r.verdict === "erro") bloq++; else vaza.push(a + "→" + b); }
}
console.log(`pares parecidos: desenho de X recusado como Y em ${pct(bloq, tot)} de ${tot}` + (vaza.length ? `; passam: ${[...new Set(vaza)].join(" ")}` : ""));
// pares pequeno × normal (つ/っ, や/ゃ, ゆ/ゅ, よ/ょ e em katakana) não entram: só diferem no tamanho; o motor ajusta o tamanho e avisa na tela
if (100 * bloq / tot < 90) err("pares parecidos recusados abaixo de 90%");

// 5. dica "lembra X" (só aparece quando o desenho todo bate com outro caractere)
let dica = 0, dtot = 0;
for (const par of ["シツ", "ソン", "ぬめ", "さち", "るろ"]) for (const [a, b] of [[par[0], par[1]], [par[1], par[0]]]) for (let i = 0; i < NSIM; i++) { const r = T.compare(desenho(a, PERFIS.bom), b, "normal"); if (r.verdict === "erro") { dtot++; if (r.similar === a) dica++; } }
console.log(`dica "lembra X" quando o desenho é do par: ${pct(dica, dtot)} de ${dtot}`);

// 6. juízo ao vivo (modo Traçar), sem ajuste de tamanho: traço bom aceito, traço trocado recusado
let aceito = 0, at = 0, recus = 0, rt = 0;
for (const ch of chars) { const R = T.ref(ch); if (R.strokes.length < 2) continue; for (let i = 0; i < NSIM; i++) {
  const p = { ...PERFIS.bom, esc: [0.97, 1.03], rot: 1.5, off: 2 }, u = desenho(ch, p);
  for (let j = 0; j < u.length; j++) { at++; if (T.checkStroke(u[j], ch, j, "normal").ok) aceito++; }
  const j = i % u.length, k = (j + 1) % u.length; if (R.strokes[j].len > 25 && R.strokes[k].len > 25) { rt++; if (!T.checkStroke(u[j], ch, k, "normal").ok) recus++; } } }
console.log(`modo Traçar (normal): traço certo aceito ${pct(aceito, at)} de ${at}; traço no lugar do outro recusado ${pct(recus, rt)} de ${rt}`);
if (100 * aceito / at < 97) err("modo Traçar aceita pouco");
if (100 * recus / rt < 90) err("modo Traçar recusa pouco");

// 7. kanji N5 (data/kanji-tracos-n5.js): estrutura, grupos da página e o mesmo motor
{
  const N5 = new Function(fs.readFileSync("data/kanji-tracos-n5.js", "utf8") + ";return KANJI_TRACOS_N5")();
  T.addData(N5);
  const KANJI = new Function(fs.readFileSync("data/kanji.js", "utf8") + ";return KANJI")();
  const lista = KANJI.filter(e => e[1] === "N5").map(e => e[0]), kc = Object.keys(N5);
  if (kc.length !== lista.length || lista.some(c => !N5[c])) err("kanji-tracos-n5.js não cobre exatamente os kanji N5 de kanji.js");
  for (const c of kc) { const r = T.ref(c), b = r.bbox; if (!r.strokes.length) err("sem traços: " + c); if (b.x0 < 0 || b.y0 < 0 || b.x1 > 109 || b.y1 > 109) err("fora de 0..109: " + c); }
  const html = fs.readFileSync("tracos.html", "utf8"), m = html.match(/const KGRUPOS = (\[[\s\S]*?\n\]);/);
  const KG = m ? new Function("return " + m[1])() : [];
  const todos = KG.flatMap(g => [...g[1]]);
  if (todos.length !== lista.length || new Set(todos).size !== todos.length || lista.some(c => !todos.includes(c))) err(`grupos de kanji da página (${todos.length}) não são uma partição dos ${lista.length} kanji N5`);
  console.log(`kanji N5: ${kc.length} caracteres, ${kc.reduce((a, c) => a + N5[c].length, 0)} traços, ${KG.length} grupos na página`);
  const out = [];
  for (const tol of ["facil", "normal", "rigido"]) {
    const linha = [];
    for (const perfil of ["bom", "medio", "ruim"]) { let ok = 0, tt = 0; for (const c of kc) for (let i = 0; i < NSIM; i++) { tt++; if (T.compare(desenho(c, PERFIS[perfil]), c, tol).verdict !== "erro") ok++; } linha.push(`${perfil} ${pct(ok, tt)}`); const lim = { facil: { bom: 99, medio: 93 }, normal: { bom: 98, medio: 88 }, rigido: { bom: 88, medio: 55 } }[tol][perfil]; if (lim && 100 * ok / tt < lim) err(`kanji ${tol}/${perfil}: aceitos ${pct(ok, tt)} (mínimo ${lim}%)`); }
    out.push(`${tol}: ${linha.join(" | ")}`);
  }
  console.log("kanji N5, desenho certo aceito (não \"erro\"): " + out.join(" ; "));
  const f = (nome, fn, min) => { let pego = 0, tt = 0; for (const c of kc) for (let i = 0; i < NSIM; i++) { const r = fn(c, desenho(c, PERFIS.bom)); if (r === null) continue; tt++; if (r) pego++; } console.log(`kanji N5, ${nome}: pegos ${pct(pego, tt)} de ${tt}`); if (100 * pego / tt < min) err(`kanji ${nome}: pegos ${pct(pego, tt)} (mínimo ${min}%)`); };
  f("traço faltando", (c, u) => u.length < 2 ? null : T.compare(u.slice(0, -1), c, "normal").verdict === "erro", 100);
  f("traço a mais", (c, u) => T.compare(u.concat([u[0]]), c, "normal").verdict === "erro", 100);
  f("um traço ao contrário (traço longo)", (c, u) => { const R = T.ref(c), j = R.strokes.findIndex(s => s.len >= 30); if (j < 0) return null; u[j] = u[j].slice().reverse(); return T.compare(u, c, "normal").verdict !== "ok"; }, 95);
  let b = 0, tt = 0; const vz = [];
  for (const par of ["人入", "右左", "九力", "十七", "日白", "大天", "木本", "小少", "中子", "目日", "千午", "分今", "母毎", "名多"]) for (const [x, y] of [[par[0], par[1]], [par[1], par[0]]]) { if (!N5[x] || !N5[y]) continue; for (let i = 0; i < NSIM; i++) { tt++; if (T.compare(desenho(x, PERFIS.bom), y, "normal").verdict === "erro") b++; else vz.push(x + "→" + y); } }
  console.log(`kanji N5, pares parecidos: desenho de X recusado como Y em ${pct(b, tt)} de ${tt}` + (vz.length ? `; passam: ${[...new Set(vz)].join(" ")}` : ""));
  if (100 * b / tt < 95) err("kanji: pares parecidos recusados abaixo de 95%");
}

console.log(erros ? `erros ${erros}` : "erros 0");
process.exit(erros ? 1 : 0);

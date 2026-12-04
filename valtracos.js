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
  for (const dense of (opts.dense || R.dense)) {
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

// 7. kanji por nível (data/kanji-tracos-<nível>.js): estrutura, grupos da página e o mesmo motor
const KANJI = new Function(fs.readFileSync("data/kanji.js", "utf8") + ";return KANJI")();
const html = fs.readFileSync("tracos.html", "utf8"), mg = html.match(/const KGRUPOS = (\{[\s\S]*?\n\});/);
const KGRUPOS = mg ? new Function("return " + mg[1])() : {};
const PARES_K = { N5: ["人入", "右左", "九力", "十七", "日白", "大天", "木本", "小少", "中子", "目日", "千午", "分今", "母毎", "名多"],
                  N2: ["党覚", "貸貨", "復複", "象像", "倍培", "届展", "届歴", "域城", "額領", "械機"],
                  N1: ["侵浸", "殻穀", "賓浜", "栽裁", "嬢壌", "稼嫁", "鎮慎", "偵慎", "眺跳", "微徴", "酬酔", "兼謙", "概慨", "偏遍", "貢項", "紡妨", "懐壊"],
                  N3: ["最取", "相想", "割害", "求球", "付何", "夫失", "他化", "常堂", "位置", "回国"],
                  N4: ["土士", "字学", "池地", "味妹", "洋羊", "思息", "別列", "待持", "終冬", "有右", "場湯", "借貸", "買売", "紙組", "牛午", "犬太", "夕外", "広仏", "体休", "問間"] };
for (const lv of ["N5", "N4", "N3", "N2", "N1"]) {
  const NS = lv === "N1" ? 3 : lv === "N2" ? 6 : NSIM, O = { noSimilar: true };   // N2 (402 kanji) e N1 (879): menos repetições e sem a busca de parecidos (que é a parte lenta)
  const N = new Function(fs.readFileSync(`data/kanji-tracos-${lv.toLowerCase()}.js`, "utf8") + `;return KANJI_TRACOS_${lv}`)();
  T.addData(N);
  const lista = KANJI.filter(e => e[1] === lv).map(e => e[0]), kc = Object.keys(N);
  if (kc.length !== lista.length || lista.some(c => !N[c])) err(`kanji-tracos-${lv.toLowerCase()}.js não cobre exatamente os kanji ${lv} de kanji.js`);
  for (const c of kc) { const r = T.ref(c), bb = r.bbox; if (!r.strokes.length) err("sem traços: " + c); if (bb.x0 < 0 || bb.y0 < 0 || bb.x1 > 109 || bb.y1 > 109) err("fora de 0..109: " + c); }
  const cap = +(html.match(/S\.strokes\.length >= (\d+)/) || [])[1], mx = Math.max(...kc.map(c => N[c].length));
  if (!(cap > mx)) err(`o limite de traços do modo De memória (${cap}) não cobre o kanji de ${mx} traços do nível ${lv}`);
  const KG = KGRUPOS[lv] || [], todos = KG.flatMap(g => [...g[1]]);
  if (todos.length !== lista.length || new Set(todos).size !== todos.length || lista.some(c => !todos.includes(c))) err(`grupos de kanji ${lv} da página (${todos.length}) não são uma partição dos ${lista.length} kanji`);
  if (new Set(Object.values(KGRUPOS).flatMap(g => g.map(x => x[0]))).size !== Object.values(KGRUPOS).flat().length) err("ids de grupos de kanji repetidos entre níveis");
  console.log(`kanji ${lv}: ${kc.length} caracteres, ${kc.reduce((a, c) => a + N[c].length, 0)} traços, ${KG.length} grupos na página, média ${(kc.reduce((a, c) => a + N[c].length, 0) / kc.length).toFixed(1)} traços`);
  const out = [];
  for (const tol of ["facil", "normal", "rigido"]) {
    const linha = [];
    for (const perfil of ["bom", "medio", "ruim"]) { let ok = 0, tt = 0; for (const c of kc) for (let i = 0; i < NS; i++) { tt++; if (T.compare(desenho(c, PERFIS[perfil]), c, tol, O).verdict !== "erro") ok++; } linha.push(`${perfil} ${pct(ok, tt)}`); const lim = { facil: { bom: 99, medio: 93 }, normal: { bom: 98, medio: 88 }, rigido: { bom: 88, medio: 55 } }[tol][perfil]; if (lim && 100 * ok / tt < lim) err(`kanji ${lv} ${tol}/${perfil}: aceitos ${pct(ok, tt)} (mínimo ${lim}%)`); }
    out.push(`${tol}: ${linha.join(" | ")}`);
  }
  console.log(`kanji ${lv}, desenho certo aceito (não "erro"): ` + out.join(" ; "));
  const f = (nome, fn, min) => { let pego = 0, tt = 0; for (const c of kc) for (let i = 0; i < NS; i++) { const r = fn(c, desenho(c, PERFIS.bom)); if (r === null) continue; tt++; if (r) pego++; } console.log(`kanji ${lv}, ${nome}: pegos ${pct(pego, tt)} de ${tt}`); if (100 * pego / tt < min) err(`kanji ${lv} ${nome}: pegos ${pct(pego, tt)} (mínimo ${min}%)`); };
  f("traço faltando", (c, u) => u.length < 2 ? null : T.compare(u.slice(0, -1), c, "normal", O).verdict === "erro", 100);
  f("traço a mais", (c, u) => T.compare(u.concat([u[0]]), c, "normal", O).verdict === "erro", 100);
  f("um traço ao contrário (traço longo)", (c, u) => { const R = T.ref(c), j = R.strokes.findIndex(s => s.len >= 30); if (j < 0) return null; u[j] = u[j].slice().reverse(); return T.compare(u, c, "normal", O).verdict !== "ok"; }, 95);
  let bl = 0, tt = 0; const vz = [];
  for (const par of PARES_K[lv]) for (const [x, y] of [[par[0], par[1]], [par[1], par[0]]]) { if (!N[x] || !N[y]) continue; for (let i = 0; i < NSIM; i++) { tt++; if (T.compare(desenho(x, PERFIS.bom), y, "normal").verdict === "erro") bl++; else vz.push(x + "→" + y); } }
  console.log(`kanji ${lv}, pares parecidos (${tt ? tt / NSIM / 2 : 0} pares do mesmo nível): desenho de X recusado como Y em ${pct(bl, tt)} de ${tt}` + (vz.length ? `; passam: ${[...new Set(vz)].join(" ")}` : ""));
  if (tt && 100 * bl / tt < 95) err(`kanji ${lv}: pares parecidos recusados abaixo de 95%`);
  // todos os pares do nível com o mesmo número de traços: o desenho PERFEITO de X não pode valer como Y (tolerância Normal)
  let pares = 0; const vaza = [];
  for (const x of kc) for (const y of kc) { if (x >= y || N[x].length !== N[y].length) continue; pares++; if (T.compare(T.ref(x).dense, y, "normal", { noSimilar: true }).verdict !== "erro" || T.compare(T.ref(y).dense, x, "normal", { noSimilar: true }).verdict !== "erro") vaza.push(x + y); }
  // os que passam só pela comparação traço a traço são reconferidos pelo caminho completo, que inclui o aviso "se parece mais com X" (erro quando o desenho se ajusta bem melhor a outro kanji)
  const reais = vaza.filter(p => T.compare(T.ref(p[0]).dense, p[1], "normal").verdict !== "erro" || T.compare(T.ref(p[1]).dense, p[0], "normal").verdict !== "erro");
  console.log(`kanji ${lv}, ${pares} pares com o mesmo número de traços: traço a traço não separa ${vaza.length}` + (vaza.length ? ` (${vaza.join(" ")})` : "") + `; ainda confundíveis pelo caminho completo: ${reais.length}` + (reais.length ? ` (${reais.join(" ")})` : ""));
  if (reais.length) err(`kanji ${lv}: pares confundíveis: ${reais.join(" ")}`);
}

// 8. formas alternativas (き, ぎ, さ, ざ com dois traços ligados): o desenho ligado vale; o resto não muda
function ligado(ch) {   // modelo ligado: o traço i, uma curva de ligação (com barriga, para os dois lados) e o traço i+1, como num desenho real
  const R = T.ref(ch), i = T.ALT[ch], a = R.dense[i], b = R.dense[i + 1], e = a[a.length - 1], s = b[0];
  const dx = s[0] - e[0], dy = s[1] - e[1], bulge = (rnd() * 2 - 1) * 0.5;
  const cx = (e[0] + s[0]) / 2 - dy * bulge, cy = (e[1] + s[1]) / 2 + dx * bulge, con = [];
  for (let k = 1; k < 12; k++) { const t = k / 12, u = 1 - t; con.push([u * u * e[0] + 2 * u * t * cx + t * t * s[0], u * u * e[1] + 2 * u * t * cy + t * t * s[1]]); }
  return R.dense.slice(0, i).concat([a.concat(con, b)], R.dense.slice(i + 2));
}
{
  const ALTS = Object.keys(T.ALT), NA = 40;
  for (const ch of ALTS) if (!T.has(ch) || T.ref(ch).strokes.length < T.ALT[ch] + 2) err("forma alternativa sem traços suficientes: " + ch);
  for (const tol of ["facil", "normal", "rigido"]) {
    const linha = [];
    for (const perfil of ["bom", "medio", "ruim"]) {
      let ok = 0, tot = 0, alt = 0;
      for (const ch of ALTS) for (let i = 0; i < NA; i++) { tot++; const r = T.compare(desenho(ch, PERFIS[perfil], { dense: ligado(ch) }), ch, tol); if (r.verdict !== "erro") ok++; if (r.alt) alt++; }
      linha.push(`${perfil} ${pct(ok, tot)}${alt < ok ? " (" + pct(alt, tot) + " como forma alternativa)" : ""}`);
      const lim = LIMITES[tol][perfil]; if (lim && 100 * ok / tot < lim) err(`forma alternativa, ${tol}/${perfil}: aceitos ${pct(ok, tot)} (mínimo ${lim}%)`);
    }
    console.log(`formas alternativas ligadas (${ALTS.join("")}), aceitas em ${tol}: ${linha.join(" | ")}`);
  }
  // a forma padrão continua valendo e não é tratada como alternativa
  { let ok = 0, tot = 0; for (const ch of ALTS) for (let i = 0; i < NA; i++) { tot++; const r = T.compare(desenho(ch, PERFIS.bom), ch, "normal"); if (r.verdict === "ok" && !r.alt) ok++; }
    console.log(`forma padrão (${ALTS.join("")}), perfil bom, normal: "Certo" sem aviso de alternativa ${pct(ok, tot)}`); if (100 * ok / tot < 90) err("forma padrão dos kana com alternativa aceita pouco"); }
  // sem vazamento: o desenho ligado de ch não vale como outro kana; o desenho padrão de outro kana não vale como forma ligada de ch
  let vaz = 0, vt = 0; const lista = [], peq = [], PEQ = new Set([..."ぁぃぅぇぉゃゅょっァィゥェォャュョッ"]);   // kana pequenos: só a forma é conferida (limite antigo, não vem das formas alternativas)
  for (const ch of ALTS) { const n1 = T.ref(ch).strokes.length - 1;
    for (const o of chars) { if (o === ch || T.ref(o).strokes.length !== n1) continue;
      for (let i = 0; i < 8; i++) {
        vt += 2;
        if (T.compare(desenho(ch, PERFIS.bom, { dense: ligado(ch) }), o, "normal").verdict !== "erro") { if (PEQ.has(o)) peq.push(ch + "→" + o); else { vaz++; lista.push(ch + "→" + o); } }
        if (T.compare(desenho(o, PERFIS.bom), ch, "normal").verdict !== "erro") { vaz++; lista.push(o + "→" + ch); }
      } } }
  console.log(`formas alternativas: desenho valendo como outro kana (e o contrário): ${vaz} de ${vt}` + (vaz ? `; passam: ${[...new Set(lista)].join(" ")}` : "") + (peq.length ? `; à parte, kana pequeno (só a forma é conferida): ${[...new Set(peq)].join(" ")}` : ""));
  if (vaz) err("forma alternativa vaza para outros kana: " + [...new Set(lista)].join(" "));
  // o traço de ligação não pode ser exigido nem deixar passar um traço errado: sem o 2º traço (só o 1º, ligado a nada) continua recusado
  { let rec = 0, tot = 0; for (const ch of ALTS) for (let i = 0; i < NA; i++) { tot++; const u = desenho(ch, PERFIS.bom, { dense: ligado(ch) }); u.pop(); if (T.compare(u, ch, "normal").verdict === "erro") rec++; }
    console.log(`forma alternativa sem o último traço: recusada em ${pct(rec, tot)}`); if (rec < tot) err("forma alternativa aceita com traço faltando"); }
}

console.log(erros ? `erros ${erros}` : "erros 0");
process.exit(erros ? 1 : 0);

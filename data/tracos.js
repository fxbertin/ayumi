// 書き方 Kakikata: motor de comparação de traços (JS puro, sem DOM; roda no navegador e no Node).
// Usa os caminhos de data/kana-tracos.js (KANA_TRACOS) e, se carregados, de data/kanji-tracos-*.js (KanjiVG, CC BY-SA 3.0). Espaço de desenho: 109 x 109.
// Um traço do usuário é uma lista de pontos [x, y] nesse espaço. A comparação é traço a traço:
// forma (distância média e máxima entre pontos igualmente espaçados), direção (ângulo início→fim), ordem e contagem.
const Tracos = (function () {
  const N = 32;
  // Tolerâncias em unidades do espaço 109x109. m = distância média, x = distância máxima, a = ângulo início→fim (graus).
  const TOL = {
    facil:  { m: 15, x: 32, a: 55 },
    normal: { m: 11, x: 24, a: 42 },
    rigido: { m: 8,  x: 17, a: 30 },
  };
  let DATA = (typeof KANA_TRACOS !== "undefined") ? KANA_TRACOS : null;
  const cache = {};

  function setData(d) { DATA = d; for (const k in cache) delete cache[k]; }
  // Junta mais caracteres aos já carregados (ex.: kanji de um nível, carregados sob demanda).
  function addData(d) { DATA = Object.assign({}, DATA || {}, d); for (const k in cache) delete cache[k]; }

  // Caminho do KanjiVG (M/m, C/c e S/s) → polilinha densa.
  function parse(d) {
    const tk = d.match(/[A-Za-z]|-?\d*\.?\d+/g) || [];
    const out = []; let i = 0, x = 0, y = 0, lx = null, ly = null; // lx,ly: 2º ponto de controle anterior (para s/S)
    const seg = (p1, p2, p3) => {
      const p0 = [x, y];
      for (let k = 1; k <= 24; k++) { const t = k / 24, u = 1 - t;
        out.push([u*u*u*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t*t*t*p3[0], u*u*u*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t*t*t*p3[1]]); }
      lx = p2[0]; ly = p2[1]; x = p3[0]; y = p3[1];
    };
    const num = () => i < tk.length && !/[A-Za-z]/.test(tk[i]);
    while (i < tk.length) {
      const c = tk[i++];
      if (c === "M" || c === "m") { x = +tk[i++] + (c === "m" ? x : 0); y = +tk[i++] + (c === "m" ? y : 0); out.push([x, y]); lx = null; }
      else if (c === "c" || c === "C") {
        const r = c === "c";
        while (num()) { const a = tk.slice(i, i + 6).map(Number); i += 6;
          seg([a[0] + (r ? x : 0), a[1] + (r ? y : 0)], [a[2] + (r ? x : 0), a[3] + (r ? y : 0)], [a[4] + (r ? x : 0), a[5] + (r ? y : 0)]); }
      } else if (c === "s" || c === "S") {
        const r = c === "s";
        while (num()) { const a = tk.slice(i, i + 4).map(Number); i += 4;
          const p1 = lx === null ? [x, y] : [2 * x - lx, 2 * y - ly];
          seg(p1, [a[0] + (r ? x : 0), a[1] + (r ? y : 0)], [a[2] + (r ? x : 0), a[3] + (r ? y : 0)]); }
      } else throw new Error("comando de caminho não suportado: " + c);
    }
    return out;
  }

  function length(p) { let L = 0; for (let i = 1; i < p.length; i++) L += Math.hypot(p[i][0] - p[i-1][0], p[i][1] - p[i-1][1]); return L; }

  // n pontos igualmente espaçados ao longo do comprimento.
  function resample(p, n) {
    n = n || N;
    const L = length(p);
    if (p.length === 1 || L < 1e-6) return Array.from({ length: n }, () => [p[0][0], p[0][1]]);
    const cum = [0]; for (let i = 1; i < p.length; i++) cum.push(cum[i-1] + Math.hypot(p[i][0] - p[i-1][0], p[i][1] - p[i-1][1]));
    const out = []; let j = 1;
    for (let k = 0; k < n; k++) {
      const t = L * k / (n - 1);
      while (j < p.length - 1 && cum[j] < t) j++;
      const seg = cum[j] - cum[j-1], f = seg > 0 ? (t - cum[j-1]) / seg : 0;
      out.push([p[j-1][0] + (p[j][0] - p[j-1][0]) * f, p[j-1][1] + (p[j][1] - p[j-1][1]) * f]);
    }
    return out;
  }

  function bbox(strokes) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const s of strokes) for (const q of s) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < y0) y0 = q[1]; if (q[1] > y1) y1 = q[1]; }
    return { x0, y0, x1, y1, w: x1 - x0, h: y1 - y0 };
  }

  function chord(r) { return [r[r.length-1][0] - r[0][0], r[r.length-1][1] - r[0][1]]; }

  // Modelo de um caractere: traços densos (para desenhar) e reamostrados (para comparar).
  function ref(ch) {
    if (cache[ch]) return cache[ch];
    if (!DATA || !DATA[ch]) return null;
    const dense = DATA[ch].map(parse);
    const strokes = dense.map(p => { const r = resample(p, N); return { pts: r, len: length(p), chord: chord(r) }; });
    return (cache[ch] = { ch, d: DATA[ch], dense, strokes, bbox: bbox(dense) });
  }

  function has(ch) { return !!(DATA && DATA[ch]); }
  function script(ch) { const c = ch.charCodeAt(0); return c >= 0x3040 && c <= 0x309f ? "hira" : c >= 0x30a0 && c <= 0x30ff ? "kata" : c >= 0x4e00 && c <= 0x9fff ? "kanji" : "?"; }

  // Ajusta o desenho (todos os traços) ao tamanho e à posição do modelo: escala uniforme + translação, sem rotação.
  function normalize(user, rb) {
    const ub = bbox(user), ud = Math.max(ub.w, ub.h), rd = Math.max(rb.w, rb.h);
    const s = ud < 1e-6 ? 1 : rd / ud;
    const ucx = (ub.x0 + ub.x1) / 2, ucy = (ub.y0 + ub.y1) / 2, rcx = (rb.x0 + rb.x1) / 2, rcy = (rb.y0 + rb.y1) / 2;
    const tx = rcx - s * ucx, ty = rcy - s * ucy;
    return { strokes: user.map(st => st.map(q => [q[0] * s + tx, q[1] * s + ty])), s, tx, ty, size: ud };
  }

  function angDiff(a, b) {
    const la = Math.hypot(a[0], a[1]), lb = Math.hypot(b[0], b[1]);
    if (la < 3 || lb < 3) return 0; // traço quase pontual: sem direção útil
    let d = Math.abs(Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])) * 180 / Math.PI;
    return d > 180 ? 360 - d : d;
  }
  const meanD = (u, r) => { let s = 0; for (let i = 0; i < u.length; i++) s += Math.hypot(u[i][0] - r[i][0], u[i][1] - r[i][1]); return s / u.length; };
  const maxD = (u, r) => { let s = 0; for (let i = 0; i < u.length; i++) s = Math.max(s, Math.hypot(u[i][0] - r[i][0], u[i][1] - r[i][1])); return s; };

  // Compara um traço do usuário (já reamostrado) com um traço do modelo.
  function cmpStroke(u, r, tol) {
    const short = r.len < 30;
    const m = short ? Math.min(tol.m, 3 + 0.4 * r.len) : tol.m;
    const x = short ? Math.min(tol.x, 6 + 0.8 * r.len) : tol.x;
    const pos = meanD(u, r.pts), mx = maxD(u, r.pts), ang = angDiff(chord(u), r.chord);
    const ok = pos <= m && mx <= x && ang <= tol.a;
    const soft = !ok && pos <= m * 1.35 && mx <= x * 1.35 && ang <= tol.a * 1.35;
    let rev = false;
    if (!ok && !soft && r.len >= 12) {
      const rr = r.pts.slice().reverse();
      rev = meanD(u, rr) <= m * 1.1 && maxD(u, rr) <= x * 1.1;
    }
    return { ok, soft, rev, pos, mx, ang };
  }

  const prep = u => ({ pts: resample(u, N), len: length(u) });

  // Julgamento ao vivo (modo Traçar): o traço idx contra o modelo, sem ajuste de tamanho (o modelo está na tela).
  function checkStroke(u, ch, idx, tolName) {
    const R = ref(ch), tol = TOL[tolName] || TOL.normal;
    const up = prep(u), c = cmpStroke(up.pts, R.strokes[idx], tol);
    // toque curto (pontinho) vale para traços curtos do modelo
    if (!c.ok && !c.soft && up.len < 5 && R.strokes[idx].len < 14) {
      const p = up.pts[0], q = R.strokes[idx].pts, mid = q[Math.floor(q.length / 2)];
      if (Math.hypot(p[0] - mid[0], p[1] - mid[1]) <= Math.min(tol.m * 1.2, 12)) return Object.assign(c, { ok: true });
    }
    return c;
  }

  // Comparação traço a traço (forma padrão): todos os traços, com ajuste de tamanho e posição.
  function judge(user, ch, tolName, opts) {
    opts = opts || {};
    const R = ref(ch), tol = TOL[tolName] || TOL.normal;
    const n = R.strokes.length, m = user.length;
    if (!m) return { verdict: "vazio", strokes: [], notes: ["Nada desenhado ainda."] };
    const nm = normalize(user, R.bbox);
    const tiny = nm.size < 16 && m > 0 && n > 1;
    const U = nm.strokes.map(prep);
    const st = [], notes = [];
    for (let j = 0; j < m; j++) {
      if (j >= n) { st.push({ status: "extra" }); continue; }
      const c = cmpStroke(U[j].pts, R.strokes[j], tol);
      // pontinho: toque curto perto do lugar certo
      if (!c.ok && !c.soft && U[j].len < 5 && R.strokes[j].len < 14) {
        const q = R.strokes[j].pts, mid = q[Math.floor(q.length / 2)], p = U[j].pts[0];
        if (Math.hypot(p[0] - mid[0], p[1] - mid[1]) <= Math.min(tol.m * 1.2, 12)) { c.ok = true; }
      }
      st.push({ status: c.ok ? "ok" : c.soft ? "soft" : c.rev ? "rev" : "wrong", m: c });
    }
    // ordem: um traço errado que combina bem com outro traço do modelo ainda não "pago"
    const taken = new Set(st.map((s, j) => s.status === "ok" ? j : -1).filter(j => j >= 0));
    for (let j = 0; j < Math.min(m, n); j++) {
      if (st[j].status === "ok" || st[j].status === "soft") continue;
      for (let k = 0; k < n; k++) {
        if (k === j || taken.has(k)) continue;
        const c = cmpStroke(U[j].pts, R.strokes[k], tol);
        if (c.ok) { st[j] = { status: "ordem", k }; break; }
      }
    }
    const bad = st.filter(s => s.status === "wrong" || s.status === "rev" || s.status === "extra");
    const misordered = st.filter(s => s.status === "ordem"), soft = st.filter(s => s.status === "soft");
    st.forEach((s, j) => {
      if (s.status === "rev") notes.push(`Traço ${j + 1}: está ao contrário (comece pela outra ponta).`);
      else if (s.status === "wrong") notes.push(`Traço ${j + 1}: a forma ou a posição está longe do modelo.`);
      else if (s.status === "ordem") notes.push(`Traço ${j + 1}: esse é o traço ${s.k + 1} do modelo (ordem trocada).`);
      else if (s.status === "soft") notes.push(`Traço ${j + 1}: quase, mas um pouco torto.`);
    });
    if (m < n) notes.push(`${n - m > 1 ? "Faltaram " + (n - m) + " traços" : "Faltou 1 traço"} (o modelo tem ${n}).`);
    if (m > n) notes.push(`Sobr${m - n > 1 ? "aram " + (m - n) + " traços" : "ou 1 traço"} (o modelo tem ${n}).`);
    if (tiny) notes.push("O desenho ficou muito pequeno; use mais espaço.");
    let verdict = "erro";
    if (m === n && !tiny && !bad.length && !misordered.length && !soft.length) verdict = "ok";
    else if (m === n && !tiny && !bad.length && (misordered.length <= 2 && soft.length <= 1)) verdict = "quase";
    let similar = null;
    if (!tiny && m === n) {
      const own = fit(U, R, tol), alt = opts.noSimilar ? null : findSimilar(U, ch, tol);
      // um desenho certo para outro caractere, bem mais próximo do que do pedido, vale como erro (ex.: れ no lugar de わ)
      if (alt && (verdict !== "ok" || alt.mean < 0.6 * own.mean)) { similar = alt.ch; if (verdict !== "erro" && alt.mean < 0.6 * own.mean) { verdict = "erro"; } }
      else if (alt) similar = alt.ch;
    } else if (!tiny && verdict !== "ok" && !opts.noSimilar) similar = findSimilar(U, ch, tol, true) ? findSimilar(U, ch, tol, true).ch : null;
    if (similar) notes.push(`O desenho se parece mais com ${similar}.`);
    if (SMALL.has(ch)) notes.push("Kana pequeno: escreva menor e mais baixo, no canto inferior esquerdo da casa (aqui só a forma é conferida).");
    return { verdict, strokes: st, notes, similar, transform: { s: nm.s, tx: nm.tx, ty: nm.ty }, n, m };
  }

  // Formas alternativas (só em De memória): kana em que dois traços vizinhos do modelo podem ser escritos num movimento só.
  // ALT[kana] = índice (0-based) do traço do modelo que se liga ao seguinte (き: o 3º no 4º; さ: o 2º no 3º).
  const ALT = { "き": 2, "ぎ": 2, "さ": 1, "ざ": 1 };
  const RANK = { ok: 0, soft: 1, ordem: 2, rev: 3, wrong: 4, extra: 5 };

  // Desenho com um traço a menos: corta o traço ligado onde o modelo termina o traço i e começa o i+1
  // (o trecho de ligação fica de fora) e confere as duas metades pelo mesmo motor. Devolve null se não serve.
  function desligar(user, ch, tolName, opts) {
    const R = ref(ch), i = ALT[ch], n = R.strokes.length, m = user.length;
    if (i === undefined || !R || m !== n - 1 || i >= m) return null;
    const tol = TOL[tolName] || TOL.normal;
    const nm = normalize(user, R.bbox);
    const D = resample(nm.strokes[i], 200), a = R.dense[i], b = R.dense[i + 1];
    const E = a[a.length - 1], S = b[0], dE = q => Math.hypot(q[0] - E[0], q[1] - E[1]), dS = q => Math.hypot(q[0] - S[0], q[1] - S[1]);
    const cum = [0]; for (let k = 1; k < D.length; k++) cum.push(cum[k - 1] + Math.hypot(D[k][0] - D[k - 1][0], D[k][1] - D[k - 1][1]));
    const minA = 6, la = R.strokes[i].len * 0.35, lb = R.strokes[i + 1].len * 0.35;
    // menor custo dE(p1) + dS(p2) com p1 < p2 (mínimo corrido)
    let best = null, bp = -1, bc = 1e9;
    for (let k = 1; k < D.length; k++) {
      const c1 = dE(D[k - 1]);
      if (cum[k - 1] >= la && k - 1 >= minA && c1 < bc) { bc = c1; bp = k - 1; }
      if (bp >= 0 && cum[D.length - 1] - cum[k] >= lb && D.length - 1 - k >= minA) {
        const c = bc + dS(D[k]); if (!best || c < best.c) best = { c, p1: bp, p2: k };
      }
    }
    if (!best) return null;
    const A = D.slice(0, best.p1 + 1), B = D.slice(best.p2);
    const cut = nm.strokes.slice(0, i).concat([A, B], nm.strokes.slice(i + 1));
    // proteção: se o desenho inteiro (m traços) se ajusta por inteiro a outro kana com a mesma contagem e melhor do que ao pedido
    // (cortado), não vale (ま no lugar de き); o desenho ligado de verdade se ajusta melhor ao kana pedido
    if (!opts.noSimilar) { const f = findSimilar(nm.strokes.map(prep), ch, tol); if (f && f.mean < fit(cut.map(prep), R, tol).mean) return null; }
    const r = judge(cut, ch, tolName, { noSimilar: true });
    if (r.verdict === "erro" || r.strokes.some(x => x.status === "ordem")) return null;   // as metades têm de cair nos traços i e i+1 (um traço faltando não vale)
    // volta à numeração do desenho: o traço ligado fica com a pior das duas metades
    const st = [];
    for (let j = 0; j < m; j++) {
      if (j < i) st.push(r.strokes[j]);
      else if (j === i) st.push(RANK[r.strokes[i + 1].status] > RANK[r.strokes[i].status] ? r.strokes[i + 1] : r.strokes[i]);
      else st.push(r.strokes[j + 1]);
    }
    const notes = [];
    st.forEach((s, j) => {
      if (s.status === "wrong") notes.push(`Traço ${j + 1}: a forma ou a posição está longe do modelo.`);
      else if (s.status === "ordem") notes.push(`Traço ${j + 1}: esse é o traço ${s.k + 1} do modelo (ordem trocada).`);
      else if (s.status === "soft") notes.push(`Traço ${j + 1}: quase, mas um pouco torto.`);
    });
    notes.push(`Forma alternativa aceita: você ligou o traço ${i + 1} ao seguinte num movimento só (o modelo os escreve separados).`);
    if (SMALL.has(ch)) notes.push("Kana pequeno: escreva menor e mais baixo, no canto inferior esquerdo da casa (aqui só a forma é conferida).");
    // transformação do desenho original para o espaço do modelo: primeiro nm, depois o ajuste do desenho cortado
    const s2 = r.transform.s, transform = { s: nm.s * s2, tx: nm.tx * s2 + r.transform.tx, ty: nm.ty * s2 + r.transform.ty };
    return { verdict: r.verdict, strokes: st, notes, similar: null, transform, n, m, alt: true };
  }

  // Comparação final (modo De memória): forma padrão e, se ela não passa, a forma alternativa (traços ligados).
  function compare(user, ch, tolName, opts) {
    opts = opts || {};
    const r = judge(user, ch, tolName, opts);
    if (r.verdict === "erro" && !opts.noAlt && ALT[ch] !== undefined && ref(ch) && user.length === ref(ch).strokes.length - 1) {
      const a = desligar(user, ch, tolName, opts);
      if (a) return a;
    }
    return r;
  }

  const SMALL = new Set([..."ぁぃぅぇぉゃゅょっァィゥェォャュョッ"]);

  // Distância média do desenho (ajustado ao modelo R) e se todos os traços passam.
  function fit(U, R, tol) {
    const n2 = normalize(U.map(u => u.pts), R.bbox);
    let tot = 0, all = true;
    for (let j = 0; j < U.length; j++) {
      const c = cmpStroke(resample(n2.strokes[j], N), R.strokes[j], tol);
      if (!c.ok) all = false; tot += c.pos;
    }
    return { all, mean: tot / U.length };
  }

  // Outro caractere do mesmo silabário, com o mesmo número de traços, que o desenho reproduz por inteiro (ex.: ツ no lugar de シ).
  function findSimilar(U, ch, tol, loose) {
    if (!DATA) return null;
    let best = null;
    for (const c2 of Object.keys(DATA)) {
      if (c2 === ch || script(c2) !== script(ch) || DATA[c2].length !== U.length) continue;
      if (SMALL.has(c2) !== SMALL.has(ch)) continue; // pequeno × normal só difere no tamanho
      const f = fit(U, ref(c2), tol);
      if (f.all && (!best || f.mean < best.mean)) best = { ch: c2, mean: f.mean };
    }
    return best;
  }

  const api = { N, TOL, setData, addData, parse, resample, length, bbox, ref, has, script, normalize, checkStroke, compare, cmpStroke, ALT, desligar };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  return api;
})();

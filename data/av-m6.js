// Aventura do alien, Missão 6: "Os vizinhos" (N5/N4). Registra-se em AVENTURA (data/aventura.js).
// A vizinha 田中さくら perdeu o cachorro Mugi. Tocar a campainha, conversar, achar o cão no parque (おやつ, 紐) e voltar. Sem dinheiro.
// Conversas com escolhas (sc.dlg). Marcas globais ao terminar: kinjo (sempre) e sakura-chikai (só com o convite para passear). Usa "g:naoshita" em escolhas extras.
(function (A) {
  const { O, R, S, K } = A.H;
  const INK = "#1d2742";
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" ${K}/>`;
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const circ = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${K}/>`;
  const ell = (x, y, rx, ry, c, k) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"${k === 0 ? "" : " " + K}/>`;
  const poly = (p, c) => `<polygon points="${p}" fill="${c}" ${K}/>`;
  const pth = (d, c) => `<path d="${d}" fill="${c}" ${K}/>`;
  const txt = (x, y, s, c, t) => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-weight="700" font-family="sans-serif">${t}</text>`;
  const HERE = (w, pt) => `${w}|${pt}/は/あちら|あちら|ali/です。`;
  const sky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="240" fill="url(#${id})"/>`;
  const cloud = (x, y, s) => `<g opacity=".92">${ell(x, y, 26 * s, 9 * s, "#fff", 0)}${ell(x + 18 * s, y - 6 * s, 18 * s, 9 * s, "#fff", 0)}${ell(x - 16 * s, y - 4 * s, 15 * s, 8 * s, "#fff", 0)}</g>`;
  const TUFT = a => a.map(p => line(`M${p[0]} ${p[1]}l-3-7M${p[0]} ${p[1]}l0-9M${p[0]} ${p[1]}l3-7`, "#5e9e52", 1.6)).join("");
  const PET = a => a.map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="3.4" ry="1.9" transform="rotate(${p[2]} ${p[0]} ${p[1]})" fill="${p[3] || "#f9c9d6"}"/>`).join("");
  const BL = [[-36, 4, 21], [-16, -12, 25], [10, -16, 26], [34, 0, 22], [0, 8, 25], [-24, 22, 16], [22, 22, 17]];
  // cerejeira: base do tronco em (x, y); copa larga de bolas rosa com luz e flores
  const TREE = (x, y, s) => {
    s = s || 1; const cx = x, cy = y - 92 * s, P = (v) => v * s;
    const tr = pth(`M${x - P(9)} ${y}Q${x - P(6)} ${y - P(34)} ${x - P(4)} ${y - P(58)}L${x + P(4)} ${y - P(58)}Q${x + P(7)} ${y - P(34)} ${x + P(10)} ${y}Z`, "#7a5a3c") + line(`M${x} ${y - P(46)}Q${x - P(18)} ${y - P(58)} ${x - P(30)} ${y - P(74)}M${x} ${y - P(50)}Q${x + P(18)} ${y - P(62)} ${x + P(30)} ${y - P(76)}`, "#7a5a3c", 5 * s);
    const o = BL.map(b => `<circle cx="${cx + P(b[0])}" cy="${cy + P(b[1])}" r="${P(b[2])}" fill="#f4b6c6" ${K}/>`).join("");
    const f = BL.map(b => `<circle cx="${cx + P(b[0])}" cy="${cy + P(b[1])}" r="${P(b[2]) - 1}" fill="#f4b6c6"/>`).join("");
    const h = BL.map(b => `<circle cx="${cx + P(b[0] - 6)}" cy="${cy + P(b[1] - 7)}" r="${P(b[2]) * 0.55}" fill="#f9d3dc"/>`).join("");
    const d = BL.map((b, i) => `<circle cx="${cx + P(b[0] + 8)}" cy="${cy + P(b[1] + 6)}" r="${2.4 * s}" fill="#ec93aa"/><circle cx="${cx + P(b[0] - 10 + i * 2)}" cy="${cy + P(b[1] + 10)}" r="${2 * s}" fill="#ec93aa"/>`).join("");
    return tr + o + f + h + d;
  };
  // moça (cx = centro, y = topo da cabeça; pés em y+118); worry = preocupada
  const girl = (cx, y, worry) => {
    const hy = y + 20, SK = "#f6d9bf", HR = "#4a3228", PK = "#f4a7b9";
    const arm = (sx, ex, ey) => `<path d="M${sx} ${y + 42}L${ex} ${ey}" stroke="${INK}" stroke-width="10.5" stroke-linecap="round" fill="none"/><path d="M${sx} ${y + 42}L${ex} ${ey}" stroke="${PK}" stroke-width="8" stroke-linecap="round" fill="none"/>${circ(ex, ey + 4, 4.2, SK)}`;
    const brow = worry ? line(`M${cx - 10} ${hy - 3}l6-2.5M${cx + 10} ${hy - 3}l-6-2.5`, HR, 1.6) : line(`M${cx - 10} ${hy - 2}q3.5-2.5 7 0M${cx + 3} ${hy - 2}q3.5-2.5 7 0`, HR, 1.6);
    const mouth = worry ? ell(cx, hy + 11, 1.8, 2.2, "#8a3b3b") : line(`M${cx - 3.5} ${hy + 9}q3.5 3.5 7 0`, "#8a3b3b", 1.6);
    return `<ellipse cx="${cx}" cy="${y + 119}" rx="26" ry="4" fill="${INK}" opacity=".18"/>` +
      ell(cx + 19, hy + 12, 6, 15, HR) + ell(cx, hy + 4, 18.5, 19, HR) +
      `<rect x="${cx - 9}" y="${y + 88}" width="6" height="24" fill="${SK}" ${K}/><rect x="${cx + 3}" y="${y + 88}" width="6" height="24" fill="${SK}" ${K}/><rect x="${cx - 9}" y="${y + 104}" width="6" height="8" fill="#fff" ${K}/><rect x="${cx + 3}" y="${y + 104}" width="6" height="8" fill="#fff" ${K}/>` +
      ell(cx - 8, y + 114, 8, 4, "#8b5a2b") + ell(cx + 8, y + 114, 8, 4, "#8b5a2b") +
      pth(`M${cx - 19} ${y + 60}L${cx + 19} ${y + 60}L${cx + 27} ${y + 95}L${cx - 27} ${y + 95}Z`, "#9ec5e8") + line(`M${cx - 9} ${y + 63}L${cx - 12} ${y + 93}M${cx + 9} ${y + 63}L${cx + 12} ${y + 93}M${cx} ${y + 63}V${y + 94}`, "#7aa8d0", 1.2) +
      pth(`M${cx - 17} ${y + 38}Q${cx - 20} ${y + 52} ${cx - 18} ${y + 66}L${cx + 18} ${y + 66}Q${cx + 20} ${y + 52} ${cx + 17} ${y + 38}Z`, PK) +
      poly(`${cx - 7},${y + 38} ${cx},${y + 53} ${cx + 7},${y + 38}`, "#fff") + circ(cx, y + 58, 1.3, INK) + circ(cx, y + 63, 1.3, INK) +
      arm(cx - 16, cx - 25, y + 72) + arm(cx + 16, cx + 25, y + 72) +
      `<rect x="${cx - 4}" y="${y + 33}" width="8" height="7" fill="${SK}" ${K}/>` + circ(cx, hy, 16, SK) +
      `<path d="M${cx - 17} ${hy - 2}Q${cx - 16} ${hy - 21} ${cx} ${hy - 20}Q${cx + 16} ${hy - 21} ${cx + 17} ${hy - 2}Q${cx + 9} ${hy - 12} ${cx} ${hy - 10}Q${cx - 9} ${hy - 12} ${cx - 17} ${hy - 2}Z" fill="${HR}" ${K}/>` +
      `<path d="M${cx - 17} ${hy - 2}q-3 14 1 24q4-6 3-16z" fill="${HR}" ${K}/><path d="M${cx + 17} ${hy - 2}q3 14-1 24q-4-6-3-16z" fill="${HR}" ${K}/>` +
      brow + ell(cx - 6, hy + 3, 2.1, 3, INK, 0) + ell(cx + 6, hy + 3, 2.1, 3, INK, 0) + circ(cx - 5.3, hy + 2, 0.8, "#fff").replace(K, "") + circ(cx + 6.7, hy + 2, 0.8, "#fff").replace(K, "") +
      ell(cx - 10, hy + 8, 3, 1.8, PK, 0) + ell(cx + 10, hy + 8, 3, 1.8, PK, 0) + mouth +
      circ(cx + 11, hy - 12, 3, "#fff") + circ(cx + 11, hy - 12, 1.2, "#f2c14e");
  };
  // cachorro tipo shiba (x, y = canto sup. esquerdo; 76x54, olha para a direita)
  const dog = (x, y, happy) => {
    const T = "#d9a15f", W = "#fff8ec";
    return `<ellipse cx="${x + 38}" cy="${y + 54}" rx="34" ry="3.5" fill="${INK}" opacity=".18"/>` +
      pth(`M${x + 9} ${y + 30}q-14-2-10-20q9 4 13 15z`, T) + `<path d="M${x + 1} ${y + 12}q2-4 6-3l-1 7z" fill="${W}"/>` +
      `<rect x="${x + 11}" y="${y + 38}" width="8" height="15" rx="3" fill="${T}" ${K}/><rect x="${x + 22}" y="${y + 40}" width="8" height="13" rx="3" fill="${T}" ${K}/>` +
      ell(x + 36, y + 33, 27, 16, T) + ell(x + 50, y + 38, 11, 9, W, 0) +
      `<rect x="${x + 46}" y="${y + 40}" width="8" height="13" rx="3" fill="${T}" ${K}/><rect x="${x + 57}" y="${y + 38}" width="8" height="15" rx="3" fill="${T}" ${K}/>` +
      ell(x + 50, y + 53, 5, 2.4, W) + ell(x + 61, y + 53, 5, 2.4, W) + ell(x + 15, y + 53, 5, 2.4, W) + ell(x + 26, y + 53, 5, 2.4, W) +
      poly(`${x + 50},${y + 12} ${x + 54},${y - 1} ${x + 61},${y + 10}`, "#8b5a2b") + poly(`${x + 62},${y + 10} ${x + 68},${y - 1} ${x + 71},${y + 13}`, "#8b5a2b") +
      ell(x + 62, y + 22, 14, 12, T) + ell(x + 72, y + 27, 7, 5.5, W) + circ(x + 77, y + 25, 2.4, INK) + circ(x + 66, y + 18, 1.9, INK).replace(K, "") +
      line(`M${x + 50} ${y + 28}Q${x + 54} ${y + 36} ${x + 58} ${y + 38}`, "#c0392b", 4) + circ(x + 56, y + 38, 2.2, "#f2c14e") +
      (happy ? ell(x + 73, y + 33, 3, 4, "#f08aa0") : line(`M${x + 70} ${y + 31}q3 2 6 0`, INK, 1.2));
  };
  const PINK = "#f9c9d6";
  const POLE = (x) => `<rect x="${x}" y="40" width="5" height="126" fill="#6b5a4a" ${K}/>` + line(`M${x - 6} 52h17M${x - 4} 62h13`, "#6b5a4a", 3) + line(`M${x - 60} 58Q${x - 20} 70 ${x + 2} 54M${x + 6} 54Q${x + 40} 68 ${x + 80} 56`, INK, 1);
  const FAR = (list) => list.map(h => box(h[0], 98, h[1], 50, h[2]) + poly(`${h[0] - 4},98 ${h[0] + h[1] / 2},${80} ${h[0] + h[1] + 4},98`, "#7d8896") + box(h[0] + 8, 110, 12, 12, "#bfe3f4")).join("");
  const HILLS = `<path d="M0 142Q60 112 130 136T260 130T400 134V168H0Z" fill="#b8dfa8" ${K}/>`;
  const GROUND = (c) => `<rect y="165" width="400" height="75" fill="${c}"/>` + line("M0 165H400", INK, 1.5);
  const ARTS = {
    hyo6: { art: box(30, 98, 52, 32, "#e6c88e") + `<rect x="35" y="103" width="42" height="22" rx="2" fill="#f3e1b6" ${K}/>` + line("M40 111h32M40 117h26", "#e6c88e", 1) + circ(34, 102, 1.4, INK) + circ(78, 102, 1.4, INK) + circ(34, 126, 1.4, INK) + circ(78, 126, 1.4, INK) },
    kami6: { b: [166, 98, 62, 66], art: `<g transform="rotate(-3 197 131)"><rect x="171" y="102" width="52" height="58" fill="#fff" ${K}/>` + txt(197, 117, 13, "#c0392b", "迷子") + ell(197, 133, 10, 8, "#d9a15f") + poly("189,128 191,119 196,126", "#8b5a2b") + poly("199,126 204,119 206,128", "#8b5a2b") + circ(194, 133, 1.2, INK).replace(K, "") + circ(200, 133, 1.2, INK).replace(K, "") + ell(197, 137, 3, 2, INK, 0) + txt(197, 154, 9, INK, "ムギ") + `<rect x="166" y="98" width="16" height="9" fill="#f2d64e" opacity=".85" transform="rotate(-28 174 102)"/><rect x="212" y="98" width="16" height="9" fill="#f2d64e" opacity=".85" transform="rotate(28 220 102)"/></g>` },
    posuto6: { b: [246, 100, 40, 68], art: `<rect x="252" y="150" width="6" height="18" fill="#59626b" ${K}/><rect x="274" y="150" width="6" height="18" fill="#59626b" ${K}/>` + pth("M250 112Q250 102 266 102Q282 102 282 112V152H250Z", "#c0392b") + line("M256 120h20", INK, 3) + `<rect x="255" y="132" width="22" height="14" rx="2" fill="#a52a2a" ${K}/>` + txt(266, 130, 8, "#fff", "〒") },
    mon6: { art: `<rect x="316" y="70" width="12" height="96" fill="#c9c3b3" ${K}/><rect x="370" y="70" width="12" height="96" fill="#c9c3b3" ${K}/><rect x="313" y="64" width="18" height="8" fill="#a59f8f" ${K}/><rect x="367" y="64" width="18" height="8" fill="#a59f8f" ${K}/><rect x="328" y="84" width="42" height="80" fill="#2a2f3a"/>` + line("M334 84v80M340 84v80M346 84v80M352 84v80M358 84v80M364 84v80", "#59626b", 2) + line("M328 100h42M328 150h42", INK, 3) + circ(349, 124, 3, "#d9b44a") },
    hei6: { art: box(10, 124, 100, 44, "#d9d3c4") + `<rect x="10" y="124" width="100" height="7" fill="#bdb6a4" ${K}/>` + line("M10 142h100M10 156h100M40 131v11M76 131v11M24 142v14M58 142v14M92 142v14M40 156v12M76 156v12", "#bdb6a4", 1.2) },
    yobirin6: { b: [118, 98, 34, 70], art: `<rect x="118" y="98" width="34" height="70" fill="#c98a64" ${K}/>` + line("M118 112h34M118 126h34M118 140h34M118 154h34M130 98v14M142 112v14M130 126v14M142 140v14M130 154v14", "#a8694a", 1) + `<rect x="114" y="92" width="42" height="8" fill="#a59f8f" ${K}/><rect x="123" y="106" width="24" height="32" rx="3" fill="#f3f3ee" ${K}/>` + circ(135, 114, 3, "#e5483c") + line("M128 124h14M128 128h14M128 132h14", "#8d979f", 1.2) + `<rect x="124" y="143" width="22" height="11" fill="#fff" ${K}/>` + txt(135, 152, 8, INK, "田中") },
    sakura6: { b: [162, 62, 68, 124], art: girl(196, 64, true) },
    niwa6: { b: [236, 112, 62, 62], art: circ(250, 140, 16, "#6fb36f") + circ(284, 142, 14, "#5e9e52") + `<rect x="246" y="128" width="6" height="40" fill="#a77b50" ${K}/><rect x="282" y="128" width="6" height="40" fill="#a77b50" ${K}/><rect x="244" y="124" width="46" height="6" fill="#a77b50" ${K}/>` + ell(266, 156, 9, 4, "#d9d3c4") + ell(262, 168, 9, 4, "#d9d3c4") + ell(272, 178, 9, 4, "#d9d3c4") },
    tokoen6: { b: [306, 52, 86, 116], art: circ(330, 100, 22, "#6fb36f") + circ(366, 96, 20, "#5e9e52") + `<rect x="308" y="124" width="82" height="44" rx="10" fill="#6fb36f" ${K}/>` + `<rect x="316" y="82" width="8" height="48" fill="#c9c3b3" ${K}/><rect x="374" y="82" width="8" height="48" fill="#c9c3b3" ${K}/><rect x="324" y="62" width="50" height="22" rx="3" fill="#8b6b4a" ${K}/>` + txt(349, 78, 13, "#fff", "公園") + `<rect x="344" y="84" width="10" height="26" fill="#8b6b4a"/>` },
    "back-i6": { b: [10, 50, 80, 70], art: poly("4,92 50,48 96,92", "#6f7f95") + line("M20 84l30-26M36 90l36-32M60 88l22-20", "#59626b", 1.2) + `<rect x="14" y="92" width="72" height="30" fill="#efe0c4" ${K}/>` + `<rect x="60" y="96" width="14" height="22" fill="#b9d9e6" ${K}/>` + `<rect x="24" y="98" width="22" height="18" fill="#b9d9e6" ${K}/>` + line("M35 98v18M24 107h22", INK, 1) },
    benchi6: { art: line("M32 138v36M136 138v36", "#6b5a4a", 6) + box(24, 138, 120, 12, "#b88a5a") + box(24, 118, 120, 10, "#b88a5a") + line("M34 128v10M134 128v10", "#6b5a4a", 5) + line("M24 144h120", "#8b6b4a", 1) },
    oyatsu6: { art: pth("M62 116l36 0 2 22-40 0z", "#e0b878") + `<rect x="62" y="116" width="38" height="6" fill="#c9985a" ${K}/>` + ell(80, 130, 7, 3.4, "#fff8ec") + circ(72, 130, 2.6, "#fff8ec") + circ(88, 130, 2.6, "#fff8ec") },
    shigemi6: { b: [236, 78, 112, 90], art: [[260, 130, 28], [296, 118, 34], [326, 134, 24], [282, 146, 22], [312, 150, 20]].map(c => circ(c[0], c[1], c[2], "#5e9e52")).join("") + [[262, 124, 22], [296, 112, 28], [324, 130, 18]].map(c => `<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#6fb36f"/>`).join("") + [[270, 118], [300, 104], [318, 126], [288, 138], [332, 142]].map(p => circ(p[0], p[1], 2.6, PINK)).join("") + line("M270 130q4-6 8 0M300 120q4-6 8 0M312 142q4-6 8 0", "#4a8a45", 1.4) },
    mugi6: { b: [176, 128, 80, 56], art: dog(178, 130, false) },
    himo6: { art: `<ellipse cx="170" cy="210" rx="22" ry="8" fill="none" stroke="#c0392b" stroke-width="3.4"/><ellipse cx="172" cy="209" rx="14" ry="5" fill="none" stroke="#c0392b" stroke-width="3"/>` + line("M192 206Q206 198 216 204", "#c0392b", 3.4) + `<rect x="150" y="200" width="10" height="14" rx="5" fill="none" stroke="#7a1f1f" stroke-width="3"/>` + circ(216, 204, 3, "#d9b44a") },
    "back-m6": { art: line("M345 216Q352 180 392 160", "#e6d8b8", 36) + line("M345 216Q352 180 392 160", "#d4c49c", 1.5) + `<rect x="352" y="176" width="5" height="26" fill="#6b5a4a" ${K}/><rect x="346" y="168" width="22" height="12" fill="#b88a5a" ${K}/>` },
    "sakura-t6": { b: [148, 54, 68, 124], art: girl(182, 56, false) },
    "mugi-t6": { b: [236, 134, 80, 56], art: dog(238, 136, true) },
    ocha6: { b: [40, 134, 56, 44], art: `<rect x="42" y="166" width="50" height="8" fill="#6b5a4a" ${K}/>` + pth("M50 150Q50 138 62 138Q74 138 74 150V164H50Z", "#8aa8c4") + line("M74 146q8 2 8 8t-8 6", INK, 2) + pth("M50 144L44 140", "#8aa8c4") + ell(62, 138, 6, 2, "#6f8aa4") + `<rect x="78" y="154" width="10" height="10" rx="2" fill="#fff" ${K}/>` },
    mikan6: { b: [100, 144, 44, 34], art: ell(122, 170, 20, 5, "#e6d8b8") + circ(112, 162, 9, "#f28c28") + circ(128, 162, 9, "#f5a142") + circ(120, 154, 9, "#f28c28") + pth("M120 146q4-5 7-3q-2 4-7 3z", "#4a8a45") },
    "back-t6": { art: ell(358, 214, 14, 5, "#d9d3c4") + ell(346, 196, 12, 5, "#d9d3c4") + ell(366, 178, 11, 4, "#d9d3c4") + ell(380, 162, 10, 4, "#d9d3c4") }
  };
  const BGS = {
    ie6: () => sky("sk6a", "#9fd3f0", "#eaf6fb") + cloud(60, 34, 1) + cloud(318, 46, .8) + HILLS + TREE(232, 152, .85) + GROUND("#8fcb7a") + TUFT([[24, 190], [134, 204], [200, 196], [300, 214], [380, 198]]) +
      ell(70, 184, 12, 4, "#d9d3c4") + ell(92, 198, 12, 4, "#d9d3c4") + ell(124, 190, 12, 4, "#d9d3c4") +
      poly("0,96 78,30 156,96", "#6f7f95") + line("M14 88l64-50M40 92l50-42M100 92l-44-40M120 90l-34-34", "#59626b", 1.2) + `<rect x="0" y="94" width="160" height="6" fill="#59626b" ${K}/><rect x="6" y="100" width="144" height="65" fill="#efe0c4" ${K}/>` + line("M6 114h144M6 128h144M6 142h144M6 156h144", "#dcc9a4", 1) +
      `<rect x="92" y="108" width="32" height="57" fill="#b9d9e6" ${K}/>` + line("M108 108v57M92 128h32M92 146h32", INK, 1.2) + `<rect x="128" y="112" width="20" height="26" fill="#b9d9e6" ${K}/>` + line("M138 112v26M128 125h20", INK, 1) +
      `<rect x="156" y="110" width="160" height="56" fill="#d9d3c4"/><rect x="156" y="110" width="160" height="7" fill="#bdb6a4" ${K}/>` + line("M156 128h160M156 146h160M186 117v11M226 117v11M266 117v11M206 128v18M246 128v18M286 128v18M186 146v20M226 146v20M266 146v20", "#bdb6a4", 1.2) +
      PET([[42, 60, 20], [120, 52, -30], [210, 70, 40], [286, 56, 10], [360, 80, -20], [180, 96, 60], [60, 176, 10], [250, 190, -15], [330, 204, 25], [150, 222, 0], [20, 220, 30]]),
    michi6: () => sky("sk6b", "#a8d8f2", "#eaf6fb") + cloud(90, 30, .9) + cloud(300, 40, 1) + HILLS + FAR([[130, 34, "#efe0c4"], [180, 30, "#e8c9b0"], [220, 36, "#dfe6c8"], [270, 30, "#efe0c4"]]) + TREE(48, 154, .85) + TREE(350, 156, .8) +
      `<rect y="165" width="400" height="22" fill="#e6dccb"/><rect y="187" width="400" height="53" fill="#9aa1a8"/>` + line("M0 165H400M0 187H400", INK, 1.5) + line("M10 213h40M80 213h40M150 213h40M220 213h40M290 213h40M360 213h40", "#fff", 3) + POLE(292) +
      poly("4,94 50,46 96,94", "#6f7f95") + `<rect x="14" y="94" width="72" height="30" fill="#efe0c4" ${K}/>` + PET([[30, 66, 20], [110, 48, -30], [200, 40, 40], [330, 70, 10], [90, 176, 10], [240, 200, -15], [320, 176, 25], [180, 176, 0]]),
    koen6: () => sky("sk6c", "#9fd3f0", "#eaf6fb") + cloud(70, 36, 1) + cloud(310, 30, .8) + `<path d="M0 126Q30 100 70 124T150 120T240 122T330 116T400 124V168H0Z" fill="#7fb36f" ${K}/>` + TREE(76, 162, .85) + TREE(330, 160, .8) + GROUND("#9fd48a") +
      `<path d="M120 240Q150 200 230 186T400 176V196Q260 210 210 240Z" fill="#e6d8b8"/>` + TUFT([[20, 196], [110, 214], [250, 226], [370, 224], [40, 226]]) + PET([[40, 60, 20], [150, 48, -30], [210, 70, 40], [300, 52, 10], [380, 90, -20], [120, 184, 10], [220, 214, -15], [350, 196, 25]]),
    tanaka6: () => sky("sk6d", "#f3e6cc", "#efe1c3") + `<rect y="38" width="400" height="6" fill="#6b5a4a" ${K}/><rect x="0" y="44" width="290" height="108" fill="#f6f0e0"/>` + line("M0 71h290M0 98h290M0 125h290", "#c9b88f", 1) + [0, 72, 144, 216].map(x => `<rect x="${x}" y="44" width="72" height="108" fill="none" stroke="#8b6b4a" stroke-width="3"/><path d="M${x + 36} 44v108" stroke="#8b6b4a" stroke-width="2"/>`).join("") +
      `<rect x="290" y="44" width="110" height="108" fill="#cfe6f5"/>` + TREE(350, 150, .9) + `<rect x="0" y="150" width="400" height="90" fill="#c99a68"/>` + line("M0 150H400M0 178H400M0 206H400M0 234H400M70 150v28M150 150v28M230 150v28M310 150v28M30 178v28M110 178v28M190 178v28M270 178v28M350 178v28", "#a77b50", 1.5) +
      `<rect x="0" y="146" width="400" height="8" fill="#8b6b4a" ${K}/>` + PET([[320, 100, 20], [370, 90, -30], [300, 130, 40], [240, 190, 10, "#f2a9bd"], [100, 214, -15], [280, 220, 25]])
  };
  const D = (id, w, pt, x, y, wd, h, look, art, ex) => { const a = ARTS[id] || {}, b = a.b || [x, y, wd, h]; return O(id, w, pt, b[0], b[1], b[2], b[3], "#d9c4a0", look, Object.assign({ art: a.art || art }, ex || {})); };

  const ie = S("ie6", "Diante da casa", "#cfe6f5", "#8fcb7a", "Uma manhã de primavera. As pétalas de cerejeira caem. A placa de nome da casa está em branco.",
    "紙|かみ|papel/を/見たい。|みたい|querer ver", "Quero ver o papel.", "yonda", [
      D("hyo6", "表札|ひょうさつ", "placa de nome", 30, 96, 52, 34, "表札|ひょうさつ|placa de nome/に/名前|なまえ|nome/が/ありません。|ありません|não haver", box(30, 100, 52, 30, "#e6d3ad")),
      D("kami6", "紙|かみ", "cartaz", 140, 88, 54, 70, "紙|かみ|papel/が/貼って|はって|estar colado (貼る)/あります。|あります|haver", box(140, 88, 54, 70, "#fff") + line("M150 106h34M150 120h34M150 134h22", "#5a6270", 2)),
      D("posuto6", "ポスト|ぽすと", "caixa de correio", 240, 104, 40, 66, "ポスト|ぽすと|caixa de correio/は/赤い|あかい|vermelho/です。", box(240, 104, 40, 66, "#c0392b") + line("M248 120h24", "#1d2742", 3)),
      D("mon6", "門|もん", "portão", 316, 70, 66, 100, HERE("門|もん", "portão"), box(316, 70, 66, 100, "#a77b50") + line("M349 70v100", "#1d2742", 2), { go: "michi6", lock: "yonda" })], [
      R("見る", "kami6", "", { set: ["yonda"], say: "迷子|まいご|perdido/の/犬|いぬ|cachorro/ムギ|むぎ|Mugi (nome do cachorro)/を/探しています。|さがしています|estar procurando (探す)" })],
    ["紙|かみ|papel/を/見ます。|みます|ver", "門|もん|portão/の/前|まえ|frente/に/紙|かみ|papel/が/あります。|あります|haver"]);
  ie.bg = BGS.ie6();

  const mi = S("michi6", "A rua das cerejeiras", "#cfe6f5", "#b9bfc7", "Cerejeiras dos dois lados. Ao lado, a casa da vizinha, com campainha no portão.",
    "犬|いぬ|cachorro/を/探したい。|さがしたい|querer procurar", "Quero procurar o cachorro.", "tanomareta", [
      D("hei6", "塀|へい", "muro", 10, 124, 100, 44, "塀|へい|muro/に/田中|たなか|Tanaka (sobrenome)/と/書いて|かいて|escrever/あります。|あります|haver", box(10, 124, 100, 44, "#d9d3c4") + line("M60 124v44", "#1d2742", 1.5), { ly: 34 }),
      D("yobirin6", "呼び鈴|よびりん", "campainha", 118, 104, 34, 44, "呼び鈴|よびりん|campainha/は/門|もん|portão/に/あります。|あります|haver", box(118, 104, 34, 44, "#f3e6cc") + circ(135, 128, 8, "#e5483c"), { lx: -26, ly: 40 }),
      D("sakura6", "女の人|おんなのひと", "mulher", 166, 66, 60, 122, "若い|わかい|jovem/女|おんな|mulher/の/人|ひと|pessoa/です。|です|é", girl(196, 66), { show: "kita" }),
      D("niwa6", "庭|にわ", "jardim", 236, 118, 62, 56, HERE("庭|にわ", "jardim"), box(236, 118, 62, 56, "#8fcb7a") + line("M246 150h42", "#6fb36f", 4), { go: "tanaka6", lock: "maneki" }),
      D("tokoen6", "公園|こうえん", "parque", 306, 56, 84, 112, HERE("公園|こうえん", "parque"), box(306, 56, 84, 112, "#9fd48a") + TREE(330, 60), { go: "koen6", lock: "tanomareta" }),
      D("back-i6", "家|いえ", "casa", 10, 50, 70, 56, HERE("家|いえ", "casa"), box(10, 66, 70, 40, "#e8d4b8") + `<polygon points="4,68 45,40 86,68" fill="#a8553f" ${K}/>`, { go: "ie6" })], [
      R("鳴らす", "yobirin6", "", { not: ["kita"], set: ["kita"], say: "ピンポン！|ぴんぽん|ding-dong/女|おんな|mulher/の/人|ひと|pessoa/が/出てきました。|でてきました|sair (出てくる)" }),
      R("鳴らす", "yobirin6", "", { need: ["tsunaida"], not: ["maneki"], dn: "r1" }),
      R("鳴らす", "yobirin6", "", { need: ["maneki"], say: "どうぞ|どうぞ|por favor/庭|にわ|jardim/へ。|へ|para" }),
      R("鳴らす", "yobirin6", "", { need: ["kita"], not: ["tsunaida"], say: "もう|もう|já/出ました。|でました|sair (出る)" }),
      R("話す", "sakura6", "", { not: ["tanomareta"], dn: "s1" }),
      R("話す", "sakura6", "", { need: ["tanomareta"], not: ["tsunaida"], say: "ムギ|むぎ|Mugi/を/お願いします。|おねがいします|por favor" }),
      R("話す", "sakura6", "", { need: ["tsunaida"], not: ["maneki"], dn: "r1" }),
      R("話す", "sakura6", "", { need: ["maneki"], say: "どうぞ、|どうぞ|por favor/庭|にわ|jardim/へ。|へ|para" })],
    ["呼び鈴|よびりん|campainha/を/鳴らします。|ならします|tocar", "女|おんな|mulher/の/人|ひと|pessoa/に/話します。|はなします|falar", "公園|こうえん|parque/に/行きます。|いきます|ir"]);
  mi.bg = BGS.michi6();
  mi.dlg = {
    s1: { say: "はい？|はい|sim/あの、|あの|hã/犬|いぬ|cachorro/を/見ませんでしたか。|みませんでしたか|você não viu?", pt: "Sim? Hã... você não viu um cachorro?",
      ch: [{ t: "犬|いぬ|cachorro/ですか。|ですか|é?", pt: "Um cachorro?", go: "s2" }, { t: "どうしましたか。|どうしましたか|o que houve?", pt: "O que houve?", go: "s2" }] },
    s2: { say: "ムギ|むぎ|Mugi (nome do cachorro)/という|という|chamado/名前|なまえ|nome/です。|です|é/朝|あさ|manhã/から|から|desde/いません。|いません|não estar (ser vivo)", pt: "Ele se chama Mugi. Desde a manhã, não está aqui.",
      ch: [{ t: "探しましょうか。|さがしましょうか|vamos procurar?", pt: "Quer que eu procure?", go: "s3" },
        { t: "知りません。|しりません|não sei", pt: "Não sei.", say: "そうですか。|そうですか|é mesmo?", spt: "Ah, é...", go: "s2" }] },
    s3: { say: "ありがとうございます！|ありがとうございます|muito obrigada/あの、|あの|hã/マスク|ますく|máscara/は/風邪|かぜ|resfriado/ですか。|ですか|é?", pt: "Muito obrigada! Hã... a máscara é por causa de um resfriado?",
      ch: [{ t: "いいえ、|いいえ|não/花粉症|かふんしょう|alergia a pólen/です。|です|é", pt: "Não, é alergia a pólen.", go: "s4" },
        { t: "はい、|はい|sim/風邪|かぜ|resfriado/です。|です|é", pt: "Sim, é resfriado.", say: "お大事に。|おだいじに|melhoras/でも、|でも|mas/元気|げんき|bem/そうです。|そうです|parecer", spt: "Melhoras. Mas você parece bem.", go: "s3" }] },
    s4: { say: "ああ、|ああ|ah/花粉症|かふんしょう|alergia a pólen/ですか。|ですか|é?/日本|にほん|Japão/では|では|no (contexto de)/多い|おおい|ser muitos/ですよ。|ですよ|(ênfase)/私|わたし|eu/も、|も|também/春|はる|primavera/は/大変|たいへん|difícil/です。", pt: "Ah, alergia a pólen. No Japão é comum. Eu também sofro na primavera.",
      ch: [{ t: "ムギ|むぎ|Mugi/を/探します。|さがします|procurar", pt: "Vou procurar o Mugi.", set: ["tanomareta"], say: "ムギ|むぎ|Mugi/は/公園|こうえん|parque/が/好き|すき|gostar/です。|です|é", spt: "O Mugi gosta de parque." }] }
  };

  mi.dlg.r1 = { say: "ムギ！|むぎ|Mugi/よかった！|よかった|que bom!/ここ|ここ|aqui/は/道|みち|rua/ですから、|ですから|então/どうぞ|どうぞ|por favor/庭|にわ|jardim/へ。|へ|para/お茶|おちゃ|chá/を/入れますね。|いれますね|vou preparar (入れる)", pt: "Mugi! Que bom! Aqui é a rua, então venha ao jardim, por favor. Vou preparar um chá.",
    ch: [{ t: "ありがとうございます。|ありがとうございます|muito obrigado", pt: "Muito obrigado.", set: ["maneki"] }] };

  const ko = S("koen6", "O parque", "#cfe6f5", "#9fd48a", "O parque está calmo. Ouve-se algo mexer na moita.",
    "ムギ|むぎ|Mugi/を/連れて|つれて|levar/帰りたい。|かえりたい|querer voltar", "Quero levar o Mugi de volta.", "tsunaida", [
      D("benchi6", "ベンチ|べんち", "banco", 24, 134, 120, 44, "ベンチ|べんち|banco/は/木|き|madeira/です。|です|é", box(24, 138, 120, 14, "#a77b50") + line("M36 152v26M132 152v26", "#8b6b4a", 6)),
      D("oyatsu6", "おやつ|おやつ", "petisco", 60, 112, 40, 26, "おやつ|おやつ|petisco/は/犬|いぬ|cachorro/の/です。|です|é", box(60, 114, 40, 22, "#e6b867") + circ(80, 125, 5, "#8b5a2b"), { take: 1 }),
      D("shigemi6", "茂み|しげみ", "moita", 236, 80, 110, 86, "茂み|しげみ|moita/が/動いて|うごいて|mexer/います。|います|estar", circ(260, 120, 30, "#5e9e52") + circ(300, 110, 36, "#6fb36f") + circ(330, 130, 24, "#5e9e52")),
      D("mugi6", "犬|いぬ", "cachorro", 176, 128, 76, 54, "ムギ|むぎ|Mugi/は/おなか|おなか|barriga/が/空いて|すいて|estar vazia (空く)/います。|います|estar", dog(176, 130), { show: "deta" }),
      D("himo6", "紐|ひも", "guia", 150, 196, 70, 24, "紐|ひも|guia/が/落ちて|おちて|cair (落ちる)/います。|います|estar", line("M156 208q20-14 40 0t24 0", "#c0392b", 5), { take: 1 }),
      D("back-m6", "道|みち", "rua", 344, 150, 48, 66, HERE("道|みち", "rua"), box(344, 160, 48, 56, "#b9bfc7"), { go: "michi6" })], [
      R("見る", "shigemi6", "", { set: ["kiku"], say: "茂み|しげみ|moita/から|から|de/声|こえ|voz/が/します。|します|soar (する)" }),
      R("呼ぶ", "shigemi6", "", { need: ["kiku", "got:oyatsu6"], not: ["deta"], set: ["deta"], say: "ムギ|むぎ|Mugi/が/出てきました。|でてきました|sair (出てくる)" }),
      R("呼ぶ", "shigemi6", "", { need: ["kiku"], not: ["deta", "got:oyatsu6"], say: "ムギ|むぎ|Mugi/は/来ません。|きません|não vir/おやつ|おやつ|petisco/が/要ります。|いります|ser preciso" }),
      R("あげる", "mugi6", "oyatsu6", { use: 1, set: ["tabeta-m6"], say: "ムギ|むぎ|Mugi/は/おやつ|おやつ|petisco/を/食べました。|たべました|comer (食べる)" }),
      R("使う", "mugi6", "himo6", { need: ["tabeta-m6"], not: ["tsunaida"], use: 1, set: ["tsunaida"], say: "ムギ|むぎ|Mugi/に/紐|ひも|guia/を/つけました。|つけました|pôr (つける)" }),
      R("使う", "mugi6", "himo6", { not: ["tabeta-m6"], say: "ムギ|むぎ|Mugi/は/逃げます。|にげます|fugir (逃げる)/先|さき|primeiro/に/おやつ|おやつ|petisco/です。" })],
    ["茂み|しげみ|moita/を/見ます。|みます|ver", "おやつ|おやつ|petisco/を/取って|とって|pegar/犬|いぬ|cachorro/を/呼びます。|よびます|chamar", "おやつ|おやつ|petisco/を/あげて|あげて|dar/から|から|depois/紐|ひも|guia/を/使います。|つかいます|usar"]);
  ko.bg = BGS.koen6();

  const ta = S("tanaka6", "A varanda da vizinha", "#f3e6cc", "#c99a68", "Uma varanda de madeira, com chá e tangerinas. O Mugi está deitado ao lado.",
    "さくら|さくら|Sakura (nome)/さん|さん|Sra./と/話したい。|はなしたい|querer falar", "Quero conversar com a Sakura.", "", [
      D("sakura-t6", "女の人|おんなのひと", "mulher", 150, 56, 64, 124, "さくら|さくら|Sakura/さん|さん|Sra./は/笑って|わらって|sorrir (笑う)/います。|います|estar", girl(182, 56)),
      D("mugi-t6", "犬|いぬ", "cachorro", 236, 134, 80, 54, "ムギ|むぎ|Mugi/は/元気|げんき|bem/です。|です|é", dog(236, 136), { show: "tsunaida" }),
      D("ocha6", "お茶|おちゃ", "chá", 40, 138, 50, 38, "お茶|おちゃ|chá/は/温かい|あたたかい|morno/です。|です|é", box(44, 150, 40, 24, "#fff") + line("M84 156q10 4 0 12", "#1d2742", 2), { lx: -14 }),
      D("mikan6", "みかん|みかん", "tangerina", 100, 144, 40, 30, "みかん|みかん|tangerina/は/甘い|あまい|doce/です。|です|é", circ(112, 160, 11, "#f28c28") + circ(128, 160, 11, "#f5a142"), { lx: 16, ly: 34 }),
      D("back-t6", "道|みち", "rua", 336, 150, 52, 66, HERE("道|みち", "rua"), box(336, 160, 52, 56, "#b9bfc7"), { go: "michi6" })], [
      R("話す", "sakura-t6", "", { dn: "f1" })],
    ["女|おんな|mulher/の/人|ひと|pessoa/に/話します。|はなします|falar", "お茶|おちゃ|chá/と/みかん|みかん|tangerina/を/見ます。|みます|ver"]);
  ta.bg = BGS.tanaka6();
  ta.dlg = {
    f1: { say: "ムギ！|むぎ|Mugi/よかった！|よかった|que bom!/本当|ほんとう|de verdade/に/ありがとうございます。|ありがとうございます|muito obrigada", pt: "Mugi! Que bom! Muito obrigada de verdade.",
      ch: [{ t: "どういたしまして。|どういたしまして|de nada", pt: "De nada.", go: "f2" }, { t: "ムギ|むぎ|Mugi/は/元気|げんき|bem/です。|です|é", pt: "O Mugi está bem.", go: "f2" }] },
    f2: { say: "お名前|おなまえ|nome (educado)/は？|は|(tópico)", pt: "Qual é o seu nome?",
      ch: [{ t: "ミドリ|みどり|Midori (nome do alien)/です。|です|é", pt: "Sou o Midori.", go: "f3" }, { t: "ミドリ|みどり|Midori/と/言います。|いいます|chamar-se (言う)", pt: "Chamo-me Midori.", go: "f3" }] },
    f3: { say: "ミドリさん、|みどりさん|Midori-san/隣|となり|ao lado/の/家|いえ|casa/に/住んで|すんで|morar (住む)/いますか。|いますか|mora?", pt: "Midori-san, você mora na casa ao lado?",
      ch: [{ t: "はい。|はい|sim/隣|となり|ao lado/の/家|いえ|casa/に/住んで|すんで|morar/います。|います|estar", pt: "Sim, moro na casa ao lado.", go: "f4", say: "そうですか。|そうですか|é mesmo?/よろしくお願いします。|よろしくおねがいします|prazer", spt: "É mesmo? Muito prazer." },
        { t: "はい。|はい|sim/家|いえ|casa/を/直しました。|なおしました|consertar (直す)", pt: "Sim. Consertei a casa.", need: ["g:naoshita"], go: "f4", say: "ああ、|ああ|ah/雨|あめ|chuva/の/音|おと|som/が/しなく|しなく|não fazer/なりました|なりました|virar/ね。|ね|né/すごい！|すごい|incrível", spt: "Ah, o barulho da chuva parou, né? Incrível!" }] },
    f4: { say: "お仕事|おしごと|trabalho (educado)/は？|は|(tópico)", pt: "E o seu trabalho?",
      ch: [{ t: "まだ|まだ|ainda/ありません。|ありません|não haver", pt: "Ainda não tenho.", go: "f5", say: "そうですか。|そうですか|é mesmo?", spt: "Ah, é?" },
        { t: "ラーメン屋|らーめんや|restaurante de lámen/で/働きました。|はたらきました|trabalhar (働く)", pt: "Trabalhei num restaurante de lámen.", need: ["g:trabalhou"], go: "f5", say: "店主|てんしゅ|dono/さん|さん|Sr./の/お店|おみせ|loja (educado)/ですね。|ですね|não é?/私|わたし|eu/も|も|também/よく|よく|muitas vezes/行きます。|いきます|ir", spt: "A loja do dono, né? Eu também vou sempre." }] },
    f5: { say: "あの、|あの|hã/お茶|おちゃ|chá/を/飲みませんか。|のみませんか|que tal beber?/みかん|みかん|tangerina/も|も|também/ありますよ。|ありますよ|haver (ênfase)", pt: "Hã... quer tomar um chá? Também tem tangerina.",
      ch: [{ t: "はい、|はい|sim/いただきます。|いただきます|aceito (humilde)", pt: "Sim, aceito.", go: "f6" }, { t: "ありがとうございます。|ありがとうございます|muito obrigado/いただきます。|いただきます|aceito", pt: "Obrigado. Aceito.", go: "f6" }] },
    f6: { say: "ムギ|むぎ|Mugi/の/散歩|さんぽ|passeio/は/いつも|いつも|sempre/朝|あさ|manhã/です。|です|é", pt: "O passeio do Mugi é sempre de manhã.",
      ch: [{ t: "今度、|こんど|da próxima vez/一緒|いっしょ|juntos/に/散歩|さんぽ|passear/しませんか。|しませんか|que tal fazer?", pt: "Da próxima vez, que tal passearmos juntos?", gset: ["kinjo", "sakura-chikai"], end: true, say: "はい！|はい|sim/ぜひ。|ぜひ|com certeza", spt: "Sim! Com certeza." },
        { t: "よろしくお願いします。|よろしくおねがいします|prazer em conhecer", pt: "Muito prazer.", gset: ["kinjo"], end: true, say: "こちらこそ。|こちらこそ|igualmente", spt: "Igualmente." }] }
  };

  A.addMission({
    id: "m6", title: "Os vizinhos", level: "N5/N4", unlock: ["m5"], first: "ie6", scenes: [ie, mi, ko, ta], endGm: ["kinjo"],
    blurb: "A vizinha perdeu o cachorro. Ajude a achá-lo no parque e conheça a sua nova amiga.",
    endMsg: "Você ganhou uma amiga na vizinhança."
  });
})(typeof AVENTURA !== "undefined" ? AVENTURA : require("./aventura.js"));

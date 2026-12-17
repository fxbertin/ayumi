// Missão 7 "O konbini" (N5/N4): fazer as compras da semana lendo preço e data de validade, pagar no caixa e, se faltar dinheiro, voltar ao ramenya para trabalhar.
// Cenas: gai7 (rua), tana7 (corredor), reizo7 (geladeira), reji7 (caixa) + as três cenas do ramenya, CLONADAS da Missão 4 (mesma arte, ids novos com sufixo 7).
(function (A) {
  const { O, R, S, K } = A.H;
  const INK = "#1d2742", SK = "#f6d9bf";
  const box = (x, y, w, h, c, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r === undefined ? 3 : r}" fill="${c}" ${K}/>`;
  const flat = (x, y, w, h, c, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${o ? ` opacity="${o}"` : ""}/>`;
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const circ = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${K}/>`;
  const ell = (x, y, rx, ry, c, k) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"${k === 0 ? "" : " " + K}/>`;
  const poly = (p, c) => `<polygon points="${p}" fill="${c}" ${K}/>`;
  const pth = (d, c) => `<path d="${d}" fill="${c}" ${K}/>`;
  const txt = (x, y, s, c, t) => `<text x="${x}" y="${y}" font-size="${s}" fill="${c}" text-anchor="middle" font-weight="700" font-family="sans-serif">${t}</text>`;
  const HERE = (w, pt) => `${w}|${pt}/は/あちら|あちら|ali/です。`;
  const sky = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="400" height="240" fill="url(#${id})"/>`;
  const D = (id, w, pt, b, art, look, ex) => O(id, w, pt, b[0], b[1], b[2], b[3], "#ffffff", look, Object.assign({ art }, ex || {}));

  // ---------- peças reaproveitáveis
  const STARS = [[30, 20], [70, 40], [110, 16], [160, 30], [210, 14], [260, 36], [300, 18], [340, 50], [380, 22], [50, 68], [190, 52], [236, 62], [20, 44]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i % 3 ? 1.1 : 1.7}" fill="#fff" opacity="${i % 2 ? .7 : .95}"/>`).join("");
  const WINS = (x, y, cols, rows, dx, dy, lit) => { let s = ""; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += `<rect x="${x + c * dx}" y="${y + r * dy}" width="7" height="8" fill="${(r * 3 + c * 5) % 4 === 0 ? "#3b4a80" : lit}"/>`; return s; };
  const FLOOR = (y0, a, b) => { let s = flat(0, y0, 400, 240 - y0, a); for (let r = 0; r * 22 + y0 < 240; r++) for (let c = 0; c < 11; c++) if ((r + c) % 2) s += flat(c * 40 - (r % 2 ? 10 : 0), y0 + r * 22, 40, 22, b); return s + line(`M0 ${y0}H400`, INK, 1.5); };
  // tag de preço na prateleira e etiqueta de data (vermelha = vencida)
  const tag = (x, y, t) => `<rect x="${x}" y="${y}" width="32" height="11" rx="1.5" fill="#fff" ${K}/>` + txt(x + 16, y + 8.6, 7.6, INK, t);
  const lbl = (x, y, t, c) => `<rect x="${x}" y="${y}" width="26" height="10" rx="1.5" fill="#fff" stroke="${c}" stroke-width="1.3"/>` + txt(x + 13, y + 7.8, 7, c, t);
  const GOOD = "#1f7a4d", BAD = "#c0392b";
  const bento = (x, y, d, c) => // 78 x 52
    box(x, y + 10, 78, 42, "#6b4a30", 4) + box(x + 4, y + 14, 34, 34, "#f7f4ea", 3) + circ(x + 21, y + 31, 3.4, "#d8392f") +
    `<g fill="#8b6b4a"><circle cx="${x + 12}" cy="${y + 22}" r=".9"/><circle cx="${x + 30}" cy="${y + 24}" r=".9"/><circle cx="${x + 14}" cy="${y + 40}" r=".9"/><circle cx="${x + 29}" cy="${y + 41}" r=".9"/></g>` +
    box(x + 40, y + 14, 34, 34, "#e9d9b0", 3) + ell(x + 51, y + 25, 7, 5.5, "#d9923a") + ell(x + 64, y + 24, 6, 5, "#c9802c") + circ(x + 50, y + 40, 4.6, "#4f9a52") + circ(x + 57, y + 42, 3.6, "#5fae60") + box(x + 62, y + 34, 9, 10, "#f2c14e", 2) +
    pth(`M${x - 2} ${y + 12}H${x + 80}L${x + 78} ${y + 3}H${x}Z`, "#e3eef4") + line(`M${x + 6} ${y + 7}H${x + 30}`, "#fff", 1.5) +
    `<rect x="${x + 22}" y="${y + 36}" width="34" height="12" rx="1.5" fill="#fff" ${K}/>` + txt(x + 39, y + 45.2, 8.6, c, d);
  const milk = (x, y, d, c) => // 34 x 54
    pth(`M${x} ${y + 14}L${x + 8} ${y}H${x + 26}L${x + 34} ${y + 14}Z`, "#e9eef6") + box(x, y + 14, 34, 40, "#fff", 2) + flat(x + 1, y + 22, 32, 17, "#3d7fd0") +
    pth(`M${x + 17} ${y + 24}q-5 6-5 8a5 5 0 0 0 10 0q0-2-5-8z`, "#fff") + line(`M${x + 8} ${y}V${y + 14}M${x + 26} ${y}V${y + 14}`, INK, 1) + lbl(x + 4, y + 42, d, c);
  const eggs = (x, y, d, c) => // 70 x 54
    pth(`M${x} ${y + 30}H${x + 70}L${x + 66} ${y + 52}H${x + 4}Z`, "#d9dde3") +
    [[14, 31], [35, 31], [56, 31], [24, 40], [46, 40]].map(p => ell(x + p[0], y + p[1], 9, 11, "#f1dcc0")).join("") + ell(x + 35, y + 22, 0.1, 0.1, "#fff", 0) +
    `<path d="M${x + 2} ${y + 31}Q${x + 2} ${y + 6} ${x + 35} ${y + 6}Q${x + 68} ${y + 6} ${x + 68} ${y + 31}Z" fill="#eaf4fa" fill-opacity=".5" ${K}/>` + line(`M${x + 14} ${y + 14}Q${x + 22} ${y + 9} ${x + 32} ${y + 9}`, "#fff", 2) + lbl(x + 22, y + 40, d, c);
  const miniBento = (x, y) => `<g transform="translate(${x} ${y}) scale(.62)">` + bento(0, 0, "", INK).replace(/<text[^>]*>[^<]*<\/text>/, "") + `</g>`;
  const miniMilk = (x, y) => `<g transform="translate(${x} ${y}) scale(.7)">` + milk(0, 0, "", INK).replace(/<text[^>]*>[^<]*<\/text>/, "") + `</g>`;
  const miniEggs = (x, y) => `<g transform="translate(${x} ${y}) scale(.62)">` + eggs(0, 0, "", INK).replace(/<text[^>]*>[^<]*<\/text>/, "") + `</g>`;
  const cup = (x, y) => pth(`M${x} ${y + 2}H${x + 18}L${x + 15} ${y + 20}H${x + 3}Z`, "#f4d27a") + ell(x + 9, y + 2, 9, 2.6, "#fbeab0") + `<path d="M${x + 2} ${y + 3}q4 6 7 0q3 6 7 0" fill="#8b4a1c"/>` + flat(x + 2, y + 11, 14, 3, "#f28c28");
  const SHELFBOARD = (x, y, w) => box(x, y, w, 5, "#aab3c2", 1);
  // atendente (cx = centro; y = topo da cabeça). O rosto base é neutro; as camadas "lay" trocam a expressão.
  const clerk = (cx, y) => {
    const hy = y + 20, SH = "#f4f6f8", ST = "#2e9b5c";
    const arm = (sx, ex, ey) => `<path d="M${sx} ${y + 44}L${ex} ${ey}" stroke="${INK}" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M${sx} ${y + 44}L${ex} ${ey}" stroke="${SH}" stroke-width="8.5" stroke-linecap="round" fill="none"/>${circ(ex, ey + 3, 4.4, SK)}`;
    return pth(`M${cx - 25} ${y + 100}L${cx - 23} ${y + 48}Q${cx - 21} ${y + 38} ${cx - 8} ${y + 36}H${cx + 8}Q${cx + 21} ${y + 38} ${cx + 23} ${y + 48}L${cx + 25} ${y + 100}Z`, SH) +
      `<path d="M${cx - 23} ${y + 58}H${cx + 23}M${cx - 24} ${y + 70}H${cx + 24}M${cx - 24} ${y + 82}H${cx + 24}" stroke="${ST}" stroke-width="5"/>` +
      arm(cx - 21, cx - 30, y + 84) + arm(cx + 21, cx + 30, y + 84) +
      `<rect x="${cx - 4.5}" y="${y + 31}" width="9" height="8" fill="${SK}" ${K}/>` + poly(`${cx - 8},${y + 36} ${cx},${y + 46} ${cx + 8},${y + 36}`, "#fff") +
      box(cx + 6, y + 47, 15, 9, "#fff", 1.5) + txt(cx + 13.5, y + 54, 5.6, INK, "佐藤") +
      ell(cx - 15.5, hy + 2, 3.2, 4.6, SK) + ell(cx + 15.5, hy + 2, 3.2, 4.6, SK) + circ(cx, hy, 15, SK) +
      pth(`M${cx - 16} ${hy - 3}Q${cx - 16.5} ${hy - 21} ${cx} ${hy - 21}Q${cx + 16.5} ${hy - 21} ${cx + 16} ${hy - 3}Z`, ST) +
      pth(`M${cx - 17} ${hy - 4}Q${cx + 2} ${hy - 1} ${cx + 25} ${hy - 4}Q${cx + 21} ${hy - 9} ${cx + 12} ${hy - 10}H${cx - 14}Z`, "#247a48") +
      circ(cx - 1, hy - 14, 3.6, "#fff") + `<path d="M${cx - 12} ${hy - 1}q-2 4 0 8M${cx + 12} ${hy - 1}q2 4 0 8" stroke="#3a2a22" stroke-width="2.4" fill="none" stroke-linecap="round"/>` +
      ell(cx - 6, hy + 3, 1.9, 2.7, INK, 0) + ell(cx + 6, hy + 3, 1.9, 2.7, INK, 0) + ell(cx - 9.5, hy + 8, 3, 1.8, "#f2a28a", 0) + ell(cx + 9.5, hy + 8, 3, 1.8, "#f2a28a", 0) +
      line(`M${cx - 3.5} ${hy + 9}q3.5 3 7 0`, "#8a3b3b", 1.5);
  };
  const clerkHappy = cx => { const hy = 58; return ell(cx, hy + 10, 6.5, 3.6, SK, 0) + `<path d="M${cx - 5} ${hy + 8}q5 8 10 0z" fill="#8a2f2f" ${K}/><path d="M${cx - 2.5} ${hy + 11}q2.5 2 5 0" fill="none" stroke="#e58b8b" stroke-width="1.3"/>` + line(`M${cx - 9} ${hy - 1}q3-3 6 0M${cx + 3} ${hy - 1}q3-3 6 0`, "#3a2a22", 1.3); };
  const clerkWorry = cx => { const hy = 58; return ell(cx, hy + 10, 6.5, 3.6, SK, 0) + line(`M${cx - 4} ${hy + 11}q4-3 8 0`, "#8a3b3b", 1.5) + line(`M${cx - 10} ${hy - 3}l7-2.5M${cx + 10} ${hy - 3}l-7-2.5`, "#3a2a22", 1.6) + `<path d="M${cx + 17} ${hy - 6}q-3 5 0 7q3-2 0-7z" fill="#8ccbee" ${K}/>`; };
  const REG = t => `<rect x="338" y="110" width="58" height="38" rx="4" fill="#c3cad4" ${K}/><rect x="344" y="115" width="38" height="18" rx="2" fill="#24423a" ${K}/>` + txt(363, 128, 10, "#7be3a2", t) + [0, 1, 2, 3].map(i => flat(346 + i * 9, 138, 7, 6, ["#fff", "#fff", "#f28c28", "#2e9b5c"][i])).join("") + `<rect x="368" y="104" width="12" height="8" fill="#fff" ${K}/>`;
  // cliente ao fundo lendo revista (cx = centro; y = topo da cabeça)
  const man = (cx, y) => pth(`M${cx - 21} ${y + 80}L${cx - 19} ${y + 42}Q${cx - 17} ${y + 31} ${cx - 6} ${y + 30}H${cx + 6}Q${cx + 17} ${y + 31} ${cx + 19} ${y + 42}L${cx + 21} ${y + 80}Z`, "#56627f") +
    poly(`${cx - 6},${y + 30} ${cx},${y + 44} ${cx + 6},${y + 30}`, "#fff") + `<path d="M${cx} ${y + 36}l-3 6 3 12 3-12z" fill="#c0392b"/>` +
    `<rect x="${cx - 4}" y="${y + 24}" width="8" height="7" fill="${SK}" ${K}/>` + circ(cx, y + 14, 13, SK) +
    pth(`M${cx - 13} ${y + 12}Q${cx - 13} ${y} ${cx} ${y}Q${cx + 13} ${y} ${cx + 13} ${y + 12}Q${cx + 5} ${y + 6} ${cx - 13} ${y + 12}Z`, "#2d2a2e") +
    line(`M${cx - 7} ${y + 17}h4M${cx + 3} ${y + 17}h4`, INK, 1.6) + box(cx - 17, y + 46, 34, 26, "#f2d64e", 2) + line(`M${cx - 12} ${y + 54}h24M${cx - 12} ${y + 60}h18M${cx - 12} ${y + 66}h22`, "#c9a82c", 1.4) + box(cx - 10, y + 49, 12, 3, "#d8392f", 0);

  // ---------- fundos (SVG interno 400x240)
  const BG = {
    gai7: () => sky("sk7a", "#17214a", "#4b62a5") + STARS + circ(352, 38, 13, "#fff3c4") + ell(348, 34, 2.4, 2, "#f0e2a8", 0) + ell(357, 43, 3, 2.2, "#f0e2a8", 0) + ell(70, 54, 30, 6, "#32407a", 0) + ell(280, 30, 26, 5, "#32407a", 0) +
      // skyline ao fundo
      flat(0, 112, 40, 60, "#27336a") + flat(40, 96, 34, 76, "#222d5e") + flat(380, 104, 20, 70, "#27336a") + flat(344, 120, 36, 52, "#222d5e") + WINS(46, 104, 3, 6, 9, 11, "#ffe08a") + WINS(4, 120, 3, 4, 10, 12, "#ffe08a") +
      // ramenya (esquerda)
      pth("M0 88L62 74 124 88V102H0Z", "#3b2a1e") + line("M10 94H114M24 90H100", "#5a4128", 1.4) + `<rect x="6" y="100" width="112" height="68" fill="#7a5638" ${K}/>` + line("M6 112H118M6 124H118M6 136H118M6 148H118M6 160H118", "#6a4a2e", 1) + `<rect x="22" y="110" width="80" height="58" fill="#3b2a1e" ${K}/><rect x="26" y="114" width="72" height="54" fill="#f2c06a" opacity=".35"/>` +
      // konbini
      `<rect x="124" y="44" width="272" height="10" fill="#59626b" ${K}/><rect x="128" y="54" width="264" height="26" fill="#fff" ${K}/>` + txt(260, 74, 20, "#2e9b5c", "コンビニ") + circ(158, 67, 6.5, "#f28c28") + circ(364, 67, 6.5, "#d8392f") + flat(128, 80, 264, 4, "#2e9b5c") + flat(128, 84, 264, 4, "#f28c28") + flat(128, 88, 264, 4, "#d8392f") +
      `<rect x="128" y="92" width="264" height="76" fill="#eef0f4" ${K}/><rect x="136" y="96" width="248" height="70" fill="#fff1bd" ${K}/>` +
      [140, 164, 188, 212].map((x, i) => flat(x, 104 + (i % 2) * 6, 18, 28 - (i % 2) * 6, ["#e6a86a", "#8fc79a", "#e58b8b", "#9ec5e8"][i], .85)).join("") + [308, 332, 356].map((x, i) => flat(x, 104, 18, 30, ["#9ec5e8", "#e6a86a", "#8fc79a"][i], .85)).join("") +
      line("M136 138H230M308 138H384", "#c9b27a", 3) + [140, 156, 172, 188, 204].map(x => flat(x, 142, 12, 20, "#d9c58a", .8)).join("") +
      flat(130, 94, 6, 74, "#cfd3da") + flat(230, 94, 6, 74, "#cfd3da") + flat(304, 94, 6, 74, "#cfd3da") + flat(384, 94, 6, 74, "#cfd3da") +
      poly("136,168 386,168 424,200 98,200", "#ffe9a0").replace("/>", ' opacity=".26"/>') +
      flat(0, 168, 400, 32, "#5f6a8c") + line("M0 168H400M0 200H400", INK, 1.5) + line("M60 168l-6 32M140 168l-6 32M220 168l-6 32M300 168l-6 32M380 168l-6 32", "#505b7c", 1.2) +
      flat(0, 200, 400, 40, "#2c3350") + line("M10 222H50M80 222H120M150 222H190M220 222H260M290 222H330M360 222H400", "#d9d3c4", 3) +
      // poste de luz
      `<rect x="119" y="68" width="5" height="100" fill="#59626b" ${K}/>` + line("M121 70Q121 58 108 58", "#59626b", 4) + ell(106, 60, 9, 4.5, "#ffe9a0") + `<circle cx="106" cy="64" r="24" fill="#ffe9a0" opacity=".16"/>` +
      // bicicleta
      circ(176, 158, 9, "none") + circ(206, 158, 9, "none") + line("M176 158L188 142L200 142L206 158M188 142L192 158H176M200 142L197 136H204", INK, 1.8) + `<path d="M170 150h10v-8h-10z" fill="#c9c3b3" ${K}/>` +
      // máquina de venda automática
      `<rect x="352" y="110" width="38" height="58" rx="3" fill="#d8392f" ${K}/><rect x="357" y="115" width="28" height="30" fill="#fff1bd" ${K}/>` + [0, 1, 2].map(r => [0, 1, 2].map(c => flat(360 + c * 8.6, 118 + r * 9.4, 6, 7, ["#3d7fd0", "#2e9b5c", "#f28c28", "#fff", "#8b5a2b", "#e5483c", "#9ec5e8", "#f2d64e", "#4f9a52"][r * 3 + c])).join("")).join("") + `<rect x="361" y="150" width="20" height="10" rx="2" fill="#2d3550"/><rect x="383" y="150" width="3" height="6" fill="#f2d64e"/>`,
    tana7: () => flat(0, 0, 400, 32, "#e9edf2") + [30, 150, 270].map(x => box(x, 8, 100, 12, "#fff", 2)).join("") + `<rect x="30" y="20" width="100" height="6" fill="#fff6c8" opacity=".5"/><rect x="150" y="20" width="100" height="6" fill="#fff6c8" opacity=".5"/><rect x="270" y="20" width="100" height="6" fill="#fff6c8" opacity=".5"/>` +
      flat(0, 32, 400, 118, "#f6f1e4") + line("M0 32H400", INK, 1.5) + FLOOR(150, "#e3e6ec", "#d1d6df") +
      // estante do pão (esquerda)
      `<rect x="8" y="38" width="90" height="134" fill="#cfd5de" ${K}/>` + [70, 104, 138].map(y => SHELFBOARD(8, y, 90)).join("") + SHELFBOARD(8, 168, 90) +
      [[14, 50], [38, 50], [62, 50], [14, 84], [40, 84], [66, 84], [14, 118], [38, 118], [64, 118]].map((p, i) => pth(`M${p[0]} ${p[1] + 20}V${p[1] + 6}Q${p[0] + 11} ${p[1]} ${p[0] + 22} ${p[1] + 6}V${p[1] + 20}Z`, ["#e8c27a", "#f2d9a0", "#d9a15f", "#f7e3b0", "#c98a4a", "#efd08a", "#e8c27a", "#d9a15f", "#f2d9a0"][i]) + flat(p[0] + 4, p[1] + 9, 14, 6, "#fff", .85)).join("") +
      box(14, 28, 78, 12, "#f28c28", 2) + txt(53, 37.5, 9, "#fff", "パン") +
      // cliente ao fundo
      man(210, 40) +
      // estante do bentô (centro)
      box(104, 92, 188, 62, "#aab3c2", 3) + flat(110, 98, 176, 50, "#e8edf3") + SHELFBOARD(104, 146, 188) + `<rect x="104" y="92" width="188" height="6" fill="#fff6c8" ${K}/>` +
      pth("M150 52H246V76H150Z", "#f28c28") + txt(198, 69, 15, "#fff", "お弁当") + line("M160 76V92M236 76V92", "#59626b", 2) + box(110, 52, 30, 26, "#f4a7b9", 2) + txt(125, 69, 9, "#fff", "新") + box(256, 52, 32, 26, "#7fc8a9", 2) + txt(272, 69, 9, "#fff", "冷") +
      // entrada do corredor refrigerado (direita) = vai para reizo7
      `<rect x="296" y="46" width="102" height="130" fill="#59626b" ${K}/>` + `<rect x="304" y="62" width="86" height="112" fill="#bfe3f4"/>` +
      poly("304,62 326,84 326,150 304,174", "#9fc3e0") + poly("390,62 368,84 368,150 390,174", "#9fc3e0") + poly("304,62 390,62 368,84 326,84", "#e8f4fa") + poly("304,174 390,174 368,150 326,150", "#cfdbe6") + `<rect x="326" y="84" width="42" height="66" fill="#eaf4fa" ${K}/>` +
      [0, 1, 2, 3].map(i => flat(330 + i * 10, 90, 7, 16, ["#2e9b5c", "#fff", "#3d7fd0", "#f4a7b9"][i])).join("") + [0, 1, 2, 3].map(i => flat(330 + i * 10, 112, 7, 16, ["#f2d64e", "#d8392f", "#fff", "#2e9b5c"][i])).join("") + line("M326 108H368M326 130H368", "#9aa3ab", 1.6) +
      line("M308 78L322 88M308 100L322 104M308 122L322 122M308 146L322 140M386 78L372 88M386 100L372 104M386 122L372 122M386 146L372 140", "#fff", 1.6) + line("M312 170L330 152M352 152L384 170", "#aebfd2", 1.4) +
      `<ellipse cx="347" cy="162" rx="40" ry="6" fill="#fff" opacity=".55"/>` + box(296, 30, 102, 17, "#3d7fd0", 2) + txt(347, 43, 11, "#fff", "チルド") + `<path d="M310 56q4-6 0-10M324 56q4-6 0-10" fill="none" stroke="#fff" stroke-width="1.6" opacity=".8"/>` +
      // gôndola de doces (frente)
      `<rect x="118" y="168" width="164" height="56" rx="3" fill="#c9d0dc" ${K}/>` + [0, 1, 2, 3, 4, 5, 6].map(i => flat(124 + i * 22, 174, 18, 17, ["#e5483c", "#f2c14e", "#3d7fd0", "#f4a7b9", "#4f9a52", "#f28c28", "#9a7ad6"][i])).join("") + [0, 1, 2, 3, 4, 5, 6].map(i => flat(124 + i * 22, 196, 18, 17, ["#f4a7b9", "#4f9a52", "#e5483c", "#f2d64e", "#9a7ad6", "#3d7fd0", "#f28c28"][i])).join("") + line("M118 193H282", "#8d979f", 2),
    reizo7: () => `<rect width="400" height="240" fill="#dfeaf5"/><rect y="0" width="400" height="26" fill="#bcd3e8" ${K}/>` + [20, 150, 280].map(x => box(x, 7, 100, 9, "#fff", 2)).join("") +
      // três fileiras de prateleira
      [34, 96, 158].map(y => `<rect x="0" y="${y + 54}" width="400" height="7" fill="#aebfd2" ${K}/><rect x="0" y="${y}" width="400" height="54" fill="#c7d8ea" opacity=".55"/>`).join("") +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${12 + i * 38}" y="46" width="15" height="40" rx="4" fill="${["#2e9b5c", "#d8392f", "#f28c28", "#3d7fd0", "#8b5a2b", "#f2d64e", "#2e9b5c", "#e58b8b", "#3d7fd0", "#4f9a52"][i]}" ${K}/><rect x="${15 + i * 38}" y="42" width="9" height="5" fill="#59626b"/><rect x="${13 + i * 38}" y="58" width="13" height="14" fill="#fff" opacity=".85"/>`).join("") +
      [0, 1, 2, 3, 4, 5].map(i => box(14 + i * 62, 166, 50, 38, ["#f7f4ea", "#e9d9b0", "#f4a7b9", "#cfe8d4", "#f7f4ea", "#f2d9a0"][i], 3) + flat(18 + i * 62, 178, 42, 7, ["#2e9b5c", "#8b5a2b", "#d8392f", "#2e9b5c", "#3d7fd0", "#f28c28"][i], .7) + `<path d="M${22 + i * 62} 172h34" stroke="#fff" stroke-width="2" opacity=".7"/>`).join("") +
      `<path d="M0 0H20L0 26Z M400 0H380L400 26Z" fill="#fff" opacity=".6"/><ellipse cx="14" cy="224" rx="34" ry="8" fill="#fff" opacity=".55"/><ellipse cx="386" cy="224" rx="34" ry="8" fill="#fff" opacity=".55"/>` + FLOOR(220, "#e3e6ec", "#d1d6df") +
      // portas de vidro das geladeiras, letreiro e névoa
      [[0, 150], [150, 275], [275, 400]].map((d, i) => `<path d="M${d[0] + 12} 32L${d[0] + 30} 32L${d[0] + 6} 216L${d[0] - 12} 216Z" fill="#fff" opacity=".2"/><path d="M${d[0] + 40} 32L${d[0] + 50} 32L${d[0] + 26} 216L${d[0] + 16} 216Z" fill="#fff" opacity=".14"/>`).join("") +
      [0, 150, 275, 394].map(x => `<rect x="${x}" y="26" width="6" height="196" fill="#59626b" ${K}/>`).join("") + [150, 275].map(x => `<rect x="${x + 9}" y="108" width="3.5" height="40" rx="1.7" fill="#e8f4fa" ${K}/>`).join("") + `<rect x="394" y="26" width="6" height="196" fill="#59626b"/>` +
      `<rect x="0" y="26" width="400" height="5" fill="#59626b" ${K}/><rect x="0" y="216" width="400" height="6" fill="#59626b" ${K}/>` +
      box(158, 3, 84, 21, "#3d7fd0", 3) + txt(200, 19, 13, "#fff", "チルド") + `<ellipse cx="60" cy="226" rx="70" ry="8" fill="#fff" opacity=".6"/><ellipse cx="200" cy="230" rx="90" ry="7" fill="#fff" opacity=".5"/><ellipse cx="340" cy="226" rx="70" ry="8" fill="#fff" opacity=".6"/>`,
    reji7: () => flat(0, 0, 400, 24, "#e9edf2") + box(150, 6, 100, 12, "#fff", 2) + `<rect x="150" y="18" width="100" height="5" fill="#fff6c8" opacity=".6"/>` + flat(0, 24, 400, 126, "#f6f1e4") + line("M0 24H400", INK, 1.5) + FLOOR(150, "#e3e6ec", "#d1d6df") +
      box(160, 28, 62, 16, "#2e9b5c", 2) + txt(191, 40, 11, "#fff", "レジ") +
      // prateleira de fundo
      `<rect x="108" y="48" width="74" height="62" fill="#cfd5de" ${K}/>` + [58, 76, 94].map(y => SHELFBOARD(108, y, 74)).join("") + [0, 1, 2, 3].map(i => flat(112 + i * 17, 60, 13, 14, ["#e5483c", "#f2c14e", "#3d7fd0", "#4f9a52"][i])).join("") + [0, 1, 2, 3].map(i => flat(112 + i * 17, 78, 13, 14, ["#f4a7b9", "#9a7ad6", "#f28c28", "#2e9b5c"][i])).join("") +
      box(296, 28, 60, 42, "#f28c28", 3) + txt(326, 46, 10, "#fff", "ホット") + txt(326, 60, 10, "#fff", "スナック") +
      // prateleira com o micro-ondas
      box(186, 108, 104, 6, "#aab3c2", 1) +
      // balcão
      `<rect x="104" y="156" width="296" height="84" fill="#dfe4ea" ${K}/><rect x="98" y="146" width="302" height="12" rx="3" fill="#f3f5f8" ${K}/><rect x="104" y="188" width="296" height="6" fill="#2e9b5c"/><rect x="104" y="224" width="296" height="16" fill="#c3cad4"/>` + line("M104 212H400", "#c3cad4", 1.2) +
      // caixa registradora
      
      // corredor à esquerda: seta no chão
      `<path d="M44 218v-22M32 208l12-12 12 12" fill="none" stroke="#2e9b5c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>`,
    mise7: () => A.mission("m4").scenes.find(s => s.id === "mise").bg,
    chubo7: () => A.mission("m4").scenes.find(s => s.id === "chubo").bg,
    hall7: () => A.mission("m4").scenes.find(s => s.id === "hall").bg
  };

  // ---------- diálogos
  const DL_CAIXA = {
    hajime: {
      say: "いらっしゃいませ！|いらっしゃいませ|bem-vindo/お弁当|おべんとう|marmita/と/卵|たまご|ovo/と/牛乳|ぎゅうにゅう|leite/ですね。|ですね|certo?/袋|ふくろ|sacola/は/いりますか？|いりますか|precisa?",
      pt: "Bem-vindo! Marmita, ovos e leite, certo? Precisa de sacola?",
      ch: [
        { t: "はい、お願いします。|はい、おねがいします|sim, por favor", pt: "Sim, por favor.", set: ["fukuro"], go: "atatame", say: "はい。|はい|sim/少々|しょうしょう|um momento/お待ちください。|おまちください|aguarde", spt: "Certo. Um momento, por favor." },
        { t: "いいえ、大丈夫です。|いいえ、だいじょうぶです|não, tudo bem", pt: "Não, obrigado.", go: "atatame", say: "はい。|はい|sim/少々|しょうしょう|um momento/お待ちください。|おまちください|aguarde", spt: "Certo. Um momento, por favor." }]
    },
    atatame: {
      say: "お弁当|おべんとう|marmita/は/温めますか？|あたためますか|esquentar?", pt: "Quer esquentar a marmita?",
      ch: [
        { t: "はい、温めてください。|はい、あたためてください|sim, esquente por favor", pt: "Sim, esquente, por favor.", set: ["atatame"], go: "total", say: "かしこまりました。|かしこまりました|certo (humilde)", spt: "Certo." },
        { t: "いいえ、そのままで。|いいえ、そのままで|não, do jeito que está", pt: "Não, do jeito que está.", go: "total", say: "はい。|はい|sim", spt: "Certo." }]
    },
    total: {
      say: "合計|ごうけい|total/は/840円|はっぴゃくよんじゅうえん|840 ienes/です。", pt: "O total é 840 ienes.",
      ch: [
        { t: "はい！|はい|sim/840円|はっぴゃくよんじゅうえん|840 ienes/です。", pt: "Sim! Aqui, 840 ienes.", ymin: 840, pay: 840, set: ["paid", "saida7"], go: "purin", say: "ちょうど|ちょうど|exato/いただきます。|いただきます|receber (humilde)", spt: "Exato, vou receber." },
        { t: "お金|おかね|dinheiro/が/足りません。|たりません|não bastar (足りる)", pt: "Falta dinheiro.", ymax: 839, not: ["faltou"], set: ["faltou", "saida7"], say: "では、|では|então/お金|おかね|dinheiro/を/持ってきて|もってきて|trazer (持ってくる)/ください。|ください|por favor/かご|かご|cesto/は/ここ|ここ|aqui/に/置きます。|おきます|deixar (置く)", spt: "Então traga o dinheiro, por favor. O cesto fica aqui." },
        { t: "まだ|まだ|ainda/です。", pt: "Ainda não.", ymax: 839, need: ["faltou"], say: "もう少し|もうすこし|um pouco mais/お願いします。|おねがいします|por favor", spt: "Mais um pouco, por favor." }]
    },
    purin: {
      say: "レジ|れじ|caixa/の/横|よこ|ao lado/に/プリン|ぷりん|pudim/も|も|também/ありますよ。|ありますよ|há (ênfase)/いかがですか？|いかがですか|que tal?", pt: "Tem pudim aqui ao lado do caixa também. Que tal?",
      ch: [
        { t: "プリン|ぷりん|pudim/を/ください。|ください|por favor (dar)", pt: "Um pudim, por favor.", ymin: 200, pay: 200, gset: ["purin"], set: ["purin7"], go: "bye", say: "ありがとうございます！|ありがとうございます|obrigado/200円|にひゃくえん|200 ienes/です。", spt: "Obrigado! São 200 ienes." },
        { t: "いいえ、大丈夫です。|いいえ、だいじょうぶです|não, tudo bem", pt: "Não, obrigado.", go: "bye" }]
    },
    bye: {
      say: "ありがとうございました！|ありがとうございました|muito obrigado/レシート|れしーと|recibo/は/こちら|こちら|aqui/です。", pt: "Muito obrigado! O recibo está aqui.",
      ch: [{ t: "ありがとうございます。|ありがとうございます|obrigado", pt: "Obrigado." }]
    }
  };
  const DL_MISE = {
    hello7: {
      say: "いらっしゃい！|いらっしゃい|bem-vindo/どうしました？|どうしました|o que houve?", pt: "Bem-vindo! O que houve?",
      ch: [
        { t: "少し|すこし|um pouco/働きたいです。|はたらきたいです|querer trabalhar", pt: "Quero trabalhar um pouco.", set: ["shigoto"], say: "いいですよ！|いいですよ|pode ser/台所|だいどころ|cozinha/と/席|せき|salão/を/お願いします。|おねがいします|por favor", spt: "Pode ser! Cozinha e salão, por favor." },
        { t: "いいえ、大丈夫です。|いいえ、だいじょうぶです|não, tudo bem", pt: "Não, tudo bem.", say: "そうですか。|そうですか|é mesmo?/またどうぞ。|またどうぞ|volte sempre", spt: "Ah, sim. Volte sempre." }]
    }
  };

  // ---------- cenas novas
  const sGai = S("gai7", "A rua, à noite", "#2a3a78", "#5f6a8c", "Noite de 16 de dezembro. As luzes do konbini acendem a calçada. À esquerda, o ramenya ainda está aberto: dá para trabalhar lá um pouco.",
    "店|みせ|loja/に/入りたい|はいりたい|querer entrar。", "Quero entrar na loja.", "yomu7", [
      D("hyoji7", "看板|かんばん", "placa", [146, 98, 72, 52], box(146, 98, 72, 52, "#2b5fa8", 4) + `<rect x="150" y="102" width="64" height="44" rx="2" fill="none" stroke="#fff" stroke-width="1.2"/>` + txt(182, 120, 15, "#fff", "24時間") + txt(182, 138, 13, "#ffe08a", "営業中"),
        "ここ|ここ|aqui/は/二十四時間|にじゅうよじかん|24 horas/営業|えいぎょう|funcionamento/です。"),
      D("doa7", "ドア|どあ", "porta", [232, 88, 76, 82],
        `<rect x="236" y="90" width="68" height="78" fill="#8d979f" ${K}/><rect x="262" y="84" width="16" height="8" rx="2" fill="#59626b" ${K}/><rect x="240" y="96" width="29" height="68" fill="#d6edf8" ${K}/><rect x="271" y="96" width="29" height="68" fill="#d6edf8" ${K}/>` + line("M244 156L262 104M252 160L266 120M275 156L293 104M283 160L297 120", "#fff", 2) + `<circle cx="270" cy="132" r="9" fill="#d8392f" ${K}/>` + txt(270, 136.5, 11, "#fff", "押") + flat(236, 166, 68, 4, "#3b4468"),
        "ここ|ここ|aqui/は/コンビニ|こんびに|konbini/の/入口|いりぐち|entrada/です。",
        {
          go: "tana7", lock: "yomu7", lockSay: "ドア|どあ|porta/が/開きません。|あきません|não abrir (開く)/看板|かんばん|placa/を/見ましょう。|みましょう|vamos ver", lockPt: "A porta não abre. Vamos ver a placa.",
          art2: `<rect x="236" y="90" width="68" height="78" fill="#8d979f" ${K}/><rect x="240" y="96" width="60" height="68" fill="#fff1bd" ${K}/><rect x="240" y="96" width="12" height="68" fill="#d6edf8" ${K}/><rect x="288" y="96" width="12" height="68" fill="#d6edf8" ${K}/><path d="M246 164L270 120L294 164z" fill="#ffe9a0" opacity=".5"/>` + line("M258 110v50M282 110v50", "#e6c98a", 1.2) + flat(236, 166, 68, 4, "#3b4468") + `<rect x="262" y="84" width="16" height="8" rx="2" fill="#59626b" ${K}/><path d="M256 82q14-8 28 0" fill="none" stroke="#7be3a2" stroke-width="2" stroke-linecap="round"/>`, on: "yomu7"
        }),
      D("ramen7", "店|みせ", "ramenya", [8, 96, 110, 72],
        box(24, 98, 76, 13, "#3b2a1e", 2) + txt(62, 108.5, 9, "#f2d64e", "ラーメン") + `<path d="M26 112H98V140H26Z" fill="#d8392f" ${K}/>` + [0, 1, 2, 3].map(i => `<path d="M${26 + i * 18} 112V140" stroke="#fff3" stroke-width="1"/>` + txt(35 + i * 18, 131, 12, "#fff", ["ら", "ー", "め", "ん"][i])).join("") + line("M26 140l3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3 3-3 3 3", "#d8392f", 2) + `<path d="M112 120q-4-8 0-14M104 124q-4-8 0-14" fill="none" stroke="#b9bfc7" stroke-width="2" opacity=".6"/>` + `<g><rect x="12" y="150" width="14" height="18" rx="2" fill="#f2d64e" ${K}/>` + txt(19, 164, 8, INK, "営") + `</g>`,
        "ラーメン|らーめん|lámen/の/店|みせ|loja/です。/ここ|ここ|aqui/で/働けます。|はたらけます|poder trabalhar", { go: "mise7" })], [
      R("見る", "hyoji7", "", { set: ["yomu7"], say: "二十四時間|にじゅうよじかん|24 horas/営業|えいぎょう|funcionamento/です。/ドア|どあ|porta/を/押して|おして|empurrar (押す)/ください。|ください|por favor" })],
    ["看板|かんばん|placa/を/見ます|みます|ver。", "ドア|どあ|porta/を/見て|みて|ver/から|から|depois/入ります|はいります|entrar。"]);

  const sTana = S("tana7", "O corredor", "#f6f1e4", "#e3e6ec", "Luz forte e corredores arrumados. Cada produto tem preço e data de validade.",
    "お弁当|おべんとう|marmita/を/取りたい|とりたい|querer pegar。", "Quero pegar a marmita.", "c-bento", [
      D("bentoold7", "お弁当|おべんとう", "marmita", [108, 98, 80, 52], bento(110, 98, "12/15", BAD) + tag(124, 150, "480円"),
        "お弁当|おべんとう|marmita/は/480円|よんひゃくはちじゅうえん|480 ienes/です。/賞味期限|しょうみきげん|prazo de validade/は/十二月|じゅうにがつ|dezembro/十五日|じゅうごにち|dia 15/です。"),
      D("bento7", "お弁当|おべんとう", "marmita", [198, 98, 80, 52], bento(200, 98, "12/17", GOOD) + tag(214, 150, "480円"),
        "お弁当|おべんとう|marmita/は/480円|よんひゃくはちじゅうえん|480 ienes/です。/賞味期限|しょうみきげん|prazo de validade/は/十二月|じゅうにがつ|dezembro/十七日|じゅうしちにち|dia 17/です。", { art2: tag(214, 150, "480円"), on: "c-bento" }),
      D("pan7", "パン|ぱん", "pão", [8, 38, 90, 134], "", "パン|ぱん|pão/は/160円|ひゃくろくじゅうえん|160 ienes/です。"),
      D("okashi7", "お菓子|おかし", "doces", [118, 168, 164, 56], "", "お菓子|おかし|doce/が/たくさん|たくさん|muitos/あります。|あります|haver"),
      D("toreizo7", "売り場|うりば", "seção", [296, 30, 102, 146], "", "冷蔵|れいぞう|refrigerado/の/売り場|うりば|seção/です。/卵|たまご|ovo/と/牛乳|ぎゅうにゅう|leite/が/あります。|あります|haver", { go: "reizo7" }),
      D("toreji7", "レジ|れじ", "caixa", [300, 182, 94, 52], box(300, 190, 94, 40, "#2e9b5c", 6) + txt(336, 216, 15, "#fff", "レジ") + line("M366 202h16M374 194l8 8-8 8", "#fff", 3), HERE("レジ|れじ", "caixa"), { go: "reji7" }),
      D("tosoto7", "出口|でぐち", "saída", [8, 182, 92, 52], box(8, 190, 92, 40, "#7a9a7e", 6) + txt(44, 216, 15, "#fff", "出口") + line("M72 210h16M80 202l-8 8 8 8", "#fff", 3), "出口|でぐち|saída/は/こちら|こちら|aqui/です。",
        { go: "gai7", lock: "saida7", lockAfter: "cesta", lockSay: "お客さん|おきゃくさん|cliente/お会計|おかいけい|conta/を/お願いします。|おねがいします|por favor", lockPt: "Cliente, a conta primeiro, por favor." })], [
      R("取る", "bento7", "", { not: ["c-bento"], need: ["c-tamago", "c-gyunyu"], set: ["c-bento", "cesta", "completo"], say: "お弁当|おべんとう|marmita/を/かご|かご|cesto/に/入れました。|いれました|pôr (入れる)" }),
      R("取る", "bento7", "", { not: ["c-bento"], set: ["c-bento", "cesta"], say: "お弁当|おべんとう|marmita/を/かご|かご|cesto/に/入れました。|いれました|pôr (入れる)" }),
      R("取る", "bento7", "", { need: ["c-bento"], say: "もう|もう|já/取りました。|とりました|pegar (取る)" }),
      R("取る", "bentoold7", "", { say: "賞味期限|しょうみきげん|prazo de validade/が/昨日|きのう|ontem/です。/新しい|あたらしい|novo/ほう|ほう|lado/を/取ります。|とります|pegar" })],
    ["お弁当|おべんとう|marmita/の/賞味期限|しょうみきげん|prazo de validade/を/見ます|みます|ver。", "今日|きょう|hoje/は/十二月|じゅうにがつ|dezembro/十六日|じゅうろくにち|dia 16/です。", "古い|ふるい|velho/お弁当|おべんとう|marmita/は/取りません。|とりません|não pegar"]);

  const sReizo = S("reizo7", "A seção refrigerada", "#dfeaf5", "#e3e6ec", "Um corredor de geladeiras com portas de vidro dos dois lados e ar frio no chão. Há leite e ovos com datas diferentes.",
    "卵|たまご|ovo/と/牛乳|ぎゅうにゅう|leite/を/取りたい|とりたい|querer pegar。", "Quero pegar ovos e leite.", ["c-tamago", "c-gyunyu"], [
      D("gyunyuold7", "牛乳|ぎゅうにゅう", "leite", [28, 98, 40, 58], milk(30, 100, "12/15", BAD) + tag(26, 156, "170円"),
        "牛乳|ぎゅうにゅう|leite/は/170円|ひゃくななじゅうえん|170 ienes/です。/賞味期限|しょうみきげん|prazo de validade/は/十二月|じゅうにがつ|dezembro/十五日|じゅうごにち|dia 15/です。"),
      D("gyunyu7", "牛乳|ぎゅうにゅう", "leite", [100, 98, 40, 58], milk(102, 100, "12/17", GOOD) + tag(98, 156, "170円"),
        "牛乳|ぎゅうにゅう|leite/は/170円|ひゃくななじゅうえん|170 ienes/です。/賞味期限|しょうみきげん|prazo de validade/は/十二月|じゅうにがつ|dezembro/十七日|じゅうしちにち|dia 17/です。", { art2: tag(98, 156, "170円"), on: "c-gyunyu" }),
      D("tamagoold7", "卵|たまご", "ovos", [188, 100, 76, 56], eggs(190, 102, "12/15", BAD) + tag(210, 156, "190円"),
        "卵|たまご|ovo/は/190円|ひゃくきゅうじゅうえん|190 ienes/です。/賞味期限|しょうみきげん|prazo de validade/は/十二月|じゅうにがつ|dezembro/十五日|じゅうごにち|dia 15/です。"),
      D("tamago7", "卵|たまご", "ovos", [286, 100, 76, 56], eggs(288, 102, "12/17", GOOD) + tag(308, 156, "190円"),
        "卵|たまご|ovo/は/190円|ひゃくきゅうじゅうえん|190 ienes/です。/賞味期限|しょうみきげん|prazo de validade/は/十二月|じゅうにがつ|dezembro/十七日|じゅうしちにち|dia 17/です。", { art2: tag(308, 156, "190円"), on: "c-tamago" }),
      D("backt7", "棚|たな", "prateleiras", [8, 184, 92, 50], box(8, 190, 92, 40, "#7a9a7e", 6) + line("M70 210H34M44 200l-10 10 10 10", "#fff", 3.5), HERE("棚|たな", "prateleiras"), { go: "tana7" })], [
      R("取る", "gyunyu7", "", { not: ["c-gyunyu"], need: ["c-bento", "c-tamago"], set: ["c-gyunyu", "cesta", "completo"], say: "牛乳|ぎゅうにゅう|leite/を/かご|かご|cesto/に/入れました。|いれました|pôr" }),
      R("取る", "gyunyu7", "", { not: ["c-gyunyu"], set: ["c-gyunyu", "cesta"], say: "牛乳|ぎゅうにゅう|leite/を/かご|かご|cesto/に/入れました。|いれました|pôr" }),
      R("取る", "gyunyu7", "", { need: ["c-gyunyu"], say: "もう|もう|já/取りました。|とりました|pegar" }),
      R("取る", "gyunyuold7", "", { say: "賞味期限|しょうみきげん|prazo de validade/が/昨日|きのう|ontem/です。/新しい|あたらしい|novo/ほう|ほう|lado/を/取ります。|とります|pegar" }),
      R("取る", "tamago7", "", { not: ["c-tamago"], need: ["c-bento", "c-gyunyu"], set: ["c-tamago", "cesta", "completo"], say: "卵|たまご|ovo/を/かご|かご|cesto/に/入れました。|いれました|pôr" }),
      R("取る", "tamago7", "", { not: ["c-tamago"], set: ["c-tamago", "cesta"], say: "卵|たまご|ovo/を/かご|かご|cesto/に/入れました。|いれました|pôr" }),
      R("取る", "tamago7", "", { need: ["c-tamago"], say: "もう|もう|já/取りました。|とりました|pegar" }),
      R("取る", "tamagoold7", "", { say: "賞味期限|しょうみきげん|prazo de validade/が/昨日|きのう|ontem/です。/新しい|あたらしい|novo/ほう|ほう|lado/を/取ります。|とります|pegar" })],
    ["卵|たまご|ovo/と/牛乳|ぎゅうにゅう|leite/を/取ります|とります|pegar。", "賞味期限|しょうみきげん|prazo de validade/を/見て|みて|ver/から|から|depois/取ります|とります|pegar。", "古い|ふるい|velho/ほう|ほう|lado/は/取りません。|とりません|não pegar"]);

  const sReji = S("reji7", "O caixa", "#f6f1e4", "#e3e6ec", "O caixa brilha. O atendente sorri e espera.",
    "お会計|おかいけい|conta/を/したい|したい|querer fazer。", "Quero fazer o pagamento.", "paid", [
      D("kalen7", "カレンダー|かれんだー", "calendário", [14, 26, 66, 78], `<path d="M47 22V28" stroke="#8d979f" stroke-width="3"/>` + box(16, 28, 62, 72, "#fff", 3) + `<rect x="16" y="28" width="62" height="16" rx="3" fill="#d8392f" ${K}/>` + txt(47, 40, 10, "#fff", "12月") + txt(47, 80, 30, INK, "16") + line("M24 90h46", "#c9c3b3", 1.2) + txt(47, 96, 7, "#8d979f", "水"),
        "今日|きょう|hoje/は/十二月|じゅうにがつ|dezembro/十六日|じゅうろくにち|dia 16/です。"),
      D("purin7", "プリン|ぷりん", "pudim", [112, 116, 76, 38], box(110, 142, 80, 10, "#c9d0dc", 2) + [0, 1, 2, 3].map(i => cup(114 + i * 19, 122)).join("") + box(120, 106, 60, 12, "#f4a7b9", 2) + txt(150, 115, 8, "#fff", "プリン") + tag(144, 154, "200円"),
        "プリン|ぷりん|pudim/は/200円|にひゃくえん|200 ienes/です。"),
      D("denshi7", "電子レンジ|でんしれんじ", "micro-ondas", [190, 58, 98, 52],
        box(190, 62, 96, 46, "#c3cad4", 4) + `<rect x="196" y="67" width="58" height="36" rx="2" fill="#3a4a5a" ${K}/><rect x="260" y="68" width="20" height="34" rx="2" fill="#aab3c2" ${K}/>` + [0, 1, 2].map(i => circ(270, 76 + i * 9, 2.6, i ? "#59626b" : "#7be3a2")).join(""),
        "電子レンジ|でんしれんじ|micro-ondas/は/あちら|あちら|ali/です。/お弁当|おべんとう|marmita/を/温めます。|あたためます|esquentar",
        { art2: box(190, 62, 96, 46, "#c3cad4", 4) + `<rect x="196" y="67" width="58" height="36" rx="2" fill="#ffd27a" ${K}/><rect x="204" y="86" width="42" height="14" rx="2" fill="#6b4a30"/><rect x="260" y="68" width="20" height="34" rx="2" fill="#aab3c2" ${K}/>` + [0, 1, 2].map(i => circ(270, 76 + i * 9, 2.6, i ? "#59626b" : "#f28c28")).join("") + `<path d="M214 62q-4-8 0-14M226 62q-4-8 0-14M238 62q-4-8 0-14" fill="none" stroke="#fff" stroke-width="2" opacity=".85"/>`, on: "atatame" }),
      D("kago7", "かご|かご", "cesto", [186, 124, 80, 32],
        `<path d="M186 134H266L260 156H192Z" fill="#d8392f" ${K}/>` + line("M190 141H262M192 148H260", "#fff", 1.4) + line("M200 134Q226 116 252 134", INK, 1.6),
        "かご|かご|cesto/の/中|なか|dentro/に/商品|しょうひん|produto/が/あります。|あります|haver", {
          lay: [["c-bento", miniBento(194, 114), "paid"], ["c-tamago", miniEggs(222, 122), "paid"], ["c-gyunyu", miniMilk(244, 110), "paid"],
            ["paid", `<path d="M196 156V126Q196 118 205 118H251Q260 118 260 126V156Z" fill="#fff" fill-opacity=".8" ${K}/><path d="M212 118Q212 108 228 108Q244 108 244 118" fill="none" stroke="${INK}" stroke-width="1.8"/>` + miniMilk(236, 124) + miniEggs(206, 132) + line("M204 128V152M252 128V152", "#d9dde3", 1)]]
        }),
      D("registro7", "レジ|れじ", "caixa", [338, 102, 58, 48], REG("¥0"),
        "レジ|れじ|caixa/の/画面|がめん|tela/に/合計|ごうけい|total/が/出ます。|でます|aparecer", { art2: REG("¥840"), on: "completo", lx: -4, ly: 40 }),
      D("tenin7", "店員|てんいん", "atendente", [284, 34, 48, 112], clerk(306, 38),
        "店員|てんいん|atendente/は/いつも|いつも|sempre/にこにこ|にこにこ|sorrindo/しています。|しています|estar fazendo", {
          lay: [["faltou", clerkWorry(306), "paid"], ["paid", clerkHappy(306)]]
        }),
      D("reshito7", "レシート|れしーと", "recibo", [266, 134, 28, 22],
        `<path d="M267 156V140l3-3 3 3 3-3 3 3 3-3 3 3 3-3v19Z" fill="#fff" ${K}/>` + line("M271 143h14M271 148h10", "#c9c3b3", 1.2),
        "レシート|れしーと|recibo/です。/合計|ごうけい|total/が/あります。|あります|haver", { take: 1, show: "paid" }),
      D("backr7", "棚|たな", "prateleiras", [8, 170, 90, 62], box(8, 190, 90, 40, "#7a9a7e", 6) + line("M72 210H36M46 200l-10 10 10 10", "#fff", 3.5), HERE("棚|たな", "prateleiras"), { go: "tana7" })], [
      R("見る", "registro7", "", { need: ["completo"], say: "合計|ごうけい|total/は/840円|はっぴゃくよんじゅうえん|840 ienes/です。" }),
      R("見る", "registro7", "", { say: "まだ|まだ|ainda/0円|ぜろえん|zero ienes/です。/商品|しょうひん|produto/が/足りません。|たりません|faltar" }),
      R("話す", "tenin7", "", { need: ["c-bento", "c-tamago", "c-gyunyu", "faltou"], not: ["paid"], dn: "total" }),
      R("話す", "tenin7", "", { need: ["c-bento", "c-tamago", "c-gyunyu"], not: ["paid", "faltou"], dn: "hajime" }),
      R("話す", "tenin7", "", { not: ["paid"], say: "まだ|まだ|ainda/商品|しょうひん|produto/が/足りません。|たりません|faltar (足りる)/メモ|めも|lista/を/見ましょう。|みましょう|vamos ver" }),
      R("話す", "tenin7", "", { need: ["paid"], say: "ありがとうございました！|ありがとうございました|muito obrigado" }),
      R("見る", "", "reshito7", { need: ["paid"], not: ["purin7"], set: ["yonda"], gset: ["kaimono"], end: true, say: "レシート|れしーと|recibo/の/合計|ごうけい|total/は/840円|はっぴゃくよんじゅうえん|840 ienes/です。/買い物|かいもの|compras/は/これで|これで|com isso/おしまい。|おしまい|fim" }),
      R("見る", "", "reshito7", { need: ["paid", "purin7"], set: ["yonda"], gset: ["kaimono"], end: true, say: "レシート|れしーと|recibo/の/合計|ごうけい|total/は/1040円|せんよんじゅうえん|1040 ienes/です。/プリン|ぷりん|pudim/も|も|também/買いました。|かいました|comprar (買う)" })],
    ["店員|てんいん|atendente/に/話します|はなします|falar。", "かご|かご|cesto/の/商品|しょうひん|produto/を/見ます|みます|ver。", "お金|おかね|dinheiro/が/ほしい|ほしい|querer/とき|とき|quando/は/ラーメン|らーめん|lámen/屋|や|loja de/で/働きます。|はたらきます|trabalhar"]);
  sReji.g2 = ["レシート|れしーと|recibo/を/見たい|みたい|querer ver。", "Quero ver o recibo.", "yonda"];
  sReji.dlg = DL_CAIXA;

  // ---------- ramenya: cenas clonadas da Missão 4 (mesma arte e mesmas regras de trabalho, ids novos)
  const m4 = A.mission("m4"), m4s = id => m4.scenes.find(s => s.id === id);
  const cp = o => JSON.parse(JSON.stringify(o));
  const SCN = { mise: "mise7", chubo: "chubo7", hall: "hall7", machi: "gai7" };
  const rn = id => id + "7";
  const clonaObjs = (sc, ids) => ids.map(id => { const o = cp(sc.objs.find(x => x.id === id)); o.id = rn(id); if (o.go) o.go = SCN[o.go] || o.go; return o; });
  const rnFlag = f => f.startsWith("got:") ? "got:" + rn(f.slice(4)) : f;
  const clonaRegras = sc => sc.rules.map(r => { const n = cp(r); if (n.o) n.o = rn(n.o); if (n.it) n.it = rn(n.it); if (n.need) n.need = n.need.map(rnFlag); if (n.not) n.not = n.not.map(rnFlag); return n; });

  const mi = m4s("mise"), sMise = S("mise7", "O ramenya", mi.sky, mi.gr, "O ramenya está quase vazio. O dono enxuga o balcão.",
    "仕事|しごと|trabalho/を/もらいたい|もらいたい|querer receber (もらう)。", "Quero receber trabalho.", "shigoto", clonaObjs(mi, ["tenshu", "daido", "seki", "deguchi"]), [
      R("話す", "tenshu7", "", { not: ["shigoto"], dn: "hello7" }),
      R("話す", "tenshu7", "", { need: ["shigoto"], say: "台所|だいどころ|cozinha/と/席|せき|salão/を/お願いします。|おねがいします|por favor" })],
    ["店主|てんしゅ|dono/に/話します|はなします|falar。", "仕事|しごと|trabalho/を/お願いします。|おねがいします|por favor", "台所|だいどころ|cozinha/と/席|せき|salão/で/働きます。|はたらきます|trabalhar"]);
  sMise.dlg = DL_MISE;
  const tenshu = sMise.objs.find(o => o.id === "tenshu7"); delete tenshu.lay;
  const deg = sMise.objs.find(o => o.id === "deguchi7"); delete deg.lock; delete deg.lockAfter; delete deg.lockSay; delete deg.lockPt;

  const cb = m4s("chubo"), sChubo = S("chubo7", cb.name, cb.sky, cb.gr, cb.narr, cb.goal, cb.goalPt, cb.done, clonaObjs(cb, ["sara", "suponji", "senzai", "backk"]), clonaRegras(cb), cb.hints.slice());
  const hl = m4s("hall"), sHall = S("hall7", hl.name, hl.sky, hl.gr, hl.narr, hl.goal, hl.goalPt, hl.done, clonaObjs(hl, ["teburu", "yuka4", "taoru", "backh"]), clonaRegras(hl), hl.hints.slice());

  const SCENES = [sGai, sTana, sReizo, sReji, sMise, sChubo, sHall];
  SCENES.forEach(sc => { const b = BG[sc.id]; sc.bg = typeof b === "function" ? b() : b; });

  A.addMission({
    id: "m7", title: "O konbini", level: "N5/N4", unlock: ["m6"], first: "gai7", scenes: SCENES, money: true, endGm: ["kaimono"],
    blurb: "Compras da semana no konbini: leia preços e datas de validade, pague no caixa e, se faltar dinheiro, volte ao ramenya para trabalhar.",
    endMsg: "Compras feitas! Você leu as datas, pagou e saiu com o recibo."
  });
})(typeof AVENTURA !== "undefined" ? AVENTURA : require("./aventura.js"));

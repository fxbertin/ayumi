// Aventura do alien, Missão 12: "O kaijuu" (N4). Um monstro mau ataca a cidade. O médico guarda a peça de reserva da nave: pegá-la, consertar a nave, decolar e atirar o raio (animado).
// Depois, a decisão: ficar (fogos animados), partir sozinho ou partir com a さくら (precisa das três marcas dela); a partida é animada e termina em "終わり…かも？".
// Cenas: gai12, heya12, nave12, matsuri12 e os finais ficar12 e sora12. Truque: objetos com take:1 somem quando a marca "got:<id>" é posta por uma regra (as animações vivem em aventura.html: classes m12*).
(function (A) {
  const { O, R, S, K } = A.H;
  const INK = "#1d2742", SK = "#ffdcbc", UFO = A.H.UFO;
  const box = (x, y, w, h, c, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r === undefined ? 4 : r}" fill="${c}" ${K}/>`;
  const el = (x, y, rx, ry, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${K}/>`;
  const sh = (d, c) => `<path d="${d}" fill="${c}" ${K}/>`;
  const fl = (d, c, o) => `<path d="${d}" fill="${c}"${o ? ` opacity="${o}"` : ""}/>`;
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round"/>`;
  const txt = (x, y, s, size, c) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" style="fill:${c}" font-family="sans-serif">${s}</text>`;
  const soft = (x, y, rx, ry, c, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  const shadow = (x, y, rx) => soft(x, y, rx, Math.max(3, rx / 5), "#000", ".22");
  const D = (id, w, pt, x, y, wd, h, art, ex) => O(id, w, pt, x, y, wd, h, "#d9c4a0", `${w}|${pt}/です|です|é。`, Object.assign({ art }, ex || {}));
  const C = (t, pt, ex) => Object.assign({ t, pt }, ex);
  const TRES = ["g:sakura-chikai", "g:sakura-izakaya", "g:sakura-onsen"];
  const sc = (x, g, s, inner) => `<g transform="translate(${x} ${g}) scale(${s}) translate(${-x} ${-g})">${inner}</g>`;
  const anim = (cls, inner, style) => `<g class="${cls}"${style ? ` style="${style}"` : ""}>${inner}</g>`;

  // pessoa de corpo inteiro (pés em g), reduzida por s para ficar na escala dos prédios
  const standing = (x, g, o) => {
    o = o || {}; const hy = g - 108, coat = o.coat || "#6a7fa8", pants = o.pants || "#3a4766", hair = o.hair || "#2f3650";
    return shadow(x, g, 28) + box(x - 13, g - 50, 11, 46, pants, 3) + box(x + 2, g - 50, 11, 46, pants, 3) + el(x - 9, g - 4, 10, 4, "#2a2f3a") + el(x + 10, g - 4, 10, 4, "#2a2f3a") +
      box(x - 21, g - 94, 42, 50, coat, 10) + box(x - 30, g - 92, 10, 42, coat, 5) + box(x + 20, g - 92, 10, 42, coat, 5) + el(x - 25, g - 48, 5, 5, SK) + el(x + 25, g - 48, 5, 5, SK) +
      box(x - 5, g - 100, 10, 10, SK, 2) + el(x, hy, 18, 20, SK) + sh(`M${x - 21} ${hy + 2}q-2-28 21-27t21 27q-12-4-16-15q-9 13-26 15z`, hair) + el(x - 7, hy + 3, 2, 3, INK) + el(x + 7, hy + 3, 2, 3, INK) +
      line(`M${x - 5} ${hy + 12}q5 4 10 0`, "#a0473a", 2) + el(x - 13, hy + 9, 4, 2, "#f4a9a0") + el(x + 13, hy + 9, 4, 2, "#f4a9a0") + (o.extra || "");
  };
  const medico = (x, g) => standing(x, g, { coat: "#fff", extra: line(`M${x - 6} ${g - 94}l6 12l6-12`, "#c5ccd8", 2) + box(x - 21, g - 60, 42, 6, "#e3e8f0", 2) + line(`M${x + 6} ${g - 128}q4-14 14-12`, "#6fbf5a", 3) + el(x + 22, g - 140, 3.5, 3.5, "#8ddb6f") });
  const P = (id, w, pt, cx, g, s, art, ex) => D(id, w, pt, cx - 34 * s, g - 140 * s, 68 * s, 142 * s, sc(cx, g, s, art), ex);
  const sak6 = A.mission("m6").scenes.reduce((a, q) => a.concat(q.objs), []).find(o => o.id === "sakura6");   // preocupada
  const sak10 = A.mission("m10").scenes.reduce((a, q) => a.concat(q.objs), []).find(o => o.id === "sakura10"); // contente
  const spr = (o, x, g, s) => `<g transform="translate(${x} ${g}) scale(${s}) translate(${-(o.x + o.wd / 2)} ${-(o.y + o.h)})">${o.art}</g>`;
  const blockTake = id => R("取る", id, "", { say: "取れません。|とれません|não dá para pegar" });

  // o 怪獣 (olha para a esquerda), pés em (x, g): cauda ligada ao corpo, placas nas costas, boca aberta
  const kaijuu = (x, g, s) => {
    let b = shadow(0, 2, 70);
    b += sh("M26 -92C80 -92 124 -64 156 -16C158 -8 150 -6 144 -10C112 -34 76 -44 30 -46Z", "#3f3158");
    [[60, -84, 14], [88, -70, 13], [114, -52, 11], [136, -34, 9]].forEach(p => { b += sh(`M${p[0] - p[2] / 2} ${p[1]}l${p[2] / 2} ${-p[2] - 4}l${p[2] / 2} ${p[2] + 4}z`, "#e0553b"); });
    b += sh("M-36 -56C-44 -30 -40 -10 -42 0H-8C-6 -14 -4 -34 4 -56Z", "#3f3158") + el(-26, 2, 22, 7, "#2e2342") + [-42, -32, -22].map(c => sh(`M${c} 4l3 8l3-8z`, "#e8dcc0")).join("");
    b += sh("M10 -60C8 -34 12 -12 12 0H46C46 -16 44 -36 38 -60Z", "#4c3a66") + el(30, 2, 24, 7, "#2e2342") + [14, 24, 34].map(c => sh(`M${c} 4l3 8l3-8z`, "#e8dcc0")).join("");
    b += el(0, -98, 52, 58, "#4c3a66") + el(-12, -90, 32, 40, "#9a88b8") + [-110, -96, -82, -68].map(y => line(`M-30 ${y}q18 5 36 0`, "#7b69a0", 2)).join("");
    for (let a = -150; a <= -20; a += 22) { const r = a * Math.PI / 180, px = 52 * Math.cos(r) * 0.92, py = -98 + 58 * Math.sin(r) * 0.95, nx = Math.cos(r), ny = Math.sin(r); b += sh(`M${px - ny * 7 + nx * 0} ${py + nx * 7}L${px + nx * 20} ${py + ny * 20}L${px + ny * 7} ${py - nx * 7}Z`, "#e0553b"); }
    b += sh("M-44 -118C-62 -112 -64 -92 -58 -76L-46 -80C-48 -92 -44 -104 -36 -108Z", "#4c3a66") + [-60, -54, -48].map(c => sh(`M${c} -78l2 9l3-9z`, "#e8dcc0")).join("");
    b += sh("M-24 -140C-30 -152 -44 -160 -52 -156L-64 -148C-80 -146 -84 -136 -80 -130L-60 -128C-50 -122 -34 -126 -24 -132Z", "#4c3a66");
    b += sh("M-80 -130C-76 -122 -64 -118 -52 -122L-60 -128Z", "#2a1a3a") + sh("M-78 -131l3 7l3-7l3 7l3-7l3 7l3-7l3 6l2-5", "#fff") + el(-72, -124, 7, 3, "#ff7a3a") + soft(-72, -124, 11, 6, "#ff7a3a", ".35");
    b += sh("M-60 -150l16 5l-14 5z", "#ff3b30") + soft(-50, -147, 9, 6, "#ff3b30", ".4") + line("M-62 -156l14 -2", INK, 2.5) + sh("M-36 -156l5-26l11 24z", "#e8dcc0") + sh("M-52 -158l-3-20l10 17z", "#e8dcc0") + el(-78, -140, 1.8, 1.4, INK);
    return `<g transform="translate(${x} ${g}) scale(${s})">${b}</g>`;
  };
  // a nave da Missão 1 (UFO), em escala, com apoios; origem do desenho em (x, y) = centro do disco
  const naveBody = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${UFO}</g>`;
  const naveLegs = (x, y) => line(`M${x - 40} ${y + 12}L${x - 52} ${y + 30}M${x + 40} ${y + 12}L${x + 52} ${y + 30}M${x} ${y + 18}V${y + 32}`, "#59606e", 5);
  const naveFeet = (x, y) => [-52, 0, 52].map(d => el(x + d, y + 32, 8, 3, "#59606e")).join("");
  const naveCannon = (x, y) => box(x + 40, y - 4, 34, 10, "#59606e", 3) + el(x + 74, y + 1, 4, 5, "#2a2f3a") + box(x + 34, y - 7, 10, 16, "#7f95ab", 3);
  const naveHole = (x, y) => box(x - 56, y - 6, 22, 17, "#171b2c", 3) + line(`M${x - 53} ${y - 4}l7 8l-7 7M${x - 38} ${y - 3}l-6 6l6 6`, "#e0553b", 2) + el(x - 45, y + 3, 3, 3, "#f2c14e");
  const naveFixed = (x, y) => box(x - 58, y - 8, 26, 21, "#7f95ab", 4) + el(x - 45, y + 3, 8, 8, "#6fc3d1") + el(x - 45, y + 3, 4, 4, "#e8fbff") + soft(x - 45, y + 3, 17, 17, "#8ddc72", ".35");
  const naveFull = (x, y) => naveLegs(x, y) + naveFeet(x, y) + shadow(x, y + 33, 66) + naveBody(x, y, 2.1) + naveCannon(x, y);

  const tower = (x, top, w, c, lit) => { let s = box(x, top, w, 168 - top, c, 2) + `<rect x="${x - 2}" y="${top - 4}" width="${w + 4}" height="6" fill="#00000033"/>`; for (let r = top + 10; r < 156; r += 14) for (let q = x + 6; q < x + w - 8; q += 12) s += `<rect x="${q}" y="${r}" width="8" height="9" fill="${lit && (r * 7 + q * 3) % 5 < 2 ? "#ffe9a0" : "#2d3552"}" opacity=".85"/>`; return s; };
  const far = (list, c) => list.map(p => `<rect x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${168 - p[1]}" fill="${c}"/>` + `<rect x="${p[0] + 4}" y="${p[1] + 6}" width="${p[2] - 8}" height="3" fill="#fff" opacity=".12"/>`).join("");
  const cross = (x, y) => sh(`M${x - 4} ${y - 12}h8v8h8v8h-8v8h-8v-8h-8v-8h8z`, "#d6452f");
  const door = (id, w, pt, x, go, ex, y, wd, h) => { y = y || 62; wd = wd || 50; h = h || 106; return D(id, w, pt, x, y, wd, h, box(x, y, wd, h, "#8fc4d8") + box(x + 7, y + 10, wd - 14, 44, "#d9f1fa") + line(`M${x + wd / 2} ${y + 10}v${h - 12}`, "#fff") + el(x + wd - 9, y + 58, 3, 3, "#f2c14e"), Object.assign({ go }, ex || {})); };

  // ---------- gai12: a cidade em alerta (pessoas em escala 0,6; prédios altos)
  const gai = S("gai12", "A cidade em alerta", "#f4a07a", "#4a4f5e", "As sirenes tocam. Um monstro avança sobre a cidade!",
    "怪獣|かいじゅう|monstro/を|を/止めたい。|とめたい|querer parar", "Quero parar o monstro.", ["kiita"], [
      D("tv12", "テレビ|てれび", "tela da TV", 12, 50, 62, 44, box(12, 50, 62, 44, "#171b2c", 4) + box(16, 54, 54, 36, "#2a3350", 2) + txt(43, 70, "速報", 14, "#ff5a4a") + sh("M30 86l6-9l5 5l6-8l8 12z", "#9a88b8") + line("M43 94v10", "#59606e", 4), { ly: 24 }),
      D("byouin12", "病院|びょういん", "hospital", 96, 36, 84, 132, tower(96, 36, 84, "#f4efe2", 0).replace(/#2d3552/g, "#bfe6f7") + box(96, 36, 84, 12, "#7fb8a8", 2) + cross(138, 66) + box(124, 126, 28, 42, "#8fc4d8", 3) + line("M138 126v42", "#fff") + txt(138, 47, "病院", 10, "#fff"), { go: "heya12", lock: "kiita", ly: 30 }),
      P("isha12", "医者|いしゃ", "médico", 204, 168, 0.62, medico(204, 168), { ly: 30 }),
      P("hito12", "男性|だんせい", "homem", 244, 168, 0.62, standing(244, 168, { coat: "#c0504d", hair: "#4a3428" }), { ly: 30 }),
      D("sakura12", "女の人|おんなのひと", "mulher (a Sakura)", 20, 168 - sak6.h * 0.62, sak6.wd * 0.62, sak6.h * 0.62, spr(sak6, 20 + sak6.wd * 0.31, 168, 0.62), { show: "g:sakura-chikai", ly: 20 })], [
      R("見る", "tv12", "", { say: "怪獣|かいじゅう|monstro/が|が/来ます。|きます|vir" }),
      R("話す", "isha12", "", { need: ["kiita"], say: "早く|はやく|rápido/行きましょう！|いきましょう|vamos" }),
      R("話す", "isha12", "", { dn: "a1" }),
      R("話す", "hito12", "", { say: "逃げて|にげて|fuja/ください！|ください|por favor" }),
      R("話す", "sakura12", "", { say: "怖い|こわい|com medo/です。|です|é/気をつけて|きをつけて|cuidado/ください。|ください|por favor" })],
    ["医者|いしゃ|médico/と|と/話します。|はなします|falar", "病院|びょういん|hospital/へ|へ|para/行きます。|いきます|ir"]);
  gai.bg = `<rect width="400" height="90" fill="#e8745a"/><rect y="90" width="400" height="78" fill="#f6b88a"/>` + soft(70, 30, 60, 16, "#6b4a5a", ".45") + soft(340, 24, 70, 18, "#6b4a5a", ".5") + soft(230, 60, 50, 12, "#6b4a5a", ".35") +
    far([[0, 90, 34], [34, 104, 28], [180, 96, 30], [210, 110, 26], [236, 92, 34], [270, 108, 26], [300, 98, 30]], "#9a7a8a") + kaijuu(338, 164, 0.7) + soft(338, 162, 52, 7, "#ffb02e", ".55") +
    tower(262, 64, 40, "#6b7490", 1) + tower(372, 40, 36, "#566079", 0) + tower(0, 20, 90, "#5a6277", 1) + tower(180, 84, 46, "#6b7490", 0) +
    `<rect y="168" width="400" height="72" fill="#4a4f5e"/>` + line("M0 168H400", INK, 1.5) + line("M10 206h46M90 206h46M170 206h46M250 206h46M330 206h46", "#e8dcc0", 4) + box(0, 168, 400, 6, "#7a7f8e", 0);
  gai.dlg = {
    a1: { say: "大変|たいへん|terrível/です！|です|é/あの|あの|aquele/怪獣|かいじゅう|monstro/は|は/悪い|わるい|mau/です。|です|é", pt: "Que horror! Aquele monstro é mau.", ch: [
      C("どうしますか。|どうしますか|o que fazer?", "O que fazemos?", { go: "a2" })] },
    a2: { say: "部品|ぶひん|peça/が|が/あります。|あります|haver/あなた|あなた|você/の|の/宇宙船|うちゅうせん|nave/が|が/直ります。|なおります|ser consertada", pt: "Tenho uma peça. Sua nave será consertada.", ch: [
      C("どこ|どこ|onde/ですか。|ですか|é?", "Onde está?", { go: "a3" })] },
    a3: { say: "病院|びょういん|hospital/の|の/研究室|けんきゅうしつ|laboratório/です。|です|é/早く|はやく|rápido/行きましょう！|いきましょう|vamos", pt: "No laboratório do hospital. Vamos rápido!", ch: [
      C("はい！|はい|sim", "Sim!", { set: ["kiita"] })] } };


  // ---------- heya12: o laboratório secreto do médico (com profundidade: paredes laterais, forro, piso de ladrilhos)
  const heya = S("heya12", "O laboratório do médico", "#dfe8ef", "#b8b2a0", "Um laboratório secreto sob o hospital. Há um armário trancado com algo brilhando.",
    "部品|ぶひん|peça/を|を/取りたい。|とりたい|querer pegar", "Quero pegar a peça.", ["aketa"], [
      D("tana12", "棚|たな", "armário", 150, 40, 80, 112, box(150, 40, 80, 112, "#8a93a3", 3) + box(155, 46, 34, 100, "#a3acbb", 2) + box(191, 46, 34, 100, "#a3acbb", 2) + el(186, 98, 3, 3, "#f2c14e") + el(194, 98, 3, 3, "#f2c14e") + box(160, 54, 24, 8, "#bfe6f7", 1) + txt(190, 36, "⚠", 9, "#e0553b"), { ly: 34 }),
      D("tanao12", "棚|たな", "armário aberto", 138, 40, 104, 112, box(150, 40, 80, 112, "#2a3350", 3) + box(156, 88, 68, 4, "#8a93a3", 1) + box(156, 122, 68, 4, "#8a93a3", 1) + sh("M150 40l-14 8v100l14 4z", "#a3acbb") + sh("M230 40l14 8v100l-14 4z", "#a3acbb") + soft(190, 100, 40, 44, "#8ddc72", ".12"), { show: "aketa", ly: -44 }),
      D("buhin12", "部品|ぶひん", "peça de reserva", 174, 94, 32, 34, soft(190, 110, 26, 26, "#8ddc72", ".3") + el(190, 110, 14, 14, "#6fc3d1") + el(190, 110, 7, 7, "#e8fbff") + [0, 60, 120, 180, 240, 300].map(a => `<rect x="187" y="92" width="6" height="7" fill="#59606e" transform="rotate(${a} 190 110)"/>`).join(""), { show: "aketa", take: 1, ly: 44 }),
      D("tegami12", "手紙|てがみ", "carta", 36, 150, 48, 28, sh("M34 178l8-12h34l-8 12z", "#fff") + line("M42 172h26M40 175h22", "#8a93a3", 1.5) + sh("M72 166l5 3l-10 6z", "#d6452f"), { ly: 22 }),
      door("modoru12", "出口|でぐち", "saída", 66, "gai12", {}, 66, 40, 84), door("demon12", "山|やま", "montanha", 262, "nave12", { lock: "aketa" }, 66, 40, 84)], [
      R("見る", "tegami12", "", { say: "十年前|じゅうねんまえ|há dez anos/私|わたし|eu/も|も|também/落ちました。|おちました|cair/これ|これ|isto/は|は/予備|よび|reserva/の|の/部品|ぶひん|peça/です。|です|é" }),
      R("開ける", "tana12", "", { set: ["aketa"], say: "光|ひかり|luz/が|が/見えます。|みえます|ver" })],
    ["棚|たな|armário/を|を/開けます。|あけます|abrir", "部品|ぶひん|peça/を|を/取ります。|とります|pegar"]);
  const tiles = (() => { let t = ""; for (let i = 0; i <= 8; i++) t += line(`M${200 + (i - 4) * 18} 150L${200 + (i - 4) * 56} 240`, "#a39d8c", 1); [162, 178, 200, 228].forEach(y => { t += line(`M0 ${y}H400`, "#a39d8c", 1); }); return t; })();
  const capsule = box(322, 96, 50, 98, "#bfe6f7", 14) + box(326, 124, 42, 66, "#8ddc72", 8).replace('fill="#8ddc72"', 'fill="#8ddc72" opacity=".85"') + el(347, 156, 9, 11, "#6fbf5a") + line("M343 144l-3-8M351 144l3-8", "#6fbf5a", 2) + soft(332, 112, 4, 10, "#fff", ".6") + box(318, 192, 58, 10, "#59606e", 3) + box(318, 88, 58, 10, "#59606e", 3) + [336, 348, 358].map(x => `<circle cx="${x}" cy="${178 - (x % 5) * 6}" r="2" fill="#e8fbff" opacity=".8"/>`).join("");
  heya.bg = `<rect width="400" height="240" fill="#cfd8e0"/><polygon points="0,0 400,0 344,34 56,34" fill="#aeb9c6"/><polygon points="0,0 56,34 56,150 0,206" fill="#c3ced9"/><polygon points="400,0 344,34 344,150 400,206" fill="#c3ced9"/>` +
    `<rect x="56" y="34" width="288" height="116" fill="#dfe8ef"/>` + line("M56 150H344", "#7fb8a8", 5) + `<polygon points="0,206 56,150 344,150 400,206 400,240 0,240" fill="#b8b2a0"/>` + tiles +
    [110, 200, 290].map(x => box(x - 22, 36, 44, 6, "#fff", 3) + soft(x, 50, 26, 10, "#fff", ".35")).join("") + line("M0 14H400M0 22H400", "#9aa7b6", 3) + box(106, 50, 70, 40, "#171b2c", 3) + box(110, 54, 62, 32, "#2a3350", 2) + line("M114 78q10-18 20-6t20-12t14 8", "#6fc3d1", 2.5) +
    box(246, 50, 70, 30, "#171b2c", 3) + box(250, 54, 62, 22, "#2a3350", 2) + el(281, 65, 10, 10, "#2f6fb3") + sh("M272 62q6-6 10 0q4 6-2 12q-6-2-8-12z", "#5fa862") + box(66, 36, 56, 24, "#f4efe2", 2) + cross(94, 48).replace(/M/, "M") +
    sh("M0 60l12 6v34l-12-6z", "#b5c2d0") + sh("M400 60l-12 6v34l12-6z", "#b5c2d0") + [[100, 100, "#8ddc72"], [114, 100, "#6fc3d1"], [128, 100, "#f2c14e"]].map(p => box(p[0] + 130, p[1] - 56, 10, 20, p[2], 2)).join("") +
    capsule + box(20, 176, 100, 8, "#c99a68", 2) + box(26, 184, 8, 30, "#8b5e3c", 1) + box(104, 184, 8, 30, "#8b5e3c", 1) + box(84, 166, 10, 10, "#e5483c", 3) + box(98, 162, 8, 14, "#6fc3d1", 3);

  // ---------- nave12: a nave (a mesma da Missão 1) numa colina; o 怪獣 pisoteia a cidade ao fundo
  const NX = 104, NY = 168, RISE = 58;
  const nv = S("nave12", "A nave escondida", "#f4a07a", "#5a7a4a", "A nave está escondida na colina. O monstro está logo ali!",
    "宇宙船|うちゅうせん|nave/を|を/直したい。|なおしたい|querer consertar", "Quero consertar a nave.", ["tiro"], [
      D("kaijuu12", "怪獣|かいじゅう", "monstro", 262, 8, 130, 148, kaijuu(328, 154, 0.8), { take: 1, ly: 40 }),
      D("nave12o", "宇宙船|うちゅうせん", "nave", 36, 118, 150, 70, naveFull(NX, NY), { take: 1, ly: 30 }),
      D("enjin12", "エンジン|えんじん", "motor (com um buraco)", 40, 152, 36, 28, naveHole(NX, NY), { take: 1, ly: 34 }),
      D("enjinok12", "エンジン|えんじん", "motor consertado", 40, 152, 36, 28, naveFixed(NX, NY), { show: "naotta", take: 1, ly: 34 }),
      D("naveUp12", "宇宙船|うちゅうせん", "nave no ar", 36, 60, 150, 70, anim("m12rise", naveBody(NX, NY, 2.1) + naveCannon(NX, NY) + naveFixed(NX, NY) + `<g class="m12flame">${sh(`M${NX - 30} ${NY + 22}l8 24l6-16l6 20l6-20l6 16l8-24z`, "#f08a3c")}${sh(`M${NX - 16} ${NY + 22}l5 14l5-10l5 10l5-14z`, "#ffd36a")}</g>`), { show: "nori", take: 1, ly: -20 }),
      D("naveFire12", "宇宙船|うちゅうせん", "nave", 36, 60, 150, 70, `<g transform="translate(0 ${-RISE})">${naveBody(NX, NY, 2.1) + naveCannon(NX, NY) + naveFixed(NX, NY)}<g class="m12flame">${sh(`M${NX - 30} ${NY + 22}l8 24l6-16l6 20l6-20l6 16l8-24z`, "#f08a3c")}</g></g>`, { show: "tiro", ly: -20 }),
      D("raio12", "光|ひかり", "o raio", 180, 40, 200, 90, anim("m12beam", `<path d="M${NX + 76} ${NY - RISE - 6}L316 78L318 112L${NX + 76} ${NY - RISE + 6}Z" fill="#9ff6ff" opacity=".85"/><path d="M${NX + 76} ${NY - RISE}L318 96" stroke="#fff" stroke-width="5" stroke-linecap="round"/>` + [0, 1, 2].map(i => `<circle cx="${NX + 100 + i * 60}" cy="${NY - RISE - i * 8}" r="${6 - i}" fill="none" stroke="#fff" stroke-width="2"/>`).join("")) + anim("m12boom", soft(318, 96, 64, 70, "#fff", ".95") + soft(318, 96, 34, 38, "#9ff6ff", ".9") + [[280, 50], [356, 56], [362, 128], [276, 132]].map(p => sh(`M${p[0]} ${p[1] - 10}l3 8l8 2l-8 3l-3 8l-3-8l-8-3l8-2z`, "#fff")).join("")), { show: "tiro", ly: 10 }),
      D("kaijuuFx12", "怪獣|かいじゅう", "o monstro (sumindo)", 262, 8, 130, 148, anim("m12melt", kaijuu(328, 154, 0.8)), { show: "tiro", ly: 40 }),
      D("kenkyuu12", "研究室|けんきゅうしつ", "laboratório", 6, 184, 48, 40, box(8, 196, 44, 28, "#59606e", 4) + box(14, 200, 32, 20, "#8a93a3", 3) + el(42, 211, 3, 3, "#f2c14e") + line("M14 210h32", INK, 1.5), { go: "heya12", ly: 22 }),
      D("tomachi12", "街|まち", "cidade (placa)", 330, 172, 62, 62, sh("M300 240L346 188L392 188L400 240Z", "#a58a62") + box(356, 150, 6, 52, "#8b5e3c", 1) + sh("M334 156h52l10 12l-10 12h-52z", "#d9b36a") + txt(364, 174, "街", 14, INK), { show: "tiro", go: "matsuri12", ly: 16 })], [
      R("使う", "enjin12", "buhin12", { set: ["naotta", "got:enjin12"], use: 1, say: "直りました！|なおりました|ficou consertado" }),
      R("乗る", "nave12o", "", { need: ["naotta"], set: ["nori", "got:nave12o", "got:enjinok12"], say: "宇宙船|うちゅうせん|nave/が|が/動きます。|うごきます|funcionar" }),
      R("乗る", "nave12o", "", { say: "まだ|まだ|ainda/動きません。|うごきません|não funciona" }),
      R("撃つ", "kaijuu12", "", { need: ["nori"], set: ["tiro", "got:kaijuu12", "got:naveUp12"], say: "光|ひかり|luz/が|が/怪獣|かいじゅう|monstro/に|に/当たりました！|あたりました|acertar" }),
      R("撃つ", "kaijuu12", "", { say: "まず|まず|primeiro/宇宙船|うちゅうせん|nave/に|に/乗ります。|のります|embarcar" }),
      blockTake("kaijuu12"), blockTake("nave12o"), blockTake("enjin12"), blockTake("enjinok12"), blockTake("naveUp12")],
    ["部品|ぶひん|peça/を|を/エンジン|えんじん|motor/に|に/使います。|つかいます|usar", "宇宙船|うちゅうせん|nave/から|から|de/怪獣|かいじゅう|monstro/を|を/撃ちます。|うちます|atirar"]);
  nv.bg = `<rect width="400" height="100" fill="#e8745a"/><rect y="100" width="400" height="68" fill="#f6b88a"/>` + soft(60, 30, 60, 14, "#6b4a5a", ".4") + soft(340, 20, 60, 14, "#6b4a5a", ".45") +
    far([[0, 112, 30], [30, 124, 24], [54, 108, 30], [84, 128, 22], [190, 118, 28], [218, 106, 26], [244, 126, 22]], "#9a7a8a") + soft(326, 150, 74, 8, "#ffb02e", ".5") + tower(150, 128, 26, "#6b7490", 1) +
    `<rect y="166" width="400" height="74" fill="#5a7a4a"/>` + line("M0 166H400", INK, 1.5) + sh("M0 198Q100 172 220 194T400 190V240H0Z", "#4d6c3f") + line("M20 222h30M120 230h40M260 224h36M340 232h30", "#3f5c34", 3) + [[84, 232], [200, 236], [380, 216], [18, 190]].map(p => sh(`M${p[0]} ${p[1]}l6-18l6 18z`, "#2f4a2e")).join("");

  // ---------- matsuri12: a cidade comemora
  const flag = (x, y, c) => sh(`M${x} ${y}l9 0l-4.5 12z`, c);
  const mat = S("matsuri12", "A cidade comemora", "#bfe3f5", "#cfc3a8", "O monstro sumiu. Todos sabem que você é um alien, e todos aplaudem.",
    "医者|いしゃ|médico/と|と/話したい。|はなしたい|querer falar", "Quero falar com o médico.", ["fim12"], [
      P("isha12b", "医者|いしゃ", "médico", 196, 170, 0.66, medico(196, 170), { ly: 30 }),
      D("sakura12b", "女の人|おんなのひと", "mulher (a Sakura)", 232, 170 - sak10.h * 0.66, sak10.wd * 0.66, sak10.h * 0.66, spr(sak10, 232 + sak10.wd * 0.33, 170, 0.66), { show: "g:sakura-chikai", ly: 20 }),
      D("minna12", "みんな|みんな", "todos", 40, 170 - 96, 130, 98, sc(70, 170, 0.66, standing(70, 170, { coat: "#c0504d", hair: "#4a3428" })) + sc(110, 170, 0.62, standing(110, 170, { coat: "#4f9a6a", hair: "#7a5a3c" })) + sc(150, 170, 0.66, standing(150, 170, { coat: "#d9a441", hair: "#2f3650" })), { ly: 30 })], [
      R("話す", "minna12", "", { say: "ありがとう！|ありがとう|obrigado/宇宙人|うちゅうじん|alien/さん！|さん|sr." }),
      R("話す", "sakura12b", "", { say: "あなた|あなた|você/は|は/ヒーロー|ひーろー|herói/です。|です|é" }),
      R("話す", "isha12b", "", { dn: "k1" })],
    ["医者|いしゃ|médico/と|と/話します。|はなします|falar", "みんな|みんな|todos/に|に/話します。|はなします|falar"]);
  mat.bg = `<rect width="400" height="240" fill="#bfe3f5"/>` + soft(60, 30, 36, 10, "#fff", ".9") + soft(320, 44, 40, 11, "#fff", ".9") + far([[0, 70, 36], [40, 90, 30], [300, 80, 34], [340, 60, 30]], "#aab7cc") + tower(0, 20, 80, "#9aa7c0", 1) + tower(318, 8, 82, "#8f9db8", 1) + tower(92, 74, 52, "#aab4cb", 0) + tower(262, 92, 46, "#a3aec6", 0) +
    line("M0 36Q100 58 200 36T400 36", "#8b5e3c", 2) + [10, 46, 82, 118, 154, 190, 226, 262, 298, 334, 370].map((x, i) => flag(x, 40 + Math.sin(i) * 3 + 8, ["#d6452f", "#f2c14e", "#4f9a6a", "#2f6fb3"][i % 4])).join("") + box(120, 12, 160, 18, "#fff", 4) + txt(200, 26, "ありがとう", 14, "#d6452f") +
    `<rect y="170" width="400" height="70" fill="#cfc3a8"/>` + line("M0 170H400", INK, 1.5) + [[40, 90, "#f2c14e"], [330, 110, "#d6452f"], [120, 60, "#4f9a6a"], [260, 50, "#2f6fb3"], [360, 70, "#f2c14e"], [20, 120, "#d6452f"], [290, 130, "#4f9a6a"]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${p[2]}"/>`).join("") + sc(300, 170, 0.64, standing(300, 170, { coat: "#2f6fb3", hair: "#2f3650" })) + sc(352, 170, 0.62, standing(352, 170, { coat: "#9a5ab0", hair: "#4a3428" }));
  mat.dlg = {
    k1: { say: "みんな|みんな|todos/が|が/あなた|あなた|você/を|を/好き|すき|gostar/です。|です|é", pt: "Todos gostam de você.", ch: [
      C("でも、|でも|mas/私|わたし|eu/は|は/宇宙人|うちゅうじん|alien/です。|です|é", "Mas eu sou um alien.", { go: "k2" })] },
    k2: { say: "宇宙船|うちゅうせん|nave/は|は/もう|もう|já/直りました。|なおりました|consertada/帰る|かえる|voltar/こと|こと|—/も|も|também/できます。|できます|poder", pt: "A nave já está consertada. Você também pode voltar.", ch: [
      C("ここ|ここ|aqui/に|に/残ります。|のこります|ficar", "Vou ficar aqui.", { set: ["fim12"], gset: ["kaijuu-taoshita", "fim-ficou"], sc: "ficar12", end: true }),
      C("星|ほし|estrelas/へ|へ|para/帰ります。|かえります|voltar", "Vou voltar para as estrelas.", { go: "p1" })] },
    p1: { say: "分かりました。|わかりました|entendi/準備|じゅんび|preparo/は|は/できています。|できています|estar pronto", pt: "Entendi. Está tudo pronto.", ch: [
      C("出発|しゅっぱつ|partida/します。|します|fazer", "Vou partir.", { set: ["fim12"], gset: ["kaijuu-taoshita", "fim-partiu"], sc: "sora12", end: true }),
      C("さくら|さくら|Sakura/さん|さん|sra./に|に/話します。|はなします|falar", "Vou falar com a Sakura.", { need: TRES, set: ["sakuraB"], say: "どうぞ。|どうぞ|vá", spt: "Vá, ela está esperando." })] } };
  mat.rules.unshift(R("話す", "sakura12b", "", { need: ["sakuraB"], dn: "s1" }));
  mat.dlg.s1 = { say: "どこ|どこ|onde/へ|へ|para/行きますか。|いきますか|vai?", pt: "Para onde você vai?", ch: [
    C("星|ほし|estrelas/へ|へ|para/帰ります。|かえります|voltar", "Vou voltar para as estrelas.", { go: "s2" })] };
  mat.dlg.s2 = { say: "私|わたし|eu/も|も|também/連れて|つれて|levar/行って|いって|ir/ください。|ください|por favor", pt: "Leve-me com você, por favor.", ch: [
    C("はい、|はい|sim/一緒|いっしょ|juntos/に|に/行きましょう。|いきましょう|vamos", "Sim, vamos juntos.", { set: ["fim12", "junto"], gset: ["kaijuu-taoshita", "fim-junto"], sc: "sora12", end: true }),
    C("危ない|あぶない|perigoso/ですよ。|ですよ|viu", "É perigoso, viu.", { go: "s3" })] };
  mat.dlg.s3 = { say: "あなた|あなた|você/と|と/なら|なら|se for/怖く|こわく|com medo/ありません。|ありません|não ter", pt: "Com você, não tenho medo.", ch: [
    C("はい、|はい|sim/行きましょう。|いきましょう|vamos", "Sim, vamos.", { set: ["fim12", "junto"], gset: ["kaijuu-taoshita", "fim-junto"], sc: "sora12", end: true })] };


  // ---------- finais (sem rótulos): ficar12 (fogos animados) e sora12 (partida animada)
  const fw = (cx, cy, c, d) => `<g class="m12fw" style="animation-delay:${d}s">` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i * Math.PI / 6; return `<circle cx="${(cx + Math.cos(a) * 24).toFixed(1)}" cy="${(cy + Math.sin(a) * 24).toFixed(1)}" r="2.6" fill="${c}"/><circle cx="${(cx + Math.cos(a + .26) * 13).toFixed(1)}" cy="${(cy + Math.sin(a + .26) * 13).toFixed(1)}" r="1.8" fill="#fff"/>`; }).join("") + `<circle cx="${cx}" cy="${cy}" r="3.5" fill="#fff"/></g>`;
  const ficar = S("ficar12", "Um novo lar", "#2a2f5a", "#cfc3a8", "Você ficou. A Terra tem um novo vizinho.",
    "ここ|ここ|aqui/が|が/私|わたし|meu/の|の/家|いえ|lar/です。|です|é", "Aqui é o meu lar.", ["fim12"], [
      D("fogos12", "花火|はなび", "fogos", 0, 0, 400, 110, fw(70, 48, "#f2c14e", 0) + fw(200, 30, "#ff6aa8", 0.9) + fw(330, 56, "#6fc3d1", 1.7) + fw(140, 76, "#8ddc72", 2.2) + fw(272, 24, "#f2c14e", 0.4)),
      P("isha12c", "医者|いしゃ", "médico", 128, 170, 0.8, medico(128, 170)),
      D("alien12", "宇宙人|うちゅうじん", "alien", 176, 60, 50, 110, `<g transform="translate(200 123) scale(1.5)">${A.ALIEN}</g>`),
      D("sakura12c", "女の人|おんなのひと", "mulher (a Sakura)", 238, 170 - sak10.h * 0.8, sak10.wd * 0.8, sak10.h * 0.8, spr(sak10, 258, 170, 0.8), { show: "g:sakura-onsen" })], [R("見る", "alien12", "", { set: ["fim12"], say: "ここ|ここ|aqui/が|が/家|いえ|lar/です。|です|é" })],
    ["ここ|ここ|aqui/が|が/家|いえ|lar/です。|です|é", "ありがとう。|ありがとう|obrigado"]);
  ficar.bg = `<rect width="400" height="240" fill="#2a2f5a"/><rect y="70" width="400" height="100" fill="#3b3f78"/><rect y="120" width="400" height="50" fill="#f7c58a" opacity=".55"/>` + Array.from({ length: 24 }, (_, i) => `<circle cx="${(i * 53) % 400}" cy="${(i * 37) % 70}" r="1.2" fill="#fff" class="m12tw" style="animation-delay:${(i % 5) * 0.3}s"/>`).join("") +
    far([[0, 86, 30], [32, 100, 26], [130, 92, 28], [160, 106, 24], [236, 90, 30], [268, 104, 26], [300, 88, 30]], "#4d4f86") + tower(0, 28, 84, "#5a6277", 1) + tower(318, 16, 82, "#566079", 1) + tower(96, 70, 54, "#6b7490", 1) + tower(262, 84, 46, "#6b7490", 1) +
    `<rect y="170" width="400" height="70" fill="#cfc3a8"/>` + line("M0 170H400", INK, 1.5) + line("M0 66Q100 84 200 66T400 66", "#e8dcc0", 2) + [20, 70, 120, 170, 220, 270, 320, 370].map((x, i) => `<circle cx="${x}" cy="${72 + (i % 2) * 6}" r="3.4" fill="${["#f2c14e", "#ff6aa8", "#6fc3d1"][i % 3]}"/>`).join("");

  const sora = S("sora12", "De volta às estrelas", "#05081a", "#05081a", "A nave sobe, e a Terra fica pequena lá embaixo.",
    "星|ほし|estrelas/へ|へ|para/帰ります。|かえります|voltar", "Voltar para as estrelas.", ["fim12"], [
      D("nave12s", "宇宙船|うちゅうせん", "nave", 100, 70, 200, 110, anim("m12fly", naveBody(200, 150, 2.6) + naveCannon(200, 150).replace(/#59606e/g, "#59606e") + `<g class="m12flame">${sh("M150 160l-20 10l20 6z", "#f08a3c")}${sh("M148 164l-34 6l34 6z", "#ffd36a")}</g>` + el(187, 120, 9, 10, "#8ddc72") + `<ellipse cx="184" cy="119" rx="2" ry="3.4" fill="${INK}"/><ellipse cx="191" cy="119" rx="2" ry="3.4" fill="${INK}"/>` + line("M183 111l-3-8M191 111l3-8", INK, 1.6) + el(179, 103, 2, 2, "#f2c14e") + el(195, 103, 2, 2, "#f2c14e"))),
      D("sakura12s", "女の人|おんなのひと", "a Sakura na nave", 100, 70, 200, 110, anim("m12fly", sh("M205 146q1-13 14-13t14 13z", "#f7a9b8") + el(219, 120, 9.5, 10.5, SK) + sh("M208 120q-1-14 11-14t11 14q-6-2-9-7q-4 6-13 7z", "#2f3650") + el(215, 121, 1.4, 1.8, INK) + el(223, 121, 1.4, 1.8, INK) + line("M216 126q3 2.4 6 0", "#a0473a", 1.4)), { show: "junto" }),
      D("owari12", "終わり|おわり", "fim", 90, 92, 220, 40, anim("m12end", txt(200, 112, "終わり…かも？", 24, "#fff")), {})], [R("見る", "nave12s", "", { set: ["fim12"], say: "星|ほし|estrelas/が|が/きれいです。|きれいです|lindas" })],
    ["星|ほし|estrelas/が|が/きれいです。|きれいです|lindas", "地球|ちきゅう|Terra/は|は/小さい|ちいさい|pequena/です。|です|é"]);
  sora.bg = `<rect width="400" height="240" fill="#05081a"/>` + Array.from({ length: 46 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 180}" r="${i % 5 ? 1 : 1.8}" fill="#fff" class="m12tw" style="animation-delay:${(i % 7) * 0.25}s"/>`).join("") +
    `<ellipse cx="200" cy="350" rx="340" ry="190" fill="#9ed3ff" opacity=".35"/><ellipse cx="200" cy="354" rx="330" ry="186" fill="#2f6fb3"/>` + sh("M60 214q40-22 76-6q-10 22-44 24z", "#5fa862") + sh("M214 196q50-12 84 14q-22 16-64 8z", "#74bd72") + sh("M150 236q30-10 60 0q-10 10-40 8z", "#5fa862") + soft(120, 206, 50, 7, "#fff", ".55") + soft(300, 200, 44, 6, "#fff", ".55") + soft(210, 226, 36, 5, "#fff", ".5");

  // A さくら da Missão 9 (no hospital, com o alien doente) é a contente da Missão 10.
  const o9 = A.mission("m9").scenes.reduce((a, q) => a.concat(q.objs), []).find(o => o.id === "sakura9");
  if (o9) o9.art = `<g transform="translate(${o9.x - 330} ${o9.y - 70})">${sak10.art}</g>`;

  A.addMission({ id: "m12", title: "O kaijuu", level: "N4", unlock: ["m11"], endGm: ["kaijuu-taoshita"], first: "gai12", scenes: [gai, heya, nv, mat, ficar, sora],
    blurb: "Um monstro mau ataca a cidade. Pegue a peça que falta, conserte a nave, atire o raio e então decida o seu destino.",
    endMsg: "A cidade está salva. E a sua história continua, onde quer que seja o seu lar." });
})(typeof AVENTURA !== "undefined" ? AVENTURA : require("./aventura.js"));

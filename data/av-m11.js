// Aventura do alien, Missão 11: "O onsen" (N5/N4). O médico leva o alien a um onsen: comprar o bilhete e pegar o trem (乗る, a viagem é automática),
// pagar a entrada, tirar os sapatos (脱ぐ), guardar a roupa no armário, lavar o corpo antes de entrar (入る) no banho ao ar livre, ver as estrelas, sentir a terra tremer (pista do 怪獣),
// vestir a yukata e tomar algo (cuidado com o leite). Se a さくら é amiga, ela espera depois do banho: dá para dar o コーヒー牛乳 a ela e ver as estrelas num jardim.
// Cenas: eki11 (estação), iriguchi11 (entrada), datsui11 (vestiário), yu11 (banho ao ar livre), kyuukei11 (sala de descanso), niwa11 (jardim, só com a さくら).
(function (A) {
  const { O, R, S, K } = A.H;
  const INK = "#1d2742", SK = "#ffdcbc";
  const box = (x, y, w, h, c, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r === undefined ? 4 : r}" fill="${c}" ${K}/>`;
  const el = (x, y, rx, ry, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${K}/>`;
  const sh = (d, c) => `<path d="${d}" fill="${c}" ${K}/>`;
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round"/>`;
  const txt = (x, y, s, size, c) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${c}" font-family="sans-serif">${s}</text>`;
  const soft = (x, y, rx, ry, o) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}"/>`;
  const shadow = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${Math.max(3, rx / 5)}" fill="#000" opacity=".2"/>`;
  const D = (id, w, pt, x, y, wd, h, art, ex) => O(id, w, pt, x, y, wd, h, "#d9c4a0", `${w}|${pt}/です|です|é。`, Object.assign({ art }, ex || {}));
  const C = (t, pt, ex) => Object.assign({ t, pt }, ex);

  // Pessoa em pé, de corpo inteiro: x = centro, g = linha do chão (os pés tocam em g). Com yukata: robe até o tornozelo, obi e geta.
  const standing = (x, g, o) => {
    o = o || {}; const hy = g - 108, coat = o.coat || "#6a7fa8", pants = o.pants || "#3a4766", hair = o.hair || "#2f3650";
    let s = shadow(x, g, 28);
    if (o.yukata) {
      s += box(x - 15, g - 3, 12, 4, "#8a5a32", 1) + box(x + 3, g - 3, 12, 4, "#8a5a32", 1) + el(x - 9, g - 6, 6, 3, SK) + el(x + 9, g - 6, 6, 3, SK) +
        sh(`M${x - 22} ${g - 92}h44l6 84h-56z`, coat) + sh(`M${x - 22} ${g - 90}l-15 34l9 6l13-22z`, coat) + sh(`M${x + 22} ${g - 90}l15 34l-9 6l-13-22z`, coat) +
        el(x - 36, g - 54, 4.5, 4.5, SK) + el(x + 36, g - 54, 4.5, 4.5, SK) + [[-12, 42], [8, 48], [-4, 30], [14, 26], [-14, 18], [4, 14]].map(p => el(x + p[0], g - p[1], 2, 2, "#cfe0ff")).join("") +
        box(x - 23, g - 64, 46, 10, o.obi || "#d6b25e", 2) + line(`M${x - 6} ${g - 92}l6 20l6-20`, "#f4efe2", 2.5);
    } else {
      s += box(x - 13, g - 50, 11, 46, pants, 3) + box(x + 2, g - 50, 11, 46, pants, 3) + el(x - 9, g - 4, 10, 4, "#2a2f3a") + el(x + 10, g - 4, 10, 4, "#2a2f3a") +
        box(x - 21, g - 94, 42, 50, coat, 10) + box(x - 30, g - 92, 10, 42, coat, 5) + box(x + 20, g - 92, 10, 42, coat, 5) + el(x - 25, g - 48, 5, 5, SK) + el(x + 25, g - 48, 5, 5, SK) + line(`M${x - 6} ${g - 94}l6 12l6-12`, "#c5ccd8", 2);
    }
    s += box(x - 5, g - 100, 10, 10, SK, 2) + el(x, hy, 18, 20, SK) + sh(`M${x - 21} ${hy + 2}q-2-28 21-27t21 27q-12-4-16-15q-9 13-26 15z`, hair) +
      el(x - 7, hy + 3, 2, 3, INK) + el(x + 7, hy + 3, 2, 3, INK) + line(`M${x - 5} ${hy + 12}q5 4 10 0`, "#a0473a", 2) + el(x - 13, hy + 9, 4, 2, "#f4a9a0") + el(x + 13, hy + 9, 4, 2, "#f4a9a0");
    return s + (o.extra || "");
  };
  // O médico (o alien disfarçado, com a antenninha verde).
  const medico = (x, g, yukata) => { const hy = g - 108; return standing(x, g, { coat: yukata ? "#3b4f8a" : "#6a7fa8", yukata, extra: line(`M${x + 6} ${hy - 20}q4-14 14-12`, "#6fbf5a", 3) + el(x + 22, hy - 32, 3.5, 3.5, "#8ddb6f") }); };
  // Cabeça do alien (o jogador) para dentro da água: x, y = centro da cabeça; towel = toalha na cabeça.
  const alienHead = (x, y, towel) => el(x, y + 17, 22, 9, "#8ddc72") + el(x, y, 15, 16, "#8ddc72") +
    `<ellipse cx="${x - 6.5}" cy="${y}" rx="4" ry="6.5" fill="${INK}" transform="rotate(14 ${x - 6.5} ${y})"/><ellipse cx="${x + 6.5}" cy="${y}" rx="4" ry="6.5" fill="${INK}" transform="rotate(-14 ${x + 6.5} ${y})"/>` +
    `<circle cx="${x - 7.5}" cy="${y - 2}" r="1.4" fill="#fff"/><circle cx="${x + 5.5}" cy="${y - 2}" r="1.4" fill="#fff"/>` + line(`M${x - 3} ${y + 9}q3 2 6 0`, INK, 1.3) +
    (towel ? box(x - 14, y - 22, 28, 10, "#fff", 5) : "") + line(`M${x - 6} ${y - 14}L${x - 11} ${y - 27}M${x + 6} ${y - 14}L${x + 11} ${y - 27}`, INK, 1.8) + el(x - 11, y - 28, 3, 3, "#f2c14e") + el(x + 11, y - 28, 3, 3, "#f2c14e") +
    `<ellipse cx="${x}" cy="${y + 28}" rx="34" ry="14" fill="#6fc3d1" opacity=".88"/>` + line(`M${x - 26} ${y + 22}q7 4 13 0t13 0t13 0`, "#e8fbff", 2);
  const medicoAgua = (x, y) => el(x, y + 17, 24, 10, SK) + el(x, y, 17, 19, SK) + sh(`M${x - 17} ${y - 8}q2-18 17-18t17 18z`, "#fff") + line(`M${x + 10} ${y - 22}q4-12 12-10`, "#6fbf5a", 3) + el(x + 24, y - 34, 3.5, 3.5, "#8ddb6f") +
    line(`M${x - 9} ${y + 2}q3 3 6 0M${x + 3} ${y + 2}q3 3 6 0`, INK, 2) + line(`M${x - 4} ${y + 10}q4 3 8 0`, "#a0473a", 2) + el(x - 12, y + 8, 3.5, 2, "#f4a9a0") + el(x + 12, y + 8, 3.5, 2, "#f4a9a0") +
    `<ellipse cx="${x}" cy="${y + 28}" rx="36" ry="14" fill="#6fc3d1" opacity=".88"/>` + line(`M${x - 28} ${y + 22}q8 4 14 0t14 0t14 0`, "#e8fbff", 2);

  // A さくら da Missão 10 (contente), reposicionada nas cenas.
  const s10 = A.mission("m10").scenes.reduce((a, s) => a.concat(s.objs), []).find(o => o.id === "sakura10");
  const sakuraAt = (nx, ny) => `<g transform="translate(${nx - 330} ${ny - 70})">${s10.art}</g>`;

  // ---------- eki11: a estação, de manhã (o trem para na linha de trás; a máquina e o médico ficam na plataforma)
  const car = (x0, w) => box(x0, 88, w, 76, "#eef1f6", 10) + box(x0, 82, w, 8, "#c3cad6", 3) + box(x0, 134, w, 9, "#1f9d6b", 0) + box(x0, 144, w, 3, "#2f6fb3", 0) + box(x0 + 4, 158, w - 8, 8, "#4a5160", 2) +
    [x0 + 6, x0 + 84, x0 + 106].map(x => box(x, 98, 24, 26, "#9fd0e8", 5) + soft(x + 8, 104, 5, 3, ".5")).join("") +
    box(x0 + 36, 96, 34, 62, "#aebccb", 3) + box(x0 + 39, 100, 12, 32, "#9fd0e8", 2) + box(x0 + 55, 100, 12, 32, "#9fd0e8", 2) + line(`M${x0 + 53} 96v62`, INK, 1.5) +
    [x0 + 26, x0 + 46, x0 + w - 46, x0 + w - 26].map(x => el(x, 170, 8, 8, "#2a2f3a")).join("");
  const trainArt = line("M0 62H400", "#3a3f4a", 1.5) + car(118, 150) + box(266, 96, 14, 58, "#3a3f4a", 2) + car(278, 150) + line("M372 82l10-16l10 16M376 66h12", "#3a3f4a", 2.5) + line("M372 66L360 62", "#3a3f4a", 1.5);
  const kenbaikiArt = shadow(58, 212, 38) + box(22, 206, 72, 6, "#8a93a3", 2) + box(24, 94, 68, 114, "#e7ecf3", 6) + box(24, 94, 68, 16, "#2f7a56", 6) + txt(58, 106, "きっぷ", 10, "#fff") +
    box(30, 114, 56, 36, "#223048", 3) + box(33, 117, 50, 30, "#bfe6f7", 2) + line("M38 140h40", "#e5483c", 2) + line("M38 130h26l8-7", "#2f6fb3", 2) + el(38, 140, 2.5, 2.5, "#fff") + el(64, 130, 2.5, 2.5, "#fff") + el(72, 123, 2.5, 2.5, "#fff") +
    [0, 1, 2, 3].map(i => box(30 + i * 14, 154, 11, 8, i < 2 ? "#f2c14e" : "#e5483c", 2) + box(30 + i * 14, 165, 11, 8, i < 2 ? "#e5483c" : "#2f7a56", 2)).join("") +
    box(32, 178, 20, 6, "#2a2f3a", 2) + box(58, 178, 26, 6, "#2a2f3a", 2) + box(32, 190, 52, 12, "#2a2f3a", 3) + `<path d="M36 196h44" stroke="#8a93a3" stroke-width="2"/>`;
  const eki = S("eki11", "A estação", "#a9d8f0", "#c5c9d3", "De manhã, na estação. O médico espera na plataforma: hoje vocês vão a um onsen.",
    "電車|でんしゃ|trem/に|に/乗りたい。|のりたい|querer embarcar", "Quero pegar o trem para o onsen.", ["notta"], [
      D("densha11", "電車|でんしゃ", "trem", 116, 60, 284, 116, trainArt, { ly: 26 }),
      D("ekihyo11", "駅|えき", "placa da estação", 14, 28, 92, 46, box(14, 28, 92, 46, "#2f7a56", 6) + txt(60, 54, "温泉駅", 20, "#fff") + txt(60, 68, "→", 11, "#cde8d8")),
      D("kenbaiki11", "券売機|けんばいき", "máquina de bilhetes", 20, 90, 76, 124, kenbaikiArt, { ly: 6 }),
      D("isha11", "医者|いしゃ", "médico", 108, 66, 68, 146, medico(142, 210, false), { ly: 50 })], [
      R("見る", "kenbaiki11", "", { say: "温泉駅|おんせんえき|estação do onsen/まで|まで|até/四百円|よんひゃくえん|400 ienes/です。|です|é" }),
      R("話す", "kenbaiki11", "", { not: ["kippu"], dn: "k1" }),
      R("話す", "kenbaiki11", "", { need: ["kippu"], say: "もう|もう|já/切符|きっぷ|bilhete/が|が/あります。|あります|ter" }),
      R("話す", "isha11", "", { say: "電車|でんしゃ|trem/で|で/温泉|おんせん|onsen/に|に/行きましょう。|いきましょう|vamos" }),
      R("乗る", "densha11", "", { need: ["kippu"], not: ["notta"], set: ["notta"], sc: "iriguchi11", say: "電車|でんしゃ|trem/に|に/乗りました。|のりました|embarcar (乗る)/温泉|おんせん|onsen/に|に/着きました。|つきました|chegar" }),
      R("乗る", "densha11", "", { not: ["kippu"], say: "切符|きっぷ|bilhete/が|が/ありません。|ありません|não ter" })],
    ["券売機|けんばいき|máquina de bilhetes/と|と/話します。|はなします|falar", "電車|でんしゃ|trem/に|に/乗ります。|のります|embarcar"]);
  eki.bg = `<rect width="400" height="240" fill="#a9d8f0"/>` + soft(70, 34, 26, 9, ".9") + soft(92, 30, 20, 8, ".9") + soft(300, 40, 30, 10, ".9") + soft(324, 36, 20, 8, ".9") +
    sh("M0 160L60 112L110 140L190 96L270 140L330 114L400 150V176Z", "#8fbba6") + box(0, 0, 400, 16, "#5d6678", 2) + [40, 100, 340].map(x => box(x, 16, 8, 160, "#7a8296", 2)).join("") +
    `<rect y="160" width="400" height="16" fill="#9a8f84"/>` + line("M0 166H400M0 172H400", "#5b5348", 2) + [8, 48, 88, 128, 168, 208, 248, 288, 328, 368].map(x => `<rect x="${x}" y="161" width="6" height="14" fill="#6e6458"/>`).join("") +
    `<rect y="176" width="400" height="64" fill="#c5c9d3"/>` + line("M0 176H400", INK, 1.5) + `<rect y="186" width="400" height="6" fill="#f2c14e"/>` + line("M110 226h60M200 232h80M310 224h50", "#aeb3c0", 3);
  eki.dlg = {
    k1: { say: "いらっしゃいませ。|いらっしゃいませ|bem-vindo/温泉駅|おんせんえき|estação do onsen/まで|まで|até/四百円|よんひゃくえん|400 ienes/です。|です|é", pt: "Bem-vindo. Até a estação do onsen são 400 ienes.", ch: [
      C("四百円|よんひゃくえん|400 ienes/を|を/入れます。|いれます|colocar", "Coloco 400 ienes.", { ymin: 400, pay: 400, set: ["kippu"], say: "切符|きっぷ|bilhete/が|が/出ました。|でました|sair", spt: "O bilhete saiu." }),
      C("お金|おかね|dinheiro/が|が/足りません。|たりません|faltar", "Falta dinheiro.", { ymax: 399, go: "k1b" })] },
    k1b: { say: "先生|せんせい|doutor/が|が/来ました。|きました|chegar/「私|わたし|eu/が|が/買います。」|かいます|comprar", pt: "O médico chega: \"Eu compro.\"", ch: [
      C("ありがとうございます。|ありがとうございます|muito obrigado", "Muito obrigado.", { set: ["kippu"], say: "切符|きっぷ|bilhete/を|を/もらいました。|もらいました|receber", spt: "Recebi o bilhete." })] } };

  // ---------- iriguchi11: a entrada do onsen
  const doorway = (x, c, kan) => box(x - 2, 56, 66, 134, "#6e4a2c", 3) + box(x + 3, 62, 56, 124, "#2b211f", 2) + box(x - 4, 186, 70, 8, "#b9925a", 2) + box(x, 60, 62, 6, "#4a2f1a", 2) +
    box(x + 5, 66, 52, 54, c, 3) + line(`M${x + 22} 66v54M${x + 40} 66v54`, "#0d1a3c", 1.5) + el(x + 31, 80, 8, 8, "#fff") + txt(x + 31, 84, kan[0], 11, c) + txt(x + 31, 108, kan, 16, "#fff");
  const kutsubakoArt = shoes => {
    let s = box(14, 94, 76, 96, "#9a6f3e", 3) + box(18, 188, 8, 5, "#6e4a2c", 1) + box(78, 188, 8, 5, "#6e4a2c", 1);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { const x = 19 + c * 23, y = 99 + r * 30; s += box(x, y, 20, 26, "#3a2c2c", 2) + `<rect x="${x}" y="${y + 22}" width="20" height="4" fill="#c9a46a"/>`; }
    if (shoes) s += el(27, 177, 6, 3.2, "#c44a3a") + el(36, 177, 6, 3.2, "#c44a3a") + line("M22 174q3-3 6 0M31 174q3-3 6 0", "#7a2a22", 1.5);
    return s;
  };
  const obaa = box(306, 86, 72, 56, "#3a2c2c", 2) + sh("M312 142q2-18 22-22h18q20 4 22 22z", "#a85a6a") + box(338, 116, 10, 8, SK, 2) + line("M334 122l9 14l9-14", "#f4efe2", 2) +
    el(343, 104, 16, 18, SK) + sh("M327 102q-2-22 16-22t16 22q-8-6-12-12q-6 10-20 12z", "#e9e9ee") + el(343, 82, 8, 6, "#e9e9ee") + el(337, 106, 1.8, 2.6, INK) + el(349, 106, 1.8, 2.6, INK) + line("M338 113q5 3 10 0", "#a0473a", 2) + el(331, 111, 3.5, 2, "#f4a9a0") + el(355, 111, 3.5, 2, "#f4a9a0") +
    `<rect x="306" y="86" width="72" height="56" rx="2" fill="none" stroke="#6e4a2c" stroke-width="4"/>`;
  const iriguchi = S("iriguchi11", "A entrada do onsen", "#c9a46a", "#7a5a3c", "O trem chegou. O onsen é um prédio de madeira com vapor saindo: há uma recepção, uma sapateira e duas cortinas.",
    "温泉|おんせん|onsen/に|に/入りたい。|はいりたい|querer entrar", "Quero entrar no onsen.", ["kutsu"], [
      D("kutsubako11", "靴箱|くつばこ", "sapateira", 14, 94, 76, 100, kutsubakoArt(false), { art2: kutsubakoArt(true), on: "kutsu", ly: 6 }),
      D("noreno11", "男湯|おとこゆ", "banho masculino", 106, 56, 66, 138, doorway(108, "#243a78", "男湯"), { go: "datsui11", lock: "kutsu", lockSay: "まだ|まだ|ainda/入れません。|はいれません|poder entrar/靴|くつ|sapatos/を|を/脱いで|ぬいで|tirar/ください。|ください|por favor", lockPt: "Ainda não posso entrar. Tire os sapatos, por favor.", ly: 4 }),
      D("norenm11", "女湯|おんなゆ", "banho feminino", 234, 56, 66, 138, doorway(236, "#b9363f", "女湯"), { ly: 4 }),
      D("uketsuke11", "受付|うけつけ", "recepção", 296, 84, 92, 108, obaa + box(298, 142, 88, 48, "#9a6f3e", 3) + box(296, 138, 92, 8, "#c9a46a", 3) + box(318, 154, 48, 24, "#f4efe2", 3) + txt(342, 171, "受付", 13, INK), { ly: 44 })], [
      R("話す", "uketsuke11", "", { not: ["haratta"], dn: "u1" }),
      R("話す", "uketsuke11", "", { need: ["haratta"], say: "ごゆっくり。|ごゆっくり|fique à vontade" }),
      R("脱ぐ", "kutsubako11", "", { need: ["haratta"], not: ["kutsu"], set: ["kutsu"], say: "靴|くつ|sapatos/を|を/脱ぎました。|ぬぎました|tirar (脱ぐ)" }),
      R("脱ぐ", "kutsubako11", "", { not: ["haratta"], say: "まず|まず|primeiro/受付|うけつけ|recepção/で|で/払います。|はらいます|pagar" }),
      R("脱ぐ", "kutsubako11", "", { need: ["kutsu"], say: "もう|もう|já/脱ぎました。|ぬぎました|tirar" }),
      R("行く", "norenm11", "", { say: "ここ|ここ|aqui/は|は/女湯|おんなゆ|banho feminino/です。|です|é/男湯|おとこゆ|banho masculino/に|に/行きます。|いきます|ir" })],
    ["受付|うけつけ|recepção/で|で/払います。|はらいます|pagar", "靴|くつ|sapatos/を|を/脱ぎます。|ぬぎます|tirar", "男湯|おとこゆ|banho masculino/に|に/行きます。|いきます|ir"]);
  iriguchi.bg = `<rect width="400" height="240" fill="#c9a46a"/>` + line("M0 56H400M0 150H400", "#a98550", 1.5) + `<rect y="190" width="400" height="50" fill="#7a5a3c"/>` + line("M0 190H400", INK, 1.5) +
    box(0, 0, 400, 14, "#6e4a2c", 2) + line("M200 14v10", INK, 1.5) + el(200, 44, 20, 24, "#ffe9a8") + box(190, 18, 20, 5, "#2f2428", 2) + txt(200, 52, "ゆ", 24, "#d6452f") +
    `<g opacity=".25"><ellipse cx="200" cy="206" rx="150" ry="12" fill="#ffe9a8"/></g>` + line("M110 214h50M240 220h60M330 212h40", "#6a4a2c", 3);
  iriguchi.dlg = {
    u1: { say: "いらっしゃいませ。|いらっしゃいませ|bem-vindo/入浴料|にゅうよくりょう|taxa de entrada/は|は/七百円|ななひゃくえん|700 ienes/です。|です|é", pt: "Bem-vindo. A entrada custa 700 ienes.", ch: [
      C("七百円|ななひゃくえん|700 ienes/を|を/払います。|はらいます|pagar", "Pago 700 ienes.", { ymin: 700, pay: 700, set: ["haratta"], say: "ありがとうございます。|ありがとうございます|muito obrigada/ごゆっくり。|ごゆっくり|fique à vontade", spt: "Obrigada. Fique à vontade." }),
      C("お金|おかね|dinheiro/が|が/足りません。|たりません|faltar", "Falta dinheiro.", { ymax: 699, go: "u1b" })] },
    u1b: { say: "先生|せんせい|doutor/が|が/来ました。|きました|chegar/「今日|きょう|hoje/は|は/私|わたし|eu/が|が/払います。」|はらいます|pagar", pt: "O médico chega: \"Hoje eu pago.\"", ch: [
      C("ありがとうございます。|ありがとうございます|muito obrigado", "Muito obrigado.", { set: ["haratta"], say: "ごゆっくり。|ごゆっくり|fique à vontade", spt: "Fique à vontade." })] } };

  // ---------- datsui11: o vestiário
  const lockers = (open, clothes) => {
    let g = box(282, 40, 104, 148, "#6f8fa8", 4);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) {
      const x = 286 + i * 33, y = 46 + j * 34;
      if (open && i === 1 && j === 0) g += box(x, y, 30, 30, "#232b36", 3) + (clothes ? box(x + 3, y + 15, 24, 12, "#3a5a8a", 2) + box(x + 5, y + 4, 20, 11, "#e8a14a", 2) : "") + sh(`M${x} ${y}l-12 5v22l12-3z`, "#8fb0c6");
      else g += box(x, y, 30, 30, "#8fb0c6", 3) + el(x + 23, y + 16, 2, 2, INK) + txt(x + 11, y + 14, String(j * 3 + i + 1), 8, INK);
    }
    return g;
  };
  const datsui = S("datsui11", "O vestiário", "#e2cfa8", "#a58a5c", "Prateleiras com toalhas, armários e uma porta de vidro embaçada: o banho fica atrás dela.",
    "お風呂|おふろ|banho/に|に/入って、|はいって|entrar/浴衣|ゆかた|yukata/を|を/着たい。|きたい|querer vestir", "Quero tomar banho e vestir a yukata.", ["kita"], [
      D("yukata11", "浴衣|ゆかた", "yukata", 28, 44, 56, 52, box(22, 94, 68, 6, "#8a5a32", 2) + box(28, 58, 56, 36, "#3a5aa8", 5) + [38, 54, 70].map(x => el(x, 68, 3, 3, "#cfe0ff")).join("") + box(28, 76, 56, 6, "#f2c14e", 2), { show: "haitta", take: 1 }),
      D("taoru11", "タオル|たおる", "toalha", 24, 112, 64, 60, line("M30 164v8M82 164v8", "#6e4a2c", 3) + box(20, 164, 72, 6, "#8a5a32", 2) + box(26, 150, 60, 14, "#fff", 3) + box(30, 136, 52, 14, "#eef0f6", 3) + box(34, 122, 44, 14, "#fff", 3), { take: 1 }),
      D("yokushitsu11", "露天風呂|ろてんぶろ", "banho ao ar livre", 108, 44, 84, 150, box(108, 44, 84, 144, "#8a5a32", 4) + box(114, 50, 72, 104, "#cfe8f0", 3) + box(114, 156, 72, 28, "#a97d52", 2) + line("M150 50v104M114 100h72", "#8a5a32", 2) + soft(134, 126, 22, 9, ".55") + soft(166, 78, 20, 8, ".5") + txt(150, 70, "露天風呂", 10, "#2f6f8a") + box(104, 186, 92, 6, "#b9925a", 2),
        { go: "yu11", lock: "got:kagi11", lockSay: "まだ|まだ|ainda/入れません。|はいれません|poder entrar/服|ふく|roupa/を|を/脱いで、|ぬいで|tirar/鍵|かぎ|chave/を|を/取ってください。|とってください|pegar, por favor", lockPt: "Ainda não posso entrar. Tire a roupa e pegue a chave, por favor.", ly: 20 }),
      D("deguchi11b", "出口|でぐち", "saída (sala de descanso)", 198, 66, 50, 128, box(200, 76, 46, 112, "#a97d52", 4) + line("M223 76v112M200 132h46", "#6e4a2c", 1.5) + box(202, 64, 42, 16, "#243a78", 3) + txt(223, 76, "休", 11, "#fff") + box(196, 186, 54, 6, "#b9925a", 2),
        { go: "kyuukei11", lock: "kita", lockSay: "まだ|まだ|ainda/行けません。|いけません|poder ir/浴衣|ゆかた|yukata/を|を/着てください。|きてください|vestir, por favor", lockPt: "Ainda não posso ir. Vista a yukata, por favor.", ly: 30 }),
      D("kagi11", "鍵|かぎ", "chave do armário", 252, 104, 28, 48, el(266, 118, 6, 6, "#f2c14e") + el(266, 118, 2.2, 2.2, "#e2cfa8") + box(264, 124, 4, 16, "#f2c14e", 1) + box(268, 132, 4, 3, "#f2c14e", 1) + box(268, 138, 4, 3, "#f2c14e", 1) + line("M266 112v-10", "#6e4a2c", 2), { show: "nuida", take: 1 }),
      D("rokka11", "ロッカー|ろっかー", "armário", 282, 40, 104, 150, lockers(false, false), { art2: lockers(true, false), on: "rokka-a", art3: lockers(true, true), on3: "nuida", ly: 4 })], [
      R("開ける", "rokka11", "", { not: ["rokka-a"], set: ["rokka-a"], say: "ロッカー|ろっかー|armário/を|を/開けました。|あけました|abrir (開ける)" }),
      R("脱ぐ", "rokka11", "", { need: ["rokka-a"], not: ["nuida"], set: ["nuida"], say: "ロッカー|ろっかー|armário/で|で/服|ふく|roupa/を|を/脱ぎました。|ぬぎました|tirar (脱ぐ)" }),
      R("脱ぐ", "rokka11", "", { not: ["rokka-a"], say: "まず|まず|primeiro/ロッカー|ろっかー|armário/を|を/開けます。|あけます|abrir" }),
      R("脱ぐ", "rokka11", "", { need: ["nuida"], say: "もう|もう|já/脱ぎました。|ぬぎました|tirar" }),
      R("着る", "", "yukata11", { use: 1, set: ["kita"], say: "浴衣|ゆかた|yukata/を|を/着ました。|きました|vestir (着る)" })],
    ["ロッカー|ろっかー|armário/を|を/開けます。|あけます|abrir", "服|ふく|roupa/を|を/脱ぎます。|ぬぎます|tirar", "浴衣|ゆかた|yukata/を|を/着ます。|きます|vestir"]);
  datsui.bg = `<rect width="400" height="240" fill="#e2cfa8"/>` + line("M0 40H400M0 120H400", "#c4ab80", 1.5) + `<rect y="190" width="400" height="50" fill="#a58a5c"/>` + line("M0 190H400", INK, 1.5) +
    line("M0 216H400M100 190v50M200 190v50M300 190v50", "#8d7348", 1.5) + box(0, 0, 400, 14, "#8a5a32", 2) + el(60, 22, 20, 4, "#9aa4b5") + line("M40 22h40", INK, 1.5) +
    box(20, 98, 6, 8, "#6e4a2c", 1) + box(86, 98, 6, 8, "#6e4a2c", 1) + box(20, 166, 6, 8, "#6e4a2c", 1) + box(86, 166, 6, 8, "#6e4a2c", 1) + box(248, 98, 36, 8, "#8a5a32", 2) +
    shadow(70, 218, 48) + box(24, 198, 92, 10, "#8a5a32", 3) + line("M32 208v12M108 208v12", "#5e3a1e", 5);

  // ---------- yu11: o banho ao ar livre, de noite
  const yubuneArt = box(98, 148, 282, 80, "#6a6f7c", 36) + box(108, 156, 262, 64, "#6fc3d1", 30) + line("M130 170q20 6 40 0t40 0t40 0M200 204q20 6 40 0t40 0M310 174q14 5 28 0", "#e8fbff", 2) + soft(190, 168, 70, 8, ".25");
  const monte = sh("M290 100L330 44L352 68L376 36L398 100Z", "#243459");
  const vapor = `<defs><filter id="vp11" x="-40%" y="-80%" width="180%" height="260%"><feGaussianBlur stdDeviation="3.4"/></filter></defs><g filter="url(#vp11)" fill="#fff">` +
    `<ellipse cx="190" cy="146" rx="30" ry="9" opacity=".32"/><ellipse cx="236" cy="134" rx="34" ry="10" opacity=".28"/><ellipse cx="288" cy="144" rx="30" ry="9" opacity=".3"/><ellipse cx="160" cy="128" rx="22" ry="7" opacity=".22"/><ellipse cx="262" cy="118" rx="26" ry="8" opacity=".2"/></g>` +
    `<g filter="url(#vp11)" fill="none" stroke="#fff" stroke-linecap="round" stroke-width="5" opacity=".3"><path d="M200 152q-9-12 0-22t0-18"/><path d="M252 150q9-12 0-22t0-18"/><path d="M300 152q-8-11 0-20t0-16"/></g>`;
  const yu = S("yu11", "O banho ao ar livre", "#141d3d", "#59606e", "Água quente sob o céu estrelado. O médico já está na água, com uma toalha na cabeça.",
    "ゆっくり|ゆっくり|com calma/温泉|おんせん|onsen/に|に/入りたい。|はいりたい|querer entrar", "Quero relaxar no onsen.", ["b-ok"], [
      D("yubune11", "湯船|ゆぶね", "banheira (露天風呂)", 98, 148, 282, 80, yubuneArt, { ly: 36 }),
      D("isha11c", "医者|いしゃ", "médico", 264, 140, 70, 78, medicoAgua(300, 172), { ly: 18 }),
      D("jibun11", "私|わたし", "eu (o alien)", 176, 140, 66, 78, alienHead(210, 176, false), { show: "haitta", art2: alienHead(210, 176, true), on: "atama", ly: 18 }),
      D("shawa11", "シャワー|しゃわー", "chuveiros", 52, 94, 50, 100, box(56, 100, 42, 46, "#8a5a32", 4) + line("M70 100v14M86 100v14", "#9aa4b5", 3) + el(70, 118, 8, 4, "#b8c0cc") + el(86, 118, 8, 4, "#b8c0cc") + line("M67 124v8M73 124v10M83 124v8M89 124v10", "#bfe6f7", 2) +
        shadow(78, 188, 22) + box(62, 168, 32, 12, "#c9a46a", 3) + line("M66 180v8M90 180v8", "#8a5a32", 4), { ly: 6 }),
      D("oke11", "桶|おけ", "balde de madeira", 10, 172, 40, 36, shadow(30, 208, 20) + box(12, 184, 34, 22, "#c9a46a", 4) + line("M12 191H46M12 199H46", "#8a5a32", 1.5) + el(29, 184, 17, 5, "#6fc3d1"), { take: 1 }),
      D("hoshi11", "星|ほし", "estrelas", 150, 6, 120, 52, [[170, 20], [200, 36], [226, 16], [250, 44], [182, 52], [160, 38], [262, 26]].map(p => `<path d="M${p[0]} ${p[1] - 5}l1.8 3.6l4 .6l-2.9 2.8l.7 4l-3.6-1.9l-3.6 1.9l.7-4l-2.9-2.8l4-.6z" fill="#fff4cf"/>`).join("") + el(240, 30, 6, 6, "#fff4cf"), { ly: 4 }),
      D("yama11", "山|やま", "montanha", 290, 30, 108, 72, monte, { art2: monte + sh("M308 98q-2-36 12-48l-6-14l14 8l10-14l4 16l16 6l-12 9q10 18 4 37z", "#070b18"), on: "yureta", ly: 4 }),
      D("yuge11", "湯気|ゆげ", "vapor", 140, 108, 180, 50, vapor, { ly: 4 }),
      D("modoru11", "出口|でぐち", "saída (vestiário)", 4, 64, 50, 92, box(6, 66, 46, 88, "#7a5a3c", 4) + box(10, 70, 38, 80, "#6b8a4a", 3) + line("M22 70v80M34 70v80", "#4f6b36", 2) + line("M10 110H48", "#4f6b36", 2) + el(42, 112, 2, 2, "#f2c14e") + box(2, 150, 54, 6, "#8a8f9c", 2),
        { go: "datsui11", lock: "b-ok", lockSay: "先生|せんせい|doutor/と|と/少し|すこし|um pouco/話しましょう。|はなしましょう|vamos conversar", lockPt: "Vamos conversar um pouco com o médico." })], [
      R("使う", "shawa11", "oke11", { not: ["arai"], set: ["arai"], say: "桶|おけ|balde/で|で/体|からだ|corpo/を|を/洗いました。|あらいました|lavar (洗う)" }),
      R("使う", "shawa11", "oke11", { need: ["arai"], say: "もう|もう|já/洗いました。|あらいました|lavar" }),
      R("入る", "yubune11", "", { need: ["arai"], not: ["haitta"], set: ["haitta"], say: "湯船|ゆぶね|banheira/に|に/入りました。|はいりました|entrar (入る)/…気持ちいい。|きもちいい|gostoso" }),
      R("入る", "yubune11", "", { not: ["arai"], say: "お風呂|おふろ|banho/の|の/ルール|るーる|regra/です。|です|é/先|さき|antes/に|に/体|からだ|corpo/を|を/洗います。|あらいます|lavar" }),
      R("入る", "yubune11", "", { need: ["haitta"], say: "もう|もう|já/入っています。|はいっています|estar dentro" }),
      R("被る", "", "taoru11", { set: ["atama"], say: "頭|あたま|cabeça/に|に/タオル|たおる|toalha/を|を/のせました。|のせました|pôr" }),
      R("話す", "isha11c", "", { not: ["haitta"], say: "お風呂|おふろ|banho/の|の/前|まえ|antes/に|に/体|からだ|corpo/を|を/洗います。|あらいます|lavar" }),
      R("話す", "isha11c", "", { need: ["haitta"], not: ["b-ok"], dn: "b1" }),
      R("話す", "isha11c", "", { need: ["b-ok"], say: "いい|いい|bom/お湯|おゆ|água quente/でした。|でした|foi" }),
      R("見る", "yama11", "", { need: ["yureta"], say: "山|やま|montanha/の|の/上|うえ|em cima/に|に/大きい|おおきい|grande/影|かげ|sombra/が|が/あります。|あります|haver" })],
    ["桶|おけ|balde/で|で/体|からだ|corpo/を|を/洗います。|あらいます|lavar", "湯船|ゆぶね|banheira/に|に/入ります。|はいります|entrar", "先生|せんせい|doutor/と|と/話します。|はなします|falar"]);
  yu.bg = `<rect width="400" height="240" fill="#141d3d"/>` + [[30, 24], [60, 56], [120, 18], [290, 14], [330, 60], [372, 24], [100, 66]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.5" fill="#fff"/>`).join("") + el(318, 30, 13, 13, "#fff4cf") +
    sh("M0 104L50 66L96 94L150 56L210 98L260 76L300 104Z", "#1f2c4f") + `<rect y="150" width="400" height="90" fill="#59606e"/>` + line("M0 150H400", INK, 1.5) +
    `<rect y="92" width="400" height="58" fill="#1a2a3a"/>` + Array.from({ length: 34 }, (_, i) => box(i * 12 + 2, 90, 8, 62, "#5f7d43", 3)).join("") + box(0, 108, 400, 6, "#8a5a32", 2) + box(0, 132, 400, 6, "#8a5a32", 2) +
    [[70, 232], [360, 236], [20, 176]].map(p => el(p[0], p[1], 24, 8, "#4b5160")).join("") + line("M10 200h30M330 214h40M120 238h50", "#4b5160", 2);
  yu.dlg = {
    b1: { say: "いい|いい|bom/お湯|おゆ|água quente/ですね。|ですね|né", pt: "Que água boa, né?", ch: [
      C("はい、|はい|sim/気持ちいいです。|きもちいいです|gostoso (de sentir)", "Sim, está uma delícia.", { go: "b2" })] },
    b2: { say: "星|ほし|estrelas/が|が/きれいですね。|きれいですね|bonitas, né", pt: "As estrelas estão lindas, né?", ch: [
      C("はい、|はい|sim/とても|とても|muito/きれいです。|きれいです|bonitas", "Sim, muito lindas.", { set: ["hoshi"], go: "b3" })] },
    b3: { say: "ゴゴゴ…|ごごご|ruído grave/地面|じめん|chão/が|が/揺れました。|ゆれました|tremer (揺れる)", pt: "Gugugu... O chão tremeu.", ch: [
      C("地震|じしん|terremoto/ですか。|ですか|é?", "É um terremoto?", { set: ["yureta"], go: "b4" })] },
    b4: { say: "いいえ…|いいえ|não/山|やま|montanha/の|の/方|ほう|lado/から|から|de/大きい|おおきい|grande/音|おと|som/が|が/します。|します|haver (som)", pt: "Não... É um som enorme vindo da montanha.", ch: [
      C("山|やま|montanha/の|の/上|うえ|em cima/に|に/影|かげ|sombra/が！|が|(sujeito)", "Uma sombra sobre a montanha!", { go: "b5" })] },
    b5: { say: "分かりません。|わかりません|não sei/でも、|でも|mas/明日|あした|amanhã/は|は/気をつけましょう。|きをつけましょう|vamos ter cuidado", pt: "Não sei. Mas amanhã vamos ter cuidado.", ch: [
      C("はい。|はい|sim", "Sim.", { set: ["b-ok"], gset: ["kaijuu-pista"] })] } };

  // ---------- kyuukei11: a sala de descanso
  const garrafa = (x, c, l) => box(x + 4, 86, 16, 40, c, 4) + box(x + 8, 74, 8, 14, c, 2) + box(x + 7, 70, 10, 5, "#f4efe2", 2) + box(x + 5, 100, 14, 14, l, 2);
  const kyuu = S("kyuukei11", "A sala de descanso", "#c9a46a", "#a6a06a", "Cabelo ainda úmido, todo mundo de yukata. Há uma geladeira de bebidas e uma janela com estrelas.",
    "飲み物|のみもの|bebida/を|を/飲んで、|のんで|beber/先生|せんせい|doutor/と|と/話したい。|はなしたい|querer falar", "Quero beber algo e conversar com o médico.", ["fim"], [
      D("kohi11", "コーヒー牛乳|こーひーぎゅうにゅう", "café com leite (garrafa)", 30, 70, 24, 56, garrafa(30, "#b58a5a", "#f4efe2"), { take: 1, ly: -4 }),
      D("ocha11", "お茶|おちゃ", "chá verde (garrafa)", 64, 70, 24, 56, garrafa(64, "#6a9a4a", "#eaf6dc"), { take: 1, ly: -4 }),
      D("mado11", "窓|まど", "janela", 130, 18, 140, 70, box(130, 18, 140, 70, "#8a5a32", 4) + box(136, 24, 128, 58, "#141d3d", 2) + line("M200 24v58", "#8a5a32", 2) + [[150, 40], [176, 58], [226, 36], [248, 62], [214, 70]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.6" fill="#fff"/>`).join("") + el(246, 40, 6, 6, "#fff4cf"), { ly: 4 }),
      D("bench11", "ベンチ|べんち", "banco", 100, 178, 150, 38, shadow(175, 216, 70) + box(100, 190, 150, 12, "#8a5a32", 3) + line("M112 202v14M238 202v14", "#5e3a1e", 5) + box(100, 178, 150, 8, "#a97d52", 3)),
      D("isha11d", "医者|いしゃ", "médico", 188, 70, 68, 146, medico(222, 214, true), { ly: 50 }),
      D("soto11", "外|そと", "jardim (lado de fora)", 258, 62, 72, 134, shadow(294, 196, 36) + box(262, 64, 64, 128, "#8a5a32", 4) + box(268, 70, 25, 96, "#141d3d", 2) + box(295, 70, 25, 96, "#141d3d", 2) + box(268, 150, 52, 36, "#e8dcc0", 2) + line("M268 162H320M268 174H320M281 150v36M294 150v36M307 150v36", "#c9b98f", 1.2) +
        [[276, 98], [304, 84], [312, 122], [282, 130], [300, 108]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.5" fill="#fff"/>`).join("") + el(282, 86, 5, 5, "#fff4cf") + line("M294 70v116", "#8a5a32", 2.5) + box(288, 116, 3, 18, "#f2c14e", 1) + box(297, 116, 3, 18, "#f2c14e", 1) + box(258, 188, 72, 7, "#b9925a", 2),
        { go: "niwa11", lock: "estrelas", lockSay: "外|そと|fora/は|は/寒い|さむい|frio/です。|です|é", lockPt: "Lá fora está frio.", ly: 22 }),
      D("sakura11", "女の人|おんなのひと", "mulher (a Sakura)", 396 - s10.wd, Math.min(80, 236 - s10.h), s10.wd, s10.h, sakuraAt(396 - s10.wd, Math.min(80, 236 - s10.h)), { show: "g:sakura-izakaya" })], [
      R("飲む", "", "kohi11", { set: ["arerugi"], say: "あっ、|あっ|ah/牛乳|ぎゅうにゅう|leite/は|は/だめです。|だめです|não pode/アレルギー|あれるぎー|alergia/です。|です|é" }),
      R("飲む", "", "ocha11", { use: 1, set: ["nonda"], say: "お茶|おちゃ|chá/を|を/飲みました。|のみました|beber/おいしい！|おいしい|gostoso" }),
      R("あげる", "sakura11", "kohi11", { use: 1, set: ["ageta"], dn: "g1" }),
      R("あげる", "sakura11", "ocha11", { say: "さくらさん|さくらさん|Sakura/は|は/コーヒー牛乳|こーひーぎゅうにゅう|café com leite/が|が/好き|すき|gostar/です。|です|é" }),
      R("見る", "mado11", "", { say: "窓|まど|janela/の|の/外|そと|fora/に|に/星|ほし|estrelas/が|が/あります。|あります|haver" }),
      R("話す", "isha11d", "", { need: ["nonda", "g:sakura-izakaya"], not: ["sfalou"], say: "さくらさん|さくらさん|Sakura/とも|とも|também com/話しましょう。|はなしましょう|vamos conversar" }),
      R("話す", "isha11d", "", { need: ["nonda", "estrelas"], not: ["miteta"], say: "さくらさん|さくらさん|Sakura/と|と/星|ほし|estrelas/を|を/見ましょう。|みましょう|vamos ver" }),
      R("話す", "isha11d", "", { need: ["nonda"], not: ["fim"], dn: "f1" }),
      R("話す", "isha11d", "", { need: ["arerugi"], not: ["nonda"], say: "お茶|おちゃ|chá/を|を/どうぞ。|どうぞ|pode tomar" }),
      R("話す", "isha11d", "", { not: ["nonda"], say: "飲み物|のみもの|bebida/を|を/どうぞ。|どうぞ|pode pegar" }),
      R("話す", "sakura11", "", { need: ["ageta"], not: ["sfalou"], dn: "s1b" }),
      R("話す", "sakura11", "", { not: ["sfalou"], dn: "s1" }),
      R("話す", "sakura11", "", { need: ["estrelas"], not: ["miteta"], say: "外|そと|fora/に|に/行きましょう。|いきましょう|vamos" }),
      R("話す", "sakura11", "", { need: ["sfalou"], say: "星|ほし|estrelas/が|が/きれいです|きれいです|bonitas/ね。|ね|né" })],
    ["飲み物|のみもの|bebida/を|を/取って|とって|pegar/飲みます。|のみます|beber", "先生|せんせい|doutor/と|と/話します。|はなします|falar"]);
  kyuu.bg = `<rect width="400" height="240" fill="#c9a46a"/>` + line("M0 96H400", "#a98550", 1.5) + `<rect y="192" width="400" height="48" fill="#a6a06a"/>` + line("M0 192H400", INK, 1.5) + line("M0 216H400M100 192v48M200 192v48M300 192v48", "#8a8450", 1.5) +
    box(14, 40, 96, 150, "#dfe6ee", 6) + box(20, 46, 84, 138, "#bfe6f7", 3) + line("M20 128H104", "#9aa4b5", 2) + box(0, 0, 400, 12, "#6e4a2c", 2) + `<g opacity=".25"><circle cx="350" cy="40" r="22" fill="#ffe9a8"/></g>` + line("M330 224h50M30 230h40", "#8a8450", 3);
  kyuu.dlg = {
    s1: { say: "いい|いい|bom/お湯|おゆ|água quente/でしたね。|でしたね|né/星|ほし|estrelas/も|も|também/きれいでした。|きれいでした|lindas", pt: "Foi um bom banho, né? As estrelas também estavam lindas.", ch: [
      C("はい、|はい|sim/とても|とても|muito/きれいでした。|きれいでした|lindas", "Sim, estavam lindíssimas.", { go: "s2" })] },
    s1b: { say: "コーヒー牛乳|こーひーぎゅうにゅう|café com leite/は|は/おいしいです。|おいしいです|gostoso/星|ほし|estrelas/も|も|também/きれいでした。|きれいでした|lindas", pt: "O café com leite está gostoso. As estrelas também estavam lindas.", ch: [
      C("はい、|はい|sim/とても|とても|muito/きれいでした。|きれいでした|lindas", "Sim, estavam lindíssimas.", { go: "s2" })] },
    g1: { say: "ありがとうございます。|ありがとうございます|muito obrigada/コーヒー牛乳|こーひーぎゅうにゅう|café com leite/が|が/大好きです。|だいすきです|adoro", pt: "Muito obrigada. Adoro café com leite.", ch: [
      C("どういたしまして。|どういたしまして|de nada", "De nada.")] },
    s2: { say: "さっきの|さっきの|há pouco/音|おと|som/は|は/何|なに|o que/でしょう。|でしょう|será", pt: "O que será aquele barulho de há pouco?", ch: [
      C("分かりません。|わかりません|não sei", "Não sei.", { go: "s3" }),
      C("大丈夫|だいじょうぶ|tudo bem/ですよ。|ですよ|viu", "Fique tranquila.", { go: "s3" })] },
    s3: { say: "もう少し|もうすこし|mais um pouco/星|ほし|estrelas/を|を/見ませんか。|みませんか|vamos ver?", pt: "Vamos ver as estrelas mais um pouco?", ch: [
      C("はい、|はい|sim/一緒|いっしょ|juntos/に|に/見ましょう。|みましょう|vamos ver", "Sim, vamos ver juntos.", { set: ["sfalou", "estrelas"], gset: ["sakura-onsen"], say: "うれしい！|うれしい|feliz/外|そと|fora/に|に/行きましょう。|いきましょう|vamos", spt: "Que felicidade! Vamos lá fora." }),
      C("今日|きょう|hoje/は|は/もう|もう|já/寝ます。|ねます|dormir", "Hoje já vou dormir.", { set: ["sfalou"], say: "はい、|はい|sim/おやすみなさい。|おやすみなさい|boa noite", spt: "Tudo bem. Boa noite." })] },
    f1: { say: "今日|きょう|hoje/は|は/ゆっくり|ゆっくり|com calma/休めましたか。|やすめましたか|conseguiu descansar?", pt: "Conseguiu descansar bem hoje?", ch: [
      C("はい、|はい|sim/休めました。|やすめました|descansei", "Sim, descansei.", { go: "f2" }),
      C("あの|あの|aquela/影|かげ|sombra/が|が/気|き|ânimo/に|に/なります。|なります|ficar (preocupar)", "Aquela sombra me preocupa.", { go: "f2" })] },
    f2: { say: "大丈夫|だいじょうぶ|tudo bem/ですよ。|ですよ|viu/私たち|わたしたち|nós/は|は/友達|ともだち|amigos/です。|です|somos", pt: "Fique tranquilo. Nós somos amigos.", ch: [
      C("はい。|はい|sim/ありがとうございます。|ありがとうございます|muito obrigado", "Sim. Muito obrigado.", { set: ["fim"], gset: ["onsen"], end: true, say: "いい|いい|bom/一日|いちにち|um dia/でした。|でした|foi", spt: "Foi um bom dia." })] } };

  // ---------- niwa11: o jardim à noite (só com a さくら): os dois, de costas, vendo as estrelas
  const pares = shadow(217, 202, 100) + box(126, 172, 8, 28, "#5e3a1e", 2) + box(300, 172, 8, 28, "#5e3a1e", 2) +
    // さくら (esquerda): ombros, pescoço, cabelo comprido caindo nas costas, yukata rosa
    sh("M164 176q0-38 14-42q6-2 16-2h8q10 0 16 2q14 4 14 42z", "#f4b6c2") + box(186, 118, 16, 22, SK, 4) + line("M184 134q10 8 20 0", "#fff", 2.5) +
    sh("M170 100q0-26 24-26t24 26q2 24-4 44q-6 8-20 8t-20-8q-6-20-4-44z", "#3a2a2a") + line("M182 90q12-6 24 0", "#5a4040", 2) + el(208, 88, 3, 3, "#f2c14e") +
    // o alien (direita): ombros, pescoço verde, cabeça com antenas, yukata azul
    sh("M212 176q0-38 14-42q6-2 16-2h8q10 0 16 2q14 4 14 42z", "#3b4f8a") + box(232, 114, 16, 24, "#8ddc72", 4) + line("M230 134q10 8 20 0", "#f4efe2", 2.5) +
    el(240, 100, 19, 21, "#8ddc72") + line("M232 84L226 68M248 84L254 68", INK, 1.8) + el(225, 66, 3, 3, "#f2c14e") + el(255, 66, 3, 3, "#f2c14e") +
    // banco: encosto e assento na frente dos corpos
    box(124, 152, 186, 9, "#a97d52", 3) + box(124, 172, 186, 10, "#8a5a32", 3);
  const niwa = S("niwa11", "O jardim", "#0f1630", "#3d5a3a", "No jardim do onsen, o céu está cheio de estrelas. A さくら espera num banco.",
    "さくら|さくら|Sakura/と|と/星|ほし|estrelas/を|を/見たい。|みたい|querer ver", "Quero ver as estrelas com a Sakura.", ["miteta"], [
      D("sora11", "空|そら", "céu", 30, 6, 340, 96, [[60, 20], [110, 50], [160, 18], [220, 40], [280, 16], [330, 56], [90, 74], [250, 78], [190, 70], [350, 24]].map(p => `<path d="M${p[0]} ${p[1] - 5}l1.8 3.6l4 .6l-2.9 2.8l.7 4l-3.6-1.9l-3.6 1.9l.7-4l-2.9-2.8l4-.6z" fill="#fff4cf"/>`).join("") + line("M290 20l-40 18", "#fff", 2) + el(292, 19, 3, 3, "#fff") + el(60, 36, 12, 12, "#fff4cf"), { ly: 30 }),
      D("sakuraN11", "女の人|おんなのひと", "mulher (a Sakura)", 124, 62, 190, 140, pares, { ly: 60 }),
      D("iriguchi-n11", "入口|いりぐち", "entrada (volta para dentro)", 8, 88, 48, 108, box(10, 92, 44, 100, "#8a5a32", 4) + box(15, 97, 34, 90, "#e2cfa8", 2) + line("M32 97v90", "#8a5a32", 2) + box(6, 190, 52, 6, "#b9925a", 2), { go: "kyuukei11", ly: 20 })], [
      R("見る", "sora11", "", { say: "星|ほし|estrelas/が|が/たくさん|たくさん|muitas/あります。|あります|haver" }),
      R("話す", "sakuraN11", "", { not: ["miteta"], dn: "n1" }),
      R("話す", "sakuraN11", "", { need: ["miteta"], say: "また|また|de novo/来ましょう。|きましょう|vamos vir" })],
    ["空|そら|céu/を|を/見ます。|みます|ver", "女の人|おんなのひと|mulher/と|と/話します。|はなします|falar"]);
  niwa.bg = `<rect width="400" height="240" fill="#0f1630"/>` + `<g opacity=".18"><ellipse cx="200" cy="50" rx="190" ry="24" fill="#c9d4ff" transform="rotate(-12 200 50)"/></g>` + [[20, 30], [100, 14], [140, 60], [200, 12], [260, 70], [310, 40], [380, 20], [350, 80], [40, 84]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.4" fill="#fff"/>`).join("") +
    sh("M0 140L60 108L120 130L190 98L260 128L330 104L400 136V160H0Z", "#1a2748") + [[340, 112, 18], [372, 118, 14], [318, 120, 12]].map(p => sh(`M${p[0]} ${p[1] + 60}L${p[0] - p[2]} ${p[1] + 60}L${p[0]} ${p[1] - 20}L${p[0] + p[2]} ${p[1] + 60}Z`, "#16301f")).join("") +
    `<rect y="170" width="400" height="70" fill="#3d5a3a"/>` + line("M0 170H400", INK, 1.5) + line("M20 200h60M300 210h70M150 226h80", "#2f4a2e", 3) + `<rect y="196" width="400" height="44" fill="#59606e" opacity=".55"/>`;
  niwa.dlg = {
    n1: { say: "星|ほし|estrelas/が|が/たくさん|たくさん|muitas/見えますね。|みえますね|dá para ver, né", pt: "Dá para ver tantas estrelas, né?", ch: [
      C("はい。|はい|sim/とても|とても|muito/きれいです。|きれいです|lindas", "Sim, são lindíssimas.", { go: "n2" })] },
    n2: { say: "今日|きょう|hoje/は|は/一緒|いっしょ|juntos/に|に/来て|きて|vir/よかったです。|よかったです|foi bom", pt: "Foi bom ter vindo juntos hoje.", ch: [
      C("私も。|わたしも|eu também", "Eu também.", { go: "n3" })] },
    n3: { say: "また|また|de novo/来ましょう。|きましょう|vamos vir", pt: "Vamos vir de novo.", ch: [
      C("はい、|はい|sim/また|また|de novo/来ましょう。|きましょう|vamos vir", "Sim, vamos vir de novo.", { set: ["miteta"], say: "うれしいです。|うれしいです|estou feliz", spt: "Estou feliz." })] } };

  A.addMission({ id: "m11", title: "O onsen", level: "N5/N4", unlock: ["m10"], money: true, endGm: ["onsen"], first: "eki11", scenes: [eki, iriguchi, datsui, yu, kyuu, niwa],
    blurb: "Vá de trem a um onsen com o médico: compre o bilhete, pague a entrada, tire os sapatos, lave-se antes de entrar no banho e relaxe sob as estrelas (a terra pode tremer).",
    endMsg: "Um banho quente, uma yukata e um chá. Mas aquela sombra na montanha ainda está na sua cabeça." });
})(typeof AVENTURA !== "undefined" ? AVENTURA : require("./aventura.js"));

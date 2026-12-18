// Aventura do alien, Missão 10: "A izakaya" (N5/N4). O médico amigo convida o alien: entrar, sentar, ler o cardápio (cuidado com o leite),
// pedir numa conversa com escolhas, servir o chá (注ぐ), brindar, comer, conversar (e a さくら aparece no fim, se for amiga) e rachar a conta.
// Cenas: gai10 (rua), kauntaa10 (entrada e balcão), zashiki10 (mesa), kaikei10 (caixa).
(function (A) {
  const { O, R, S, K } = A.H;
  const INK = "#1d2742", SK = "#ffdcbc";
  const box = (x, y, w, h, c, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 4}" fill="${c}" ${K}/>`;
  const el = (x, y, rx, ry, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${K}/>`;
  const sh = (d, c) => `<path d="${d}" fill="${c}" ${K}/>`;
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round"/>`;
  const txt = (x, y, s, size, c) => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${c}" font-family="sans-serif">${s}</text>`;
  const D = (id, w, pt, x, y, wd, h, art, ex) => O(id, w, pt, x, y, wd, h, "#d9c4a0", `${w}|${pt}/です|です|é。`, Object.assign({ art }, ex || {}));
  const C = (t, pt, ex) => Object.assign({ t, pt }, ex);
  const person = (x, y, coat, hair, extra) => sh(`M${x - 24} ${y + 76}q0-56 24-56t24 56z`, coat) + el(x, y, 19, 21, SK) + sh(`M${x - 21} ${y + 2}q-2-28 21-27t21 27q-12-4-16-15q-9 13-26 15z`, hair) + el(x - 7, y + 3, 2, 3, INK) + el(x + 7, y + 3, 2, 3, INK) + line(`M${x - 5} ${y + 12}q5 4 10 0`, "#a0473a", 2) + el(x - 13, y + 9, 4, 2, "#f4a9a0") + el(x + 13, y + 9, 4, 2, "#f4a9a0") + (extra || "");

  const sak = A.mission("m6").scenes.reduce((a, s) => a.concat(s.objs), []).find(o => o.id === "sakura6");
  // A さくら da Missão 6 estava aflita (boca em "o", sobrancelhas inclinadas); aqui ela está contente: sobrancelhas suaves e sorriso.
  const sakuraFeliz = sak.art
    .replace(/<ellipse cx="196" cy="95" rx="1\.8" ry="2\.2"[^>]*\/>/, line("M192.5 93q3.5 3.5 7 0", "#8a3b3b", 1.6))
    .replace(/<path d="M186 81l6-2\.5M206 81l-6-2\.5"/, '<path d="M186 82q3.5-2.5 7 0M199 82q3.5-2.5 7 0"');

  // ---------- gai10: a rua, de noite
  const chochin = (x, y) => line(`M${x} ${y - 10}v10`, INK, 1.5) + el(x, y + 14, 12, 16, "#d6452f") + line(`M${x - 11} ${y + 8}q11 5 22 0M${x - 12} ${y + 15}q12 5 24 0M${x - 11} ${y + 22}q11 5 22 0`, "#9c2a1e", 1.2) + box(x - 6, y - 3, 12, 5, "#2f2428", 2) + box(x - 6, y + 29, 12, 4, "#2f2428", 2) + txt(x, y + 20, "酒", 11, "#fff4d8");
  const gai = S("gai10", "A rua da izakaya", "#1f2a52", "#45475a", "É noite. O médico mandou o endereço: uma izakaya com lanternas vermelhas.",
    "居酒屋|いざかや|izakaya/に|に/入りたい。|はいりたい|querer entrar", "Quero entrar na izakaya.", ["viu"], [
      D("kanban10", "看板|かんばん", "placa", 130, 50, 140, 34, box(130, 50, 140, 34, "#f0dba6", 6) + box(135, 55, 130, 24, "#f7ebc4", 4) + txt(200, 75, "居酒屋", 22, "#8a2a1e")),
      D("chochin10", "提灯|ちょうちん", "lanterna de papel", 92, 56, 30, 46, chochin(107, 60), { ly: 8 }),
      D("iriguchi10", "入口|いりぐち", "entrada", 160, 122, 80, 63, box(160, 100, 80, 85, "#a97d52") + line("M200 100v85M160 128h80M160 156h80M180 100v85M220 100v85", "#6e4a2c", 1.5) + el(190, 148, 3, 3, "#f2c14e") + el(210, 148, 3, 3, "#f2c14e"), { go: "kauntaa10", lock: "viu" }),
      D("noren10", "暖簾|のれん", "cortina da entrada", 156, 88, 88, 34, box(156, 88, 88, 30, "#243a78", 3) + line("M178 88v34M200 88v34M222 88v34", "#0d1a3c", 2) + el(200, 102, 8, 8, "#fff") + txt(200, 107, "酒", 10, "#243a78"))], [
      R("見る", "kanban10", "", { set: ["viu"], say: "居酒屋|いざかや|izakaya/です|です|é。" })],
    ["看板|かんばん|placa/を|を/見ます。|みます|ver", "入口|いりぐち|entrada/から|から|por/入ります。|はいります|entrar"]);
  gai.bg = `<rect width="400" height="240" fill="#1f2a52"/>` + [[30, 24], [70, 50], [350, 28], [380, 60], [250, 14], [320, 50], [110, 18]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.6" fill="#fff"/>`).join("") + el(52, 36, 14, 14, "#ffe9a8") +
    box(52, 90, 296, 100, "#8a6a4a") + line("M52 112h296M52 136h296M52 160h296", "#6e4a2c", 1) +
    sh("M36 62L58 34H342L364 62Z", "#3a2c2c") + box(52, 62, 296, 8, "#2f2428", 2) +
    box(70, 100, 66, 50, "#ffd98a") + line("M70 125h66M103 100v50", "#a97d52", 2) + box(264, 100, 66, 50, "#ffd98a") + line("M264 125h66M297 100v50", "#a97d52", 2) +
    `<g opacity=".18"><ellipse cx="103" cy="176" rx="46" ry="10" fill="#ffd98a"/><ellipse cx="297" cy="176" rx="46" ry="10" fill="#ffd98a"/></g>` +
    chochin(292, 56) + `<rect y="185" width="400" height="55" fill="#45475a"/>` + line("M0 185H400", INK, 1.5) + line("M20 215h50M120 222h50M250 215h50M350 224h40", "#5b5d70", 3);

  // ---------- kauntaa10: entrada e balcão
  const tenin = (x, y) => person(x, y, "#2d3a63", "#2a2a33", box(x - 21, y - 22, 42, 8, "#fff", 3)) + box(x - 14, y + 42, 28, 30, "#f4efe2", 4);
  const kauntaa = S("kauntaa10", "O balcão da izakaya", "#c9a46a", "#7a5a3c", "Um cheiro de yakitori. Atrás do balcão, uma atendente sorri.",
    "友達|ともだち|amigo/に|に/会いたい。|あいたい|querer encontrar", "Quero encontrar meu amigo.", ["seki"], [
      D("tenin10", "店員|てんいん", "atendente", 156, 40, 70, 92, tenin(190, 66), { ly: 14 }),
      D("kaunta10", "カウンター|かうんたー", "balcão", 106, 132, 190, 44, box(106, 132, 190, 14, "#d8b27a", 4) + box(112, 146, 178, 30, "#9a6f3e") + line("M140 146v30M200 146v30M260 146v30", "#7a5a2c", 1.5), { ly: 6 }),
      D("tv10", "テレビ|てれび", "televisão", 304, 26, 72, 58, box(304, 28, 72, 46, "#2a2f3a", 5) + box(310, 33, 60, 36, "#7fb8d8", 3) + sh("M318 62q8-16 16-6q4-16 14 0q8-6 10 6z", "#6a8a4a") + line("M334 74v6M346 74v6", "#59606e", 3), { ly: 4 }),
      D("modoru10", "出口|でぐち", "saída", 12, 70, 56, 108, box(14, 70, 52, 108, "#a97d52") + line("M40 70v108M14 108h52M14 144h52", "#6e4a2c", 1.5) + box(14, 66, 52, 18, "#243a78", 3) + line("M30 66v18M40 66v18M52 66v18", "#0d1a3c", 2), { go: "gai10" }),
      D("oku10", "席|せき", "mesa (a sala dos fundos)", 322, 112, 62, 78, box(326, 108, 56, 82, "#e8d4b8") + line("M354 108v82", "#b79c78", 2) + box(326, 100, 56, 14, "#b9633f", 3) + el(348, 150, 3, 3, "#f2c14e"), { go: "zashiki10", lock: "seki" })], [
      R("話す", "tenin10", "", { not: ["seki"], dn: "t1" }),
      R("話す", "tenin10", "", { say: "奥|おく|fundo/の|の/席|せき|mesa/へ|へ|para/どうぞ。|どうぞ|pode ir" })],
    ["店員|てんいん|atendente/と|と/話します。|はなします|falar", "奥|おく|fundo/の|の/席|せき|mesa/へ|へ|para/行きます。|いきます|ir"]);
  kauntaa.bg = `<rect width="400" height="240" fill="#c9a46a"/>` + line("M0 90H400M0 40H400", "#a98550", 1.5) + `<rect y="190" width="400" height="50" fill="#7a5a3c"/>` + line("M0 190H400", INK, 1.5) +
    box(86, 22, 100, 8, "#6e4a2c", 2) + [96, 116, 136, 156, 172].map((x, i) => box(x, 4, 12, 18, ["#3a6a4a", "#8a3a2a", "#c9a23a", "#3a6a4a", "#8a3a2a"][i], 3)).join("") +
    `<g opacity=".25"><circle cx="76" cy="40" r="22" fill="#ffe9a8"/><circle cx="270" cy="52" r="22" fill="#ffe9a8"/></g>` +
    line("M120 200h40M230 212h50M330 204h40", "#6a4a2c", 3);

  // ---------- zashiki10: a mesa
  const zab = (x, y) => el(x, y, 28, 9, "#b04a4a") + el(x, y - 3, 22, 6, "#c95a5a");
  const braco = d => `<path d="${d}" stroke="${INK}" stroke-width="10.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="${d}" stroke="#6a7fa8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  const medico = person(294, 76, "#6a7fa8", "#2f3650", line("M286 108q8 8 16 0", "#c5ccd8", 2) + line("M300 56q4-14 14-12", "#6fbf5a", 3) + el(316, 44, 3.5, 3.5, "#8ddb6f")) + braco("M272 108L268 132L283 146") + braco("M316 108L320 132L305 146") + box(288, 137, 14, 11, "#f4efe2", 3) + line("M302 140q5 1 0 6", "#f4efe2", 2) + el(283, 147, 4.5, 4, SK) + el(305, 147, 4.5, 4, SK);
  const bowl = (x, y, c) => `<path d="M${x - 14} ${y}q0 14 14 14t14-14z" fill="${c}" ${K}/>`;
  const zashiki = S("zashiki10", "A mesa dos fundos", "#4a3524", "#a6a06a", "O médico acena de uma mesa baixa. Há um cardápio na parede.",
    "乾杯|かんぱい|brinde/したい。|したい|querer fazer", "Quero fazer um brinde.", ["k2ok"], [
      D("menu10", "メニュー|めにゅー", "cardápio", 28, 24, 104, 70, box(28, 24, 104, 70, "#f4efe2", 4) + line("M40 42h50M40 56h60M40 70h44M40 84h56", INK, 2) + txt(112, 40, "¥", 14, "#d6452f") + txt(112, 70, "¥", 14, "#d6452f"), { ly: 4 }),
      D("tenin10b", "店員|てんいん", "atendente", 150, 26, 54, 90, tenin(176, 52), { ly: 18 }),
      D("seki10", "席|せき", "lugar na mesa", 40, 150, 58, 44, zab(66, 174), { ly: -2 }),
      D("isha10", "医者|いしゃ", "médico", 262, 52, 62, 100, medico, { ly: 36 }),
      D("sakura10", "女の人|おんなのひと", "mulher (a Sakura)", 330, 70, sak.wd, sak.h, `<g transform="translate(${330 - sak.x} ${70 - sak.y})">${sakuraFeliz}</g>`, { show: "sakura-kita" }),
      D("otooshi10", "お通し|おとおし", "aperitivo da casa", 96, 122, 40, 30, bowl(116, 130, "#f4efe2") + el(110, 130, 5, 3, "#7fc06b") + el(118, 128, 5, 3, "#5fa862") + el(124, 131, 4, 3, "#7fc06b"), { show: "chumon", ly: 57, lx: 8 }),
      D("yakan10", "急須|きゅうす", "bule de chá", 138, 112, 40, 38, el(158, 136, 15, 11, "#6a8a4a") + sh("M170 130l12-8l2 4l-10 10z", "#6a8a4a") + line("M144 130q-10 2-6 12", INK, 2) + box(150, 122, 16, 5, "#4f7038", 2), { show: "chumon", take: 1, ly: 17 }),
      D("yakitori10", "焼き鳥|やきとり", "espetinho de frango", 182, 120, 46, 32, box(182, 140, 46, 8, "#f4efe2", 3) + line("M186 134l38-10M186 140l38-10", "#c9a23a", 2) + [194, 204, 214, 224].map(x => el(x, 134, 5, 5, "#a8613a")).join("") + [200, 212].map(x => el(x, 128, 5, 4, "#7fc06b")).join(""), { show: "chumon", ly: 58 }),
      D("karaage10", "唐揚げ|からあげ", "frango frito", 232, 120, 40, 32, box(234, 138, 36, 10, "#f4efe2", 3) + [242, 254, 264].map(x => el(x, 132, 7, 6, "#d6903a")).join("") + el(252, 124, 6, 5, "#e0a24a"), { show: "chumon", ly: 12 }),
      D("purin10", "プリン|ぷりん", "pudim", 306, 146, 30, 28, `<g transform="translate(10 0)">` + el(307, 168, 14, 4, "#f4efe2") + sh("M298 166l3-14h12l3 14z", "#ffd978") + el(307, 152, 6.5, 3, "#8a4b22") + el(307, 149, 2, 2, "#d6452f") + `</g>`, { show: "gave", ly: 28, lx: 4 }),
      D("kaikeiguchi10", "会計|かいけい", "caixa", 6, 104, 34, 40, box(6, 100, 30, 70, "#e8d4b8") + box(6, 94, 30, 12, "#b9633f", 3) + el(28, 136, 2.5, 2.5, "#f2c14e"), { go: "kaikei10", lock: "k2ok", ly: 14, lx: 10 })], [
      R("座る", "seki10", "", { not: ["suwatta"], set: ["suwatta"], say: "席|せき|lugar/に|に/座りました|すわりました|sentar-se (座る)。" }),
      R("見る", "menu10", "", { need: ["suwatta"], set: ["yonda"], say: "焼き鳥|やきとり|espetinho/六百円|ろっぴゃくえん|600 ienes、/唐揚げ|からあげ|frango frito/五百円|ごひゃくえん|500 ienes、/グラタン|ぐらたん|gratinado (leva leite)/七百円|ななひゃくえん|700 ienes、/ビール|びーる|cerveja/五百円|ごひゃくえん|500 ienes、/お茶|おちゃ|chá/二百円|にひゃくえん|200 ienes。" }),
      R("話す", "tenin10b", "", { need: ["suwatta", "yonda"], not: ["chumon"], dn: "o1" }),
      R("話す", "tenin10b", "", { need: ["chumon"], say: "ごゆっくり。|ごゆっくり|fique à vontade" }),
      R("話す", "tenin10b", "", { need: ["suwatta"], say: "メニュー|めにゅー|cardápio/を|を/どうぞ。|どうぞ|pode ver" }),
      R("話す", "tenin10b", "", { say: "どうぞ|どうぞ|por favor/座って|すわって|sentar/ください。|ください|por favor" }),
      R("食べる", "yakitori10", "", { set: ["ate1"], say: "おいしい！|おいしい|gostoso/焼き鳥|やきとり|espetinho/です。|です|é" }),
      R("食べる", "karaage10", "", { set: ["ate2"], say: "おいしい！|おいしい|gostoso/唐揚げ|からあげ|frango frito/です。|です|é" }),
      R("食べる", "otooshi10", "", { say: "枝豆|えだまめ|edamame/です。|です|é/おいしい！|おいしい|gostoso" }),
      R("注ぐ", "isha10", "yakan10", { set: ["tsuida"], say: "お茶|おちゃ|chá/を|を/注ぎました。|そそぎました|servir (注ぐ)" }),
      R("注ぐ", "sakura10", "yakan10", { say: "ありがとう|ありがとう|obrigada/ございます。|ございます|educado" }),
      R("あげる", "sakura10", "purin8", { not: ["gave"], use: 1, dn: "g1" }),
      R("あげる", "isha10", "purin8", { not: ["g:sakura-chikai"], use: 1, say: "プリン！|ぷりん|pudim/いいですね。|いいですね|que bom" }),
      R("話す", "isha10", "", { need: ["ate1", "ate2", "kanpai"], not: ["k2ok"], dn: "k2" }),
      R("話す", "isha10", "", { need: ["tsuida"], not: ["kanpai"], dn: "k1" }),
      R("話す", "isha10", "", { need: ["chumon"], not: ["tsuida"], say: "お茶|おちゃ|chá/を|を/注ぎましょう。|つぎましょう|vamos servir" }),
      R("話す", "isha10", "", { not: ["chumon"], say: "注文|ちゅうもん|pedido/を|を/しましょう。|しましょう|vamos fazer" }),
      R("話す", "isha10", "", { say: "おいしいですね。|おいしいですね|gostoso, né" }),
      R("話す", "sakura10", "", { need: ["g:purin-ageta"], not: ["gave", "sfalou"], dn: "s1b" }),
      R("話す", "sakura10", "", { not: ["sfalou"], dn: "s1" }),
      R("話す", "sakura10", "", { say: "楽しい|たのしい|divertido/ですね。|ですね|né" })],
    ["席|せき|lugar/に|に/座ります。|すわります|sentar", "メニュー|めにゅー|cardápio/を|を/見て|みて|olhar/店員|てんいん|atendente/に|に/話します。|はなします|falar", "お茶|おちゃ|chá/を|を/注いで|ついで|servir/乾杯|かんぱい|brinde/します。|します|fazer"]);
  zashiki.bg = `<rect width="400" height="240" fill="#4a3524"/>` + line("M0 110H400", "#3a281a", 2) + `<rect y="110" width="400" height="130" fill="#a6a06a"/>` + line("M0 150H400M0 190H400M80 110v130M200 110v130M320 110v130", "#8a8450", 1.5) +
    `<g opacity=".2"><circle cx="210" cy="30" r="28" fill="#ffe9a8"/></g>` + box(84, 148, 236, 26, "#8a5a32", 5) + box(84, 172, 236, 6, "#5e3a1e", 2) + line("M100 178v20M304 178v20", "#5e3a1e", 5) + zab(300, 196) + zab(200, 204);

  // ---------- kaikei10: o caixa
  const kaikei = S("kaikei10", "O caixa", "#c9a46a", "#7a5a3c", "A atendente espera junto ao caixa.",
    "会計|かいけい|conta/を|を/したい。|したい|querer fazer", "Quero pagar a conta.", ["pagou"], [
      D("tenin10c", "店員|てんいん", "atendente", 150, 38, 70, 112, tenin(184, 64), { ly: 40 }),
      D("reji10", "レジ|れじ", "caixa registradora", 236, 118, 60, 50, box(236, 134, 58, 34, "#59606e", 4) + box(244, 118, 40, 20, "#bfe6f7", 3) + txt(264, 134, "¥", 12, INK) + line("M244 150h40M244 158h40", "#9aa4b5", 2), { ly: 6 }),
      D("modoru10b", "席|せき", "mesa", 12, 70, 56, 108, box(14, 70, 52, 108, "#e8d4b8") + line("M40 70v108", "#b79c78", 2) + box(14, 62, 52, 14, "#b9633f", 3), { go: "zashiki10" })], [
      R("話す", "tenin10c", "", { need: ["sakura-kita"], not: ["pagou"], dn: "p3" }),
      R("話す", "tenin10c", "", { not: ["pagou"], dn: "p2" })],
    ["店員|てんいん|atendente/と|と/話します。|はなします|falar", "お金|おかね|dinheiro/を|を/払います。|はらいます|pagar"]);
  kaikei.bg = `<rect width="400" height="240" fill="#c9a46a"/>` + line("M0 90H400", "#a98550", 1.5) + `<rect y="190" width="400" height="50" fill="#7a5a3c"/>` + line("M0 190H400", INK, 1.5) + box(110, 140, 190, 18, "#d8b27a", 4) + box(116, 158, 178, 32, "#9a6f3e") + box(280, 36, 80, 46, "#f4efe2") + line("M292 50h50M292 62h36", INK, 2) + box(110, 22, 100, 8, "#6e4a2c", 2);

  // ---------- conversas
  const fim = { set: ["pagou"], gset: ["izakaya"], end: true, say: "ごちそうさまでした。|ごちそうさまでした|obrigado pela refeição", spt: "Obrigado pela refeição." };
  const conta = (n, k, r, m) => ({ say: `お会計|おかいけい|conta/は|は/${k}|${r}|${m}/です。|です|é/割り勘|わりかん|rachar a conta/ですね。|ですね|né/一人|ひとり|cada um/千円|せんえん|1000 ienes/です。|です|é`, pt: `A conta é de ${m}. Rachando, cada um paga 1000 ienes.`, ch: [
    C("はい、|はい|sim/払います。|はらいます|pagar", "Sim, vou pagar.", Object.assign({ ymin: 1000, pay: 1000 }, fim)),
    C("お金|おかね|dinheiro/が|が/足りません。|たりません|faltar", "Está faltando dinheiro.", { ymax: 999, go: n })] });
  const sobra = { say: "先生|せんせい|doutor/が|が/来ました。|きました|chegar/「今日|きょう|hoje/は|は/私|わたし|eu/が|が/払います。」|はらいます|pagar", pt: "O médico chega: \"Hoje eu pago.\"", ch: [
    C("ありがとうございます。|ありがとうございます|muito obrigado", "Muito obrigado.", fim)] };

  const t1 = { say: "いらっしゃいませ。|いらっしゃいませ|bem-vindo/何名様|なんめいさま|quantas pessoas/ですか。|ですか|é?", pt: "Bem-vindo! Quantas pessoas?", ch: [
    C("二人|ふたり|duas pessoas/です。|です|é/友達|ともだち|amigo/が|が/待って|まって|esperar/います。|います|estar", "Somos dois. Meu amigo está esperando.", { set: ["seki"], say: "奥|おく|fundo/の|の/席|せき|mesa/です|です|é/よ。|よ|viu", spt: "É a mesa dos fundos." }),
    C("一人|ひとり|uma pessoa/です。|です|é", "Uma pessoa.", { go: "t1b" })] };
  const t1b = { say: "お連れ様|おつれさま|acompanhante/が|が/奥|おく|fundo/に|に/います。|います|estar", pt: "Seu acompanhante está nos fundos.", ch: [
    C("あ、|あ|ah/友達|ともだち|amigo/です。|です|é", "Ah, é o meu amigo.", { set: ["seki"], say: "どうぞ。|どうぞ|pode ir", spt: "Pode ir." })] };
  kauntaa.dlg = { t1, t1b };

  const o1 = { say: "ご注文|ごちゅうもん|pedido/は|は/何|なに|o quê/に|に/しますか。|しますか|vai fazer?", pt: "O que vão pedir?", ch: [
    C("焼き鳥|やきとり|espetinho/と|と/唐揚げ|からあげ|frango frito/を|を/お願いします。|おねがいします|por favor", "Um espetinho e frango frito, por favor.", { go: "o2" }),
    C("グラタン|ぐらたん|gratinado/を|を/お願いします。|おねがいします|por favor", "Um gratinado, por favor.", { go: "o1g" })] };
  const o1g = { say: "グラタン|ぐらたん|gratinado/には|には|nesse/牛乳|ぎゅうにゅう|leite/が|が/入っています。|はいっています|levar/大丈夫|だいじょうぶ|tudo bem/ですか。|ですか|é?", pt: "O gratinado leva leite. Tudo bem?", ch: [
    C("いいえ、|いいえ|não/アレルギー|あれるぎー|alergia/です。|です|é", "Não, tenho alergia.", { go: "o1" })] };
  const o2 = { say: "お飲み物|おのみもの|bebida/は|は/どうしますか。|どうしますか|vai querer?", pt: "E para beber?", ch: [
    C("ビール|びーる|cerveja/を|を/お願いします。|おねがいします|por favor", "Uma cerveja, por favor.", { go: "o2b" }),
    C("お茶|おちゃ|chá/を|を/お願いします。|おねがいします|por favor", "Chá, por favor.", { set: ["chumon"], say: "はい、|はい|sim/少々|しょうしょう|um instante/お待ち|おまち|esperar/ください。|ください|por favor", spt: "Sim, um instante, por favor." })] };
  const o2b = { say: "（地球|ちきゅう|Terra/の|の/物|もの|coisa/は|は/少し|すこし|um pouco/怖い…。|こわい|assustador）", pt: "(Depois de passar mal, as coisas da Terra me dão um pouco de medo...)", ch: [
    C("やっぱり、|やっぱり|pensando bem/お茶|おちゃ|chá/を|を/お願いします。|おねがいします|por favor", "Pensando bem, chá, por favor.", { set: ["chumon"], say: "はい、|はい|sim/少々|しょうしょう|um instante/お待ち|おまち|esperar/ください。|ください|por favor", spt: "Sim, um instante, por favor." })] };
  const k1 = { say: "では、|では|então/乾杯|かんぱい|brinde/しましょう。|しましょう|vamos fazer/…あれ、|あれ|ué/お茶|おちゃ|chá/ですか。|ですか|é?", pt: "Então vamos brindar. Ué, chá?", ch: [
    C("地球|ちきゅう|Terra/の|の/物|もの|coisa/は|は/まだ|まだ|ainda/少し|すこし|um pouco/怖い|こわい|assustador/です。|です|é", "As coisas da Terra ainda me dão um pouco de medo.", { go: "k1b" }),
    C("お酒|おさけ|álcool/は|は/ちょっと…|ちょっと|um pouco", "Álcool... melhor não.", { go: "k1b" })] };
  const k1b = { say: "ははは、|ははは|haha/分かります。|わかります|entendo/では、|では|então/お茶|おちゃ|chá/で|で/乾杯！|かんぱい|brinde", pt: "Haha, entendo. Então, um brinde com chá!", ch: [
    C("乾杯！|かんぱい|saúde", "Saúde!", { set: ["kanpai"], say: "カチン！|かちん|tim-tim", spt: "Tim-tim!" })] };
  const k2 = { say: "ここ|ここ|aqui/の|の/焼き鳥|やきとり|espetinho/は|は/おいしいでしょう？|おいしいでしょう|gostoso, né?", pt: "O espetinho daqui é gostoso, né?", ch: [
    C("はい、|はい|sim/とても|とても|muito/おいしいです。|おいしいです|gostoso", "Sim, muito gostoso.", { go: "k2b" })] };
  const k2b = { say: "ところで、|ところで|a propósito/ニュース|にゅーす|notícia/を|を/見ましたか。|みましたか|viu?/怪獣|かいじゅう|monstro/の|の/うわさ|うわさ|boato/です。|です|é", pt: "A propósito, viu o noticiário? Há um boato de monstro.", ch: [
    C("怪獣？|かいじゅう|monstro/本当|ほんとう|verdade/ですか。|ですか|é?", "Um monstro? É verdade?", { go: "k2c" })] };
  const k2c = { say: "分かりません。|わかりません|não sei/でも、|でも|mas/温泉|おんせん|onsen/で|で/休みましょう。|やすみましょう|vamos descansar/体|からだ|corpo/に|に/いいですよ。|いいですよ|faz bem", pt: "Não sei. Mas vamos descansar num onsen. Faz bem ao corpo.", ch: [
    C("はい、|はい|sim/行きましょう。|いきましょう|vamos", "Sim, vamos.", { set: ["k2ok"], say: "いいですね。|いいですね|que bom", spt: "Que bom." }),
    C("さくらさんも|さくらさんも|a Sakura também/呼びましょうか。|よびましょうか|vamos chamar?", "Vamos chamar a Sakura também?", { need: ["g:sakura-chikai"], set: ["sakura-kita", "k2ok"], say: "あ、|あ|ah/さくらさん！|さくらさん|Sakura/ちょうど|ちょうど|bem na hora/来ました|きました|chegar/よ。|よ|viu", spt: "Ah, a Sakura! Chegou bem na hora." })] };
  zashiki.dlg = { o1, o1g, o2, o2b, k1, k1b, k2, k2b, k2c,
    g1: { say: "えっ、|えっ|hã/私|わたし|eu/に？|に|para/いいんですか。|いいんですか|posso?", pt: "Hã? Para mim? Posso mesmo?", ch: [
      C("お礼|おれい|agradecimento/です。|です|é", "É um agradecimento.", { set: ["gave"], gset: ["purin-ageta"], say: "ありがとう！|ありがとう|obrigada/いただきます。|いただきます|vou comer", spt: "Obrigada! Vou comer." }),
      C("どうぞ。|どうぞ|pode pegar", "Pode pegar.", { set: ["gave"], gset: ["purin-ageta"], say: "ありがとう！|ありがとう|obrigada/いただきます。|いただきます|vou comer", spt: "Obrigada! Vou comer." })] },
    s1b: { say: "こんばんは。|こんばんは|boa noite/先生|せんせい|doutor/に|に/呼ばれました。|よばれました|ser chamada/この前|このまえ|outro dia/の|の/プリン、|ぷりん|pudim/おいしかったです。|おいしかったです|estava gostoso", pt: "Boa noite. O doutor me chamou. O pudim de outro dia estava gostoso!", ch: [
      C("よかった！|よかった|que bom", "Que bom!", { go: "s2" })] },
    s1: { say: "こんばんは。|こんばんは|boa noite/先生|せんせい|doutor/に|に/呼ばれました。|よばれました|ser chamada/お邪魔|おじゃま|incômodo/ですか。|ですか|é?", pt: "Boa noite. O doutor me chamou. Estou incomodando?", ch: [
      C("いいえ、|いいえ|não/どうぞ。|どうぞ|fique à vontade", "Não, fique à vontade.", { go: "s2" })] },
    s2: { say: "体|からだ|corpo/は|は/もう|もう|já/大丈夫|だいじょうぶ|tudo bem/ですか。|ですか|é?", pt: "Seu corpo já está bem?", ch: [
      C("はい、|はい|sim/大丈夫|だいじょうぶ|tudo bem/です。|です|é/お茶|おちゃ|chá/だけ|だけ|só/飲んで|のんで|beber/います。|います|estar", "Sim, estou bem. Só estou bebendo chá.", { go: "s3" }),
      C("まだ|まだ|ainda/少し|すこし|um pouco/怖い|こわい|assustador/です。|です|é", "Ainda estou com um pouco de medo.", { go: "s3" })] },
    s3: { say: "よかった。|よかった|que bom/今度、|こんど|da próxima vez/みんなで|みんなで|todos juntos/温泉|おんせん|onsen/に|に/行きませんか。|いきませんか|vamos?", pt: "Que bom. Da próxima vez, vamos todos juntos a um onsen?", ch: [
      C("はい、|はい|sim/行きましょう！|いきましょう|vamos", "Sim, vamos!", { set: ["sfalou"], gset: ["sakura-izakaya"], say: "楽しみ|たのしみ|ansiosa/です！|です|é", spt: "Estou ansiosa!" }),
      C("考えて|かんがえて|pensar/おきます。|おきます|deixar feito", "Vou pensar.", { set: ["sfalou"], say: "はい、|はい|sim/待って|まって|esperar/います。|います|estar", spt: "Tudo bem, espero." })] } };
  kaikei.dlg = { p2: conta("p2b", "二千円", "にせんえん", "2000 ienes"), p2b: sobra, p3: conta("p3b", "三千円", "さんぜんえん", "3000 ienes"), p3b: sobra };

  A.addMission({ id: "m10", title: "A izakaya", level: "N5/N4", unlock: ["m9"], money: true, carry: [{ it: "purin8", need: ["purin"], not: ["purin-ageta"] }], endGm: ["izakaya"], first: "gai10", scenes: [gai, kauntaa, zashiki, kaikei],
    blurb: "Jante com o médico: sente-se, leia o cardápio (cuidado com o leite), peça, sirva o chá, brinde e rache a conta.",
    endMsg: "Uma noite de amigos: chá, espetinhos e a conta rachada." });
})(typeof AVENTURA !== "undefined" ? AVENTURA : require("./aventura.js"));

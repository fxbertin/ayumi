// Aventura do alien, Missão 9: "O hospital" (N5/N4). Ficha, febre, apontar a dor e o médico que também é alien.
(function (A) {
  const { O, R, S, K } = A.H;
  const box = (x, y, w, h, c, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 4}" fill="${c}" ${K}/>`;
  const el = (x, y, rx, ry, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${K}/>`;
  const sh = (d, c) => `<path d="${d}" fill="${c}" ${K}/>`;
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round"/>`;
  const cross = (x, y) => sh(`M${x - 4} ${y - 12}h8v8h8v8h-8v8h-8v-8h-8v-8h8z`, "#d6452f");
  const room = (wall, floor) => `<rect width="400" height="240" fill="${wall}"/><rect y="165" width="400" height="75" fill="${floor}"/>` + line("M0 165H400", "#1d2742", 1.5) + line("M0 150H400", "#7fb8a8", 5) + line("M40 240L90 165M200 240V165M360 240L310 165", "#0000001a", 2);
  const win = (x, y) => box(x, y, 66, 52, "#bfe6f7") + el(x + 20, y + 18, 11, 6, "#fff") + line(`M${x + 33} ${y}v52M${x} ${y + 26}h66`, "#fff", 4);
  const plant = x => box(x, 170, 26, 24, "#c0704a") + el(x + 13, 158, 9, 18, "#5fa862") + el(x + 3, 164, 8, 12, "#74bd72") + el(x + 23, 164, 8, 12, "#4e9155");
  // pessoa de jaleco/uniforme: cabeça em (x,y)
  const person = (x, y, coat, hair, extra) => sh(`M${x - 24} ${y + 76}q0-56 24-56t24 56z`, coat) + el(x, y, 19, 21, "#ffdcbc") + sh(`M${x - 21} ${y + 2}q-2-28 21-27t21 27q-12-4-16-15q-9 13-26 15z`, hair) + el(x - 7, y + 3, 2, 3, "#1d2742") + el(x + 7, y + 3, 2, 3, "#1d2742") + line(`M${x - 5} ${y + 12}q5 4 10 0`, "#a0473a", 2) + el(x - 13, y + 9, 4, 2, "#f4a9a0") + el(x + 13, y + 9, 4, 2, "#f4a9a0") + (extra || "");
  const D = (id, w, pt, x, y, wd, h, art, ex) => O(id, w, pt, x, y, wd, h, "#d9c4a0", `${w}|${pt}/です|です|é。`, Object.assign({ art }, ex || {}));
  const door = (id, w, pt, x, go, ex) => D(id, w, pt, x, 58, 50, 107, box(x, 58, 50, 107, "#8fc4d8") + box(x + 7, 68, 36, 44, "#d9f1fa") + line(`M${x + 25} 68v94`, "#fff") + el(x + 41, 122, 3, 3, "#f2c14e"), Object.assign({ go }, ex || {}));

  const sak = A.mission("m6").scenes.reduce((a, s) => a.concat(s.objs), []).find(o => o.id === "sakura6");
  const soto = S("soto9", "Na frente do hospital", "#bfe3f5", "#b9b4a8", "O alien acordou com febre e a barriga ainda dói.",
    "病院|びょういん|hospital/に|に/入りたい。|はいりたい|querer entrar", "Quero entrar no hospital.", ["viu"], [
      D("kanban9", "病院|びょういん", "hospital", 148, 24, 104, 34, box(148, 26, 104, 30, "#fff") + cross(166, 41) + line("M184 36h56M184 47h40", "#1d2742"), { ly: 0 }),
      D("sakura9", "女の人|おんなのひと", "mulher (a Sakura)", 30, 112, sak.wd, sak.h, `<g transform="translate(${30 - sak.x} ${112 - sak.y})">${sak.art}</g>`, { show: "g:sakura-chikai" }),
      door("iriguchi9", "入口|いりぐち", "entrada", 175, "uke9", { lock: "viu" })], [
      R("見る", "kanban9", "", { set: ["viu"], say: "病院|びょういん|hospital/です|です|é。" }),
      R("見る", "sakura9", "", { say: "大丈夫|だいじょうぶ|tudo bem/です|です|é/よ。|よ|viu" })],
    ["看板|かんばん|placa/を|を/見ます。|みます|ver", "入口|いりぐち|entrada/から|から|por/入ります。|はいります|entrar"]);
  soto.bg = `<rect width="400" height="240" fill="#bfe3f5"/>` + el(56, 36, 30, 11, "#fff") + el(346, 52, 34, 12, "#fff") + box(84, 14, 232, 151, "#f4efe2") + [100, 262].map(x => win(x - 8, 70)).join("") + box(166, 50, 68, 10, "#7fb8a8") + `<rect y="165" width="400" height="75" fill="#b9b4a8"/>` + plant(100) + plant(276) + el(36, 130, 26, 34, "#6fb574") + box(31, 150, 10, 36, "#8b5e3c");

  const uke = S("uke9", "A recepção", "#eaf4ee", "#cfc3a8", "Uma recepcionista sorri atrás do balcão.",
    "受付|うけつけ|recepção/を|を/したい。|したい|querer fazer", "Quero fazer a ficha.", ["ficha"], [
      D("uketsuke9", "受付|うけつけ", "recepção", 146, 62, 108, 112, person(200, 90, "#f7a9b8", "#4a3428", box(188, 62, 24, 10, "#fff")) + box(140, 138, 120, 44, "#c99a68") + box(134, 130, 132, 12, "#e8d2ac"), { ly: 56 }),
      door("modoru9", "出口|でぐち", "saída", 16, "soto9"),
      door("tomachi9", "待合室|まちあいしつ", "sala de espera", 334, "machi9", { lock: "ficha" })], [
      R("話す", "uketsuke9", "", { not: ["ficha"], dn: "u1" }),
      R("話す", "uketsuke9", "", { say: "待合室|まちあいしつ|sala de espera/で|で/お待ちください。|おまちください|aguarde" })],
    ["受付|うけつけ|recepção/の|の/人|ひと|pessoa/と|と/話します。|はなします|falar", "待合室|まちあいしつ|sala de espera/へ|へ|para/行きます。|いきます|ir"]);
  uke.bg = room("#eaf4ee", "#cfc3a8") + win(82, 40) + win(256, 40) + cross(200, 30);
  const esq = { t: "すみません、|すみません|desculpe/忘れました。|わすれました|esquecer", pt: "Desculpe, esqueci.", go: "u2" };
  uke.dlg = { u1: { say: "保険証|ほけんしょう|carteirinha do seguro/を|を/お願いします。|おねがいします|por favor", pt: "A carteirinha do seguro, por favor.", ch: [esq] },
    u2: { say: "では、|では|então/次|つぎ|próxima vez/に|に/持ってきて|もってきて|trazer ください。|ください|por favor", pt: "Então traga na próxima vez.", ch: [
      { t: "はい、|はい|sim/分かりました。|わかりました|entendi", pt: "Sim, entendi.", set: ["ficha"], end: false, say: "どうぞ。|どうぞ|pode ir", spt: "Pode aguardar na sala." }] } };

  const TERMO = box(236, 172, 8, 28, "#fff") + el(240, 201, 7, 7, "#d6452f") + line("M240 198v-16", "#d6452f", 2);
  const banco = x => box(x, 138, 62, 26, "#5b9bd5", 8) + box(x, 166, 62, 14, "#4a86bd") + line(`M${x + 8} 180v18M${x + 54} 180v18`, "#59606e", 5);
  const machi = S("machi9", "A sala de espera", "#eef0e4", "#c9bda2", "Há um termômetro na mesinha.",
    "熱|ねつ|febre/を|を/測りたい。|はかりたい|querer medir", "Quero medir a febre.", ["medido"], [
      D("taion9", "体温計|たいおんけい", "termômetro", 224, 168, 34, 40, TERMO, { take: 1, ly: 26 }),
      D("tokei9", "時計|とけい", "relógio", 178, 26, 44, 44, el(200, 48, 20, 20, "#fff") + line("M200 36v12l9 6", "#1d2742")),
      door("modoruuke9", "受付|うけつけ", "recepção", 16, "uke9"),
      door("toshin9", "診察室|しんさつしつ", "consultório", 334, "shin9", { lock: "medido" })], [
      R("測る", "", "taion9", { set: ["medido"], use: 1, say: "三十八度|さんじゅうはちど|38 graus/です。|です|é/熱|ねつ|febre/が|が/あります。|あります|haver" })],
    ["体温計|たいおんけい|termômetro/を|を/取ります。|とります|pegar", "熱|ねつ|febre/を|を/測ります。|はかります|medir"]);
  machi.bg = room("#eef0e4", "#c9bda2") + banco(80) + banco(146) + plant(290) + box(214, 196, 56, 10, "#c99a68") + line("M222 206v18M262 206v18", "#8b5e3c", 5) + win(96, 46) + win(248, 46);

  // cartaz do corpo (no estilo do Karada Meguri)
  const SK = "#ffdcbc";
  const Z = (id, w, pt, y, h, ly, lx) => D(id, w, pt, 78, y, 60, h, `<rect x="78" y="${y}" width="60" height="${h}" fill="transparent"/>`, { lx: lx || 66, ly });
  // silhueta neutra: sem rosto nem roupa
  const CORPO = sh("M62 55C50 50 51 27 68 27S86 50 74 55V63Q90 65 93 76L101 116Q103 123 97 124Q93 124 91 119L83 90L82 122L85 148Q85 152 79 152H73L69 126H67L63 152H57Q51 152 51 148L54 122L53 90L45 119Q43 124 39 124Q33 123 35 116L43 76Q46 65 62 63Z", "#b9c6d8");
  const perna = x => box(x, 152, 13, 34, "#4a5578") + el(x + 6, 188, 11, 5, "#2f3650");
  const med = perna(270) + perna(289) + person(286, 82, "#fff", "#2f3650", line("M276 108q10 22 20 0", "#59606e") + el(296, 126, 5, 5, "#9aa4b5") + line("M292 58q4-16 14-14", "#6fbf5a", 4) + el(308, 44, 4, 4, "#8ddb6f") + line("M286 118v38M270 120l-6 28M302 120l6 28", "#c5ccd8", 2) + el(264, 150, 4, 5, SK) + el(308, 150, 4, 5, SK));
  const shin = S("shin9", "O consultório", "#e6f1f7", "#bfb29a", "O médico olha para o alien com atenção. Há um cartaz do corpo na parede.",
    "医者|いしゃ|médico/に|に/話したい。|はなしたい|querer falar", "Quero falar com o médico.", ["fim9"], [
      Z("atama9", "頭|あたま", "cabeça", 26, 30, -4),
      Z("nodo9", "喉|のど", "garganta", 56, 16, 2, -66),
      Z("mune9", "胸|むね", "peito", 72, 32, 6),
      Z("hara9", "お腹|おなか", "barriga", 104, 28, 8, -66),
      D("isha9", "医者|いしゃ", "médico", 260, 44, 56, 148, med, { ly: 40 }),
      door("modorumachi9", "待合室|まちあいしつ", "sala de espera", 338, "machi9")], [
      R("指す", "hara9", "", { set: ["apontou"], say: "ここ|ここ|aqui/が|が/痛い|いたい|doer です。|です|é/…お腹|おなか|barriga ですね。|ですね|né" }),
      R("指す", "atama9", "", { say: "頭|あたま|cabeça ですか？|ですか|é?" }),
      R("指す", "mune9", "", { say: "胸|むね|peito ですか？|ですか|é?" }),
      R("指す", "nodo9", "", { say: "喉|のど|garganta ですか？|ですか|é?" }),
      R("話す", "isha9", "", { need: ["apontou"], dn: "d1" }),
      R("話す", "isha9", "", { say: "どこ|どこ|onde/が|が/痛い|いたい|doer ですか。|ですか|é?" })],
    ["絵|え|desenho/の|の/お腹|おなか|barriga/を|を/指します。|さします|apontar", "医者|いしゃ|médico/と|と/話します。|はなします|falar"]);
  shin.bg = room("#e6f1f7", "#bfb29a") + box(72, 20, 72, 138, "#fff") + `<g transform="translate(40 0)">${CORPO}</g>` + win(150, 36) + box(128, 172, 92, 14, "#fff", 7) + line("M138 186v30M210 186v30", "#59606e", 5) + cross(358, 34);
  const C = (t, pt, ex) => Object.assign({ t, pt }, ex);
  const fim = { set: ["fim9"], gset: ["byouin", "isha-tomo"], end: true, say: "お大事に。|おだいじに|melhoras", spt: "Melhoras, conterrâneo." };
  shin.dlg = {
    d1: { say: "どうしましたか。|どうしましたか|o que houve?", pt: "O que houve?", ch: [
      C("お腹|おなか|barriga/が|が/痛い|いたい|doer です。|です|é", "Minha barriga dói.", { go: "d2" }),
      C("元気|げんき|bem disposto/です。|です|é", "Estou ótimo.", { go: "d1" })] },
    d2: { say: "他|ほか|outro/に|に/は？|は|e?", pt: "Mais alguma coisa?", ch: [
      C("くしゃみ|くしゃみ|espirro/と|と/吐き気|はきけ|enjoo/が|が/あります。|あります|haver", "Espirros e enjoo.", { go: "d3" })] },
    d3: { say: "昨日、|きのう|ontem/何|なに|o que/を|を/食べましたか。|たべましたか|comeu?", pt: "O que você comeu ontem?", ch: [
      C("卵|たまご|ovo/と|と/牛乳|ぎゅうにゅう|leite/の|の/オムレツ|おむれつ|omelete/です。|です|é", "Uma omelete de ovo e leite.", { go: "d4" })] },
    d4: { say: "牛乳|ぎゅうにゅう|leite/の|の/アレルギー|あれるぎー|alergia/です。|です|é/実は、|じつは|na verdade/私|わたし|eu/も|も|também/宇宙人|うちゅうじん|alien/です。|です|é", pt: "É alergia a leite. Na verdade, eu também sou um alien.", ch: [
      C("えっ、|えっ|hã?/本当？|ほんとう|sério?", "Hã, sério?", { go: "d5" })] },
    d5: { say: "どうやって|どうやって|como/ここ|ここ|aqui/に|に/来ましたか。|きましたか|veio?", pt: "Como você chegou aqui?", ch: [
      C("宇宙船|うちゅうせん|nave/が|が/落ちました。|おちました|cair", "Minha nave caiu.", { go: "d6" })] },
    d6: { say: "私|わたし|eu/も|も|também/同じ|おなじ|igual です。|です|é/十年前|じゅうねんまえ|há dez anos/に|に/来ました。|きました|vir", pt: "Comigo foi igual. Cheguei há dez anos.", ch: [
      C("帰りたい|かえりたい|querer voltar ですか。|ですか|é?", "Você quer voltar?", { go: "d7" }),
      C("地球|ちきゅう|Terra/は|は/どう|どう|como ですか。|ですか|é?", "O que acha da Terra?", { go: "d7" })] },
    d7: { say: "前|まえ|antes/は|は/帰りたかった。|かえりたかった|queria voltar/今|いま|agora/は|は/ここ|ここ|aqui/が|が/好き|すき|gostar です。|です|é/友達|ともだち|amigo/に|に/なりましょう。|なりましょう|vamos virar", pt: "Antes eu queria voltar. Hoje gosto daqui. Vamos ser amigos?", ch: [
      C("はい、|はい|sim/友達|ともだち|amigo/です！|です|é", "Sim, somos amigos!", { go: "d8" })] },
    d8: { say: "薬|くすり|remédio/を|を/どうぞ。|どうぞ|tome/五百円|ごひゃくえん|500 ienes/です。|です|é", pt: "Aqui o remédio. São 500 ienes.", ch: [
      C("はい、|はい|sim/払います。|はらいます|pagar", "Sim, vou pagar.", Object.assign({ ymin: 500, pay: 500 }, fim)),
      C("次、|つぎ|próxima vez/払います。|はらいます|pagar", "Pago na próxima.", Object.assign({}, fim, { spt: "Entre conterrâneos, é de graça. Melhoras." }))] } };

  A.addMission({ id: "m9", title: "O hospital", level: "N5/N4", blurb: "Descubra por que a comida não caiu bem.", endMsg: "Era alergia a leite. E o médico também veio de longe.", unlock: ["m8"], money: true, endGm: ["byouin", "isha-tomo"], first: "soto9", scenes: [soto, uke, machi, shin] });
})(typeof AVENTURA !== "undefined" ? AVENTURA : require("./aventura.js"));

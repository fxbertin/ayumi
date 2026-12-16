// Aventura do alien, Missão 5: "Arrumar a casa" (N5/N4). Registra-se em AVENTURA (data/aventura.js).
// Goteira, cadeira e janela: achar as ferramentas e consertar (直す, 貼る, 切る, 打つ). Sem dinheiro. Marca global ao terminar: naoshita.
(function (A) {
  const { O, R, S, K } = A.H;
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" ${K}/>`;
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round"/>`;
  const room = (wall, floor) => `<rect width="400" height="240" fill="${wall}"/><rect y="165" width="400" height="75" fill="${floor}"/>` + line("M0 165H400", "#1d2742", 1.5);
  // objeto com arte: [id, palavra, pt, x, y, w, h, olhar, arte, extras]
  const D = (id, w, pt, x, y, wd, h, look, art, ex) => O(id, w, pt, x, y, wd, h, "#d9c4a0", look, Object.assign({ art }, ex || {}));
  const door = (id, w, pt, x, go, look, ex) => D(id, w, pt, x, 60, 50, 106, look, box(x, 60, 50, 106, "#a77b50") + `<circle cx="${x + 40}" cy="115" r="3.5" fill="#d9b44a" ${K}/>`, Object.assign({ go }, ex || {}));
  const HERE = (w, pt) => `${w}|${pt}/は/あちら|あちら|ali/です。`;

  // Chuva: gotas que se repetem a cada 40px (a animação desce exatamente um período). clip = [x,y,w,h]; pingos = respingos parados [x,y].
  const rain = (clip, pingos) => {
    const [x, y, w, h] = clip, id = "chuva-" + x + "-" + w;
    let d = "";
    for (let j = y - 40, r = 0; j < y + h; j += 20, r++) for (let i = x + (r % 2 ? 17 : 0) - (r % 2 ? 4 : 0); i < x + w + 40; i += 34) d += `M${i} ${j}l-2.4 12`;
    return `<g class="rain"><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><g class="fall">${line(d, "#e9f6ff", 1.6)}</g></g>${(pingos || []).map(p => line(`M${p[0] - 6} ${p[1] - 4}l3 4M${p[0]} ${p[1] - 6}v5M${p[0] + 6} ${p[1] - 4}l-3 4`, "#e9f6ff", 1.6)).join("")}</g>`;
  };
  const DRIP = line("M196 44v8M208 66v8M198 92v8", "#4a9fd8");
  const BUCKET = `<path d="M182 176h40l-5 30h-30z" fill="#9aa3ab" ${K}/>`;
  const CEIL = box(170, 8, 64, 30, "#e6d3ad");
  const chair = leg => box(276, 100, 10, 60, "#8b6b4a") + box(276, 150, 56, 10, "#a77b50") + line("M281 160v40", "#8b6b4a", 6) + line(leg, "#8b6b4a", 6);
  const GLASS = box(30, 50, 90, 70, "#bfe3f4") + line("M75 50v70M30 85h90", "#1d2742", 1.5);

  const ima = S("ima5", "A sala, com chuva", "#e8dcc0", "#b58a5c", "Chove lá fora. A água pinga do teto, e a sala tem coisas quebradas.",
    "椅子|いす|cadeira/と/窓|まど|janela/を/直したい。|なおしたい|querer consertar", "Quero consertar a cadeira e a janela.", ["w-isu", "w-mado"], [
      D("tenjo5", "天井|てんじょう", "teto", 170, 8, 64, 30, "天井|てんじょう|teto/から|から|de/水|みず|água/が/落ちます。|おちます|cair", CEIL + `<ellipse cx="202" cy="28" rx="18" ry="6" fill="#6b8fa8"/>` + DRIP + BUCKET, { art2: CEIL, on: "w-yane" }),
      D("mado5", "窓|まど", "janela", 30, 50, 90, 70, "窓|まど|janela/が/割れています。|われています|estar rachada", GLASS + line("M42 58l20 22-6 12 14 20", "#1d2742", 2), { art2: GLASS + line("M38 62l40 48M48 60l34 42", "#d9c27a", 7), on: "w-mado" }),
      D("isu5", "椅子|いす", "cadeira", 270, 100, 68, 104, "椅子|いす|cadeira/が/壊れています。|こわれています|estar quebrada", chair("M327 160l22 30"), { art2: chair("M327 160v40"), on: "w-isu" }),
      door("tomono", "物置|ものおき", "depósito", 128, "monooki5", HERE("物置|ものおき", "depósito")),
      door("toniwa", "庭|にわ", "jardim", 344, "niwa5", HERE("庭|にわ", "jardim"))], [
      R("直す", "isu5", "", { need: ["got:kanazuchi", "got:kugi"], not: ["w-isu"], set: ["w-isu"], say: "椅子|いす|cadeira/を/直しました。|なおしました|consertar (直す)" }),
      R("直す", "isu5", "", { not: ["w-isu"], say: "金槌|かなづち|martelo/と/釘|くぎ|prego/が/要ります。|いります|ser preciso" }),
      R("貼る", "mado5", "", { need: ["got:teepu"], not: ["w-mado"], set: ["w-mado"], say: "窓|まど|janela/に/テープ|てーぷ|fita/を/貼りました。|はりました|colar (貼る)" }),
      R("貼る", "mado5", "", { not: ["w-mado"], say: "テープ|てーぷ|fita/が/ありません。|ありません|não haver" }),
      R("見る", "tenjo5", "", { need: ["w-isu", "w-mado", "w-yane"], gset: ["naoshita"], end: true, say: "もう|もう|já/雨|あめ|chuva/は/入りません。|はいりません|não entrar" })],
    ["物置|ものおき|depósito/に/道具|どうぐ|ferramenta/が/あります。|あります|haver", "屋根|やね|telhado/を/直して|なおして|consertar/から|から|depois/天井|てんじょう|teto/を/見ます。|みます|ver"]);

  const mono = S("monooki5", "O depósito", "#cdb99a", "#8d7355", "Um depósito empoeirado, cheio de coisas antigas.",
    "道具|どうぐ|ferramenta/を/集めたい。|あつめたい|querer juntar", "Quero juntar as ferramentas.", ["got:kanazuchi", "got:kugi", "got:teepu", "got:nokogiri", "got:hashigo"], [
      D("dougubako", "道具箱|どうぐばこ", "caixa de ferramentas", 30, 140, 90, 50, "赤い|あかい|vermelho/道具箱|どうぐばこ|caixa de ferramentas/です。", box(30, 154, 90, 36, "#c0392b") + line("M58 154v-10h34v10", "#1d2742"), { art2: box(30, 140, 90, 12, "#e5683c") + box(30, 154, 90, 36, "#c0392b"), on: "hako" }),
      D("kanazuchi", "金槌|かなづち", "martelo", 30, 70, 50, 56, "重い|おもい|pesado/金槌|かなづち|martelo/です。", line("M55 84v38", "#8b6b4a", 7) + box(36, 72, 38, 16, "#8d979f"), { show: "hako", take: 1 }),
      D("kugi", "釘|くぎ", "prego", 94, 80, 46, 46, "小さい|ちいさい|pequeno/釘|くぎ|prego/です。", line("M104 88v30M117 88v30M130 88v30M99 88h10M112 88h10M125 88h10", "#59626b"), { show: "hako", take: 1, ly: 8 }),
      D("teepu", "テープ|てーぷ", "fita", 164, 150, 46, 46, "テープ|てーぷ|fita/です。", `<circle cx="187" cy="173" r="20" fill="#d9c27a" ${K}/><circle cx="187" cy="173" r="8" fill="#cdb99a" ${K}/>`, { take: 1 }),
      D("nokogiri", "のこぎり|のこぎり", "serra", 162, 62, 96, 40, "のこぎり|のこぎり|serra/です。", `<path d="M164 74h68v22l-8-6-8 6-8-6-8 6-8-6-8 6-8-6-12 4z" fill="#c9d3dd" ${K}/>` + box(232, 68, 24, 30, "#8b6b4a"), { take: 1 }),
      D("hashigo", "梯子|はしご", "escada", 276, 40, 44, 150, "長い|ながい|comprido/はしご|はしご|escada/です。", line("M282 42v146M314 42v146M282 66h32M282 96h32M282 126h32M282 156h32", "#8b6b4a", 6), { take: 1 }),
      door("monoima", "部屋|へや", "sala", 342, "ima5", HERE("部屋|へや", "sala"))], [
      R("開ける", "dougubako", "", { not: ["hako"], set: ["hako"], say: "金槌|かなづち|martelo/と/釘|くぎ|prego/が/ありました。|ありました|haver" })],
    ["道具箱|どうぐばこ|caixa de ferramentas/を/開けます。|あけます|abrir", "テープ|てーぷ|fita/と/のこぎり|のこぎり|serra/と/はしご|はしご|escada/も|も|também/取ります。|とります|pegar"]);

  const niwa = S("niwa5", "O jardim na chuva", "#aebfcc", "#7fa86f", "A chuva cai fina. Há uma tábua comprida perto da parede da casa.",
    "板|いた|tábua/を/持って|もって|levar/屋根|やね|telhado/に/上りたい。|のぼりたい|querer subir", "Quero subir ao telhado levando uma tábua.", ["got:ita", "tate"], [
      D("kabe5", "壁|かべ", "parede", 190, 50, 110, 115, "高い|たかい|alto/壁|かべ|parede/です。", "<g/>", { art2: line("M225 36v152M255 36v152M225 52h30M225 80h30M225 108h30M225 136h30M225 164h30", "#8b6b4a", 6), on: "tate" }),
      D("naga", "板|いた", "tábua", 30, 188, 150, 24, "長い|ながい|comprido/板|いた|tábua/です。", box(30, 192, 150, 16, "#c99a68"), { art2: box(30, 192, 80, 16, "#c99a68"), on: "kitta" }),
      D("ita", "板|いた", "tábua cortada", 200, 188, 66, 24, "短い|みじかい|curto/板|いた|tábua/です。", box(200, 192, 66, 16, "#d9aa78"), { show: "kitta", take: 1 }),
      D("toyane", "屋根|やね", "telhado", 180, 10, 130, 40, HERE("屋根|やね", "telhado"), "<g/>", { go: "yane5", lock: "tate" }),
      door("niwaima", "部屋|へや", "sala", 30, "ima5", HERE("部屋|へや", "sala"))], [
      R("切る", "naga", "", { need: ["got:nokogiri"], not: ["kitta"], set: ["kitta"], say: "のこぎり|のこぎり|serra/で/板|いた|tábua/を/切りました。|きりました|cortar (切る)" }),
      R("切る", "naga", "", { not: ["kitta"], say: "のこぎり|のこぎり|serra/が/ありません。|ありません|não haver" }),
      R("使う", "kabe5", "hashigo", { set: ["tate"], use: 1, say: "壁|かべ|parede/に/はしご|はしご|escada/を/かけました。|かけました|apoiar (かける)" })],
    ["板|いた|tábua/を/切って|きって|cortar/取ります。|とります|pegar", "壁|かべ|parede/に/はしご|はしご|escada/を/使います。|つかいます|usar"]);

  const HOLE = `<ellipse cx="200" cy="150" rx="34" ry="18" fill="#2a1e18" ${K}/>`;
  const PATCH = box(160, 130, 80, 40, "#d9aa78");
  const yane = S("yane5", "O telhado", "#aebfcc", "#8a4a3a", "Do telhado dá para ver o bairro. Há um buraco entre as telhas.",
    "穴|あな|buraco/を/直したい。|なおしたい|querer consertar", "Quero consertar o buraco.", "w-yane", [
      D("ana", "穴|あな", "buraco", 156, 126, 88, 48, "大きい|おおきい|grande/穴|あな|buraco/です。", HOLE, { art2: PATCH, on: "fusaida", art3: PATCH + line("M170 140h2M230 140h2M170 160h2M230 160h2", "#1d2742", 6), on3: "w-yane" }),
      D("yaneniwa", "庭|にわ", "jardim", 318, 168, 56, 70, HERE("庭|にわ", "jardim"), line("M330 172v68M362 172v68M330 190h32M330 212h32M330 234h32", "#c99a68", 6), { go: "niwa5" })], [
      R("使う", "ana", "ita", { set: ["fusaida"], use: 1, say: "穴|あな|buraco/に/板|いた|tábua/を/置きました。|おきました|colocar (置く)" }),
      R("打つ", "ana", "", { need: ["fusaida", "got:kanazuchi", "got:kugi"], not: ["w-yane"], set: ["w-yane"], say: "金槌|かなづち|martelo/で/釘|くぎ|prego/を/打ちました。|うちました|pregar (打つ)" }),
      R("打つ", "ana", "", { need: ["fusaida"], not: ["w-yane"], say: "金槌|かなづち|martelo/と/釘|くぎ|prego/が/要ります。|いります|ser preciso" }),
      R("打つ", "ana", "", { not: ["fusaida"], say: "先|さき|primeiro/に/板|いた|tábua/です。" })],
    ["板|いた|tábua/を/使って|つかって|usar/から|から|depois/打ちます。|うちます|pregar", "金槌|かなづち|martelo/と/釘|くぎ|prego/が/要ります。|いります|ser preciso"]);
  ima.g2 = ["雨漏り|あまもり|goteira/を/直して、|なおして|consertar/天井|てんじょう|teto/を/見たい。|みたい|querer ver", "Quero consertar a goteira e olhar o teto.", ["w-yane"]];
  ima.bg = room("#e8dcc0", "#b58a5c"); mono.bg = room("#cdb99a", "#8d7355"); niwa.bg = room("#8fa0b0", "#6f9862") + box(20, 50, 300, 115, "#e6d3ad") + `<path d="M4 52L170 6 336 52Z" fill="#8a4a3a" ${K}/>` + box(108, 78, 54, 40, "#bfe3f4") + line("M135 78v40M108 98h54", "#1d2742", 1.5);
  niwa.rain = rain([0, 0, 400, 240], [[350, 200], [200, 226], [60, 230], [300, 222], [120, 180]]);
  ima.rain = rain([30, 50, 90, 70]);
  yane.rain = rain([0, 0, 400, 240], [[60, 140], [280, 110], [120, 190], [330, 150], [200, 70]]);
  yane.bg = `<rect width="400" height="240" fill="#8fa0b0"/><rect y="214" width="400" height="26" fill="#6f9862"/><path d="M0 100L200 40 400 100V214H0Z" fill="#8a4a3a" ${K}/>` + line("M0 118H400M0 156H400M0 194H400", "#6e3a2e", 2);

  A.addMission({
    id: "m5", title: "Arrumar a casa", level: "N5/N4", unlock: ["m4"], first: "ima5", scenes: [ima, mono, niwa, yane],
    blurb: "Chove dentro de casa: ache as ferramentas e conserte a cadeira, a janela e o telhado.",
    endMsg: "A casa está consertada. Agora dá para receber visitas."
  });
})(typeof AVENTURA !== "undefined" ? AVENTURA : require("./aventura.js"));

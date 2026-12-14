// Aventura do alien, Missão 1: "A nave caída" (N5). Registra-se em AVENTURA (data/aventura.js).
// Apagar o fogo (balde + lagoa) e esconder a nave com galhos e folhas (floresta). A estrada só dá o motivo: vem um carro.
(function (A) {
  const { O, R, S, K, BG_A, BG_B, UFO, MOUND } = A.H;
  const SKY = `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ccbee"/><stop offset="1" stop-color="#e6f4fb"/></linearGradient></defs><rect width="400" height="240" fill="url(#sk)"/>`;
  const TUFT = (x, y) => `<path d="M${x} ${y}l-3-8m3 8l3-8m-3 8v-9" stroke="#5e9e52" stroke-width="2" fill="none"/>`;
  // Pequena nave que vale como "voltar para a nave" nas cenas vizinhas (origem = centro da nave).
  const MINI = (x, y) => `<g transform="translate(${x} ${y}) scale(.62)">${UFO}</g>`;
  const AT = (inner) => `<g transform="translate(120 150) scale(1.5)">${inner}</g>`; // nave maior, em primeiro plano
  const SHIP = AT(`<g transform="rotate(-18)">${UFO}</g>`);
  const SHIP_PART = AT(`<g transform="rotate(-18)">${UFO}</g><g stroke="#8b6b4a" stroke-width="3.5" stroke-linecap="round"><path d="M-26 12L-2 -14M-10 14L16 -12"/></g><g fill="#6fb36f" ${K} stroke-width="1.2"><ellipse cx="-10" cy="-8" rx="9" ry="5" transform="rotate(-30 -10 -8)"/><ellipse cx="12" cy="-6" rx="8" ry="4.5" transform="rotate(25 12 -6)"/></g>`);
  const SHIP_HID = AT(MOUND);
  const FLAME = `<g transform="translate(120 150) scale(1.5) translate(-28 -140)"><path d="M16 122Q10 106 22 96Q22 106 29 102Q27 92 36 84Q46 102 42 122Z" fill="#f08a3c" ${K}/><path d="M25 121Q22 112 29 107Q34 113 34 121Z" fill="#ffd36a"/></g>`;
  const STEAM = `<g transform="translate(120 150) scale(1.5) translate(-28 -140)"><g fill="#b9bfc7" stroke="#1d2742" stroke-width="1"><circle cx="26" cy="112" r="5"/><circle cx="33" cy="100" r="6" opacity=".8"/><circle cx="29" cy="87" r="7" opacity=".6"/></g></g>`;

  const BG = {
    fune: BG_A + BG_B.split("\n\n").filter((x, i) => i !== 0 && i !== 2).join("\n\n"), // sem a colina e a árvore (a árvore é a saída para a floresta)
    ike: SKY + `<path d="M0 124Q80 92 172 120T400 112V240H0Z" fill="#b5dca0" ${K}/><rect y="150" width="400" height="90" fill="#8fcb7a"/><path d="M0 150H400" ${K}/><ellipse cx="200" cy="192" rx="152" ry="42" fill="#6db7e8" ${K}/><g fill="none" stroke="#fff" stroke-width="2"><path d="M120 184q10-6 20 0M230 204q10-6 20 0M170 214q8-5 16 0"/></g><g stroke="#5e9e52" stroke-width="3" fill="none"><path d="M70 166v-22M78 168v-16M300 160v-20M308 162v-14"/></g>${TUFT(20, 222)}${TUFT(370, 228)}`,
    mori: `<rect width="400" height="240" fill="#d6ecd0"/><g fill="#9ccf8a" ${K} stroke-width="1.2"><circle cx="36" cy="66" r="34"/><circle cx="112" cy="54" r="40"/><circle cx="196" cy="72" r="32"/></g><g fill="#8b6b4a" ${K} stroke-width="1.2"><rect x="30" y="94" width="12" height="76"/><rect x="106" y="86" width="14" height="84"/><rect x="190" y="98" width="12" height="72"/></g><rect y="168" width="400" height="72" fill="#86bb6e"/><path d="M0 168H400" ${K}/>${TUFT(20, 214)}${TUFT(250, 226)}${TUFT(380, 206)}`,
    michi: SKY + `<path d="M0 118L56 66L112 114L186 58L262 114L330 76L400 118V132H0Z" fill="#a9c2d8" ${K}/><rect y="118" width="400" height="122" fill="#9ccf8a"/><path d="M0 118H400" ${K}/><polygon points="182,118 218,118 340,240 60,240" fill="#8e8e96" ${K}/><path d="M200 122V240" stroke="#fff" stroke-width="3" stroke-dasharray="8 7"/>${TUFT(30, 176)}${TUFT(350, 140)}`
  };

  const SCENES = [
    S("fune", "Perto da nave", "#cfe6f5", "#9ccf8a", "Sua nave caiu e ainda está pegando fogo. Se alguém vir isso, vai chamar a atenção.",
      "火|ひ|fogo/を/消したい|けしたい|querer apagar (消す)。", "Quero apagar o fogo.", "keshita", [
        O("fune", "船|ふね", "nave", 72, 124, 96, 52, "#c9d3dd", "大きい|おおきい|grande/船|ふね|nave/です。"),
        O("hi", "火|ひ", "fogo", 92, 86, 52, 38, "#f08a3c", "火|ひ|fogo/が/まだ|まだ|ainda/あります|あります|haver。"),
        O("baketsu", "バケツ|ばけつ", "balde", 22, 190, 44, 40, "#3b6fb0", "バケツ|ばけつ|balde/が/あります|あります|haver。", { take: 1 }),
        O("tomori", "森|もり", "floresta", 0, 40, 66, 132, "#6fb36f", "木|き|árvore/が/たくさん|たくさん|muito/あります|あります|haver。", { go: "mori" }),
        O("toike", "池|いけ", "lagoa", 130, 190, 110, 42, "#6db7e8", "池|いけ|lagoa/が/あります|あります|haver。", { go: "ike" }),
        O("tomichi", "道|みち", "estrada", 250, 176, 110, 58, "#8e8e96", "道|みち|estrada/が/あります|あります|haver。", { go: "michi" })], [
        R("使う", "hi", "baketsu", { need: ["mizu"], not: ["keshita"], set: ["keshita"], say: "火|ひ|fogo/を/消しました|けしました|apagar (消す)。" }),
        R("使う", "hi", "baketsu", { not: ["mizu"], say: "バケツ|ばけつ|balde/は/空|から|vazio/です。" }),
        R("見る", "hi", "", { need: ["keshita"], say: "火|ひ|fogo/は/消えました|きえました|apagar (消える)。" }),
        R("使う", "fune", "eda", { not: ["keshita"], say: "まだ|まだ|ainda/火|ひ|fogo/が/あります|あります|haver。" }),
        R("使う", "fune", "ha", { not: ["keshita"], say: "まだ|まだ|ainda/火|ひ|fogo/が/あります|あります|haver。" }),
        R("使う", "fune", "eda", { need: ["keshita"], not: ["eda-ok", "ha-ok"], set: ["eda-ok", "cobriu"], say: "枝|えだ|galho/を/船|ふね|nave/に/のせました|のせました|colocar sobre。" }),
        R("使う", "fune", "ha", { need: ["keshita"], not: ["eda-ok", "ha-ok"], set: ["ha-ok", "cobriu"], say: "葉|は|folha/を/船|ふね|nave/に/のせました|のせました|colocar sobre。" }),
        R("使う", "fune", "eda", { need: ["keshita", "ha-ok"], not: ["eda-ok"], set: ["eda-ok", "kakushita"], gset: ["nave-escondida"], end: true, say: "船|ふね|nave/を/隠しました|かくしました|esconder (隠す)。" }),
        R("使う", "fune", "ha", { need: ["keshita", "eda-ok"], not: ["ha-ok"], set: ["ha-ok", "kakushita"], gset: ["nave-escondida"], end: true, say: "船|ふね|nave/を/隠しました|かくしました|esconder (隠す)。" })],
      ["火|ひ|fogo/は/水|みず|água/で/消します|けします|apagar。", "バケツ|ばけつ|balde/と/池|いけ|lagoa。", "枝|えだ|galho/と/葉|は|folha/で/船|ふね|nave/を/隠します|かくします|esconder。"]),
    S("ike", "A lagoa", "#cfe6f5", "#9ccf8a", "Uma lagoa calma, de água limpa. Um peixe passa devagar.",
      "水|みず|água/が/ほしい|ほしい|querer。", "Quero água.", "mizu", [
        O("ikemizu", "池|いけ", "lagoa", 56, 152, 270, 74, "#6db7e8", "池|いけ|lagoa/の/水|みず|água/は/きれい|きれい|limpo/です。"),
        O("sakana", "魚|さかな", "peixe", 252, 160, 56, 28, "#f2a03c", "魚|さかな|peixe/が/泳いでいます|およいでいます|estar nadando。"),
        O("ishi", "石|いし", "pedra", 6, 176, 44, 36, "#9aa3ab", "石|いし|pedra/は/重い|おもい|pesado/です。"),
        O("ikefune", "船|ふね", "nave", 340, 176, 56, 52, "#c9d3dd", "船|ふね|nave/は/あそこ|あそこ|ali/です。", { go: "fune" })], [
        R("使う", "ikemizu", "baketsu", { not: ["mizu"], set: ["mizu"], say: "バケツ|ばけつ|balde/に/水|みず|água/が/入りました|はいりました|entrar (入る)。" })],
      ["水|みず|água/が/ほしい|ほしい|querer。", "バケツ|ばけつ|balde/は/船|ふね|nave/の/そば|そば|perto/です。", "バケツ|ばけつ|balde/を/池|いけ|lagoa/で/使います|つかいます|usar。"]),
    S("mori", "A floresta", "#cfe6f5", "#9ccf8a", "Árvores altas. O chão está coberto de galhos e folhas.",
      "枝|えだ|galho/と/葉|は|folha/が/ほしい|ほしい|querer。", "Preciso de galhos e folhas.", ["got:eda", "got:ha"], [
        O("eda", "枝|えだ", "galho", 38, 150, 88, 48, "#8b6b4a", "枝|えだ|galho/が/たくさん|たくさん|muito/あります|あります|haver。", { take: 1 }),
        O("ha", "葉|は", "folha", 148, 168, 100, 52, "#5fae5f", "葉|は|folha/が/落ちています|おちています|estar caído。", { take: 1 }),
        O("tori", "鳥|とり", "pássaro", 160, 48, 50, 36, "#e5483c", "鳥|とり|pássaro/が/木|き|árvore/に/います|います|haver (ser vivo)。"),
        O("kinoki", "木|き", "árvore", 250, 6, 120, 164, "#6fb36f", "高い|たかい|alto/木|き|árvore/です。"),
        O("morifune", "船|ふね", "nave", 334, 178, 60, 52, "#c9d3dd", "船|ふね|nave/は/あそこ|あそこ|ali/です。", { go: "fune" })], [],
      ["枝|えだ|galho/は/地面|じめん|chão/に/あります|あります|haver。", "枝|えだ|galho/と/葉|は|folha/を/取ります|とります|pegar。"]),
    S("michi", "A estrada", "#cfe6f5", "#9ccf8a", "Da colina dá para ver a estrada. Lá longe, algo se move.",
      "車|くるま|carro/が/来ます|きます|vir (来る)。", "Um carro está vindo.", "mita", [
        O("yama", "山|やま", "montanha", 150, 50, 120, 64, "#a9c2d8", "山|やま|montanha/は/高い|たかい|alto/です。"),
        O("kuruma", "車|くるま", "carro", 206, 128, 54, 32, "#e5483c", "車|くるま|carro/が/来ます|きます|vir。"),
        O("michiw", "道|みち", "estrada", 60, 166, 268, 66, "#8e8e96", "道|みち|estrada/は/長い|ながい|longo/です。"),
        O("michifune", "船|ふね", "nave", 336, 150, 60, 62, "#c9d3dd", "船|ふね|nave/は/あそこ|あそこ|ali/です。", { go: "fune" })], [
        R("見る", "kuruma", "", { set: ["mita"], say: "車|くるま|carro/が/来ます|きます|vir (来る)。" }),
        R("見る", "michiw", "", { not: ["keshita"], say: "船|ふね|nave/は/ここ|ここ|aqui/から|から|a partir de/見えます|みえます|ser visto。" })],
      ["車|くるま|carro/を/見ます|みます|ver。", "船|ふね|nave/が/見えます|みえます|ser visto/か|か|partícula de pergunta。"])
  ];
  // Arte: BG por cena; ART["cena.objeto"] = [arte, arte2, marca, arte3, marca3].
  SCENES.forEach(sc => { if (BG[sc.id]) sc.bg = BG[sc.id]; });
  SCENES[0].g2 = ["船|ふね|nave/を/隠したい|かくしたい|querer esconder (隠す)。", "Quero esconder a nave.", "kakushita"];
  const ART = {
    "fune.fune": [SHIP, SHIP_PART, "cobriu", SHIP_HID, "kakushita"],
    "fune.hi": [FLAME, STEAM, "keshita"],
    "fune.baketsu": [`<path d="M32 196H64L60 224H36Z" fill="#3b6fb0" ${K}/><path d="M32 196Q48 184 64 196" fill="none" stroke="#1d2742" stroke-width="2"/><path d="M34 204H62" stroke="#8ab4e8" stroke-width="2"/>`],
    "fune.tomori": [`<rect x="26" y="96" width="16" height="74" rx="3" fill="#8b6b4a" ${K}/><g fill="#6fb36f" ${K}><circle cx="18" cy="84" r="22"/><circle cx="50" cy="84" r="22"/><circle cx="34" cy="62" r="26"/></g><g fill="#58a058"><circle cx="24" cy="70" r="5"/><circle cx="52" cy="86" r="5"/></g>`],
    "fune.toike": [`<ellipse cx="185" cy="210" rx="52" ry="14" fill="#6db7e8" ${K}/><path d="M150 208q8-5 16 0M190 214q8-5 16 0" fill="none" stroke="#fff" stroke-width="2"/>`],
    "ike.sakana": [`<ellipse cx="276" cy="176" rx="15" ry="8" fill="#f2a03c" ${K}/><path d="M291 176l11-8v16z" fill="#f2a03c" ${K}/><circle cx="268" cy="174" r="1.8" fill="#1d2742"/>`],
    "ike.ishi": [`<ellipse cx="28" cy="198" rx="19" ry="12" fill="#9aa3ab" ${K}/><ellipse cx="22" cy="194" rx="8" ry="4" fill="#c4cbd1"/>`],
    "ike.ikefune": [MINI(366, 206)],
    "mori.eda": [`<g stroke="#8b6b4a" stroke-width="5" stroke-linecap="round"><path d="M44 186L116 160M58 170L108 192M72 198L122 180"/></g><g stroke="#6b4a30" stroke-width="2"><path d="M64 176l6-6M96 170l8-4"/></g>`],
    "mori.ha": [`<g ${K} stroke-width="1.2"><ellipse cx="170" cy="190" rx="16" ry="8" fill="#5fae5f" transform="rotate(-20 170 190)"/><ellipse cx="200" cy="200" rx="15" ry="7" fill="#8fc96a" transform="rotate(15 200 200)"/><ellipse cx="226" cy="186" rx="14" ry="7" fill="#5fae5f" transform="rotate(-8 226 186)"/><ellipse cx="190" cy="176" rx="12" ry="6" fill="#8fc96a" transform="rotate(30 190 176)"/></g>`],
    "mori.tori": [`<path d="M160 78H208" stroke="#8b6b4a" stroke-width="4"/><ellipse cx="182" cy="68" rx="13" ry="10" fill="#e5483c" ${K}/><circle cx="194" cy="60" r="6.5" fill="#e5483c" ${K}/><path d="M200 60l8 2-8 3z" fill="#f2c14e"/><circle cx="196" cy="58" r="1.3" fill="#1d2742"/>`],
    "mori.kinoki": [`<rect x="296" y="62" width="24" height="108" rx="3" fill="#8b6b4a" ${K}/><g fill="#6fb36f" ${K}><circle cx="278" cy="56" r="32"/><circle cx="334" cy="56" r="32"/><circle cx="306" cy="28" r="34"/></g><g fill="#58a058"><circle cx="292" cy="40" r="6"/><circle cx="330" cy="52" r="6"/><circle cx="270" cy="62" r="5"/></g>`],
    "mori.morifune": [MINI(364, 208)],
    "michi.yama": [""],
    "michi.kuruma": [`<rect x="212" y="142" width="42" height="14" rx="3" fill="#e5483c" ${K}/><rect x="221" y="133" width="24" height="11" rx="3" fill="#bfe3f4" ${K}/><circle cx="222" cy="157" r="4.5" fill="#1d2742"/><circle cx="244" cy="157" r="4.5" fill="#1d2742"/>`],
    "michi.michiw": [""],
    "michi.michifune": [MINI(366, 186)]
  };
  SCENES.forEach(sc => sc.objs.forEach(o => {
    const a = ART[sc.id + "." + o.id];
    if (!a) return;
    if (a[0]) o.art = a[0];
    if (a[1]) { o.art2 = a[1]; o.on = a[2]; }
    if (a[3]) { o.art3 = a[3]; o.on3 = a[4]; }
  }));

  A.addMission({
    id: "m1", title: "A nave caída", level: "N5", unlock: [], first: "fune", intro: true, scenes: SCENES,
    blurb: "Apague o fogo da nave e esconda-a antes que alguém a veja.",
    endMsg: "Ninguém vai ver a nave."
  });
})(typeof AVENTURA !== "undefined" ? AVENTURA : require("./aventura.js"));

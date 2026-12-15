// Aventura do alien, Missão 3: "O disfarce" (N5). Registra-se em AVENTURA (data/aventura.js).
// Achar roupas pela casa (armário, varal, gaveta, sapato na entrada) e vestir cada peça com o verbo certo:
// 着る (シャツ), 履く (ズボン, 靴下, 靴), 被る (帽子), つける (マスク, 手袋). A 靴 só entra depois da 靴下.
// As regras de vestir (WEAR) valem em TODAS as cenas, porque a mochila é usada em qualquer lugar.
(function (A) {
  const { O, R, S, K } = A.H;
  const ALIEN = A.ALIEN;

  // ---- vestir: item sai da mochila (use) e liga a marca v-...
  const WEAR = () => [
    R("着る", "", "shatsu", { not: ["v-shatsu"], set: ["v-shatsu"], use: 1, say: "シャツ|しゃつ|camisa/を/着ました|きました|vestir (着る)。" }),
    R("履く", "", "zubon", { not: ["v-zubon"], set: ["v-zubon"], use: 1, say: "ズボン|ずぼん|calça/を/履きました|はきました|calçar, vestir (履く)。" }),
    R("履く", "", "kutsushita", { not: ["v-kutsushita"], set: ["v-kutsushita"], use: 1, say: "靴下|くつした|meia/を/履きました|はきました|calçar (履く)。" }),
    R("履く", "", "kutsu3", { need: ["v-kutsushita"], not: ["v-kutsu"], set: ["v-kutsu"], use: 1, say: "靴|くつ|sapato/を/履きました|はきました|calçar (履く)。" }),
    R("履く", "", "kutsu3", { not: ["v-kutsushita"], say: "靴下|くつした|meia/が/先|さき|primeiro/です。" }),
    R("被る", "", "boshi", { not: ["v-boshi"], set: ["v-boshi"], use: 1, say: "帽子|ぼうし|chapéu/を/被りました|かぶりました|pôr na cabeça (被る)。" }),
    R("つける", "", "masuku", { not: ["v-masuku"], set: ["v-masuku"], use: 1, say: "マスク|ますく|máscara/を/つけました|つけました|pôr (つける)。" }),
    R("つける", "", "tebukuro", { not: ["v-tebukuro"], set: ["v-tebukuro"], use: 1, say: "手袋|てぶくろ|luvas/を/つけました|つけました|pôr (つける)。" })
  ];
  const TUDO = ["v-shatsu", "v-zubon", "v-kutsushita", "v-kutsu", "v-boshi", "v-masuku", "v-tebukuro"];
  // O espelho diz o que ainda falta (uma peça por vez). No espelho da entrada, com tudo vestido, a missão termina.
  const FALTA = [
    ["v-shatsu", "まだ|まだ|ainda/服|ふく|roupa/を/着ていません|きていません|não estar vestindo。"],
    ["v-zubon", "まだ|まだ|ainda/服|ふく|roupa/を/着ていません|きていません|não estar vestindo。"],
    ["v-kutsushita", "足|あし|pé/が/はだし|はだし|descalço/です。"],
    ["v-kutsu", "靴|くつ|sapato/が/まだ|まだ|ainda/です。"],
    ["v-boshi", "頭|あたま|cabeça/が/変|へん|estranho/です。"],
    ["v-masuku", "顔|かお|rosto/が/緑|みどり|verde/です。"],
    ["v-tebukuro", "手|て|mão/が/緑|みどり|verde/です。"]
  ];
  const MIRROR = (oid, fim) => [
    fim ? R("見る", oid, "", { need: TUDO, set: ["kakunin"], gset: ["disfarce"], end: true, say: "人間|にんげん|humano/みたい|みたい|parecer/です。/これ|これ|isto/で/外|そと|fora/に/出られます|でられます|poder sair (出る)。" })
        : R("見る", oid, "", { need: TUDO, say: "もう|もう|já/大丈夫|だいじょうぶ|tudo bem/です。/玄関|げんかん|entrada/の/鏡|かがみ|espelho/を/見ます|みます|ver。" })
  ].concat(FALTA.map(f => R("見る", oid, "", { not: [f[0]], say: f[1] })));

  // ---- fundos (SVG interno 400x240)
  const BG = {
    asa: `<rect width="400" height="240" fill="#f3e6cc"/><rect y="150" width="400" height="90" fill="#c99a68"/><path d="M0 150H400" stroke="#1d2742" stroke-width="1.5"/><rect y="142" width="400" height="8" fill="#e2d0ac" ${K}/><g stroke="#b5834f" stroke-width="1"><path d="M0 178H400M0 208H400M60 150L40 240M160 150L150 240M260 150L270 240M360 150L385 240"/></g><polygon points="250,0 400,0 400,110" fill="#fff6c9" opacity=".45"/><ellipse cx="200" cy="208" rx="62" ry="12" fill="#a8553f" opacity=".3"/>`,
    niwa2: `<defs><linearGradient id="sk3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ccbee"/><stop offset="1" stop-color="#e6f4fb"/></linearGradient></defs><rect width="400" height="240" fill="url(#sk3)"/><circle cx="340" cy="30" r="16" fill="#ffe08a" ${K}/><path d="M0 120Q80 90 170 118T400 108V160H0Z" fill="#b5dca0" ${K}/><rect y="150" width="400" height="90" fill="#8fcb7a"/><path d="M0 150H400" stroke="#1d2742" stroke-width="1.5"/><rect x="14" y="30" width="8" height="124" fill="#8b6b4a" ${K}/><rect x="378" y="30" width="8" height="124" fill="#8b6b4a" ${K}/><g stroke="#5e9e52" stroke-width="2" fill="none"><path d="M120 200l-3-8m3 8l3-8m-3 8v-9"/><path d="M300 212l-3-8m3 8l3-8m-3 8v-9"/><path d="M360 190l-3-8m3 8l3-8m-3 8v-9"/></g>`,
    senmen: `<rect width="400" height="240" fill="#dcebf0"/><g stroke="#b7d0d9" stroke-width="1"><path d="M0 40H400M0 80H400M0 120H400M50 0V150M100 0V150M150 0V150M200 0V150M250 0V150M300 0V150M350 0V150"/></g><rect y="150" width="400" height="90" fill="#b9c6c9"/><path d="M0 150H400" stroke="#1d2742" stroke-width="1.5"/><g stroke="#9fb0b4"><path d="M0 190H400M0 225H400M80 150V240M200 150V240M320 150V240"/></g><rect x="24" y="20" width="70" height="52" fill="#bfe3f4" ${K}/><path d="M59 20V72M24 46H94" stroke="#1d2742"/>`,
    genkan2: `<rect width="400" height="240" fill="#f3e6cc"/><rect y="150" width="400" height="22" fill="#c99a68" ${K}/><rect y="172" width="400" height="68" fill="#9aa3ab"/><path d="M0 172H400" stroke="#1d2742" stroke-width="1.5"/><g stroke="#838c94"><path d="M60 172L40 240M150 172L140 240M250 172L260 240M340 172L360 240"/></g>`
  };

  // ---- cenas
  const SCENES = [
    S("asa", "O quarto, de manhã", "#f3e6cc", "#c99a68", "Manhã. A luz entra pela janela. No espelho, um rosto verde olha para você.",
      "服|ふく|roupa/を/着たい|きたい|querer vestir (着る)。", "Quero me vestir.", ["v-shatsu", "v-zubon", "v-kutsushita", "v-kutsu"], [
        O("oshiire", "押し入れ|おしいれ", "armário", 14, 28, 110, 140, "#d8c29a", "古い|ふるい|velho/押し入れ|おしいれ|armário embutido/です。"),
        O("shatsu", "シャツ|しゃつ", "camisa", 22, 38, 44, 44, "#7fa6d6", "シャツ|しゃつ|camisa/は/小さい|ちいさい|pequeno/です。", { show: "oshiire-open", take: 1 }),
        O("zubon", "ズボン|ずぼん", "calça", 74, 118, 44, 50, "#3b4f7a", "ズボン|ずぼん|calça/は/長い|ながい|comprido/です。", { show: "oshiire-open", take: 1 }),
        O("kagami", "鏡|かがみ", "espelho", 150, 34, 64, 96, "#cfe6f5", "鏡|かがみ|espelho/に/私|わたし|eu/が/います|います|haver (ser vivo)。"),
        O("tonwa", "庭|にわ", "jardim", 236, 34, 70, 130, "#bfe3f4", "庭|にわ|jardim/が/見えます|みえます|ser visto。", { go: "niwa2" }),
        O("tosen", "洗面所|せんめんじょ", "lavabo", 318, 40, 66, 128, "#7a9a7e", "ここ|ここ|aqui/は/洗面所|せんめんじょ|lavabo/です。", { go: "senmen" }),
        O("togen", "玄関|げんかん", "entrada", 150, 176, 120, 50, "#7a9a7e", "ここ|ここ|aqui/から|から|a partir de/玄関|げんかん|entrada/に/行けます|いけます|poder ir。", { go: "genkan2" })], [
        R("開ける", "oshiire", "", { not: ["oshiire-open"], set: ["oshiire-open"], say: "押し入れ|おしいれ|armário/を/開けました|あけました|abrir (開ける)。/中|なか|dentro/に/服|ふく|roupa/が/あります|あります|haver。" })
      ].concat(WEAR(), MIRROR("kagami", false)),
      ["押し入れ|おしいれ|armário/を/開けて|あけて|abrir/みましょう|みましょう|vamos tentar。", "服|ふく|roupa/を/取って|とって|pegar/着ます|きます|vestir。", "鏡|かがみ|espelho/を/見ます|みます|ver。"]),
    S("niwa2", "O jardim, de manhã", "#cfe6f5", "#9ccf8a", "O sol brilha. No varal, a roupa lavada balança.",
      "帽子|ぼうし|chapéu/と/手袋|てぶくろ|luvas/と/靴下|くつした|meia/が/ほしい|ほしい|querer。", "Quero um chapéu, luvas e meias.", ["got:boshi", "got:tebukuro", "got:kutsushita"], [
        O("monohoshi", "物干し|ものほし", "varal", 20, 36, 360, 24, "#8b6b4a", "物干し|ものほし|varal/に/洗濯物|せんたくもの|roupa lavada/が/あります|あります|haver。", { ly: -22 }),
        O("boshi", "帽子|ぼうし", "chapéu", 56, 48, 56, 40, "#d9b44a", "帽子|ぼうし|chapéu/は/軽い|かるい|leve/です。", { take: 1 }),
        O("tebukuro", "手袋|てぶくろ", "luvas", 166, 48, 44, 60, "#f2c14e", "手袋|てぶくろ|luvas/は/小さい|ちいさい|pequeno/です。", { take: 1 }),
        O("kutsushita", "靴下|くつした", "meia", 252, 48, 40, 58, "#ffffff", "靴下|くつした|meia/は/きれい|きれい|limpo/です。", { take: 1 }),
        O("sentaku", "洗濯物|せんたくもの", "roupa lavada", 306, 48, 76, 90, "#ffffff", "洗濯物|せんたくもの|roupa lavada/が/あります|あります|haver。"),
        O("hana3", "花|はな", "flor", 150, 180, 110, 46, "#e58b8b", "花|はな|flor/が/きれい|きれい|bonito/です。"),
        O("backn", "部屋|へや", "quarto", 10, 158, 84, 68, "#b58a5c", "ここ|ここ|aqui/から|から|a partir de/部屋|へや|quarto/に/入れます|はいれます|poder entrar。", { go: "asa" })], WEAR(),
      ["物干し|ものほし|varal/に/洗濯物|せんたくもの|roupa lavada/が/あります|あります|haver。", "帽子|ぼうし|chapéu/と/手袋|てぶくろ|luvas/を/取ります|とります|pegar。", "靴下|くつした|meia/も|も|também/あります|あります|haver。"]),
    S("senmen", "O lavabo", "#dcebf0", "#b9c6c9", "Uma pia e um armarinho. Está quieto e limpo.",
      "顔|かお|rosto/を/隠したい|かくしたい|querer esconder (隠す)。", "Quero esconder o rosto.", "got:masuku", [
        O("senmendai", "洗面台|せんめんだい", "pia", 110, 60, 170, 64, "#f6f6f6", "洗面台|せんめんだい|pia/は/白い|しろい|branco/です。"),
        O("hikidashi", "引き出し|ひきだし", "gaveta", 120, 128, 150, 52, "#c9a46e", "引き出し|ひきだし|gaveta/が/あります|あります|haver。", { lx: 44 }),
        O("masuku", "マスク|ますく", "máscara", 126, 132, 64, 22, "#ffffff", "マスク|ますく|máscara/は/白い|しろい|branco/です。", { show: "hikidashi-open", take: 1 }),
        O("backs", "部屋|へや", "quarto", 316, 40, 66, 128, "#a77b50", "ここ|ここ|aqui/から|から|a partir de/部屋|へや|quarto/に/行けます|いけます|poder ir。", { go: "asa" })], [
        R("開ける", "hikidashi", "", { not: ["hikidashi-open"], set: ["hikidashi-open"], say: "引き出し|ひきだし|gaveta/を/開けました|あけました|abrir (開ける)。" })
      ].concat(WEAR()),
      ["洗面台|せんめんだい|pia/の/下|した|embaixo/に/引き出し|ひきだし|gaveta/が/あります|あります|haver。", "引き出し|ひきだし|gaveta/を/開けて|あけて|abrir/みましょう|みましょう|vamos tentar。"]),
    S("genkan2", "A entrada", "#f3e6cc", "#9aa3ab", "O espelho grande, o sapato e a porta da rua.",
      "鏡|かがみ|espelho/で/自分|じぶん|si mesmo/を/見たい|みたい|querer ver。", "Quero me ver no espelho.", "kakunin", [
        O("kagami2", "鏡|かがみ", "espelho", 34, 30, 92, 126, "#cfe6f5", "大きい|おおきい|grande/鏡|かがみ|espelho/です。"),
        O("kutsu3", "靴|くつ", "sapato", 150, 184, 74, 36, "#6b5240", "靴|くつ|sapato/が/あります|あります|haver。", { take: 1 }),
        O("doa3", "ドア|ドア", "porta", 280, 30, 100, 150, "#8a5a3b", "外|そと|fora/は/明るい|あかるい|claro/です。"),
        O("backg", "部屋|へや", "quarto", 150, 40, 96, 112, "#e8d6b0", "ここ|ここ|aqui/から|から|a partir de/部屋|へや|quarto/に/入れます|はいれます|poder entrar。", { go: "asa" })],
      MIRROR("kagami2", true).concat(WEAR()),
      ["靴|くつ|sapato/は/靴下|くつした|meia/の/あと|あと|depois/で/履きます|はきます|calçar。", "全部|ぜんぶ|tudo/着て|きて|vestir/から|から|a partir de/鏡|かがみ|espelho/を/見ます|みます|ver。"])
  ];
  SCENES.forEach(sc => { if (BG[sc.id]) sc.bg = BG[sc.id]; });
  SCENES[0].g2 = ["緑|みどり|verde/を/隠したい|かくしたい|querer esconder (隠す)。", "Quero esconder o que é verde.", ["v-boshi", "v-masuku", "v-tebukuro"]];

  // ---- arte dos objetos: ART["cena.objeto"] = [arte, arte2, marca]
  const MIRROR_FRAME = `<rect x="34" y="30" width="92" height="126" rx="8" fill="#8b6b4a" ${K}/><rect x="41" y="37" width="78" height="112" rx="4" fill="#cfe6f5" ${K}/><path d="M48 50l20-6" stroke="#fff" stroke-width="3"/>`;
  // Peças no reflexo (coordenadas do ALIEN, origem no centro). Cada peça é uma camada (lay) que aparece com a marca v-...; a ordem aqui é a ordem de desenho.
  const PECAS = [
    ["v-shatsu", `<path d="M-9 0L-15 12M9 0L15 12" stroke="#7fa6d6" stroke-width="4" stroke-linecap="round"/><rect x="-9" y="-6" width="18" height="22" rx="6" fill="#7fa6d6" ${K}/>`],
    ["v-zubon", `<path d="M-5 14L-6 30M5 14L6 30" stroke="#3b4f7a" stroke-width="5"/><rect x="-8" y="12" width="16" height="5" rx="2" fill="#3b4f7a" ${K}/>`],
    ["v-kutsushita", `<path d="M-6 24L-6 30M6 24L6 30" stroke="#fff" stroke-width="5"/>`],
    ["v-kutsu", `<ellipse cx="-6" cy="31" rx="6.5" ry="3" fill="#6b5240" ${K}/><ellipse cx="6" cy="31" rx="6.5" ry="3" fill="#6b5240" ${K}/>`],
    ["v-tebukuro", `<circle cx="-15" cy="12" r="3.6" fill="#f2c14e" ${K}/><circle cx="15" cy="12" r="3.6" fill="#f2c14e" ${K}/>`],
    ["v-masuku", `<path d="M-10 -13H10V-6Q0 1 -10 -6Z" fill="#fff" ${K}/>`],
    ["v-boshi", `<path d="M-17 -30Q-17 -53 0 -53Q17 -53 17 -30Z" fill="#d9b44a" ${K}/><rect x="-19" y="-34" width="38" height="5" rx="2" fill="#b58a30" ${K}/>`]
  ];
  const CAMADAS = (tx, ty, sc) => PECAS.map(p => [p[0], `<g transform="translate(${tx} ${ty}) scale(${sc})">${p[1]}</g>`]);
  const PEG = x => `<rect x="${x - 3}" y="43" width="6" height="14" rx="1.5" fill="#e5483c" ${K}/>`; // prendedor sobre o varal (y = 48)
  const ART = {
    "asa.oshiire": [`<rect x="14" y="28" width="110" height="140" fill="#d8c29a" ${K}/><rect x="18" y="32" width="50" height="132" fill="#e6d3ad" ${K}/><rect x="70" y="32" width="50" height="132" fill="#e6d3ad" ${K}/><circle cx="62" cy="100" r="3" fill="#8b6b4a"/><circle cx="76" cy="100" r="3" fill="#8b6b4a"/><path d="M26 44h26M82 44h26" stroke="#b79c78"/>`,
      `<rect x="14" y="28" width="110" height="140" fill="#d8c29a" ${K}/><rect x="20" y="34" width="98" height="128" fill="#4a3b2d"/><path d="M20 120H118M20 166H118" stroke="#8b6b4a" stroke-width="5"/><path d="M20 42H118" stroke="#8d979f" stroke-width="3"/>`, "oshiire-open"],
    "asa.shatsu": [`<path d="M44 42v5M30 56l14-9 14 9" fill="none" stroke="#8d979f" stroke-width="2.5" stroke-linejoin="round"/><path d="M36 50L24 56L20 68L28 72L32 66V80H56V66L60 72L68 68L64 56L52 50Q44 60 36 50Z" fill="#7fa6d6" ${K}/><path d="M36 50Q44 60 52 50" fill="none" stroke="#fff" stroke-width="2"/><path d="M44 60V80" stroke="#5f88b8" stroke-width="1.5"/>`],
    "asa.zubon": [`<rect x="78" y="130" width="40" height="34" rx="5" fill="#3b4f7a" ${K}/><path d="M80 142H116M98 142V164" stroke="#8aa0c8"/>`],
    "asa.kagami": [`<rect x="150" y="34" width="64" height="96" rx="6" fill="#8b6b4a" ${K}/><rect x="156" y="40" width="52" height="84" rx="3" fill="#cfe6f5" ${K}/><g transform="translate(182 88) scale(.78)">${ALIEN}</g>`],
    "asa.tonwa": [`<rect x="236" y="34" width="70" height="130" fill="#8b6b4a" ${K}/><rect x="242" y="40" width="58" height="118" fill="#bfe3f4" ${K}/><circle cx="258" cy="62" r="8" fill="#ffe08a" ${K}/><path d="M242 132q14-14 28 0t30-4v30H242z" fill="#9ccf8a"/><path d="M271 40V158" stroke="#8b6b4a" stroke-width="3"/><rect x="264" y="100" width="4" height="16" fill="#d9b44a"/>`],
    "asa.tosen": [`<rect x="318" y="40" width="66" height="128" fill="#7a9a7e" ${K}/><rect x="324" y="46" width="54" height="116" fill="#8fb392" ${K}/><circle cx="332" cy="108" r="3.5" fill="#d9b44a" ${K}/><rect x="338" y="58" width="26" height="18" rx="3" fill="#fff" ${K}/><path d="M351 62q-4 6 0 8 4-2 0-8z" fill="#6db7e8"/>`],
    "asa.togen": [`<rect x="150" y="180" width="120" height="44" rx="6" fill="#7a9a7e" ${K}/><path d="M210 188v26M198 204l12 12 12-12" fill="none" stroke="#f3e6cc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`],
    "niwa2.monohoshi": [`<path d="M22 48H378" fill="none" stroke="#1d2742" stroke-width="2"/>`],
    "niwa2.boshi": [`<path d="M62 54Q64 80 84 82Q104 80 106 54Z" fill="#d9b44a" ${K}/><path d="M63 64Q84 70 105 64" fill="none" stroke="#e5483c" stroke-width="4"/><ellipse cx="84" cy="54" rx="27" ry="5" fill="#e6c25f" ${K}/>${PEG(64)}${PEG(104)}`],
    "niwa2.tebukuro": [`<g fill="#f2c14e" ${K}><rect x="176" y="52" width="28" height="9" rx="2"/><path d="M177 61h26v20q0 5-5 5h-16q-5 0-5-5z"/><rect x="177" y="84" width="6" height="18" rx="3"/><rect x="184" y="86" width="6" height="20" rx="3"/><rect x="191" y="86" width="6" height="20" rx="3"/><rect x="198" y="84" width="6" height="18" rx="3"/><ellipse cx="173" cy="74" rx="4" ry="8" transform="rotate(20 173 74)"/></g>${PEG(180)}${PEG(200)}`],
    "niwa2.kutsushita": [`<path d="M258 52h20v34l10 8q3 8-5 10h-25z" fill="#fff" ${K}/><path d="M258 60h20M258 66h20" stroke="#e5483c" stroke-width="3"/>${PEG(262)}${PEG(274)}`],
    "niwa2.sentaku": [`<path d="M312 52h62v78q-10 6-20 0t-22 2-20-2z" fill="#fff" ${K}/><path d="M322 78h42M322 94h42" stroke="#cfe6f5"/>${PEG(322)}${PEG(364)}`],
    "niwa2.hana3": [`<g stroke="#5e9e52" stroke-width="2"><path d="M170 214v-16M200 216v-20M232 212v-14"/></g><g fill="#e58b8b" ${K}><circle cx="170" cy="194" r="7"/><circle cx="232" cy="194" r="7"/></g><circle cx="200" cy="192" r="7" fill="#f5d36a" ${K}/>`],
    "niwa2.backn": [`<rect x="10" y="162" width="84" height="60" fill="#b58a5c" ${K}/><path d="M10 182H94M10 202H94" stroke="#8b6b4a"/><path d="M52 170v44M42 204l10 10 10-10" fill="none" stroke="#f3e6cc" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`],
    "senmen.senmendai": [`<rect x="110" y="96" width="170" height="28" rx="4" fill="#f6f6f6" ${K}/><ellipse cx="195" cy="100" rx="42" ry="8" fill="#bfe3f4" ${K}/><path d="M195 100V76q0-8 8-8h10" fill="none" stroke="#8d979f" stroke-width="5"/>`],
    "senmen.hikidashi": [`<rect x="120" y="128" width="150" height="52" fill="#c9a46e" ${K}/><rect x="128" y="136" width="134" height="36" fill="#d9b88a" ${K}/><rect x="182" y="150" width="28" height="5" rx="2" fill="#8b6b4a"/>`,
      `<rect x="120" y="128" width="150" height="52" fill="#c9a46e" ${K}/><rect x="128" y="134" width="134" height="22" fill="#5a4a3a"/><rect x="124" y="154" width="142" height="24" fill="#d9b88a" ${K}/><rect x="182" y="162" width="28" height="5" rx="2" fill="#8b6b4a"/>`, "hikidashi-open"],
    "senmen.masuku": [`<path d="M138 138h40q4 8 0 14h-40q-4-6 0-14z" fill="#fff" ${K}/><path d="M138 144h-10M178 144h10" stroke="#1d2742" stroke-width="1.5"/><path d="M143 142h30M143 148h30" stroke="#bfd0d8"/>`],
    "senmen.backs": [`<rect x="316" y="40" width="66" height="128" fill="#8b6b4a" ${K}/><rect x="322" y="46" width="54" height="116" fill="#a77b50" ${K}/><circle cx="330" cy="108" r="3.5" fill="#d9b44a" ${K}/>`],
    "genkan2.kagami2": [MIRROR_FRAME + `<g transform="translate(80 96) scale(1.1)">${ALIEN}</g>`],
    "genkan2.kutsu3": [`<path d="M154 212q-2-14 8-18h14q2 8 12 8h18q8 2 6 10z" fill="#6b5240" ${K}/><path d="M184 212q-2-14 8-18h14q2 8 12 8h6" fill="none" stroke="#1d2742" stroke-width="1.5" opacity="0"/><rect x="152" y="212" width="68" height="5" rx="2" fill="#3a2a1e"/>`],
    "genkan2.doa3": [`<rect x="280" y="30" width="100" height="150" fill="#6b4a30" ${K}/><rect x="288" y="38" width="84" height="134" fill="#8a5a3b" ${K}/><rect x="300" y="52" width="60" height="36" fill="#bfe3f4" ${K}/><circle cx="296" cy="110" r="4" fill="#d9b44a" ${K}/>`],
    "genkan2.backg": [`<rect x="150" y="40" width="96" height="112" fill="#e8d6b0" ${K}/><rect x="158" y="48" width="80" height="104" fill="#fbf3dc"/><path d="M198 48V152" stroke="#e2d0ac"/>`]
  };
  SCENES.forEach(sc => sc.objs.forEach(o => { const a = ART[sc.id + "." + o.id]; if (a) { o.art = a[0]; if (a[1]) { o.art2 = a[1]; o.on = a[2]; } } }));
  SCENES[0].objs.find(o => o.id === "kagami").lay = CAMADAS(182, 88, .78);   // espelho pequeno do quarto
  SCENES[3].objs.find(o => o.id === "kagami2").lay = CAMADAS(80, 96, 1.1);  // espelho grande da entrada

  A.addMission({
    id: "m3", title: "O disfarce", level: "N5", unlock: ["m2"], first: "asa", scenes: SCENES,
    blurb: "Ache roupas pela casa e esconda o que é verde. Você precisa parecer humano.",
    endMsg: "Agora você parece humano."
  });
})(typeof AVENTURA !== "undefined" ? AVENTURA : require("./aventura.js"));

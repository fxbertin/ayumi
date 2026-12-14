// Aventura do alien (aventura.html), Missão 1: "A casa abandonada" (N5). Funciona no navegador e em node (valaventura.js).
// Linha de japonês: palavras separadas por "/", cada uma "texto|leitura|significado" (leitura sempre; significado vazio só em FW). A pontuação "。" fica colada na palavra.
// Cena: goal = objetivo em japonês (goalPt = tradução), hints = pistas em camadas, done = marca que cumpre o objetivo.
// Objeto: show = só aparece com esta marca; take = vai para a mochila; go + lock = saída para outra cena, travada até a marca lock; look = pista em japonês (見る).
// Regra: v verbo, o objeto, it item usado; need/not = marcas exigidas/proibidas; set = marcas que passam a valer; say = resposta em japonês; end = fim.
// 取る (objeto take) e 行く (objeto go) têm resposta automática; 見る sem regra mostra o look. Qualquer outra ação: FAIL.
const AVENTURA = (() => {
  const FW = { "は": "partícula de tópico", "を": "objeto direto", "に": "destino / lugar", "で": "lugar da ação", "が": "sujeito", "の": "de / posse", "と": "e", "です": "é / são (educado)", "おやすみなさい": "boa noite" };
  // [verbo, leitura, significado, para quê: o = objeto da cena, i = item da mochila]
  const VERBS = [["見る", "みる", "ver / olhar", "oi"], ["取る", "とる", "pegar", "o"], ["開ける", "あける", "abrir", "o"], ["使う", "つかう", "usar", "i"], ["飲む", "のむ", "beber", "i"], ["行く", "いく", "ir", "o"], ["つける", "つける", "ligar / acender", "o"], ["寝る", "ねる", "dormir", "o"]];
  const FAIL = "何も|なにも|nada/起きません|おきません|acontecer (起きる)。";
  const LOCKED = "まだ|まだ|ainda/行けません|いけません|poder ir。";
  const O = (id, w, pt, x, y, wd, h, c, look, ex) => Object.assign({ id, w, pt, x, y, wd, h, c, look }, ex || {});
  const R = (v, o, it, r) => Object.assign({ v, o, it }, r);
  const S = (id, name, sky, gr, narr, goal, goalPt, done, objs, rules, hints, dark) => ({ id, name, sky, gr, narr, goal, goalPt, done, objs, rules, hints, dark: dark || "" });
  // Fundo desenhado (SVG interno, viewBox 400x240) das cenas que já têm arte; sem bg a cena usa céu e chão lisos.
  // Fundo da cena 1, em partes: A (atrás), nave + fumaça, B (à frente: colina, caminho, árvore, casa). A abertura anima a nave entre A e B.
  const BG_A = `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ccbee"/><stop offset="1" stop-color="#e6f4fb"/></linearGradient></defs>
<rect width="400" height="240" fill="url(#sk)"/>
<circle cx="338" cy="34" r="15" fill="#ffe08a" stroke="#1d2742" stroke-width="1.5"/>
<g fill="#fff" stroke="#1d2742" stroke-width="1.2"><path d="M120 46q-2-12 12-12 6-10 20-4 14-2 16 10 10 2 8 10H118q-4-2 2-4z"/><path d="M250 70q0-9 10-9 5-7 15-3 10 0 11 8 8 1 6 7h-46q-3-2 4-3z"/></g>
<path d="M0 150Q70 112 160 148T400 140V240H0Z" fill="#b5dca0" stroke="#1d2742" stroke-width="1.2"/>
<rect y="165" width="400" height="75" fill="#8fcb7a"/><path d="M0 165H400" stroke="#1d2742" stroke-width="1.2"/>
<g stroke="#5e9e52" stroke-width="2" fill="none"><path d="M20 200l-3-8m3 8l3-8m-3 8v-9"/><path d="M150 214l-3-8m3 8l3-8m-3 8v-9"/><path d="M380 205l-3-8m3 8l3-8m-3 8v-9"/><path d="M230 225l-3-8m3 8l3-8m-3 8v-9"/></g>

`;
  const BG_B = `<path d="M-10 182Q22 132 74 182Z" fill="#7fc06b" stroke="#1d2742" stroke-width="1.5"/>

<polygon points="282,170 306,170 346,240 226,240" fill="#ead9ae" stroke="#1d2742" stroke-width="1.2"/>

<rect x="78" y="112" width="14" height="58" rx="3" fill="#8b6b4a" stroke="#1d2742" stroke-width="1.5"/>
<g fill="#6fb36f" stroke="#1d2742" stroke-width="1.5"><circle cx="70" cy="96" r="20"/><circle cx="101" cy="96" r="20"/><circle cx="85" cy="76" r="26"/></g>
<g fill="#58a058"><circle cx="78" cy="82" r="5"/><circle cx="98" cy="92" r="5"/><circle cx="68" cy="100" r="4"/></g>

<rect x="220" y="104" width="132" height="66" fill="#e8d4b8" stroke="#1d2742" stroke-width="1.5"/>
<g stroke="#b79c78" stroke-width="1"><path d="M220 118h132M220 132h132M220 146h132M220 160h132"/></g>
<rect x="322" y="66" width="16" height="30" fill="#b9633f" stroke="#1d2742" stroke-width="1.5"/>
<polygon points="206,108 286,58 366,108" fill="#a8553f" stroke="#1d2742" stroke-width="1.5"/>
<g fill="#7c3b2c"><path d="M250 90l10-6 8 6-8 5z"/><path d="M300 82l9-5 9 6-9 4z"/></g>
<rect x="270" y="128" width="32" height="42" rx="2" fill="#8a5a3b" stroke="#1d2742" stroke-width="1.5"/><circle cx="296" cy="150" r="2" fill="#f2c14e"/>
<g stroke="#1d2742" stroke-width="1.5"><rect x="230" y="124" width="28" height="24" fill="#bfe3f4"/><rect x="316" y="124" width="28" height="24" fill="#bfe3f4"/></g>
<path d="M244 124v24M230 136h28M330 124v24M316 136h28" stroke="#1d2742" stroke-width="1"/>
<path d="M312 128l36 14" stroke="#8b6b4a" stroke-width="4"/>
<g fill="#5e9e52" stroke="#1d2742" stroke-width="1"><path d="M222 170q4-14 8 0zM236 170q3-10 7 0zM340 170q4-14 8 0zM352 170q3-10 7 0z"/></g>
<g><circle cx="150" cy="196" r="3" fill="#e58b8b"/><circle cx="160" cy="203" r="3" fill="#f5d36a"/><circle cx="140" cy="205" r="3" fill="#e58b8b"/></g>`;
  const UFO = `<ellipse cx="0" cy="0" rx="30" ry="12" fill="#c9d3dd" stroke="#1d2742" stroke-width="1.5"/><path d="M-14 -8Q0 -24 14 -8Z" fill="#9ed8f0" stroke="#1d2742" stroke-width="1.5"/><g fill="#f2c14e"><circle cx="-16" cy="3" r="2.2"/><circle cx="0" cy="5" r="2.2"/><circle cx="16" cy="3" r="2.2"/></g>`;
  const SMOKE = `<g fill="#b9bfc7" stroke="#1d2742" stroke-width="1"><circle cx="30" cy="112" r="6"/><circle cx="38" cy="98" r="8"/><circle cx="50" cy="82" r="10" opacity=".8"/></g>`;
  const BG_SOTO = BG_A + `<g transform="translate(28 140) rotate(-18)">${UFO}</g>` + SMOKE + BG_B;
  const SCENES = [
    S("soto", "Fora da nave", "#cfe6f5", "#9ccf8a", "Sua nave caiu atrás de uma colina. Você é um alien, longe de casa.",
      "休む|やすむ|descansar/所|ところ|lugar/が/ほしい|ほしい|querer。", "Quero um lugar para descansar.", "", [
        O("ie", "家|いえ", "casa", 206, 58, 160, 112, "#e8d4b8", "古い|ふるい|velho/家|いえ|casa/です。", { go: "niwa" }),
        O("ki", "木|き", "árvore", 50, 50, 72, 120, "#6fb36f", "大きい|おおきい|grande/木|き|árvore/です。")], [],
      ["家|いえ|casa/が/あります|あります|haver。", "家|いえ|casa/に/行きます|いきます|ir。"]),
    S("niwa", "Jardim e portão", "#cfe6f5", "#9ccf8a", "O jardim está cheio de mato. Mais ao fundo, uma casa.",
      "家|いえ|casa/に/入りたい|はいりたい|querer entrar。", "Quero entrar na casa.", "mon", [
        O("mon", "門|もん", "portão", 150, 70, 100, 110, "#8a7565", "さびた|さびた|enferrujado/門|もん|portão/が/閉まっています|しまっています|estar fechado。"),
        O("hana", "花|はな", "flor", 40, 150, 60, 50, "#e58b8b", "花|はな|flor/が/たくさん|たくさん|muito/あります|あります|haver。"),
        O("gen", "玄関|げんかん", "entrada", 290, 90, 90, 90, "#8a5a3b", "ここ|ここ|aqui/が/玄関|げんかん|entrada/です。", { show: "mon", go: "genkan", lock: "mon" })], [
        R("開ける", "mon", "", { not: ["mon"], set: ["mon"], say: "門|もん|portão/を/開けました|あけました|abrir (開ける)。" })],
      ["門|もん|portão/が/閉まっています|しまっています|estar fechado。", "門|もん|portão/を/開けて|あけて|abrir/みましょう|みましょう|vamos tentar。"]),
    S("genkan", "A entrada", "#f3e6cc", "#c99a68", "Há uma porta, um par de sapatos e um guarda-chuva.",
      "ドア|ドア|porta/が/開かない|あかない|não abrir。", "A porta não abre.", "doa", [
        O("doa", "ドア|ドア", "porta", 150, 30, 100, 150, "#8a5a3b", "重い|おもい|pesado/ドア|ドア|porta/です。"),
        O("kutsu", "靴|くつ", "sapato", 40, 160, 70, 40, "#6b5240", "古い|ふるい|velho/靴|くつ|sapato/です。"),
        O("kasa", "傘|かさ", "guarda-chuva", 260, 64, 30, 112, "#3aa6a6", "傘|かさ|guarda-chuva/が/あります|あります|haver。"),
        O("kagi", "鍵|かぎ", "chave", 70, 205, 40, 22, "#d9b44a", "小さい|ちいさい|pequeno/鍵|かぎ|chave/です。", { show: "kutsu", take: 1 }),
        O("ima", "居間|いま", "sala", 305, 66, 80, 104, "#7a9a7e", "ここ|ここ|aqui/が/居間|いま|sala/です。", { show: "doa", go: "ima", lock: "doa" })], [
        R("見る", "kutsu", "", { set: ["kutsu"], say: "靴|くつ|sapato/の/下|した|embaixo/に/鍵|かぎ|chave/が/あります|あります|haver。" }),
        R("開ける", "doa", "", { not: ["doa"], say: "ドア|ドア|porta/が/開きません|あきません|não abrir。" }),
        R("使う", "doa", "kagi", { not: ["doa"], set: ["doa"], say: "ドア|ドア|porta/を/開けました|あけました|abrir (開ける)。" })],
      ["ドア|ドア|porta/が/閉まっています|しまっています|estar fechado。", "鍵|かぎ|chave/は/どこですか|どこですか|onde fica。", "鍵|かぎ|chave/を/使って|つかって|usar/みましょう|みましょう|vamos tentar。"]),
    S("ima", "A sala", "#fbf3e4", "#c99a68", "Poeira por toda parte.",
      "床|ゆか|chão/が/汚い|きたない|sujo。", "O chão está sujo.", "limpo", [
        O("yuka", "床|ゆか", "chão", 0, 170, 400, 70, "#c99a68", "ほこり|ほこり|poeira/が/たくさん|たくさん|muito/あります|あります|haver。"),
        O("mado", "窓|まど", "janela", 260, 30, 110, 90, "#bfe3f4", "窓|まど|janela/が/曇っています|くもっています|estar embaçado。"),
        O("tsukue", "机|つくえ", "mesa", 40, 100, 130, 70, "#b58a5c", "机|つくえ|mesa/の/上|うえ|em cima/に/雑巾|ぞうきん|pano de chão/が/あります|あります|haver。"),
        O("zokin", "雑巾|ぞうきん", "pano de chão", 70, 80, 40, 20, "#f2c6d0", "古い|ふるい|velho/雑巾|ぞうきん|pano de chão/です。", { take: 1 }),
        O("dai", "台所|だいどころ", "cozinha", 150, 30, 90, 60, "#d9c7a6", "ここ|ここ|aqui/が/台所|だいどころ|cozinha/です。", { go: "daidokoro", lock: "limpo" })], [
        R("使う", "yuka", "zokin", { not: ["limpo"], set: ["limpo"], say: "掃除|そうじ|limpeza/を/しました|しました|fazer (する)。" }),
        R("開ける", "mado", "", { not: ["mado"], set: ["mado"], say: "窓|まど|janela/を/開けました|あけました|abrir (開ける)。" })],
      ["床|ゆか|chão/に/ほこり|ほこり|poeira/が/あります|あります|haver。", "雑巾|ぞうきん|pano de chão/が/あります|あります|haver。", "雑巾|ぞうきん|pano de chão/で/床|ゆか|chão/を/掃除|そうじ|limpar/します|します|fazer。"]),
    S("daidokoro", "A cozinha", "#fbe7a0", "#d9c7a6", "A cozinha ainda tem uma torneira e um copo. Você nunca bebeu água da Terra.",
      "喉|のど|garganta/が/渇きました|かわきました|ficar com sede。", "Estou com sede.", "nonda", [
        O("reizouko", "冷蔵庫|れいぞうこ", "geladeira", 20, 40, 80, 150, "#eef3f6", "冷蔵庫|れいぞうこ|geladeira/は/空|から|vazio/です。"),
        O("jaguchi", "蛇口|じゃぐち", "torneira", 168, 84, 50, 44, "#cfd6dc", "蛇口|じゃぐち|torneira/の/音|おと|som/が/します|します|haver (som)。"),
        O("koppu", "コップ|コップ", "copo", 260, 110, 40, 50, "#d9eef8", "きれいな|きれいな|limpo/コップ|コップ|copo/です。", { take: 1 }),
        O("heya", "部屋|へや", "quarto", 310, 40, 80, 130, "#8a5a3b", "部屋|へや|quarto/が/あります|あります|haver。", { go: "heya", lock: "nonda" })], [
        R("使う", "jaguchi", "koppu", { not: ["mizu"], set: ["mizu"], say: "コップ|コップ|copo/に/水|みず|água/が/入りました|はいりました|entrar (入る)。" }),
        R("飲む", "", "koppu", { need: ["mizu"], not: ["nonda"], set: ["nonda"], say: "水|みず|água/を/飲みました|のみました|beber (飲む)。" })],
      ["水|みず|água/が/ほしい|ほしい|querer。", "蛇口|じゃぐち|torneira/と/コップ|コップ|copo。", "コップ|コップ|copo/に/水|みず|água/を/入れて|いれて|colocar/飲みます|のみます|beber。"]),
    S("heya", "O quarto", "#e9edf0", "#c99a68", "Você está exausto.",
      "暗い|くらい|escuro/です。/疲れました|つかれました|estar cansado。", "Está escuro. Estou cansado.", "", [
        O("denki", "電気|でんき", "luz", 180, 20, 50, 40, "#f2c14e", "電気|でんき|luz/は/上|うえ|em cima/です。"),
        O("beddo", "ベッド|ベッド", "cama", 120, 130, 180, 70, "#fbd9d0", "ベッド|ベッド|cama/は/古い|ふるい|velho/です。", { show: "denki" })], [
        R("つける", "denki", "", { not: ["denki"], set: ["denki"], say: "電気|でんき|luz/を/つけました|つけました|ligar (つける)。" }),
        R("寝る", "beddo", "", { need: ["denki"], end: true, say: "おやすみなさい。" })],
      ["暗い|くらい|escuro/です。", "電気|でんき|luz/を/つけます|つけます|ligar。", "ベッド|ベッド|cama/で/寝ます|ねます|dormir。"], "denki")
  ];
  SCENES[0].bg = BG_SOTO;
  // Arte (SVG interno, coordenadas absolutas 400x240). BG = fundo da cena; ART["cena.objeto"] = [arte, arte com a marca ativa, marca].
  const K = 'stroke="#1d2742" stroke-width="1.5"';
  const SKY = `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ccbee"/><stop offset="1" stop-color="#e6f4fb"/></linearGradient></defs><rect width="400" height="240" fill="url(#sk)"/>`;
  const SHOE = `<path d="M0 26Q0 6 12 6Q19 6 21 13Q35 14 44 22V26Z" fill="#6b5240" ${K}/><path d="M0 26H44" stroke="#3b2a20" stroke-width="4"/>`;
  const FLOOR = (c) => `<rect y="170" width="400" height="70" fill="${c}"/><path d="M0 170H400" ${K}/><g stroke="#b58a5c"><path d="M0 195H400M0 218H400M80 170V195M240 170V195M320 195V218M150 218V240"/></g>`;
  const BG = {
    niwa: SKY + `<path d="M0 140Q90 105 190 140T400 132V240H0Z" fill="#b5dca0" ${K}/><rect y="170" width="400" height="70" fill="#8fcb7a"/><path d="M0 170H400" ${K}/><rect x="268" y="76" width="132" height="94" fill="#e8d4b8" ${K}/><path d="M268 92h132M268 108h132M268 124h132M268 140h132M268 156h132" stroke="#b79c78"/><polygon points="250,80 335,30 420,80" fill="#a8553f" ${K}/><g fill="#e9dfc8" ${K}>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${i * 20 + 4} 170V122l6-8 6 8V170z"/>`).join("")}</g><path d="M0 130H142M0 154H142" ${K}/><polygon points="188,170 214,170 266,240 138,240" fill="#ead9ae" ${K}/><g stroke="#5e9e52" stroke-width="2" fill="none"><path d="M20 200l-3-8m3 8l3-8m-3 8v-9M120 222l-3-8m3 8l3-8m-3 8v-9M300 205l-3-8m3 8l3-8m-3 8v-9M360 225l-3-8m3 8l3-8m-3 8v-9M250 176l-3-8m3 8l3-8m-3 8v-9"/></g>`,
    genkan: `<rect width="400" height="170" fill="#f3e6cc"/><rect y="124" width="400" height="46" fill="#ecdcb8"/><path d="M0 124H400" stroke="#d3bf95"/>` + FLOOR("#c99a68") + `<rect y="164" width="400" height="6" fill="#a9825a"/>`,
    ima: `<rect width="400" height="170" fill="#fbf3e4"/><path d="M0 130H400" stroke="#eadcc0" stroke-width="2"/>` + FLOOR("#c99a68") + `<g stroke="#cfc6b6" fill="none"><path d="M0 0L36 6M0 0L22 24M0 0L6 36M0 8Q14 12 20 26M0 16Q10 18 14 30"/></g>`,
    daidokoro: `<rect width="400" height="170" fill="#fbe7a0"/><g stroke="#f0d98a"><path d="M120 60H240M120 80H240M120 100H240M140 60V124M160 60V124M180 60V124M200 60V124M220 60V124"/></g><rect y="170" width="400" height="70" fill="#d9c7a6"/><path d="M0 170H400" ${K}/><g stroke="#c1ae8a"><path d="M0 200H400M0 228H400M50 170V200M150 170V200M250 170V200M350 170V200M100 200V228M200 200V228M300 200V228"/></g><rect x="116" y="130" width="128" height="40" fill="#b58a5c" ${K}/><rect x="112" y="122" width="136" height="9" fill="#cfd6dc" ${K}/><rect x="140" y="118" width="80" height="6" fill="#8d979f" ${K}/><path d="M154 144h14M196 144h14" stroke="#7a5a3a" stroke-width="3"/><rect x="244" y="160" width="72" height="8" rx="2" fill="#b58a5c" ${K}/><rect x="250" y="168" width="7" height="34" fill="#9a7048" ${K}/><rect x="303" y="168" width="7" height="34" fill="#9a7048" ${K}/>`,
    heya: `<rect width="400" height="170" fill="#e9edf0"/>` + FLOOR("#c99a68") + `<rect x="34" y="40" width="76" height="70" fill="#1f2c4d" ${K}/><path d="M72 40V110M34 75H110" stroke="#e9edf0" stroke-width="4"/><circle cx="92" cy="58" r="9" fill="#ffe08a"/><g fill="#fff"><circle cx="46" cy="52" r="1.5"/><circle cx="60" cy="96" r="1.5"/><circle cx="100" cy="92" r="1.5"/></g><rect x="26" y="34" width="12" height="82" fill="#7fa6d6" ${K}/><rect x="106" y="34" width="12" height="82" fill="#7fa6d6" ${K}/><rect x="332" y="130" width="44" height="40" fill="#b58a5c" ${K}/><path d="M332 150H376" ${K}/><circle cx="354" cy="141" r="2" fill="#1d2742"/><circle cx="354" cy="160" r="2" fill="#1d2742"/>`
  };
  const GATE_POSTS = `<rect x="150" y="76" width="10" height="104" fill="#7a6a5c" ${K}/><rect x="240" y="76" width="10" height="104" fill="#7a6a5c" ${K}/>`;
  const ART = {
    "niwa.mon": [GATE_POSTS + `<g stroke="#5a4a3e" stroke-width="3">${[166, 174, 182, 190, 198, 206, 214, 222, 230].map(x => `<path d="M${x} 94V176"/>`).join("")}</g><path d="M160 100H240M160 164H240" stroke="#5a4a3e" stroke-width="4"/><path d="M160 100Q200 78 240 100" fill="none" stroke="#5a4a3e" stroke-width="3"/><circle cx="200" cy="132" r="6" fill="#b5703c" ${K}/><path d="M170 120l8 10M226 150l-9 8" stroke="#b5703c" stroke-width="3"/>`,
      GATE_POSTS + `<polygon points="160,98 180,90 180,172 160,166" fill="#9a8575" ${K}/><polygon points="240,98 220,90 220,172 240,166" fill="#9a8575" ${K}/><g stroke="#5a4a3e" stroke-width="2"><path d="M166 96V168M172 93V170M234 96V168M228 93V170"/></g>`, "mon"],
    "niwa.hana": [`<g stroke="#4f9a4f" stroke-width="2.5" fill="none"><path d="M52 200v-24M66 200v-30M80 200v-22M92 200v-28"/></g><g ${K}><circle cx="52" cy="172" r="7" fill="#e58b8b"/><circle cx="66" cy="166" r="7" fill="#f5d36a"/><circle cx="80" cy="174" r="7" fill="#e58b8b"/><circle cx="92" cy="168" r="7" fill="#fff"/></g><g fill="#7a3b3b"><circle cx="52" cy="172" r="2"/><circle cx="66" cy="166" r="2"/><circle cx="80" cy="174" r="2"/><circle cx="92" cy="168" r="2"/></g>`],
    "niwa.gen": [`<polygon points="292,106 327,88 362,106" fill="#7c3b2c" ${K}/><rect x="296" y="106" width="6" height="64" fill="#8b6b4a" ${K}/><rect x="352" y="106" width="6" height="64" fill="#8b6b4a" ${K}/><rect x="307" y="112" width="40" height="58" rx="2" fill="#8a5a3b" ${K}/><path d="M327 112V170M307 140h40" stroke="#6b4a30"/><circle cx="341" cy="142" r="2.5" fill="#f2c14e"/><rect x="298" y="170" width="58" height="8" fill="#cfc3ae" ${K}/>`],
    "genkan.doa": [`<rect x="150" y="30" width="100" height="150" fill="#6b4a30" ${K}/><rect x="157" y="37" width="86" height="143" fill="#8a5a3b" ${K}/><g fill="none" stroke="#6b4a30" stroke-width="2"><rect x="166" y="48" width="30" height="46"/><rect x="204" y="48" width="30" height="46"/><rect x="166" y="104" width="30" height="62"/><rect x="204" y="104" width="30" height="62"/></g><circle cx="232" cy="112" r="5" fill="#d9b44a" ${K}/><rect x="229" y="121" width="6" height="3" fill="#1d2742"/>`,
      `<rect x="150" y="30" width="100" height="150" fill="#6b4a30" ${K}/><rect x="157" y="37" width="86" height="143" fill="#fbe7a0"/><path d="M157 150H243V180H157z" fill="#d9a870"/><polygon points="157,37 192,48 192,168 157,180" fill="#8a5a3b" ${K}/><circle cx="184" cy="112" r="4" fill="#d9b44a" ${K}/>`, "doa"],
    "genkan.kutsu": [`<g transform="translate(40,164) scale(.78)">${SHOE}</g><g transform="translate(74,170) scale(.78)">${SHOE}</g>`],
    "genkan.kasa": [`<path d="M274 100V78q0-10 10-10 8 0 8 8" fill="none" stroke="#8b6b4a" stroke-width="3.5"/><path d="M274 98Q262 130 264 164Q274 170 284 164Q286 130 274 98Z" fill="#3aa6a6" ${K}/><path d="M274 98V168" stroke="#217a7a"/>`],
    "genkan.kagi": [`<g ${K} fill="#d9b44a"><circle cx="80" cy="216" r="7"/><rect x="85" y="213" width="24" height="6"/><rect x="99" y="219" width="5" height="6"/><rect x="106" y="219" width="3" height="5"/></g><circle cx="80" cy="216" r="2.6" fill="#c99a68"/>`],
    "genkan.ima": [`<rect x="305" y="66" width="80" height="104" fill="#7a5a3a" ${K}/><rect x="310" y="71" width="35" height="94" fill="#f6efd9" ${K}/><rect x="347" y="71" width="33" height="94" fill="#f6efd9" ${K}/><path d="M318 160q8-30 16-4M356 160q6-26 14-2" fill="none" stroke="#a9c79a" stroke-width="3"/><circle cx="342" cy="120" r="3" fill="#1d2742"/><circle cx="350" cy="120" r="3" fill="#1d2742"/>`],
    "ima.yuka": [`<g fill="#6f655a" opacity=".32"><ellipse cx="50" cy="188" rx="30" ry="6"/><ellipse cx="170" cy="205" rx="40" ry="8"/><ellipse cx="300" cy="190" rx="34" ry="6"/><ellipse cx="350" cy="222" rx="30" ry="7"/><ellipse cx="90" cy="228" rx="28" ry="5"/></g><g fill="#6f655a"><circle cx="120" cy="184" r="1.6"/><circle cx="230" cy="214" r="1.6"/><circle cx="270" cy="228" r="1.6"/><circle cx="20" cy="214" r="1.6"/></g>`,
      `<rect y="170" width="400" height="70" fill="#f1cd9a" opacity=".35"/><g fill="#fff" stroke="#e6c27a" stroke-width=".8"><path d="M60 192l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M200 214l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/><path d="M330 190l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M130 224l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>`, "limpo"],
    "ima.mado": [`<rect x="260" y="30" width="110" height="90" fill="#8b6b4a" ${K}/><rect x="267" y="37" width="96" height="76" fill="#d8e6ec"/><path d="M315 37V113M267 75H363" stroke="#8b6b4a" stroke-width="4"/><path d="M276 50q10 8 6 18M334 90q10 6 22-2M280 98q8-6 14 0" fill="none" stroke="#fff" stroke-width="2.5"/>`,
      `<rect x="260" y="30" width="110" height="90" fill="#8b6b4a" ${K}/><rect x="267" y="37" width="96" height="76" fill="#8ccbee"/><path d="M300 100q4-12 16-8 6-10 18-4 10 0 10 12z" fill="#fff"/><polygon points="267,37 292,45 292,106 267,113" fill="#bfe3f4" ${K}/>`, "mado"],
    "ima.tsukue": [`<rect x="40" y="100" width="130" height="14" rx="3" fill="#b58a5c" ${K}/><rect x="48" y="114" width="9" height="56" fill="#9a7048" ${K}/><rect x="153" y="114" width="9" height="56" fill="#9a7048" ${K}/><rect x="57" y="118" width="96" height="8" fill="#a9794c"/>`],
    "ima.zokin": [`<rect x="70" y="84" width="40" height="16" rx="4" fill="#f2c6d0" ${K}/><path d="M78 84V100M90 84V100M102 84V100" stroke="#d98ea0"/>`],
    "ima.dai": [`<rect x="150" y="30" width="90" height="60" fill="#8b6b4a" ${K}/><rect x="156" y="36" width="78" height="54" fill="#fbe7a0"/><path d="M150 38H240" stroke="#5a4030" stroke-width="4"/><g ${K} fill="#3b6fb0"><rect x="158" y="40" width="22" height="34"/><rect x="184" y="40" width="22" height="34"/><rect x="210" y="40" width="22" height="34"/></g><g fill="#fff"><circle cx="169" cy="56" r="4"/><circle cx="195" cy="56" r="4"/><circle cx="221" cy="56" r="4"/></g>`],
    "daidokoro.reizouko": [`<rect x="20" y="40" width="80" height="150" rx="6" fill="#eef3f6" ${K}/><path d="M20 92H100" ${K}/><rect x="86" y="54" width="5" height="30" rx="2" fill="#8d979f" ${K}/><rect x="86" y="104" width="5" height="40" rx="2" fill="#8d979f" ${K}/><rect x="32" y="62" width="22" height="20" fill="#fbe7a0" ${K} transform="rotate(-4 43 72)"/><path d="M36 68h14M36 74h10" stroke="#b58a5c"/>`],
    "daidokoro.jaguchi": [`<path d="M178 122V104q0-10 10-10h8q8 0 8 8v8" fill="none" stroke="#8d979f" stroke-width="7"/><path d="M178 122V104q0-10 10-10h8q8 0 8 8v8" fill="none" stroke="#cfd6dc" stroke-width="3.5"/><rect x="178" y="86" width="20" height="5" rx="2" fill="#e5483c" ${K}/><path d="M204 116q-3 5 0 7 3-2 0-7z" fill="#6db7e8"/>`],
    "daidokoro.koppu": [`<path d="M264 112H298L294 158H268Z" fill="#d9eef8" opacity=".9" ${K}/><path d="M270 118l3 34" stroke="#fff" stroke-width="2.5"/>`],
    "daidokoro.heya": [`<rect x="312" y="40" width="76" height="130" fill="#6b4a30" ${K}/><rect x="318" y="46" width="64" height="124" fill="#8a5a3b" ${K}/><g fill="none" stroke="#6b4a30" stroke-width="2"><rect x="326" y="56" width="48" height="40"/><rect x="326" y="104" width="48" height="56"/></g><circle cx="372" cy="110" r="5" fill="#d9b44a" ${K}/>`],
    "heya.denki": [`<path d="M205 0V30" stroke="#1d2742" stroke-width="2"/><rect x="199" y="28" width="12" height="9" fill="#8d979f" ${K}/><circle cx="205" cy="46" r="10" fill="#fff3c4" ${K}/>`,
      `<circle cx="205" cy="46" r="34" fill="#ffe9a0" opacity=".45"/><circle cx="205" cy="46" r="22" fill="#ffe9a0" opacity=".55"/><path d="M205 0V30" stroke="#1d2742" stroke-width="2"/><rect x="199" y="28" width="12" height="9" fill="#8d979f" ${K}/><circle cx="205" cy="46" r="10" fill="#fff3c4" ${K}/>`, "denki"],
    "heya.beddo": [`<rect x="120" y="126" width="10" height="56" fill="#8b6b4a" ${K}/><rect x="120" y="168" width="180" height="14" fill="#8b6b4a" ${K}/><rect x="124" y="182" width="8" height="16" fill="#6b4a30" ${K}/><rect x="288" y="182" width="8" height="16" fill="#6b4a30" ${K}/><rect x="130" y="148" width="166" height="22" rx="8" fill="#f6efe6" ${K}/><rect x="176" y="142" width="120" height="30" rx="8" fill="#7fa6d6" ${K}/><rect x="134" y="140" width="38" height="16" rx="8" fill="#fff" ${K}/>`]
  };
  SCENES.forEach(sc => { if (BG[sc.id]) sc.bg = BG[sc.id]; sc.objs.forEach(o => { const a = ART[sc.id + "." + o.id]; if (a) { o.art = a[0]; if (a[1]) { o.art2 = a[1]; o.on = a[2]; } } }); });
  // Abertura animada (aventura.html, #intro). As camadas e os nomes de classe (la, cd, cs, ship, fl, sm, lb, dust, fx, bang, al, bub, world) têm o CSS em aventura.html.
  // Cada camada guarda no CSS o estado FINAL; as animações só dizem de onde ela vem (por isso o modo "reduzir movimento" mostra o último quadro).
  let rs = 7; const rnd = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
  const STARS = Array.from({ length: 42 }, () => `<circle cx="${(rnd() * 390 + 5) | 0}" cy="${(rnd() * 150 + 5) | 0}" r="${(1 + rnd() * 0.9).toFixed(1)}" fill="#fff"/>`).join("");
  // O alien, desenhado ao redor da origem (pés em y=30): reaproveitar nas missões (disfarce etc.).
  const ALIEN = `<path d="M-5 14L-6 30M5 14L6 30" stroke="#1d2742" stroke-width="3.5"/><rect x="-9" y="-6" width="18" height="22" rx="6" fill="#9fb4c8" ${K}/><path d="M-9 0L-15 12M9 0L15 12" stroke="#7fd36b" stroke-width="4" stroke-linecap="round"/><path d="M-6 -33L-11 -46M6 -33L11 -46" stroke="#1d2742" stroke-width="1.8"/><circle cx="-11" cy="-47" r="3" fill="#f2c14e" ${K}/><circle cx="11" cy="-47" r="3" fill="#f2c14e" ${K}/><ellipse cx="0" cy="-20" rx="15" ry="16" fill="#8ddc72" ${K}/><ellipse cx="-6.5" cy="-20" rx="4" ry="6.5" fill="#1d2742" transform="rotate(14 -6.5 -20)"/><ellipse cx="6.5" cy="-20" rx="4" ry="6.5" fill="#1d2742" transform="rotate(-14 6.5 -20)"/><circle cx="-7.5" cy="-22" r="1.4" fill="#fff"/><circle cx="5.5" cy="-22" r="1.4" fill="#fff"/><path d="M-3 -11Q0 -9 3 -11" fill="none" stroke="#1d2742" stroke-width="1.3"/>`;
  const INTRO = {
    delays: [0.5, 3.75, 8.25],
    lines: [
      { jp: "遠い|とおい|longe/星|ほし|estrela/から|から|de (origem)/来ました|きました|vir (来る)。", pt: "Vim de uma estrela distante." },
      { jp: "落ちる|おちる|cair！", pt: "Estou caindo!" },
      { jp: "ここ|ここ|aqui/は/どこ|どこ|onde/ですか|ですか|é? (pergunta)。", pt: "Onde é aqui?" }],
    svg: `<defs><linearGradient id="sp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f1630"/><stop offset="1" stop-color="#2a3a6b"/></linearGradient><linearGradient id="dn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2c5c"/><stop offset="1" stop-color="#8ccbee"/></linearGradient></defs><g class="world"><g>${BG_A}</g><rect class="cd" width="400" height="240" fill="url(#dn)"/><g class="cs"><rect width="400" height="240" fill="url(#sp)"/>${STARS}<circle cx="70" cy="290" r="110" fill="#4f93d6" ${K}/><path d="M30 200q30-20 60 0t40 10-30 30-70-10z" fill="#6fb36f"/></g><g class="ship"><g class="fl" transform="rotate(-8)"><path d="M26 0L120 -14L98 0L120 14Z" fill="#f2c14e" ${K}/><path d="M26 0L76 -7L64 0L76 7Z" fill="#e5483c"/></g>${UFO}</g><g class="sm">${SMOKE}</g><g class="lb">${BG_B}</g><g class="dust"><g fill="#e6dccb" ${K}><circle cx="-14" cy="0" r="9"/><circle cx="-26" cy="12" r="7"/><circle cx="28" cy="10" r="8"/><circle cx="40" cy="0" r="6"/><circle cx="0" cy="-6" r="7"/></g></g><rect class="fx" width="400" height="240" fill="#fff"/><g transform="translate(46 92)"><g class="bang"><path d="M0 -22l5 10 11-3-6 10 9 7-11 1 0 11-8-8-8 8 0-11-11-1 9-7-6-10 11 3z" fill="#f2c14e" ${K}/></g></g><g class="al">${ALIEN}</g><g class="bub"><rect x="112" y="102" width="26" height="18" rx="6" fill="#fff" ${K}/><text x="125" y="115" font-size="14" text-anchor="middle" fill="#1d2742" font-family="sans-serif">!</text></g></g>`
  };
  const parse = s => s.split("/").map(p => { const a = p.split("|"); return { t: a[0], r: a[1] || "", m: a[2] || "" }; });
  const strip = t => t.replace(/。$/, "");
  const plain = s => parse(s).map(x => x.t).join("");
  const scene = id => SCENES.find(x => x.id === id);
  const find = id => { for (const c of SCENES) { const o = c.objs.find(x => x.id === id); if (o) return o; } return null; };
  const init = () => ({ v: 2, sc: "soto", fl: [], inv: [], end: false, hn: 0 });
  const has = (s, f) => s.fl.includes(f);
  const shown = (sc, s) => sc.objs.filter(o => (!o.show || has(s, o.show)) && !(o.take && has(s, "got:" + o.id)));
  // Tenta a ação a = { v, o?, it? }. Devolve { ok, say, state?, look?, moved? }. Não muda o estado recebido.
  function play(s, a) {
    const sc = scene(s.sc), it = a.it || "", o = a.o ? shown(sc, s).find(x => x.id === a.o) : null;
    if (s.end || (a.o && !o) || (it && !s.inv.includes(it))) return { ok: false, say: FAIL };
    const n = { v: 2, sc: s.sc, fl: s.fl.slice(), inv: s.inv.slice(), end: false, hn: s.hn };
    const r = sc.rules.find(x => x.v === a.v && x.o === (a.o || "") && x.it === it && (x.need || []).every(f => has(s, f)) && !(x.not || []).some(f => has(s, f)));
    if (r) { (r.set || []).forEach(f => { if (!n.fl.includes(f)) n.fl.push(f); }); if (r.end) n.end = true; return { ok: true, state: n, say: r.say }; }
    if (a.v === "見る" && (o || it)) return { ok: true, state: n, say: (o || find(it)).look, look: true };
    if (a.v === "取る" && o && o.take) { n.inv.push(o.id); n.fl.push("got:" + o.id); return { ok: true, state: n, say: `${o.w}|${o.pt}/を/取りました|とりました|pegar (取る)。` }; }
    if (a.v === "行く" && o && o.go) {
      if (o.lock && !has(s, o.lock)) return { ok: false, say: LOCKED };
      n.sc = o.go; n.hn = 0; return { ok: true, state: n, say: `${o.w}|${o.pt}/に/行きます|いきます|ir (行く)。`, moved: true };
    }
    return { ok: false, say: FAIL };
  }
  const api = { INTRO, ALIEN, FW, VERBS, SCENES, FAIL, LOCKED, parse, strip, plain, scene, find, init, has, shown, play };
  if (typeof module !== "undefined") module.exports = api;
  return api;
})();

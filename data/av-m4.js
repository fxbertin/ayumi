// Aventura do alien, Missão 4: "O restaurante" (N5/N4). Registra-se em AVENTURA (data/aventura.js).
// Com fome e sem dinheiro: ler a placa, pedir (conversa com escolhas), comer, descobrir que falta dinheiro e trabalhar (洗う, 拭く) para pagar.
// Primeira missão com CONVERSA (sc.dlg + regra dn) e com DINHEIRO (s.yen global: earn/pay). O pedido muda o preço (ラーメン 900, うどん 600, おにぎり 300);
// cada tarefa rende 300円 (皿, テーブル, 床); o que sobrar fica no saldo para as próximas missões. Marca global ao terminar: trabalhou.
(function (A) {
  const { O, R, S, K } = A.H;

  // ---- pedidos: [id, palavra, preço, leitura do preço]
  const PEDIDOS = [["ramen", "ラーメン|らーめん|lámen", 900, "きゅうひゃくえん", "lámen"], ["udon", "うどん|うどん|udon", 600, "ろっぴゃくえん", "udon"], ["onigiri", "おにぎり|おにぎり|onigiri", 300, "さんびゃくえん", "onigiri"]];
  const YEN = (p, r) => `${p}円|${r}|${p} ienes`;

  // ---- conversa com o dono (cena mise)
  const DLG = {
    hello: {
      say: "いらっしゃいませ！|いらっしゃいませ|bem-vindo/ご注文|ごちゅうもん|pedido/は/何|なん|o quê/ですか？|ですか|é? (pergunta)", pt: "Bem-vindo! O que vai pedir?",
      ch: PEDIDOS.map(p => ({
        t: `${p[1]}/を/ください|ください|por favor (dar)。`, pt: `Um ${p[4]}, por favor.`, set: ["ordered", "o-" + p[0]],
        say: "はい！|はい|sim/少々|しょうしょう|um momento/お待ちください。|おまちください|aguarde (por favor)", spt: "Sim! Um momento, por favor."
      })).concat([
        { t: "水|みず|água/を/ください|ください|por favor (dar)。", pt: "Água, por favor.", go: "hello", say: "水|みず|água/は/無料|むりょう|grátis/です。/ご飯|ごはん|refeição/も|も|também/注文|ちゅうもん|pedido/してください。|してください|por favor faça", spt: "A água é grátis. Peça também uma refeição, por favor." },
        { t: "また|また|de novo/来ます|きます|vir (来る)。", pt: "Volto outra hora.", say: "またどうぞ。|またどうぞ|volte sempre", spt: "Volte sempre." }])
    },
    offer: {
      say: "えっ！|えっ|ué/お金|おかね|dinheiro/が/ない|ない|não ter/の？|の|(pergunta)/じゃあ|じゃあ|então/皿|さら|prato/を/洗って|あらって|lavar/ください。|ください|por favor/それから|それから|e depois/テーブル|てーぶる|mesa/と/床|ゆか|piso/も|も|também/お願いします。|おねがいします|por favor",
      pt: "Ué, não tem dinheiro? Então lave os pratos, por favor. E depois a mesa e o chão também.",
      ch: [
        { t: "はい！|はい|sim/働きます|はたらきます|trabalhar (働く)。", pt: "Sim! Eu trabalho.", set: ["shigoto"], say: "ありがとう！|ありがとう|obrigado/台所|だいどころ|cozinha/は/あちら|あちら|ali/です。", spt: "Obrigado! A cozinha é ali." },
        { t: "いいえ|いいえ|não/できません|できません|não poder。", pt: "Não, não posso.", go: "offer", say: "困ります。|こまります|ficar em apuros", spt: "Assim eu fico em apuros." }]
    },
    thanks: {
      say: "ありがとうございました！|ありがとうございました|muito obrigado/また|また|de novo/来て|きて|vir/ください。|ください|por favor", pt: "Muito obrigado! Volte sempre.",
      ch: [
        { t: "ごちそうさまでした。|ごちそうさまでした|obrigado pela refeição", pt: "Obrigado pela refeição.", need: ["shigoto"], gset: ["trabalhou"], end: true },
        { t: "ごちそうさまでした。|ごちそうさまでした|obrigado pela refeição", pt: "Obrigado pela refeição.", not: ["shigoto"], end: true }]
    }
  };
  PEDIDOS.forEach(p => {
    DLG["c-" + p[0]] = {
      say: `お会計|おかいけい|conta/は/${YEN(p[2], p[3])}/です。`, pt: `A conta é ${p[2]} ienes.`,
      ch: [
        { t: `はい！|はい|sim/${YEN(p[2], p[3])}/です。`, pt: `Sim! Aqui, ${p[2]} ienes.`, ymin: p[2], pay: p[2], set: ["paid"], go: "thanks", say: "ちょうど|ちょうど|exato/いただきます。|いただきます|receber (humilde)", spt: "Exato, vou receber." },
        { t: "お金|おかね|dinheiro/が/ありません|ありません|não haver。", pt: "Não tenho dinheiro.", ymax: p[2] - 1, not: ["shigoto"], go: "offer" },
        { t: "まだ|まだ|ainda/です。", pt: "Ainda não.", ymax: p[2] - 1, need: ["shigoto"], say: "もう少し|もうすこし|um pouco mais/お願いします。|おねがいします|por favor", spt: "Mais um pouco, por favor." }]
    };
  });

  // ---- fundos (SVG interno 400x240)
  const BG = {
    machi: `<defs><linearGradient id="sk4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ccbee"/><stop offset="1" stop-color="#e6f4fb"/></linearGradient></defs><rect width="400" height="240" fill="url(#sk4)"/><circle cx="46" cy="30" r="14" fill="#ffe08a" ${K}/><rect x="0" y="74" width="120" height="80" fill="#d7dce2" ${K}/><g fill="#bfe3f4" ${K}><rect x="14" y="86" width="26" height="22"/><rect x="52" y="86" width="26" height="22"/><rect x="90" y="86" width="22" height="22"/><rect x="14" y="120" width="26" height="22"/><rect x="52" y="120" width="26" height="22"/></g><rect x="150" y="40" width="240" height="114" fill="#e8d4b8" ${K}/><path d="M150 62h240M150 84h240M150 106h240M150 128h240" stroke="#b79c78" stroke-width="1"/><polygon points="138,44 270,10 402,44" fill="#a8553f" ${K}/><circle cx="340" cy="92" r="13" fill="#e5483c" ${K}/><path d="M334 92h12" stroke="#fff" stroke-width="3"/><rect y="154" width="400" height="86" fill="#b9bfc7"/><path d="M0 154H400" stroke="#1d2742" stroke-width="1.5"/><path d="M0 206H400" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>`,
    mise: `<rect width="400" height="240" fill="#f3e6cc"/><rect x="110" y="22" width="190" height="6" fill="#8b6b4a" ${K}/><g ${K}><rect x="124" y="4" width="10" height="18" fill="#6fb36f"/><rect x="146" y="8" width="10" height="14" fill="#d9b44a"/><rect x="262" y="6" width="12" height="16" fill="#e5483c"/><rect x="282" y="10" width="10" height="12" fill="#7fa6d6"/></g><rect y="120" width="400" height="34" fill="#8b6b4a" ${K}/><path d="M0 128H400" stroke="#6b4a30"/><rect y="154" width="400" height="86" fill="#c99a68"/><path d="M0 154H400M0 190H400M0 224H400" stroke="#b58a5c"/>`,
    chubo: `<rect width="400" height="240" fill="#dcebf0"/><g stroke="#b7d0d9" stroke-width="1"><path d="M0 30H400M0 60H400M50 0V92M100 0V92M150 0V92M200 0V92M250 0V92M300 0V92M350 0V92"/></g><rect y="92" width="400" height="62" fill="#b9c6c9" ${K}/><rect x="190" y="96" width="140" height="30" rx="4" fill="#8d979f" ${K}/><path d="M260 96V72q0-8 8-8h12" fill="none" stroke="#8d979f" stroke-width="5"/><rect y="154" width="400" height="86" fill="#9aa3ab"/><path d="M0 154H400" stroke="#1d2742" stroke-width="1.5"/>`,
    hall: `<rect width="400" height="240" fill="#f3e6cc"/><rect x="150" y="18" width="110" height="58" fill="#bfe3f4" ${K}/><path d="M205 18V76M150 47H260" stroke="#1d2742"/><rect x="262" y="40" width="40" height="40" fill="#fff" ${K}/><path d="M270 52h24M270 62h24" stroke="#e5483c" stroke-width="3"/><rect y="150" width="400" height="90" fill="#c99a68"/><path d="M0 150H400M0 186H400M0 222H400" stroke="#b58a5c"/>`
  };

  // ---- cenas
  const ARROW = (x, y) => `<path d="M${x} ${y}v26M${x - 10} ${y + 16}l10 10 10-10" fill="none" stroke="#f3e6cc" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const SCENES = [
    S("machi", "A rua, de manhã", "#cfe6f5", "#b9bfc7", "O sol da manhã. Um cheiro bom de caldo vem de uma loja. A barriga ronca.",
      "お腹|おなか|barriga/が/空きました|すきました|ficar vazia (空く)。/看板|かんばん|placa/を/見たい|みたい|querer ver。", "Estou com fome. Quero ver a placa.", "kanban", [
        O("kanban", "看板|かんばん", "placa", 20, 56, 92, 84, "#e6d3ad", "ラーメン|らーめん|lámen/900円|きゅうひゃくえん|900 ienes/うどん|うどん|udon/600円|ろっぴゃくえん|600 ienes/おにぎり|おにぎり|onigiri/300円|さんびゃくえん|300 ienes。"),
        O("noren", "店|みせ", "loja", 176, 70, 130, 100, "#6b4a30", "ここ|ここ|aqui/は/ラーメン|らーめん|lámen/の/店|みせ|loja/です。", { go: "mise", lock: "kanban" })], [
        R("見る", "kanban", "", { set: ["kanban"], say: "ラーメン|らーめん|lámen/900円|きゅうひゃくえん|900 ienes/うどん|うどん|udon/600円|ろっぴゃくえん|600 ienes/おにぎり|おにぎり|onigiri/300円|さんびゃくえん|300 ienes。" })],
      ["看板|かんばん|placa/を/見ます|みます|ver。", "店|みせ|loja/に/入る|はいる|entrar/前|まえ|antes/に/値段|ねだん|preço/を/見ます|みます|ver。"]),
    S("mise", "O restaurante", "#f3e6cc", "#c99a68", "Balcão, banquinhos e vapor de caldo. O dono sorri atrás do balcão.",
      "ご飯|ごはん|refeição/を/食べたい|たべたい|querer comer。", "Quero comer.", "tabeta", [
        O("tenshu", "店主|てんしゅ", "dono", 150, 44, 92, 112, "#ffffff", "店主|てんしゅ|dono/は/私|わたし|eu/の/マスク|ますく|máscara/を/見ています|みています|estar olhando。"),
        O("menyu", "メニュー|めにゅー", "cardápio", 30, 56, 72, 96, "#f3e6cc", "ラーメン|らーめん|lámen/900円|きゅうひゃくえん|900 ienes/うどん|うどん|udon/600円|ろっぴゃくえん|600 ienes/おにぎり|おにぎり|onigiri/300円|さんびゃくえん|300 ienes。"),
        O("gohan", "ご飯|ごはん", "refeição", 140, 170, 100, 46, "#ffffff", "ご飯|ごはん|refeição/は/温かい|あたたかい|morno/です。", { show: "ordered", ly: -44 }),
        O("daido", "台所|だいどころ", "cozinha", 294, 46, 90, 120, "#2f6fb0", "台所|だいどころ|cozinha/は/あちら|あちら|ali/です。", { go: "chubo", lock: "shigoto" }),
        O("seki", "席|せき", "assento", 270, 176, 110, 48, "#c99a68", "席|せき|assento/が/たくさん|たくさん|muitos/あります|あります|haver。", { go: "hall", lock: "shigoto" }),
        O("deguchi", "出口|でぐち", "saída", 10, 168, 100, 56, "#7a9a7e", "出口|でぐち|saída/は/こちら|こちら|aqui/です。", { go: "machi", lockAfter: "ordered", lock: "paid", lockSay: "お客さん|おきゃくさん|cliente/お会計|おかいけい|conta/を/お願いします。|おねがいします|por favor", lockPt: "Cliente, a conta primeiro, por favor." })], [
        R("話す", "tenshu", "", { not: ["ordered"], dn: "hello" }),
        R("話す", "tenshu", "", { need: ["ordered"], not: ["tabeta"], say: "どうぞ|どうぞ|fique à vontade/食べてください。|たべてください|por favor coma" })
      ].concat(PEDIDOS.map(p => R("話す", "tenshu", "", { need: ["tabeta", "o-" + p[0]], not: ["paid"], dn: "c-" + p[0] })),
        PEDIDOS.map(p => R("食べる", "gohan", "", { need: ["o-" + p[0]], not: ["tabeta"], set: ["tabeta", "e-" + p[0]], say: "おいしい！|おいしい|gostoso/ご飯|ごはん|refeição/を/食べました|たべました|comer (食べる)。" }))),
      ["店主|てんしゅ|dono/に/話します|はなします|falar。", "メニュー|めにゅー|cardápio/を/見て|みて|ver/注文|ちゅうもん|pedido/します|します|fazer。", "ご飯|ごはん|refeição/を/食べて|たべて|comer/から|から|depois/また|また|de novo/話します|はなします|falar。"]),
    S("chubo", "A cozinha", "#dcebf0", "#9aa3ab", "Uma pilha de pratos sujos na pia. Cheiro de gordura.",
      "皿|さら|prato/を/洗いたい|あらいたい|querer lavar。", "Quero lavar os pratos.", "w-sara", [
        O("sara", "皿|さら", "prato", 24, 100, 130, 80, "#e8e0d0", "皿|さら|prato/が/汚い|きたない|sujo/です。"),
        O("suponji", "スポンジ|すぽんじ", "esponja", 180, 120, 60, 36, "#f2d64e", "スポンジ|すぽんじ|esponja/は/黄色い|きいろい|amarelo/です。", { take: 1 }),
        O("senzai", "洗剤|せんざい", "detergente", 262, 96, 50, 76, "#6fb36f", "洗剤|せんざい|detergente/は/緑|みどり|verde/です。", { take: 1 }),
        O("backk", "店|みせ", "loja", 330, 50, 56, 130, "#a77b50", "ここ|ここ|aqui/から|から|a partir de/店|みせ|loja/に/行けます|いけます|poder ir。", { go: "mise" })], [
        R("使う", "sara", "senzai", { not: ["sabon"], set: ["sabon"], use: 1, say: "皿|さら|prato/に/洗剤|せんざい|detergente/を/かけました|かけました|jogar sobre (かける)。" }),
        R("使う", "sara", "suponji", { need: ["sabon"], not: ["ami"], set: ["ami"], say: "スポンジ|すぽんじ|esponja/で/こすりました|こすりました|esfregar (こする)。" }),
        R("使う", "sara", "suponji", { not: ["sabon"], say: "先|さき|primeiro/に/洗剤|せんざい|detergente/です。" }),
        R("洗う", "sara", "", { need: ["ami"], not: ["w-sara"], set: ["w-sara"], earn: 300, say: "皿|さら|prato/を/洗いました|あらいました|lavar (洗う)。/300円|さんびゃくえん|300 ienes/もらいました|もらいました|receber (もらう)。" }),
        R("洗う", "sara", "", { not: ["ami"], say: "まだ|まだ|ainda/汚い|きたない|sujo/です。" })],
      ["皿|さら|prato/に/洗剤|せんざい|detergente/を/かけます|かけます|jogar sobre。", "スポンジ|すぽんじ|esponja/で/こすって|こすって|esfregar/から|から|depois/洗います|あらいます|lavar。"]),
    S("hall", "O salão", "#f3e6cc", "#c99a68", "Mesas com migalhas e um chão grudento. Há cheiro de caldo no ar.",
      "テーブル|てーぶる|mesa/と/床|ゆか|piso/を/拭きたい|ふきたい|querer limpar。", "Quero limpar a mesa e o chão.", ["w-teburu", "w-yuka4"], [
        O("teburu", "テーブル|てーぶる", "mesa", 30, 80, 170, 76, "#8b6b4a", "テーブル|てーぶる|mesa/は/汚い|きたない|sujo/です。"),
        O("yuka4", "床|ゆか", "chão", 30, 170, 250, 54, "#c99a68", "床|ゆか|piso/は/汚い|きたない|sujo/です。"),
        O("taoru", "タオル|たおる", "toalha", 230, 60, 56, 50, "#ffffff", "タオル|たおる|toalha/は/白い|しろい|branco/です。", { take: 1 }),
        O("backh", "店|みせ", "loja", 320, 50, 64, 130, "#a77b50", "ここ|ここ|aqui/から|から|a partir de/店|みせ|loja/に/行けます|いけます|poder ir。", { go: "mise" })], [
        R("拭く", "teburu", "", { need: ["got:taoru"], not: ["w-teburu"], set: ["w-teburu"], earn: 300, say: "テーブル|てーぶる|mesa/を/拭きました|ふきました|limpar (拭く)。/300円|さんびゃくえん|300 ienes/もらいました|もらいました|receber (もらう)。" }),
        R("拭く", "teburu", "", { not: ["got:taoru"], say: "タオル|たおる|toalha/が/ありません|ありません|não haver。" }),
        R("拭く", "yuka4", "", { need: ["got:taoru"], not: ["w-yuka4"], set: ["w-yuka4"], earn: 300, say: "床|ゆか|piso/を/拭きました|ふきました|limpar (拭く)。/300円|さんびゃくえん|300 ienes/もらいました|もらいました|receber (もらう)。" }),
        R("拭く", "yuka4", "", { not: ["got:taoru"], say: "タオル|たおる|toalha/が/ありません|ありません|não haver。" })],
      ["タオル|たおる|toalha/を/取って|とって|pegar/拭きます|ふきます|limpar。", "テーブル|てーぶる|mesa/も|も|também/床|ゆか|piso/も|も|também/拭きます|ふきます|limpar。"])
  ];
  SCENES.forEach(sc => { sc.bg = BG[sc.id]; });
  SCENES[1].g2 = ["お金|おかね|dinheiro/を/払いたい|はらいたい|querer pagar (払う)。", "Quero pagar.", "paid"];
  SCENES[1].dlg = DLG;

  // ---- arte dos objetos: ART["cena.objeto"] = [arte, arte2, marca, arte3, marca3]
  const PRATOS = (extra) => `<g ${K}><ellipse cx="89" cy="168" rx="56" ry="9" fill="#e8e0d0"/><ellipse cx="89" cy="158" rx="54" ry="9" fill="#efe7d6"/><ellipse cx="89" cy="148" rx="52" ry="9" fill="#e8e0d0"/><ellipse cx="89" cy="138" rx="50" ry="9" fill="#efe7d6"/><ellipse cx="89" cy="128" rx="48" ry="9" fill="#e8e0d0"/></g>${extra}`;
  const SUJO = `<g fill="#7a5a3a" opacity=".6"><circle cx="70" cy="126" r="4"/><circle cx="104" cy="136" r="5"/><circle cx="84" cy="150" r="4"/><circle cx="110" cy="162" r="4"/></g>`;
  const ESPUMA = `<g fill="#fff" stroke="#bfe3f4"><circle cx="64" cy="122" r="9"/><circle cx="86" cy="116" r="11"/><circle cx="110" cy="124" r="9"/><circle cx="98" cy="134" r="7"/><circle cx="72" cy="140" r="6"/></g>`;
  const BRILHO = `<path d="M122 112l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#f5d36a"/><path d="M52 118l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#f5d36a"/>`;
  const PORTA = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#6b4a30" ${K}/><rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" fill="${c}" ${K}/><circle cx="${x + 12}" cy="${y + h / 2}" r="3.5" fill="#d9b44a" ${K}/>`;
  const ART = {
    "machi.kanban": [`<path d="M40 140v26M92 140v26" stroke="#8b6b4a" stroke-width="5"/><rect x="20" y="56" width="92" height="84" rx="6" fill="#e6d3ad" ${K}/><path d="M32 76h68M32 98h68M32 120h68" stroke="#8b6b4a" stroke-width="3"/>`],
    "machi.noren": [`<rect x="176" y="70" width="130" height="100" fill="#6b4a30" ${K}/><rect x="184" y="78" width="114" height="92" fill="#3b2a1e"/><rect x="180" y="74" width="122" height="38" fill="#c0392b" ${K}/><path d="M210 74v38M241 74v38M272 74v38" stroke="#fff" stroke-width="2"/>`],
    "mise.tenshu": [`<path d="M163 86L152 116" stroke="#1d2742" stroke-width="12" stroke-linecap="round"/><path d="M163 86L152 116" stroke="#fff" stroke-width="9" stroke-linecap="round"/><path d="M229 86L240 116" stroke="#1d2742" stroke-width="12" stroke-linecap="round"/><path d="M229 86L240 116" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="152" cy="117" r="5" fill="#f1c9a5" ${K}/><circle cx="240" cy="117" r="5" fill="#f1c9a5" ${K}/><path d="M241 114L246 72" stroke="#8b6b4a" stroke-width="3" stroke-linecap="round"/><ellipse cx="247" cy="68" rx="8" ry="5" fill="#b9bfc7" ${K}/><path d="M162 122V88Q162 74 178 72H214Q230 74 230 88V122Z" fill="#fff" ${K}/><path d="M184 72l12 14 12-14" fill="none" stroke="#1d2742" stroke-width="1.5"/><path d="M172 96H220V122H172Z" fill="#2f4a7a" ${K}/><path d="M184 76L176 96M208 76L216 96" stroke="#2f4a7a" stroke-width="3"/><circle cx="196" cy="108" r="3" fill="#f2c14e"/><circle cx="174" cy="58" r="4.5" fill="#f1c9a5" ${K}/><circle cx="218" cy="58" r="4.5" fill="#f1c9a5" ${K}/><ellipse cx="196" cy="57" rx="22" ry="21" fill="#f1c9a5" ${K}/><path d="M174 48Q196 36 218 48V54Q196 46 174 54Z" fill="#fff" ${K}/><circle cx="196" cy="46" r="3.5" fill="#e5483c"/><path d="M218 49l10-5-2 11z" fill="#fff" ${K}/><path d="M184 55l10 2M208 55l-10 2" stroke="#1d2742" stroke-width="3" stroke-linecap="round"/><circle cx="188" cy="61" r="2.2" fill="#1d2742"/><circle cx="204" cy="61" r="2.2" fill="#1d2742"/><circle cx="196" cy="66" r="2.4" fill="#e0a98a"/><circle cx="181" cy="67" r="3.2" fill="#f2a28a" opacity=".6"/><circle cx="211" cy="67" r="3.2" fill="#f2a28a" opacity=".6"/><path d="M183 71q6-5 13 0q7-5 13 0" fill="none" stroke="#1d2742" stroke-width="3" stroke-linecap="round"/><path d="M190 75q6 4 12 0" fill="none" stroke="#1d2742" stroke-width="1.5" stroke-linecap="round"/>`],
    "mise.menyu": [`<rect x="30" y="56" width="72" height="96" rx="4" fill="#8b6b4a" ${K}/><rect x="36" y="62" width="60" height="84" fill="#f3e6cc" ${K}/><path d="M44 78h44M44 96h44M44 114h44M44 132h30" stroke="#8b6b4a" stroke-width="3"/>`],
    "mise.gohan": [`<rect x="140" y="204" width="100" height="12" rx="3" fill="#6b4a30" ${K}/>`],
    "mise.daido": [`<rect x="294" y="46" width="90" height="120" fill="#6b4a30" ${K}/><rect x="300" y="52" width="78" height="108" fill="#3b2a1e"/><rect x="296" y="50" width="86" height="40" fill="#2f6fb0" ${K}/><path d="M325 50v40M354 50v40" stroke="#fff" stroke-width="2"/>`],
    "mise.seki": [`<rect x="282" y="190" width="40" height="8" rx="2" fill="#6b4a30" ${K}/><path d="M288 198v22M316 198v22" stroke="#6b4a30" stroke-width="4"/><path d="M350 186v26M340 202l10 10 10-10" fill="none" stroke="#1d2742" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`],
    "mise.deguchi": [`<rect x="10" y="168" width="100" height="56" rx="6" fill="#7a9a7e" ${K}/>${ARROW(60, 176)}`],
    "chubo.sara": [PRATOS(SUJO), PRATOS(SUJO + ESPUMA), "sabon", PRATOS(BRILHO), "w-sara"],
    "chubo.suponji": [`<rect x="186" y="126" width="48" height="28" rx="6" fill="#f2d64e" ${K}/><g fill="#c9a82c"><circle cx="200" cy="136" r="2"/><circle cx="214" cy="144" r="2"/><circle cx="224" cy="134" r="2"/></g>`],
    "chubo.senzai": [`<rect x="276" y="116" width="24" height="52" rx="5" fill="#6fb36f" ${K}/><rect x="282" y="100" width="12" height="18" fill="#fff" ${K}/><rect x="278" y="132" width="20" height="16" fill="#fff"/>`],
    "chubo.backk": [PORTA(330, 50, 56, 130, "#a77b50")],
    "hall.teburu": [`<path d="M44 114v44M186 114v44" stroke="#8b6b4a" stroke-width="6"/><rect x="30" y="100" width="170" height="14" rx="3" fill="#8b6b4a" ${K}/><g fill="#7a5a3a" opacity=".6"><circle cx="70" cy="98" r="4"/><circle cx="110" cy="99" r="3"/><circle cx="150" cy="98" r="5"/></g>`,
      `<path d="M44 114v44M186 114v44" stroke="#8b6b4a" stroke-width="6"/><rect x="30" y="100" width="170" height="14" rx="3" fill="#a77b50" ${K}/><path d="M60 104h40" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M168 82l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#f5d36a"/>`, "w-teburu"],
    "hall.yuka4": [`<g fill="#6b4a30" opacity=".35"><ellipse cx="80" cy="196" rx="22" ry="8"/><ellipse cx="170" cy="210" rx="30" ry="9"/><ellipse cx="240" cy="190" rx="18" ry="7"/></g>`,
      `<path d="M70 194l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#f5d36a"/><path d="M200 204l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="#f5d36a"/>`, "w-yuka4"],
    "hall.taoru": [`<path d="M258 52v12" stroke="#8d979f" stroke-width="3"/><rect x="236" y="64" width="44" height="42" rx="4" fill="#fff" ${K}/><path d="M236 78h44M236 92h44" stroke="#bfe3f4" stroke-width="3"/>`],
    "hall.backh": [PORTA(320, 50, 64, 130, "#a77b50")]
  };
  SCENES.forEach(sc => sc.objs.forEach(o => { const a = ART[sc.id + "." + o.id]; if (a) { o.art = a[0]; if (a[1]) { o.art2 = a[1]; o.on = a[2]; } if (a[3]) { o.art3 = a[3]; o.on3 = a[4]; } } }));

  // Refeição: a tigela de cada pedido aparece cheia (o-X) e, depois de comer (e-X), vazia, com os hashi sobre a borda.
  const VAPOR = `<path d="M174 170q-4-8 0-14M190 170q-4-8 0-14M206 170q-4-8 0-14" fill="none" stroke="#b9bfc7" stroke-width="2"/>`;
  const TIGELA = (cor, larg) => `<path d="M${190 - larg} 178h${larg * 2}q-3 26-${larg} 26t-${larg}-26z" fill="#fff" ${K}/><path d="M${194 - larg} 186h${larg * 2 - 8}" stroke="${cor}" stroke-width="3"/>`;
  const HASHI = `<path d="M158 172L226 167M160 176L228 171" stroke="#8b6b4a" stroke-width="2.2" stroke-linecap="round"/>`;
  const REFEICAO = {
    ramen: [TIGELA("#e5483c", 40) + `<ellipse cx="190" cy="178" rx="40" ry="5" fill="#d9a05b" ${K}/><path d="M164 178q6-6 12 0t12 0t12 0t12 0" fill="none" stroke="#f5e6a8" stroke-width="2.5"/><circle cx="206" cy="176" r="5" fill="#fff" ${K}/><path d="M203 176q3-3 6 0" fill="none" stroke="#e58b8b" stroke-width="1.5"/><rect x="214" y="170" width="9" height="11" fill="#1f2d24"/><path d="M170 166L204 179M178 164L210 177" stroke="#8b6b4a" stroke-width="2.2" stroke-linecap="round"/>` + VAPOR,
      TIGELA("#e5483c", 40) + `<ellipse cx="190" cy="178" rx="40" ry="5" fill="#e9e1d2" ${K}/><circle cx="178" cy="179" r="1.6" fill="#d9a05b"/><circle cx="196" cy="180" r="1.3" fill="#d9a05b"/>` + HASHI],
    udon: [TIGELA("#2f6fb0", 44) + `<ellipse cx="190" cy="178" rx="44" ry="5" fill="#e8c98a" ${K}/><path d="M160 177h14M172 180h16M186 177h14M198 180h16" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><g fill="#6fb36f"><circle cx="170" cy="176" r="1.8"/><circle cx="204" cy="176" r="1.8"/><circle cx="215" cy="179" r="1.8"/></g><rect x="180" y="173" width="14" height="8" rx="2" fill="#b9763a" ${K}/><path d="M170 166L204 179M178 164L210 177" stroke="#8b6b4a" stroke-width="2.2" stroke-linecap="round"/>` + VAPOR,
      TIGELA("#2f6fb0", 44) + `<ellipse cx="190" cy="178" rx="44" ry="5" fill="#e9e1d2" ${K}/><circle cx="176" cy="179" r="1.6" fill="#e8c98a"/><circle cx="200" cy="180" r="1.3" fill="#e8c98a"/>` + HASHI],
    onigiri: [`<ellipse cx="190" cy="204" rx="48" ry="8" fill="#fff" ${K}/><path d="M156 203l15-28 15 28z" fill="#fff" ${K}/><path d="M194 203l15-28 15 28z" fill="#fff" ${K}/><path d="M164 196h14l3 7h-20zM202 196h14l3 7h-20z" fill="#1f2d24"/><path d="M174 168q-4-8 0-14M206 168q-4-8 0-14" fill="none" stroke="#b9bfc7" stroke-width="2"/>`,
      `<ellipse cx="190" cy="204" rx="48" ry="8" fill="#fff" ${K}/><g fill="#f4f0e6" stroke="#cfc6b0" stroke-width=".8"><ellipse cx="172" cy="203" rx="3" ry="1.5"/><ellipse cx="190" cy="205" rx="3" ry="1.5"/><ellipse cx="206" cy="203" rx="3" ry="1.5"/></g><path d="M160 200L226 197" stroke="#8b6b4a" stroke-width="2.2" stroke-linecap="round"/>`]
  };
  const gohan = SCENES[1].objs.find(o => o.id === "gohan");
  gohan.lay = [];
  Object.keys(REFEICAO).forEach(id => { gohan.lay.push(["o-" + id, REFEICAO[id][0], "e-" + id]); gohan.lay.push(["e-" + id, REFEICAO[id][1]]); });
  // O dono sorri de boca aberta depois que você paga.
  SCENES[1].objs.find(o => o.id === "tenshu").lay = [["paid", `<path d="M189 74q7 10 14 0z" fill="#8b2a2a" ${K}/><path d="M192 77q4 3 8 0" fill="none" stroke="#e58b8b" stroke-width="1.5"/>`]];

  A.addMission({
    id: "m4", title: "O restaurante", level: "N5/N4", unlock: ["m3"], first: "machi", scenes: SCENES, money: true,
    blurb: "Com fome e sem dinheiro: leia a placa, peça uma refeição e trabalhe para pagar a conta.",
    endMsg: "Você comeu, pagou e fez um amigo: o dono do restaurante."
  });
})(typeof AVENTURA !== "undefined" ? AVENTURA : require("./aventura.js"));

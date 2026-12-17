// Aventura do alien, Missão 8: "Cozinhar" (N5/N4). Ligar, anotar a receita, fazer a オムレツ, comer e passar mal (sempre).
(function (A) {
  const { O, R, S, K } = A.H;
  const box = (x, y, w, h, c, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r || 4}" fill="${c}" ${K}/>`;
  const el = (x, y, rx, ry, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" ${K}/>`;
  const line = (d, c, w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w || 3}" stroke-linecap="round"/>`;
  const room = (wall, floor, extra) => `<rect width="400" height="240" fill="${wall}"/><rect y="165" width="400" height="75" fill="${floor}"/>` + line("M0 165H400", "#1d2742", 1.5) + extra;
  const night = (x, y) => box(x, y, 86, 62, "#24325c") + el(x + 62, y + 18, 9, 9, "#ffe08a") + line(`M${x + 43} ${y}v62M${x} ${y + 31}h86`, "#f4efe2", 4);
  const D = (id, w, pt, x, y, wd, h, art, ex) => O(id, w, pt, x, y, wd, h, "#d9c4a0", `${w}|${pt}/です|です|é。`, Object.assign({ art }, ex || {}));
  const door = (id, w, pt, x, go, ex) => D(id, w, pt, x, 58, 48, 107, box(x, 58, 48, 107, "#a77b50") + box(x + 8, 68, 32, 40, "#c99a68") + el(x + 39, 118, 3, 3, "#f2c14e"), Object.assign({ go }, ex || {}));
  const scn = id => A.mission("m2").scenes.concat(A.mission("m3").scenes).find(x => x.id === id);
  const art = (sc, id) => scn(sc).objs.find(o => o.id === id).art;
  const PAN = el(270, 118, 23, 9, "#3b404c") + el(270, 115, 23, 8, "#59606e") + line("M292 117h14", "#1d2742", 6);
  const POUR = PAN + el(270, 115, 18, 5, "#ffe9a0");
  const OMUP = el(270, 113, 17, 6, "#ffd257");
  const FIRE = `<path d="M254 130q4-12 8 0q4-13 8 0q4-12 8 0z" fill="#ff8a3d" ${K}/>`;
  const OMU = (x, y) => el(x, y + 4, 30, 8, "#fff") + el(x, y, 20, 9, "#ffd257") + line(`M${x - 11} ${y - 2}q6 5 11 0t11 0`, "#d6452f", 3);
  const BOWL = c => `<path d="M204 104h44q-3 22-22 22t-22-22z" fill="#8fb8de" ${K}/>` + el(226, 104, 22, 4, c || "#dcebf7");
  const R1 = (need, not, extra) => ({ t: "はい|はい|sim、/分かりました|わかりました|entender (分かる)。", pt: "Sim, entendi.", need, not, set: ["rec"].concat(extra || []), say: "頑張って|がんばって|dar o melhor ください|ください|por favor！", spt: "Boa sorte!", end: false });

  const dai = S("dai8", "A cozinha à noite", "#e8dcc0", "#b58a5c", "As compras estão na bancada. O alien quer cozinhar, mas não sabe como.",
    "料理|りょうり|cozinha/の/作り方|つくりかた|modo de fazer/を/聞きたい。|ききたい|querer perguntar", "Quero perguntar como se faz.", ["rec"], [
      D("denwa8", "電話|でんわ", "telefone", 112, 44, 40, 36, box(114, 46, 26, 34, "#c0392b", 6) + line("M119 52h16", "#fff") + line("M146 50v24", "#c0392b", 9) + line("M127 80q4 14 19-6", "#1d2742", 1.5), { ly: -38 }),
      D("reizou8", "冷蔵庫|れいぞうこ", "geladeira", 20, 120, 80, 70, art("daidokoro", "reizouko"), { ly: 16 }),
      D("kami8", "紙|かみ", "papel (a receita)", 36, 56, 46, 52, box(38, 58, 42, 48, "#fff") + el(59, 60, 4, 4, "#d6452f") + line("M44 72h30M44 82h30M44 92h20", "#8a93a8", 2), { show: "rec" }),
      D("tamago8", "卵|たまご", "ovo", 108, 92, 30, 34, el(123, 111, 11, 15, "#fff3dc"), { take: 1, ly: 34 }),
      D("gyunyu8", "牛乳|ぎゅうにゅう", "leite", 140, 76, 30, 50, box(143, 88, 24, 38, "#fff") + `<path d="M143 88l12-11 12 11z" fill="#5b9bd5" ${K}/>`, { take: 1, ly: -40 }),
      D("bata8", "バター|ばたー", "manteiga", 172, 104, 30, 22, box(172, 108, 30, 18, "#ffe27a"), { take: 1, ly: 36 }),
      D("boru8", "ボウル|ぼうる", "tigela", 204, 98, 44, 28, BOWL(), { take: 1, ly: -30, art2: BOWL("#fff1c9"), on: "milk", art3: BOWL("#ffd257"), on3: "mix" }),
      D("furai8", "フライパン|ふらいぱん", "frigideira", 250, 106, 56, 22, PAN, { ly: -52, lay: [["butter", box(263, 111, 14, 7, "#ffe27a"), "poured"], ["poured", POUR, "yaketa"], ["yaketa", OMUP, "keshita"]] }),
      D("konro8", "コンロ|こんろ", "fogão", 246, 130, 54, 30, el(262, 145, 6, 6, "#59606e") + el(284, 145, 6, 6, "#59606e"), { lay: [["hi", FIRE, "keshita"]], ly: 14 }),
      D("omu8", "オムレツ|おむれつ", "omelete", 246, 100, 50, 24, OMU(270, 111), { show: "keshita", take: 1, ly: -24 }),
      D("toima8", "居間|いま", "sala", 310, 40, 80, 130, art("daidokoro", "heya"), { go: "ima8" })], [
      R("取る", "boru8", "", { not: ["mix"], say: "先|さき|primeiro/に/混ぜます。|まぜます|misturar" }),
      R("入れる", "furai8", "boru8", { need: ["hi"], set: ["poured"], use: 1, say: "卵|たまご|ovo/を/フライパン|ふらいぱん|frigideira/に/入れました|いれました|colocar (入れる)。" }),
      R("入れる", "furai8", "boru8", { say: "先|さき|primeiro/に/バター|ばたー|manteiga/と/火|ひ|fogo です|です|é。" }),
      R("話す", "denwa8", "", { not: ["rec"], dn: "r1" }),
      R("見る", "kami8", "", { say: "卵|たまご|ovo、/牛乳|ぎゅうにゅう|leite、/混ぜる|まぜる|misturar、/バター|ばたー|manteiga、/火|ひ|fogo、/ボウル|ぼうる|tigela/を/入れる|いれる|colocar、/焼く|やく|fritar、/火|ひ|fogo/を/消す|けす|desligar。" }),
      R("見る", "furai8", "", { need: ["g:trabalhou"], not: ["yaketa"], say: "ラーメン屋|らーめんや|casa de ramen/で/洗いました|あらいました|lavar。" }),
      R("割る", "", "tamago8", { need: ["rec"], set: ["egg"], use: 1, say: "卵|たまご|ovo/を/割りました|わりました|quebrar (割る)。" }),
      R("割る", "", "tamago8", { say: "まだ|まだ|ainda/作り方|つくりかた|modo de fazer/が/分かりません。|わかりません|não saber" }),
      R("入れる", "boru8", "gyunyu8", { need: ["egg"], set: ["milk"], use: 1, say: "牛乳|ぎゅうにゅう|leite/を/入れました|いれました|colocar (入れる)。" }),
      R("入れる", "boru8", "gyunyu8", { say: "卵|たまご|ovo/が/先|さき|primeiro/です。" }),
      R("混ぜる", "boru8", "", { need: ["milk"], not: ["mix"], set: ["mix"], say: "よく|よく|bem/混ぜました。|まぜました|misturar (混ぜる)" }),
      R("混ぜる", "boru8", "", { not: ["mix"], say: "卵|たまご|ovo/と/牛乳|ぎゅうにゅう|leite/が/要ります。|いります|ser preciso" }),
      R("入れる", "furai8", "bata8", { need: ["mix"], set: ["butter"], use: 1, say: "バター|ばたー|manteiga/を/入れました|いれました|colocar (入れる)。" }),
      R("入れる", "furai8", "bata8", { say: "まず|まず|primeiro/混ぜます。|まぜます|misturar" }),
      R("つける", "konro8", "", { need: ["butter"], not: ["hi"], set: ["hi"], say: "火|ひ|fogo/を/つけました。|つけました|acender (つける)" }),
      R("つける", "konro8", "", { not: ["hi"], say: "バター|ばたー|manteiga/が/先|さき|primeiro/です。" }),
      R("焼く", "furai8", "", { need: ["poured"], not: ["yaketa"], set: ["yaketa"], say: "オムレツ|おむれつ|omelete/を/焼きました|やきました|fritar (焼く)。" }),
      R("焼く", "furai8", "", { not: ["yaketa"], say: "まだ|まだ|ainda/熱くないです。|あつくないです|não estar quente" }),
      R("消す", "konro8", "", { need: ["yaketa"], not: ["keshita"], set: ["keshita"], say: "火|ひ|fogo/を/消しました|けしました|desligar (消す)。" })],
    ["電話|でんわ|telefone/で/話します。|はなします|falar", "紙|かみ|papel/を/見ます。|みます|ver", "焼いた|やいた|depois de fritar/後|あと|depois、/火|ひ|fogo/を/消します。|けします|desligar"]);
  dai.g2 = ["オムレツ|おむれつ|omelete/を/作りたい。|つくりたい|querer fazer", "Quero fazer uma omelete.", ["got:omu8"]];
  dai.dlg = { r1: { say: "もしもし|もしもし|alô、/さくら|さくら|Sakura/です。/どうしました|どうしました|o que houve？", pt: "Alô, é a Sakura. O que houve?", ch: [
    { t: "料理|りょうり|cozinha/を/教えて|おしえて|ensinar ください|ください|por favor。", pt: "Me ensine a cozinhar, por favor.", go: "r2" }] },
    r2: { say: "オムレツ|おむれつ|omelete/は/簡単|かんたん|fácil/です。/卵|たまご|ovo/と/牛乳|ぎゅうにゅう|leite/を/混ぜて、|まぜて|misturar/焼きます。|やきます|fritar", pt: "Omelete é fácil. Misture ovo e leite e frite.", ch: [
      R1([], []), Object.assign(R1(["g:purin"], [], ["visita"]), { t: "プリン|ぷりん|pudim/が/あります。|あります|haver", pt: "Tenho um pudim para você.", say: "じゃあ|じゃあ|então、/行きます|いきます|ir！", spt: "Então vou aí!" })] } };

  const sak = A.mission("m6").scenes.reduce((a, s) => a.concat(s.objs), []).find(o => o.id === "sakura6");
  const girl = `<g transform="translate(${36 - sak.x} ${62 - sak.y})">${sak.art}</g>`;
  const ima = S("ima8", "A sala", "#d9cbb0", "#a98a62", "A mesa está posta para o jantar.",
    "オムレツ|おむれつ|omelete/を/食べたい。|たべたい|querer comer", "Quero comer a omelete.", ["ate"], [
      D("teburu8", "テーブル|てーぶる", "mesa", 120, 150, 160, 62, box(128, 196, 12, 26, "#6e4a2e") + box(260, 196, 12, 26, "#6e4a2e") + el(200, 186, 80, 20, "#a0714a") + el(92, 214, 30, 9, "#c0574f") + el(308, 214, 30, 9, "#c0574f"), { ly: 30 }),
      D("meshi8", "オムレツ|おむれつ", "omelete", 168, 162, 64, 32, OMU(200, 178) + line("M236 176l22 10M240 172l22 10", "#8b5e3c"), { show: "served", ly: -32, art2: el(200, 182, 30, 8, "#fff"), on: "ate" }),
      D("mado8", "窓|まど", "janela", 156, 34, 86, 62, night(156, 34)),
      D("sakura8", "女の人|おんなのひと", "mulher (a Sakura)", 36, 62, sak.wd, sak.h, girl, { show: "visita" }),
      door("todai8", "台所|だいどころ", "cozinha", 286, "dai8"),
      door("toheya8", "部屋|へや", "quarto", 344, "heya8", { lock: "ate" })], [
      R("置く", "teburu8", "omu8", { set: ["served"], use: 1, say: "テーブル|てーぶる|mesa/に/置きました。|おきました|colocar (置く)" }),
      R("食べる", "meshi8", "", { not: ["ate"], set: ["ate"], gset: ["tabeta"], say: "おいしい|おいしい|gostoso！…/くしゃみ|くしゃみ|espirro！/お腹|おなか|barriga/が/痛い|いたい|doer です|です|é。" }),
      R("あげる", "sakura8", "purin8", { use: 1, gset: ["purin-ageta"], say: "ありがとう|ありがとう|obrigado！/大丈夫|だいじょうぶ|tudo bem ですか|ですか|é?。" }),
      R("見る", "mado8", "", { need: ["g:naoshita"], say: "窓|まど|janela/は/直りました。|なおりました|ser consertado" })],
    ["台所|だいどころ|cozinha/で/料理|りょうり|cozinhar/します。|します|fazer", "オムレツ|おむれつ|omelete/を/食べます。|たべます|comer"]);
  ima.bg = scn("asa").bg;
  const heya = S("heya8", "O quarto", "#8a90b0", "#6d5a48", "O alien está com febre.",
    "気持ち悪い。|きもちわるい|enjoado", "Estou me sentindo mal.", ["neta"], [
      D("futon8", "布団|ふとん", "futon", 110, 160, 180, 62, box(110, 176, 180, 44, "#f4efe2", 14) + el(146, 190, 24, 13, "#fff") + box(172, 174, 116, 46, "#6f8fd0", 12), { ly: 14, art2: box(110, 176, 180, 44, "#f4efe2", 14) + el(146, 190, 24, 13, "#fff") + `<g transform="translate(178 190) rotate(-90) scale(1.25)">${A.ALIEN}</g>` + box(166, 170, 122, 50, "#6f8fd0", 14) + line("M168 172v46", "#f4efe2", 8), on: "neta" }),
      D("keitai8", "電話|でんわ", "telefone", 300, 188, 34, 36, box(306, 190, 22, 32, "#2f3650", 5) + box(309, 194, 16, 22, "#9fd8f0", 2)),
      door("heyaima", "居間|いま", "sala", 220, "ima8")], [
      R("寝る", "futon8", "", { not: ["neta"], set: ["neta"], say: "寝ました。|ねました|deitar/熱|ねつ|febre/が/あります。|あります|haver" }),
      R("話す", "keitai8", "", { need: ["neta"], dn: "f1" }),
      R("話す", "keitai8", "", { say: "まず|まず|primeiro/寝ます。|ねます|deitar" })],
    ["布団|ふとん|futon/で/寝ます。|ねます|deitar", "電話|でんわ|telefone/で/話します。|はなします|falar"]);
  heya.bg = scn("heya").bg;
  const bye = (need, not, say, spt) => ({ t: "はい|はい|sim、/お願いします。|おねがいします|por favor", pt: "Sim, por favor.", need, not, say, spt, end: true });
  heya.dlg = { f1: { say: "もしもし？|もしもし|alô/どうしました|どうしました|o que houve？", pt: "Alô? O que houve?", ch: [{ t: "気持ち悪い|きもちわるい|enjoado です|です|é。/熱|ねつ|febre/も|も|também/あります。|あります|haver", pt: "Estou enjoado. Também tenho febre.", go: "f2" }] },
    f2: { say: "花粉症|かふんしょう|alergia a pólen ですか？|ですか|é?/明日、|あした|amanhã/病院|びょういん|hospital/へ|へ|para/行きましょう。|いきましょう|vamos", pt: "É alergia a pólen? Amanhã vamos ao hospital.", ch: [
      bye([], [], "お大事に。|おだいじに|melhoras", "Melhoras."),
      Object.assign(bye(["g:sakura-chikai"], [], "私|わたし|eu/も|も|também/行きます。|いきます|ir", "Eu vou junto."), { t: "一緒に|いっしょに|juntos/来て|きて|vir ください|ください|por favor。", pt: "Venha comigo, por favor." })] } };
  dai.bg = scn("daidokoro").bg + art("daidokoro", "reizouko") + box(104, 134, 198, 56, "#b58a5c") + box(100, 124, 206, 12, "#dfe3e8") + line("M170 140v46M236 140v46M128 156h18M194 156h18", "#6e4a2e") + box(214, 50, 64, 6, "#8b6b4a");
  // プリン comprado na Missão 7: está na cozinha
  dai.objs.push(D("purin8", "プリン|ぷりん", "pudim", 228, 18, 36, 32, `<path d="M234 50l5-24h16l5 24z" fill="#ffd978" ${K}/>` + el(247, 26, 9, 4, "#8a4b22"), { show: "g:purin", take: 1, ly: -20 }));

  A.addMission({ id: "m8", title: "Cozinhar", level: "N5/N4", blurb: "Peça uma receita por telefone e faça o jantar.", endMsg: "A comida não caiu bem. Amanhã é dia de hospital.", unlock: ["m7"], endGm: ["tabeta"], first: "dai8", scenes: [dai, ima, heya] });
})(typeof AVENTURA !== "undefined" ? AVENTURA : require("./aventura.js"));

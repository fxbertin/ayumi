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
  const BG_SOTO = `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ccbee"/><stop offset="1" stop-color="#e6f4fb"/></linearGradient></defs>
<rect width="400" height="240" fill="url(#sk)"/>
<circle cx="338" cy="34" r="15" fill="#ffe08a" stroke="#1d2742" stroke-width="1.5"/>
<g fill="#fff" stroke="#1d2742" stroke-width="1.2"><path d="M120 46q-2-12 12-12 6-10 20-4 14-2 16 10 10 2 8 10H118q-4-2 2-4z"/><path d="M250 70q0-9 10-9 5-7 15-3 10 0 11 8 8 1 6 7h-46q-3-2 4-3z"/></g>
<path d="M0 150Q70 112 160 148T400 140V240H0Z" fill="#b5dca0" stroke="#1d2742" stroke-width="1.2"/>
<rect y="165" width="400" height="75" fill="#8fcb7a"/><path d="M0 165H400" stroke="#1d2742" stroke-width="1.2"/>
<g stroke="#5e9e52" stroke-width="2" fill="none"><path d="M20 200l-3-8m3 8l3-8m-3 8v-9"/><path d="M150 214l-3-8m3 8l3-8m-3 8v-9"/><path d="M380 205l-3-8m3 8l3-8m-3 8v-9"/><path d="M230 225l-3-8m3 8l3-8m-3 8v-9"/></g>

<g transform="rotate(-18 28 140)"><ellipse cx="28" cy="140" rx="30" ry="12" fill="#c9d3dd" stroke="#1d2742" stroke-width="1.5"/><path d="M14 132q14-16 28 0z" fill="#9ed8f0" stroke="#1d2742" stroke-width="1.5"/></g>
<g fill="#b9bfc7" stroke="#1d2742" stroke-width="1"><circle cx="30" cy="112" r="6"/><circle cx="38" cy="98" r="8"/><circle cx="50" cy="82" r="10" opacity=".8"/></g>
<path d="M-10 182Q22 132 74 182Z" fill="#7fc06b" stroke="#1d2742" stroke-width="1.5"/>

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
        O("kasa", "傘|かさ", "guarda-chuva", 300, 60, 30, 130, "#3aa6a6", "傘|かさ|guarda-chuva/が/あります|あります|haver。"),
        O("kagi", "鍵|かぎ", "chave", 70, 205, 40, 22, "#d9b44a", "小さい|ちいさい|pequeno/鍵|かぎ|chave/です。", { show: "kutsu", take: 1 }),
        O("ima", "居間|いま", "sala", 300, 150, 80, 70, "#7a9a7e", "ここ|ここ|aqui/が/居間|いま|sala/です。", { show: "doa", go: "ima", lock: "doa" })], [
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
        O("jaguchi", "蛇口|じゃぐち", "torneira", 150, 90, 60, 40, "#cfd6dc", "蛇口|じゃぐち|torneira/の/音|おと|som/が/します|します|haver (som)。"),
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
  const api = { FW, VERBS, SCENES, FAIL, LOCKED, parse, strip, plain, scene, find, init, has, shown, play };
  if (typeof module !== "undefined") module.exports = api;
  return api;
})();

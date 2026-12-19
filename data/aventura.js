// Aventura do alien (aventura.html): MOTOR e peças compartilhadas. Cada missão fica em data/av-mN.js e se registra com AVENTURA.addMission.
// Funciona no navegador e em node (valaventura.js).
// Linha de japonês: palavras separadas por "/", cada uma "texto|leitura|significado/..." (leitura sempre; significado vazio só em FW). A pontuação "。" fica colada na palavra.
// Missão: { id, title, level, blurb, endMsg, unlock:[ids de missões], first:id da cena inicial, intro:true (abertura animada), scenes }.
// Cena: goal = objetivo em japonês (goalPt = tradução), done = marca (ou lista de marcas) que cumpre o objetivo, g2 = [goal, goalPt, marca ou lista de marcas] (2ª etapa, aparece depois da 1ª), hints = pistas em camadas.
// Objeto: show = só aparece com esta marca; take = vai para a mochila (keep = continua na mochila na missão seguinte); go + lock = saída para outra cena DA MESMA MISSÃO, travada até a marca lock; look = pista em japonês (見る).
//   art = desenho; art2 + on = desenho com a marca on; art3 + on3 = desenho com a marca on3 (3º estágio).
//   lay = [[marca, arte, marca que apaga a camada (opcional)], ...]: camadas desenhadas POR CIMA da arte quando a marca vale (várias ao mesmo tempo); lx, ly = deslocamento horizontal e vertical do rótulo do modo Fácil (evita rótulos sobrepostos).
// Verbo de item com 5º valor "t" (使う, あげる): toca no item, escolhe o verbo e depois toca no alvo. need/not aceitam "g:marca" para marcas globais.
// Regra: v verbo, o objeto, it item usado (use:1 = o item sai da mochila); need/not = marcas exigidas/proibidas; set = marcas que passam a valer; gset = marcas GLOBAIS (valem em todas as missões); say = resposta em japonês; end = fim da missão.
// Efeitos extras (regra ou escolha): earn = ganha ienes, pay = paga ienes (o saldo s.yen é GLOBAL, como done e gm), dn = abre uma conversa.
// Missão: money:true mostra o saldo em ¥.
// 取る (objeto take) e 行く (objeto go) têm resposta automática; 見る sem regra mostra o look. Qualquer outra ação: FAIL.
// Ids de cenas e de objetos são únicos em TODAS as missões (a mochila guarda só o id do item).
const AVENTURA = (() => {
  const K = 'stroke="#1d2742" stroke-width="1.5"';
  const FW = { "は": "partícula de tópico", "を": "objeto direto", "に": "destino / lugar", "で": "lugar da ação", "が": "sujeito", "の": "de / posse", "と": "e", "です": "é / são (educado)", "おやすみなさい": "boa noite" };
  // [verbo, leitura, significado, para quê: o = objeto da cena, i = item da mochila]
  const VERBS = [["撃つ", "うつ", "atirar", "o"], ["指す", "さす", "apontar", "o"], ["測る", "はかる", "medir", "i"], ["見る", "みる", "ver / olhar", "oi"], ["取る", "とる", "pegar", "o"], ["開ける", "あける", "abrir", "o"], ["使う", "つかう", "usar", "i", "t"], ["飲む", "のむ", "beber", "i"], ["行く", "いく", "ir", "o"], ["つける", "つける", "ligar / acender / pôr", "oi"], ["寝る", "ねる", "dormir", "o"], ["着る", "きる", "vestir (parte de cima)", "i"], ["履く", "はく", "calçar / vestir (parte de baixo)", "i"], ["被る", "かぶる", "pôr na cabeça", "i"], ["話す", "はなす", "falar", "o"], ["洗う", "あらう", "lavar", "o"], ["拭く", "ふく", "limpar / passar pano", "o"], ["食べる", "たべる", "comer", "o"], ["直す", "なおす", "consertar", "o"], ["切る", "きる", "cortar", "o"], ["貼る", "はる", "colar", "o"], ["打つ", "うつ", "pregar / bater", "o"], ["鳴らす", "ならす", "tocar (campainha)", "o"], ["呼ぶ", "よぶ", "chamar", "o"], ["あげる", "あげる", "dar", "i", "t"], ["割る", "わる", "quebrar", "i"], ["入れる", "いれる", "colocar", "i", "t"], ["混ぜる", "まぜる", "misturar", "o"], ["焼く", "やく", "fritar", "o"], ["消す", "けす", "apagar / desligar", "o"], ["置く", "おく", "colocar na mesa", "i", "t"], ["座る", "すわる", "sentar-se", "o"], ["注ぐ", "そそぐ", "servir (chá)", "i", "t"], ["脱ぐ", "ぬぐ", "tirar (roupa / calçado)", "o"], ["入る", "はいる", "entrar (na água)", "o"], ["乗る", "のる", "embarcar", "o"]];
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
  // Monte de galhos e folhas sobre a nave (origem no centro da nave): a abertura termina com a nave caída; a Missão 1 a esconde e a Missão 2 já a mostra escondida.
  const MOUND = `<path d="M-36 16Q-34 -16 0 -22Q34 -16 36 16Z" fill="#6fb36f" ${K}/><g fill="#58a058"><circle cx="-16" cy="-4" r="7"/><circle cx="8" cy="-11" r="8"/><circle cx="22" cy="2" r="6"/><circle cx="-4" cy="6" r="6"/></g><g stroke="#8b6b4a" stroke-width="3" stroke-linecap="round"><path d="M-34 14L-10 -16M-20 16L12 -18M12 16L34 -8"/></g>`;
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
  // Campanha: cada missão se registra com addMission (data/av-m*.js).
  const MISSIONS = [];
  const addMission = m => { MISSIONS.push(m); };
  const mission = id => MISSIONS.find(m => m.id === id) || null;
  const allScenes = () => MISSIONS.reduce((a, m) => a.concat(m.scenes), []);
  const parse = s => s.split("/").map(p => { const a = p.split("|"); return { t: a[0], r: a[1] || "", m: a[2] || "" }; });
  const strip = t => t.replace(/。$/, "");
  const plain = s => parse(s).map(x => x.t).join("");
  const scene = id => allScenes().find(x => x.id === id);
  const find = id => { for (const c of allScenes()) { const o = c.objs.find(x => x.id === id); if (o) return o; } return null; };
  const has = (s, f) => f.startsWith("g:") ? (s.gm || []).includes(f.slice(2)) : s.fl.includes(f); // "g:marca" = marca GLOBAL (de missões anteriores)
  const shown = (sc, s) => sc.objs.filter(o => (!o.show || has(s, o.show)) && !(o.take && has(s, "got:" + o.id)));
  const doneOk = (sc, s) => !!sc.done && [].concat(sc.done).every(f => has(s, f));
  // Objetivo mostrado na cena: etapa 1 e, cumprida, a etapa 2 (g2). done = a etapa mostrada está cumprida.
  const goalOf = (sc, s) => (sc.g2 && doneOk(sc, s)) ? { goal: sc.g2[0], goalPt: sc.g2[1], done: [].concat(sc.g2[2]).every(f => has(s, f)) } : { goal: sc.goal, goalPt: sc.goalPt, done: doneOk(sc, s) };
  // Começa (ou recomeça) uma missão: marcas e mochila da missão zeram (menos itens "keep"); missões concluídas (done) e marcas globais (gm) continuam.
  // Mission.carry: itens que o alien traz no bolso ao começar a missão, conforme as marcas globais: [{ it, need: [marcas globais], not: [marcas globais] }]. Vale também ao recomeçar.
  const start = (s, mid) => {
    const gm = ((s && s.gm) || []).slice(), m = mission(mid);
    const inv = ((s && s.inv) || []).filter(i => (find(i) || {}).keep);
    ((m && m.carry) || []).forEach(c => { if ((c.need || []).every(f => gm.includes(f)) && !(c.not || []).some(f => gm.includes(f)) && !inv.includes(c.it)) inv.push(c.it); });
    return { v: 3, m: mid, sc: m.first, fl: [], inv, end: false, hn: 0, done: ((s && s.done) || []).slice(), gm, yen: (s && s.yen) || 0, dn: "" };
  };
  const init = () => start(null, MISSIONS[0].id);
  const unlocked = (s, m) => (m.unlock || []).every(id => s.done.includes(id));
  const nextOf = id => { const i = MISSIONS.findIndex(m => m.id === id); return i >= 0 && i + 1 < MISSIONS.length ? MISSIONS[i + 1] : null; };
  // Conversa: sc.dlg = { nó: { say, pt, ch: [ { t, pt, need, not, ymin, ymax, pay, earn, set, gset, go (nó), end, say (resposta) } ] } }. Uma regra com dn abre o nó; enquanto s.dn existe só valem as escolhas (a = { ch: índice }).
  const TALKING = "話|はなし|conversa/の/途中|とちゅう|meio/です。";
  const choiceOk = (s, c) => (c.need || []).every(f => has(s, f)) && !(c.not || []).some(f => has(s, f)) && (c.ymin === undefined || (s.yen || 0) >= c.ymin) && (c.ymax === undefined || (s.yen || 0) <= c.ymax);
  const node = s => { const sc = s.dn ? scene(s.sc) : null; return (sc && sc.dlg && sc.dlg[s.dn]) || null; };
  const choices = s => { const nd = node(s); return nd ? nd.ch.map((c, i) => ({ i, c })).filter(x => choiceOk(s, x.c)) : []; };
  // Verbos mostrados na cena: os básicos e os que alguma regra da cena usa.
  const BASIC = ["見る", "取る", "行く"];
  const sceneVerbs = sc => VERBS.filter(v => BASIC.includes(v[0]) || sc.rules.some(r => r.v === v[0]));
  // Tenta a ação a = { v, o?, it? }. Devolve { ok, say, state?, look?, moved? }. Não muda o estado recebido.
  function play(s, a) {
    const sc = scene(s.sc), it = a.it || "", o = a.o ? shown(sc, s).find(x => x.id === a.o) : null;
    const cp = () => ({ v: 3, m: s.m, sc: s.sc, fl: s.fl.slice(), inv: s.inv.slice(), end: false, hn: s.hn, done: s.done.slice(), gm: s.gm.slice(), yen: s.yen || 0, dn: "" });
    const eff = (n, r) => { // efeitos comuns a regras e a escolhas de diálogo
      (r.set || []).forEach(f => { if (!n.fl.includes(f)) n.fl.push(f); });
      (r.gset || []).forEach(f => { if (!n.gm.includes(f)) n.gm.push(f); });
      if (r.earn) n.yen += r.earn;
      if (r.pay) n.yen -= r.pay;
      if (r.end) { n.end = true; if (!n.done.includes(s.m)) n.done.push(s.m); }
      if (r.sc && a.ch !== undefined) { n.sc = r.sc; n.hn = 0; } // escolha que leva a outra cena (final da Missão 12)
    };
    if (s.dn || a.ch !== undefined) { // em conversa só valem as escolhas
      if (s.end || !s.dn) return { ok: false, say: FAIL };
      if (a.ch === undefined) return { ok: false, say: TALKING };
      const nd = node(s), c = nd && nd.ch[a.ch];
      if (!c || !choiceOk(s, c)) return { ok: false, say: FAIL };
      const n = cp(); eff(n, c); n.dn = c.end ? "" : (c.go || "");
      return { ok: true, state: n, say: c.say || "", talk: true };
    }
    if (s.end || (a.o && !o) || (it && !s.inv.includes(it))) return { ok: false, say: FAIL };
    const n = cp();
    const r = sc.rules.find(x => x.v === a.v && x.o === (a.o || "") && x.it === it && (x.need || []).every(f => has(s, f)) && !(x.not || []).some(f => has(s, f)));
    if (r) {
      eff(n, r);
      if (r.use && it) n.inv = n.inv.filter(x => x !== it); // use: o item usado sai da mochila (roupa vestida)
      if (r.dn) n.dn = r.dn; // abre uma conversa (nó da cena em sc.dlg)
      if (r.sc) { n.sc = r.sc; n.hn = 0; } // sc: a regra leva a outra cena (ex.: embarcar no trem), sem precisar escolher uma saída
      return { ok: true, state: n, say: r.say || "", talk: !!r.dn, moved: !!r.sc };
    }
    if (a.v === "見る" && (o || it)) return { ok: true, state: n, say: (o || find(it)).look, look: true };
    if (a.v === "取る" && o && o.take) { n.inv.push(o.id); n.fl.push("got:" + o.id); return { ok: true, state: n, say: `${o.w}|${o.pt}/を/取りました|とりました|pegar (取る)。` }; }
    if (a.v === "行く" && o && o.go) {
      if (o.lock && !has(s, o.lock) && (!o.lockAfter || has(s, o.lockAfter))) return { ok: false, say: o.lockSay || LOCKED, spt: o.lockPt || "" }; // lockAfter: a saída só trava depois desta marca (ex.: pediu a comida e ainda não pagou); lockSay/lockPt = resposta de quem trava
      n.sc = o.go; n.hn = 0; return { ok: true, state: n, say: `${o.w}|${o.pt}/に/行きます|いきます|ir (行く)。`, moved: true };
    }
    return { ok: false, say: FAIL };
  }
  const H = { O, R, S, K, BG_A, BG_B, UFO, SMOKE, MOUND };
  const api = { INTRO, ALIEN, H, FW, VERBS, MISSIONS, FAIL, LOCKED, addMission, mission, allScenes, parse, strip, plain, scene, find, init, start, unlocked, nextOf, has, shown, doneOk, goalOf, play, node, choices, choiceOk, sceneVerbs };
  if (typeof module !== "undefined") module.exports = api;
  return api;
})();

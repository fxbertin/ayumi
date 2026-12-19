// Valida a campanha da aventura: data/aventura.js (motor) + data/av-m*.js (uma missão por arquivo) + aventura.html. Uso: node valaventura.js (deve terminar com "erros 0").
// Confere: linhas (leitura nos kanji, significado nas palavras), objetos e verbos em data/words.js, regras e saídas coerentes, ids únicos entre missões,
// e explora, POR MISSÃO, todos os estados alcançáveis (BFS): o fim precisa ser alcançável de qualquer estado e todo objeto precisa poder ser usado.
const fs = require("fs"), path = require("path");
const A = require("./data/aventura.js");
const dir = path.join(__dirname, "data");
const arqs = fs.readdirSync(dir).filter(f => /^av-m\d+\.js$/.test(f)).sort((a, b) => parseInt(a.slice(4)) - parseInt(b.slice(4)));
arqs.forEach(f => require("./data/" + f));
const C = new Function(fs.readFileSync(path.join(dir, "words.js"), "utf8") + ";return CATEGORIES")();
const widx = new Set(); C.forEach(c => c.words.forEach(w => widx.add(w[0] + "|" + w[1])));
let erros = 0; const err = m => { erros++; console.log("ERRO: " + m); };
const KAN = /[\u4e00-\u9faf]/, SVGRUIM = /<svg|<script|href|url\((?!#)|\son[a-z]+=|<image/i;
const html = fs.readFileSync(path.join(__dirname, "aventura.html"), "utf8"), sw = fs.readFileSync(path.join(__dirname, "sw.js"), "utf8");
A.VERBS.forEach(v => { if (!widx.has(v[0] + "|" + v[1])) err("verbo fora de words.js: " + v[0] + "|" + v[1]); });
let linhas = 0, palavras = 0;
const linha = (s, onde) => {
  if (typeof s !== "string" || !s) return err("linha vazia em " + onde);
  linhas++;
  A.parse(s).forEach(w => {
    palavras++; const t = A.strip(w.t);
    if (!t) err("palavra vazia em " + onde);
    if (!w.r && KAN.test(t)) err(`kanji sem leitura "${t}" em ${onde}`);
    if (!w.m && !A.FW[t]) err(`"${t}" sem significado e fora de FW em ${onde}`);
  });
};
linha(A.FAIL, "FAIL"); linha(A.LOCKED, "LOCKED");
const arteRuim = (g) => g !== undefined && (typeof g !== "string" || SVGRUIM.test(g));
// ---- campanha: arquivos, ids de missões, cenas e objetos únicos
if (!arqs.length) err("nenhum data/av-m*.js");
if (A.MISSIONS.length !== arqs.length) err(`${arqs.length} arquivos de missão, mas ${A.MISSIONS.length} missões registradas`);
arqs.forEach(f => { if (!html.includes(`src="data/${f}"`)) err(`aventura.html não carrega data/${f}`); if (!sw.includes(`"data/${f}"`)) err(`sw.js (CORE) não tem data/${f}`); });
const mids = new Set(), todasCenas = new Set(), todosObjs = new Set(), gmDadas = new Set();
const gmAntes = {};
A.MISSIONS.forEach((m, i) => {
  gmAntes[m.id] = [...gmDadas];
  if (mids.has(m.id)) err("missão repetida: " + m.id); mids.add(m.id);
  if (!/^[a-z0-9-]{1,20}$/.test(m.id)) err("id de missão inválido: " + m.id);
  ["title", "level", "blurb", "endMsg"].forEach(k => { if (!m[k]) err(`missão ${m.id} sem ${k}`); });
  (m.unlock || []).forEach(u => { if (!A.MISSIONS.slice(0, i).some(x => x.id === u)) err(`missão ${m.id}: unlock "${u}" precisa ser uma missão anterior`); });
  if (!m.scenes.some(s => s.id === m.first)) err(`missão ${m.id}: cena inicial "${m.first}" não existe`);
  m.scenes.forEach(sc => {
    if (todasCenas.has(sc.id)) err("cena repetida entre missões: " + sc.id); todasCenas.add(sc.id);
    sc.objs.forEach(o => { if (todosObjs.has(o.id)) err("objeto repetido entre missões: " + o.id); todosObjs.add(o.id); });
    sc.rules.forEach(r => (r.gset || []).forEach(f => gmDadas.add(f)));
    Object.values(sc.dlg || {}).forEach(n => n.ch.forEach(c => (c.gset || []).forEach(f => gmDadas.add(f))));
  });
});
const passo = ([v, o, it]) => v === "ch" ? { ch: o } : { v, o: o || undefined, it: it || undefined };
const key = s => [s.sc, s.fl.slice().sort().join(","), s.inv.slice().sort().join(","), s.end, s.yen || 0, s.dn || "", (s.gm || []).slice().sort().join(",")].join("|");
const GUIAS = {
  m12: [["話す","isha12"],["ch",0],["ch",0],["ch",0],["行く","byouin12"],["開ける","tana12"],["取る","buhin12"],["行く","demon12"],["使う","enjin12","buhin12"],["乗る","nave12o"],["撃つ","kaijuu12"],["行く","tomachi12"],["話す","isha12b"],["ch",0],["ch",0]],
  m11: [["話す","kenbaiki11"],["ch",1],["ch",0],["乗る","densha11"],["話す","uketsuke11"],["ch",1],["ch",0],["脱ぐ","kutsubako11"],["行く","noreno11"],["開ける","rokka11"],["脱ぐ","rokka11"],["取る","kagi11"],["取る","taoru11"],["行く","yokushitsu11"],["取る","oke11"],["使う","shawa11","oke11"],["入る","yubune11"],["話す","isha11c"],["ch",0],["ch",0],["ch",0],["ch",0],["ch",0],["行く","modoru11"],["取る","yukata11"],["着る","","yukata11"],["行く","deguchi11b"],["取る","ocha11"],["飲む","","ocha11"],["話す","isha11d"],["ch",0],["ch",0]],
  m10: [["見る","kanban10"],["行く","iriguchi10"],["話す","tenin10"],["ch",0],["行く","oku10"],["座る","seki10"],["見る","menu10"],["話す","tenin10b"],["ch",0],["ch",1],["取る","yakan10"],["注ぐ","isha10","yakan10"],["話す","isha10"],["ch",0],["ch",0],["食べる","yakitori10"],["食べる","karaage10"],["話す","isha10"],["ch",0],["ch",0],["ch",0],["行く","kaikeiguchi10"],["話す","tenin10c"],["ch",1],["ch",0]],
  m9: [["見る","kanban9"],["行く","iriguchi9"],["話す","uketsuke9"],["ch",0],["ch",0],["行く","tomachi9"],["取る","taion9"],["測る","","taion9"],["行く","toshin9"],["指す","hara9"],["話す","isha9"],["ch",0],["ch",0],["ch",0],["ch",0],["ch",0],["ch",0],["ch",0],["ch",1]],
  m8: [["話す","denwa8"],["ch",0],["ch",0],["取る","tamago8"],["取る","gyunyu8"],["取る","bata8"],["割る",null,"tamago8"],["入れる","boru8","gyunyu8"],["混ぜる","boru8"],["入れる","furai8","bata8"],["つける","konro8"],["取る","boru8"],["入れる","furai8","boru8"],["焼く","furai8"],["消す","konro8"],["取る","omu8"],["行く","toima8"],["置く","teburu8","omu8"],["食べる","meshi8"],["行く","toheya8"],["寝る","futon8"],["話す","keitai8"],["ch",0],["ch",0]],
  m1: [["取る", "baketsu"], ["行く", "toike"], ["使う", "ikemizu", "baketsu"], ["行く", "ikefune"], ["使う", "hi", "baketsu"], ["行く", "tomori"], ["取る", "eda"], ["取る", "ha"], ["行く", "morifune"], ["使う", "fune", "eda"], ["使う", "fune", "ha"]],
  m2: [["行く", "ie"], ["開ける", "mon"], ["行く", "gen"], ["見る", "kutsu"], ["取る", "kagi"], ["使う", "doa", "kagi"], ["行く", "ima"], ["取る", "zokin"], ["使う", "yuka", "zokin"], ["行く", "dai"], ["取る", "koppu"], ["使う", "jaguchi", "koppu"], ["飲む", "", "koppu"], ["行く", "heya"], ["つける", "denki"], ["寝る", "beddo"]],
  m5: [["行く","tomono"],["開ける","dougubako"],["取る","kanazuchi"],["取る","kugi"],["取る","teepu"],["取る","nokogiri"],["取る","hashigo"],["行く","monoima"],["直す","isu5"],["貼る","mado5"],["行く","toniwa"],["切る","naga"],["取る","ita"],["使う","kabe5","hashigo"],["行く","toyane"],["使う","ana","ita"],["打つ","ana"],["行く","yaneniwa"],["行く","niwaima"],["見る","tenjo5"]],
  m6: [["見る", "kami6"], ["行く", "mon6"], ["鳴らす", "yobirin6"], ["話す", "sakura6"], ["ch", 0], ["ch", 0], ["ch", 0], ["ch", 0], ["行く", "tokoen6"], ["取る", "oyatsu6"], ["取る", "himo6"], ["見る", "shigemi6"], ["呼ぶ", "shigemi6"], ["あげる", "mugi6", "oyatsu6"], ["使う", "mugi6", "himo6"], ["行く", "back-m6"], ["話す", "sakura6"], ["ch", 0], ["行く", "niwa6"], ["話す", "sakura-t6"], ["ch", 0], ["ch", 0], ["ch", 0], ["ch", 0], ["ch", 0], ["ch", 0]],
  m7: [["見る", "hyoji7"], ["行く", "doa7"], ["行く", "toreizo7"], ["取る", "gyunyu7"], ["取る", "tamago7"], ["行く", "backt7"], ["取る", "bento7"], ["行く", "toreji7"], ["話す", "tenin7"], ["ch", 0], ["ch", 0], ["ch", 1], ["行く", "backr7"], ["行く", "tosoto7"], ["行く", "ramen7"], ["話す", "tenshu7"], ["ch", 0], ["行く", "daido7"], ["取る", "senzai7"], ["取る", "suponji7"], ["使う", "sara7", "senzai7"], ["使う", "sara7", "suponji7"], ["洗う", "sara7"], ["行く", "backk7"], ["行く", "seki7"], ["取る", "taoru7"], ["拭く", "teburu7"], ["拭く", "yuka47"], ["行く", "backh7"], ["行く", "deguchi7"], ["行く", "doa7"], ["行く", "toreji7"], ["話す", "tenin7"], ["ch", 0], ["ch", 1], ["ch", 0], ["取る", "reshito7"], ["見る", "", "reshito7"]],
  m4: [["見る", "kanban"], ["行く", "noren"], ["話す", "tenshu"], ["ch", 2], ["食べる", "gohan"], ["話す", "tenshu"], ["ch", 1], ["ch", 0], ["行く", "daido"], ["取る", "senzai"], ["取る", "suponji"], ["使う", "sara", "senzai"], ["使う", "sara", "suponji"], ["洗う", "sara"], ["行く", "backk"], ["行く", "seki"], ["取る", "taoru"], ["拭く", "teburu"], ["拭く", "yuka4"], ["行く", "backh"], ["話す", "tenshu"], ["ch", 0], ["ch", 0]],
  m3: [["行く", "tonwa"], ["取る", "boshi"], ["取る", "tebukuro"], ["取る", "kutsushita"], ["行く", "backn"], ["行く", "tosen"], ["開ける", "hikidashi"], ["取る", "masuku"], ["行く", "backs"], ["開ける", "oshiire"], ["取る", "shatsu"], ["取る", "zubon"], ["着る", "", "shatsu"], ["履く", "", "zubon"], ["履く", "", "kutsushita"], ["被る", "", "boshi"], ["つける", "", "masuku"], ["つける", "", "tebukuro"], ["行く", "togen"], ["取る", "kutsu3"], ["履く", "", "kutsu3"], ["見る", "kagami2"]]
};
const resumo = [];
A.MISSIONS.forEach(M => {
  const SC = M.scenes, ids = SC.map(s => s.id), flagsUsadas = new Set(), flagsDadas = new Set(), pref = M.id + ": ";
  SC.forEach(sc => {
    const w = M.id + "/" + sc.id;
    linha(sc.goal, w + ".goal"); if (!sc.goalPt) err("sem goalPt em " + w);
    if (sc.g2) { linha(sc.g2[0], w + ".g2"); if (!sc.g2[1]) err("sem pt na g2 de " + w); [].concat(sc.g2[2]).forEach(f => flagsUsadas.add(f)); }
    if (sc.hints.length < 2 || sc.hints.length > 3) err(`${w}: 2 ou 3 pistas (tem ${sc.hints.length})`);
    sc.hints.forEach((h, i) => linha(h, `${w}.hints[${i}]`));
    const oid = new Set();
    sc.objs.forEach(o => {
      if (oid.has(o.id)) err(`objeto repetido ${o.id} em ${w}`); oid.add(o.id);
      if (!widx.has(o.w)) err(`objeto fora de words.js: ${o.w} (${w})`);
      if (o.x < 0 || o.y < 0 || o.x + o.wd > 400 || o.y + o.h > 240) err(`objeto fora do quadro 400x240: ${o.id} (${w})`);
      linha(o.look, `${w}.${o.id}.look`);
      if (o.go && !ids.includes(o.go)) err(`cena inexistente (ou de outra missão): ${o.go} em ${w}`);
      if (o.go && o.lock) flagsUsadas.add(o.lock);
      if (o.lockAfter !== undefined) { if (!o.lock || !o.go) err(`lockAfter sem lock/go em ${w}.${o.id}`); flagsUsadas.add(o.lockAfter); }
      if (o.lockSay !== undefined) { linha(o.lockSay, `${w}.${o.id}.lockSay`); if (!o.lockPt) err(`lockSay sem lockPt em ${w}.${o.id}`); }
      if (o.show) flagsUsadas.add(o.show);
      if (o.take) flagsDadas.add("got:" + o.id);
      [o.art, o.art2, o.art3].forEach(g => { if (arteRuim(g)) err(`arte inválida em ${w}.${o.id}`); });
      if (o.art2 && !o.on) err(`art2 sem marca "on" em ${w}.${o.id}`); if (o.on) flagsUsadas.add(o.on);
      if (o.art3 && !o.on3) err(`art3 sem marca "on3" em ${w}.${o.id}`); if (o.on3) flagsUsadas.add(o.on3);
      if (o.lay !== undefined) { if (!Array.isArray(o.lay) || !o.lay.length) err(`lay inválido em ${w}.${o.id}`); else o.lay.forEach((l, i) => { if (!Array.isArray(l) || typeof l[0] !== "string" || arteRuim(l[1]) || (l[2] !== undefined && typeof l[2] !== "string")) err(`camada ${i} inválida em ${w}.${o.id}`); else { flagsUsadas.add(l[0]); if (l[2]) flagsUsadas.add(l[2]); } }); if (!o.art) err(`lay sem art em ${w}.${o.id}`); }
      ["lx", "ly"].forEach(k => { if (o[k] !== undefined && (!Number.isFinite(o[k]) || Math.abs(o[k]) > 80)) err(`${k} inválido em ${w}.${o.id}`); });
    });
    sc.rules.forEach((r, i) => {
      const x = `${w}.rules[${i}]`; if (r.say || !r.dn) linha(r.say, x + ".say");
      if (r.earn !== undefined && (!Number.isInteger(r.earn) || r.earn <= 0 || r.earn > 99999)) err(`earn inválido em ${x}`);
      const v = A.VERBS.find(q => q[0] === r.v);
      if (!v) err("verbo inválido em " + x);
      if (r.sc && !M.scenes.some(q => q.id === r.sc)) err(`cena ${r.sc} não existe em ${x}`);
      if (r.o && !sc.objs.some(o => o.id === r.o)) err(`objeto ${r.o} não existe em ${x}`);
      if (r.it && !A.find(r.it)) err(`item ${r.it} não existe em ${x}`); else if (r.it && !A.find(r.it).take) err(`item ${r.it} não pode ir à mochila (${x})`);
      if (v && r.it && !v[3].includes("i")) err(`verbo ${r.v} não é de item (${x})`);
      if (v && !r.it && !v[3].includes("o") && r.o) err(`verbo ${r.v} não é de objeto (${x})`);
      (r.need || []).concat(r.not || []).forEach(f => flagsUsadas.add(f)); (r.set || []).forEach(f => flagsDadas.add(f));
    });
    // conversa: sc.dlg e regras com dn
    const dl = sc.dlg || {};
    sc.rules.forEach(r => { if (r.dn && !dl[r.dn]) err(`${w}: regra abre o nó inexistente "${r.dn}"`); });
    if (sc.dlg !== undefined && (typeof sc.dlg !== "object" || !Object.keys(dl).length)) err(`dlg inválido em ${w}`);
    Object.keys(dl).forEach(id => {
      const nd = dl[id], x = `${w}.dlg.${id}`;
      if (!/^[a-z0-9-]{1,20}$/.test(id)) err(`id de nó inválido em ${x}`);
      linha(nd.say, x + ".say"); if (!nd.pt) err(`${x}: sem pt`);
      if (!Array.isArray(nd.ch) || !nd.ch.length) return err(`${x}: sem escolhas`);
      nd.ch.forEach((c, i) => {
        const y = `${x}.ch[${i}]`; linha(c.t, y + ".t"); if (!c.pt) err(`${y}: sem pt`);
        if (c.say !== undefined) { linha(c.say, y + ".say"); if (!c.spt) err(`${y}: resposta sem spt`); }
        if (c.go && !dl[c.go]) err(`${y}: nó inexistente "${c.go}"`);
        ["ymin", "ymax", "pay", "earn"].forEach(k => { if (c[k] !== undefined && (!Number.isInteger(c[k]) || c[k] < 0 || c[k] > 99999)) err(`${y}: ${k} inválido`); });
        if (c.pay && (c.ymin === undefined || c.ymin < c.pay)) err(`${y}: pay exige ymin >= pay`);
        (c.need || []).concat(c.not || []).forEach(f => flagsUsadas.add(f)); (c.set || []).forEach(f => flagsDadas.add(f)); (c.gset || []).forEach(f => gmDadas.add(f));
      });
    });
    if (sc.done) [].concat(sc.done).forEach(f => {
      flagsUsadas.add(f);
      if (!f.startsWith("got:") && !sc.rules.some(r => (r.set || []).includes(f)) && !Object.values(sc.dlg || {}).some(n => n.ch.some(c => (c.set || []).includes(f)))) err(`ninguém marca "${f}" em ${w}`);
    });
    if (sc.dark) flagsUsadas.add(sc.dark);
    if (sc.bg !== undefined && (typeof sc.bg !== "string" || SVGRUIM.test(sc.bg) || !sc.bg.includes("<"))) err(`bg inválido em ${w} (só SVG interno, sem script, link ou imagem externa)`);
  });
  flagsUsadas.forEach(f => { if (f.startsWith("g:")) { if (!gmAntes[M.id].includes(f.slice(2))) err(`${pref}marca global "${f}" não é dada por nenhuma missão anterior`); return; } if (!flagsDadas.has(f)) err(`${pref}marca "${f}" é exigida, mas nenhuma regra a dá`); });
  // BFS sobre os estados alcançáveis: toda ação possível (verbo x objeto visível x item da mochila)
  const acoes = s => {
    const sc = A.scene(s.sc), out = [], obj = A.shown(sc, s);
    if (s.dn) return A.node(s).ch.map((c, i) => ({ ch: i })); // em conversa só valem as escolhas (as indisponíveis precisam ser recusadas)
    A.VERBS.forEach(v => {
      if (v[3].includes("o")) obj.forEach(o => out.push({ v: v[0], o: o.id }));
      if (v[3].includes("i")) s.inv.forEach(i => { out.push({ v: v[0], it: i }); if (v[4] === "t") obj.forEach(o => out.push({ v: v[0], o: o.id, it: i })); }); // item + objeto só vale para verbos com flag "t" (使う, あげる); os outros verbos de item agem sozinhos
    });
    return out;
  };
  const nosVistos = new Set(), ini = A.start(null, M.id), seen = new Map(), fila = [ini], cenas = new Set();
  const ini2 = A.start({ gm: gmAntes[M.id], done: [] }, M.id); let jogadasMax = 0, fins = 0;
  const ini3 = M.money ? Object.assign(A.start({ gm: gmAntes[M.id], done: [], yen: 600 }, M.id)) : null; // missões com dinheiro: também parte de 600 ienes (sobra máxima da Missão 4)
  // missões com "carry" (itens que o alien traz por causa de marcas globais): também parte com as marcas de "need" e sem as de "not"
  const iniC = (M.carry || []).length ? A.start({ gm: gmAntes[M.id].filter(g => !M.carry.some(c => (c.not || []).includes(g))), done: [], yen: 600 }, M.id) : null;
  seen.set(key(ini), { s: ini, d: 0, next: [] });
  if (gmAntes[M.id].length) { seen.set(key(ini2), { s: ini2, d: 0, next: [] }); fila.push(ini2); }
  if (ini3 && !seen.has(key(ini3))) { seen.set(key(ini3), { s: ini3, d: 0, next: [] }); fila.push(ini3); } if (iniC && !seen.has(key(iniC))) { seen.set(key(iniC), { s: iniC, d: 0, next: [] }); fila.push(iniC); } // 2ª partida: já com as marcas globais das missões anteriores (escolhas "g:")
  const usados = new Set();
  for (let i = 0; i < fila.length; i++) {
    const s = fila[i], me = seen.get(key(s)); cenas.add(s.sc); if (s.dn) nosVistos.add(s.sc + "." + s.dn);
    if (s.end) { fins++; if (!s.done.includes(M.id)) err(pref + "fim sem marcar a missão como concluída"); (M.endGm || []).forEach(f => { if (!s.gm.includes(f)) err(`${pref}fim sem a marca global "${f}"`); }); continue; }
    acoes(s).forEach(a => {
      const r = A.play(s, a);
      if (!r.ok) return;
      if (r.state === undefined) return err("ação ok sem estado");
      if (r.state.m !== M.id) err(pref + "o estado trocou de missão");
      if (a.o && !r.look) usados.add(s.sc + "." + a.o);
      if (a.ch !== undefined && !A.choiceOk(s, A.node(s).ch[a.ch])) err(pref + "escolha indisponível aceita");
      const k = key(r.state);
      me.next.push(k);
      if (!seen.has(k)) { seen.set(k, { s: r.state, d: me.d + 1, next: [] }); fila.push(r.state); jogadasMax = Math.max(jogadasMax, me.d + 1); }
    });
    if (fila.length > 100000) { err(pref + "estados demais (>100000)"); break; }
  }
  // saídas com lockAfter: nenhum estado alcançável pode estar na cena de destino com a marca lockAfter e sem a marca lock (ninguém sai sem cumprir)
  SC.forEach(sc => sc.objs.filter(o => o.go && o.lockAfter).forEach(o => seen.forEach(v => { if (!v.s.end && v.s.sc === o.go && v.s.fl.includes(o.lockAfter) && !v.s.fl.includes(o.lock)) err(`${pref}saída ${o.id} (lockAfter) deixou sair sem "${o.lock}"`); })));
  // o fim precisa ser alcançável de qualquer estado (sem becos)
  const bom = new Set([...seen].filter(([k, v]) => v.s.end).map(([k]) => k));
  for (let mudou = true; mudou;) { mudou = false; seen.forEach((v, k) => { if (!bom.has(k) && v.next.some(n => bom.has(n))) { bom.add(k); mudou = true; } }); }
  seen.forEach((v, k) => { if (!bom.has(k)) err(pref + "estado sem saída para o fim: " + k); });
  if (!fins) err(pref + "a missão não chega ao fim");
  ids.forEach(id => { if (!cenas.has(id)) err(pref + "cena inalcançável: " + id); });
  SC.forEach(sc => Object.keys(sc.dlg || {}).forEach(n => { if (!nosVistos.has(sc.id + "." + n)) err(`${pref}nó de conversa nunca aparece: ${sc.id}.${n}`); }));
  SC.forEach(sc => sc.objs.forEach(o => { if (!o.take && !o.look) err("sem look: " + o.id); }));
  const tocados = new Set([...seen.values()].flatMap(v => A.shown(A.scene(v.s.sc), v.s).map(o => v.s.sc + "." + o.id)));
  SC.forEach(sc => sc.objs.forEach(o => { if (!tocados.has(sc.id + "." + o.id)) err(`${pref}objeto nunca aparece: ${sc.id}.${o.id}`); }));
  // caminho resolvido (guia): precisa chegar ao fim jogando só ações válidas
  const guia = GUIAS[M.id]; let g = A.start(null, M.id);
  if (!guia) err(pref + "sem caminho guia em valaventura.js");
  else {
    guia.forEach((p, n) => { const r = A.play(g, passo(p)); if (!r.ok) err(`${pref}caminho guia recusado no passo ${n + 1}: ${p[0]} ${p[1]}`); else g = r.state; });
    if (!g.end) err(pref + "o caminho guia não terminou");
    if (!g.done.includes(M.id)) err(pref + "o caminho guia não concluiu a missão");
  }
  resumo.push(`${M.id}: cenas ${SC.length}, estados ${seen.size}, fins ${fins}, profundidade ${jogadasMax}, guia ${(guia || []).length}`);
});
// campanha: seguir as missões em ordem libera cada uma; marcas globais
let sc0 = A.init();
A.MISSIONS.forEach((M, i) => { if (!A.unlocked(sc0, M)) err(`missão ${M.id} não libera seguindo a ordem`); sc0 = A.start(sc0, M.id); const g = GUIAS[M.id] || []; g.forEach(p => { const r = A.play(sc0, passo(p)); if (r.ok) sc0 = r.state; }); });
if (A.MISSIONS.length > 1 && A.unlocked(A.init(), A.MISSIONS[1])) err("a missão 2 não pode estar liberada no começo");
if (!sc0.done.length || sc0.done.length !== A.MISSIONS.length) err("seguindo os guias, todas as missões deveriam ficar concluídas");
// abertura: legendas, SVG seguro e classes com CSS em aventura.html
const I = A.INTRO;
if (I.lines.length !== I.delays.length) err("INTRO: uma linha de atraso por legenda");
I.lines.forEach((l, i) => { linha(l.jp, "INTRO.lines[" + i + "]"); if (!l.pt) err("INTRO: sem pt na legenda " + i); });
if (/<script|href|url\((?!#)|\son[a-z]+=|<image/i.test(I.svg + A.ALIEN + A.H.MOUND)) err("INTRO: SVG com script, link ou imagem externa");
const cls = new Set(); (I.svg.match(/class="[^"]+"/g) || []).forEach(c => c.slice(7, -1).split(" ").forEach(x => cls.add(x)));
cls.forEach(c => { if (!html.includes("#intro ." + c)) err(`INTRO: classe "${c}" sem CSS em aventura.html`); });
if (!html.includes("kd-aventura-intro")) err("aventura.html não usa kd-aventura-intro");
if (!A.MISSIONS.some(m => m.intro)) err("nenhuma missão tem abertura");
// ações erradas e estado imutável
const s0 = A.init(), c0 = JSON.stringify(s0); A.play(s0, { v: "取る", o: "fune" }); if (JSON.stringify(s0) !== c0) err("play() mudou o estado de entrada");
if (A.play(s0, { v: "寝る", o: "fune" }).ok) err("ação errada aceita");
console.log(`missões ${A.MISSIONS.length} | ${resumo.join(" | ")} | linhas ${linhas} | palavras ${palavras} | marcas globais ${[...gmDadas].join(",") || "-"} | verbos ${A.VERBS.length} | erros ${erros}`);
process.exit(erros ? 1 : 0);

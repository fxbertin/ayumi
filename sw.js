// Service worker do Ayumi: deixa o site funcionar offline e mostra a versão mais nova sempre que há conexão.
// Estratégia (rede primeiro, com cópia de reserva):
// - Com internet, cada arquivo é pedido ao servidor com cache:"no-cache" (confere o ETag; se não mudou, o GitHub Pages
//   responde 304, que é barato) e o max-age do navegador é ignorado. Uma atualização do site aparece na PRIMEIRA visita
//   seguinte, sem Ctrl+F5, e mudar o conteúdo de arquivos que já existem NÃO exige mexer neste arquivo.
// - Se a rede falhar ou demorar mais de 4 s, responde com a cópia guardada (offline e conexão ruim).
// - A instalação baixa o CORE inteiro com cache:"reload" e só vale se TODOS os arquivos vierem (nada de cache pela metade).
// - O service worker novo NÃO assume sozinho: fica esperando, e o pwa.js mostra "Nova versão disponível" com o botão
//   Atualizar, que manda a mensagem SKIP_WAITING (assim ninguém é interrompido no meio de um quiz ou jogo).
// - Arquivos que não estão no CORE (kanji-tracos-n2/n1, por exemplo) ficam no cache "kd-rt", que NÃO é apagado
//   quando VERSION muda.
// Quando ADICIONAR ou REMOVER arquivos do site, atualize CORE e aumente VERSION (kd-v31, kd-v34...). Todo arquivo do CORE
// precisa existir: se um der 404, a instalação falha e o service worker antigo continua valendo.
const VERSION = "kd-v43";
const RT = "kd-rt";
const CORE = [
  "./",
  "conjugacao-adjetivos.html",
  "conjugacao.html",
  "contadores.html",
  "densetsu.html",
  "ditado.html",
  "grammar-prova.html",
  "grammar.html",
  "index.html",
  "space-kana.html",
  "kana-no-ame.html",
  "kanji.html",
  "karada.html",
  "kotonoha.html",
  "kurashi.html",
  "lacuna.html",
  "leitura.html",
  "numeros.html",
  "relogio.html",
  "tracos.html",
  "progresso.html",
  "aventura.html",
  "taxi-a.html",
  "taxi.html",
  "velocidade.html",
  "vozes.html",
  "vocabulario.html",
  "style.css",
  "app.js",
  "gram-quiz.js",
  "pwa.js",
  "tts.js",
  "manifest.json",
  "data/accent.js",
  "data/body.js",
  "data/casa.js",
  "data/densetsu.js",
  "data/zonas.css",
  "data/zonas.js",
  "data/conj-adj.js",
  "data/conj-lista.js",
  "data/conj.js",
  "data/counters.js",
  "data/grammar-quiz.js",
  "data/fw.js",
  "data/grammar.js",
  "data/highlight.js",
  "data/kanji-ex.js",
  "data/kanji.js",
  "data/kotonoha-engine.js",
  "data/numeros-ja.js",
  "data/reading.js",
  "data/relogio.js",
  "data/kana-tracos.js",
  "data/kanji-tracos-n5.js",
  "data/kanji-tracos-n4.js",
  "data/kanji-tracos-n3.js",
  "data/tracos.js",
  "data/sent-tokens-n5.js",
  "data/sent-tokens-n4.js",
  "data/sent-tokens-n3.js",
  "data/sent-tokens-n2.js",
  "data/sent-tokens-n1.js",
  "data/sent-tokens-voc1.js",
  "data/sent-tokens-voc2.js",
  "data/sent-tokens-voc3.js",
  "data/sent-tokens-voc4.js",
  "data/sent-tokens-leitura.js",
  "data/sentences.js",
  "data/aventura.js",
  "data/av-m1.js",
  "data/av-m2.js",
"data/av-m3.js",
"data/av-m4.js",
"data/av-m5.js",
"data/av-m6.js",
"data/av-m7.js",
"data/av-m8.js",
"data/av-m9.js",
"data/av-m10.js",
  "data/av-m11.js",
"data/av-m12.js",
  "data/taxi.js",
  "data/words.js",
  "icons/apple-touch-icon.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "img/prev-densetsu.webp",
  "img/prev-space-kana.webp",
  "img/prev-kana-no-ame.webp",
  "img/prev-karada.webp",
  "img/prev-kotonoha.webp",
  "img/prev-aventura.webp",
  "img/prev-kurashi.webp",
  "img/prev-numeros.webp",
  "img/prev-relogio.webp",
  "img/prev-taxi.webp",
  "img/prev-velocidade.webp"
];

const SCOPE = self.registration.scope;
const CORE_URLS = new Set(CORE.map(u => new URL(u, SCOPE).href));
const ESPERA_REDE = 4000;

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(CORE.map(async u => {
      const r = await fetch(new Request(u, { cache: "reload" }));
      if (!r.ok) throw new Error(u + " " + r.status);
      await c.put(u, r);
    }));
  })());
});

self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const rt = await caches.open(RT);
    for (const nome of await caches.keys()) {
      if (!nome.startsWith("kd-") || nome === VERSION || nome === RT) continue;
      // Guarda no cache de execução o que não é do CORE (ex.: kanji-tracos-n2/n1 vistos na versão anterior).
      const antigo = await caches.open(nome);
      for (const req of await antigo.keys()) {
        const k = chave(req);
        if (CORE_URLS.has(k) || await rt.match(k)) continue;
        const r = await antigo.match(req);
        if (r) await rt.put(k, r);
      }
      await caches.delete(nome);
    }
    for (const req of await rt.keys()) if (CORE_URLS.has(req.url)) await rt.delete(req);
    await self.clients.claim();
  })());
});

self.addEventListener("message", e => {
  if (e.data === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(responder(e));
});

function chave(req) { const u = new URL(req.url); u.search = ""; u.hash = ""; return u.href; }

async function guardada(k) {
  const o = { ignoreVary: true };
  return (await caches.match(k, { ...o, cacheName: VERSION })) || (await caches.match(k, { ...o, cacheName: RT }));
}

async function guardar(k, resp) {
  const c = await caches.open(CORE_URLS.has(k) ? VERSION : RT);
  await c.put(k, resp);
}

async function responder(e) {
  const req = e.request, k = chave(req), nav = req.mode === "navigate";
  const copia = await guardada(k);
  let gravando = Promise.resolve();
  const rede = fetch(nav ? req.url : req, { cache: "no-cache" }).then(r => {
    if (r && r.status === 200) gravando = guardar(k, r.clone()).catch(() => {});
    return r;
  });
  e.waitUntil(rede.then(() => gravando, () => {}));
  if (copia) {
    const r = await Promise.race([rede.catch(() => null), new Promise(ok => setTimeout(() => ok(null), ESPERA_REDE))]);
    return r && r.status < 500 ? r : copia;
  }
  try { return await rede; } catch (_) { /* sem rede e sem cópia */ }
  return semResposta(nav);
}

async function semResposta(nav) {
  if (!nav) return Response.error();
  const home = await guardada(SCOPE);
  if (home) return home;
  return new Response("<!doctype html><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>Ayumi</title><body style=\"font-family:sans-serif;padding:2rem\"><h1>歩み Ayumi</h1><p>Sem conexão, e esta página ainda não foi guardada no aparelho. Conecte-se e tente de novo.</p>",
    { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
}

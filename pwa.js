/* PWA do Ayumi: registra o service worker, oferece "Instalar" e avisa quando falta voz japonesa. */
(function () {
  "use strict";
  function nada() {}
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    var temControle = !!navigator.serviceWorker.controller, clicou = false, barra = null;

    // Aviso "Nova versão disponível": o service worker novo fica esperando e só assume quando a pessoa toca em Atualizar.
    var mostrar = function (reg) {
      if (barra || !reg.waiting) return;
      barra = document.createElement("div");
      barra.setAttribute("role", "status");
      barra.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;max-width:480px;margin:0 auto;z-index:99999;display:flex;align-items:center;gap:10px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));border-radius:12px;font:15px/1.3 system-ui,sans-serif;background:var(--ink,#1d2742);color:var(--paper,#fff);box-shadow:0 4px 18px rgba(0,0,0,.35)";
      var txt = document.createElement("span"); txt.style.flex = "1"; txt.textContent = "Nova versão do Ayumi disponível.";
      var ok = document.createElement("button"); ok.type = "button"; ok.textContent = "Atualizar";
      ok.style.cssText = "font:inherit;font-weight:700;border:0;border-radius:8px;padding:8px 14px;cursor:pointer;background:var(--paper,#fff);color:var(--ink,#1d2742)";
      var x = document.createElement("button"); x.type = "button"; x.textContent = "×"; x.setAttribute("aria-label", "Fechar o aviso");
      x.style.cssText = "font:inherit;font-size:22px;line-height:1;border:0;background:transparent;color:inherit;cursor:pointer;padding:0 4px";
      ok.addEventListener("click", function () {
        ok.disabled = true; ok.textContent = "Atualizando…"; clicou = true;
        if (reg.waiting) reg.waiting.postMessage("SKIP_WAITING"); else location.reload();
        setTimeout(function () { location.reload(); }, 4000); // se o controllerchange não vier, recarrega mesmo assim
      });
      x.addEventListener("click", function () { barra.remove(); });
      barra.appendChild(txt); barra.appendChild(ok); barra.appendChild(x);
      document.body.appendChild(barra);
    };

    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(function (reg) {
        if (reg.waiting && navigator.serviceWorker.controller) mostrar(reg);
        reg.addEventListener("updatefound", function () {
          var n = reg.installing;
          if (n) n.addEventListener("statechange", function () { if (n.state === "installed" && navigator.serviceWorker.controller) mostrar(reg); });
        });
        // Procura versão nova quando o app volta para a frente (PWA reaberto) e de tempos em tempos com ele aberto.
        var checar = function () { reg.update().catch(nada); };
        document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") checar(); });
        setInterval(checar, 20 * 60 * 1000);
      }).catch(nada);
    });

    // Só recarrega por causa de um service worker novo quando a pessoa pediu (botão Atualizar).
    navigator.serviceWorker.addEventListener("controllerchange", function () { if (clicou && temControle) location.reload(); });
  }

  // Rede de segurança contra "tela branca": se um script ou CSS do site falha ao carregar (rede instável, cópia ruim),
  // recarrega a página uma vez (no máximo uma vez por minuto), em vez de deixar o app sem conteúdo.
  window.addEventListener("error", function (ev) {
    var t = ev.target;
    if (!t || t === window || !t.tagName) return;
    if (!(t.tagName === "SCRIPT" || (t.tagName === "LINK" && /stylesheet/i.test(t.rel || "")))) return;
    try {
      var ult = +sessionStorage.getItem("kd-rel-erro") || 0;
      if (Date.now() - ult < 60000) return;
      sessionStorage.setItem("kd-rel-erro", String(Date.now()));
    } catch (e) { return; }
    if (navigator.onLine !== false) location.reload();
  }, true);

  // Botão "Instalar como app" (Chrome/Edge/Android) e dica para iPhone/iPad (só na página inicial, se existir o #pwa-box)
  // (roda quando o DOM estiver pronto: este script agora carrega sem defer, antes dos scripts de dados)
  function iniciarInstalar() {
    var box = document.getElementById("pwa-box"), btn = document.getElementById("pwa-install"), ios = document.getElementById("pwa-ios"), ev = null;
    var standalone = (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
    if (box && !standalone) {
      window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); ev = e; box.hidden = false; if (ios) ios.hidden = true; });
      if (btn) btn.addEventListener("click", function () { if (!ev) return; ev.prompt(); ev.userChoice.finally(function () { ev = null; box.hidden = true; }); });
      if (ios && /iphone|ipad|ipod/i.test(navigator.userAgent) && !/crios|fxios/i.test(navigator.userAgent)) { box.hidden = false; ios.hidden = false; if (btn) btn.hidden = true; }
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciarInstalar); else iniciarInstalar();
})();

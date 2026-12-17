/* Base de todas as telas: sincronização, formatação, voz, som. */
(function () {
  const LS_KEY = "nv_state_v1";
  const listeners = [];
  const Store = { state: null, mode: "?", ready: null };

  function emit() { for (const f of listeners) try { f(Store.state); } catch (e) { console.error(e); } }
  Store.subscribe = (f) => { listeners.push(f); if (Store.state) f(Store.state); };

  // ---- modo servidor (vários aparelhos na rede) ----
  function startServer() {
    return new Promise((resolve, reject) => {
      if (location.protocol === "file:") return reject();
      fetch("/api/state", { cache: "no-store" }).then((r) => {
        if (!r.ok) throw 0;
        return r.json();
      }).then((s) => {
        Store.mode = "servidor";
        Store.state = s;
        const es = new EventSource("/api/events");
        es.onmessage = (ev) => { Store.state = JSON.parse(ev.data); emit(); setConn(true); };
        es.onerror = () => setConn(false);
        resolve();
      }).catch(reject);
    });
  }

  // ---- modo demo local (abas do mesmo navegador) ----
  let bc = null;
  function loadLocal() {
    try { const s = JSON.parse(localStorage.getItem(LS_KEY)); if (s && s.menu) return s; } catch (e) {}
    return null;
  }
  function saveLocal(s) {
    try { localStorage.setItem(LS_KEY, JSON.stringify(s)); }
    catch (e) { toast("Memória cheia: use fotos menores", "err"); }
  }
  function startLocal() {
    Store.mode = "local";
    Store.state = loadLocal() || NV.seed(Date.now());
    saveLocal(Store.state);
    if ("BroadcastChannel" in window) {
      bc = new BroadcastChannel("nv");
      bc.onmessage = () => { Store.state = loadLocal() || Store.state; emit(); };
    }
    window.addEventListener("storage", (e) => { if (e.key === LS_KEY) { Store.state = loadLocal() || Store.state; emit(); } });
  }

  Store.dispatch = async function (action) {
    if (Store.mode === "servidor") {
      const r = await fetch("/api/action", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(action) });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error);
      return j;
    }
    const s = loadLocal() || Store.state;
    action.ts = Date.now();
    NV.reduce(s, action);
    Store.state = s;
    saveLocal(s);
    if (bc) bc.postMessage(s.version);
    emit();
    return { ok: true };
  };

  Store.ready = startServer().catch(startLocal).then(() => emit());
  window.Store = Store;

  function setConn(ok) {
    document.documentElement.classList.toggle("offline", !ok);
  }

  // ---- utilidades ----
  const U = {};
  U.$ = (s, el) => (el || document).querySelector(s);
  U.$$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  U.money = (n) => "R$ " + (n || 0).toFixed(2).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  U.esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  U.time = (ts) => new Date(ts).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  U.mins = (ts) => Math.max(0, Math.floor((Date.now() - ts) / 60000));
  U.ago = (ts) => { const m = U.mins(ts); return m < 1 ? "agora" : m < 60 ? m + " min" : Math.floor(m / 60) + "h" + String(m % 60).padStart(2, "0"); };
  U.param = (k) => new URLSearchParams(location.search).get(k);
  U.methodName = { pix: "Pix", credito: "Crédito", debito: "Débito", dinheiro: "Dinheiro" };
  U.methodIcon = { pix: "⚡", credito: "💳", debito: "💳", dinheiro: "💵" };

  U.logo = (color) =>
    `<svg class="logo-mark" viewBox="0 0 100 110" fill="none" stroke="${color || "currentColor"}" stroke-width="7" stroke-linejoin="round" aria-hidden="true"><path d="M52 102V42C52 18 64 6 88 6V70C88 90 72 102 52 102Z"/><path d="M52 102C30 102 14 90 14 70C14 64 18 60 24 60C40 60 52 72 52 92"/></svg>`;

  // Foto do item: imagem enviada ou emoji grande em fundo suave
  const CAT_BG = { entradas: "#efe6d4", saladas: "#e3ecd3", risotos: "#f1e9d6", massas: "#f4e3c9", pratos: "#ece0cf", adicional: "#e8e8df", kids: "#f6e0d8", wraps: "#efe3cc", sanduiches: "#f1e6d0", omelete: "#f7ecc9", crepioca: "#f2e7d2", tapioca: "#f3ead6", sobremesas: "#f3dcd6", acai: "#e7dcef", smoothie: "#f3e0e6", sucos: "#f7e7c9", cafe: "#ead9c8", bebidas: "#dcebf0", drinks: "#f6dcd0", vinhos: "#ecd6d9" };
  U.photo = (item, cls) => {
    const src = item.img || (window.NV_PHOTOS || {})[item.itemId || item.id];
    if (src) return `<div class="photo ${cls || ""}"><img src="${U.esc(src)}" alt="" loading="lazy"></div>`;
    if (item.img) return `<div class="photo ${cls || ""}"><img src="${U.esc(item.img)}" alt=""></div>`;
    return `<div class="photo emoji ${cls || ""}" style="background:${CAT_BG[item.cat] || "#eee"}"><span>${item.emoji || "🍽️"}</span></div>`;
  };

  U.lineDetail = (l) => {
    const parts = [];
    for (const k in l.choices || {}) parts.push(l.choices[k]);
    for (const e of l.extras || []) parts.push("+ " + e.name);
    return parts;
  };

  // ---- toast ----
  function toast(msg, kind) {
    let box = document.getElementById("toasts");
    if (!box) { box = document.createElement("div"); box.id = "toasts"; document.body.appendChild(box); }
    const t = document.createElement("div");
    t.className = "toast " + (kind || "");
    t.textContent = msg;
    box.appendChild(t);
    setTimeout(() => t.classList.add("out"), 2600);
    setTimeout(() => t.remove(), 3000);
  }
  U.toast = toast;

  // ---- voz (fala em português) ----
  const Voice = { enabled: !!window.speechSynthesis, voice: null, rate: 0.92 };
  function pickVoice() {
    if (!window.speechSynthesis) return;
    const vs = speechSynthesis.getVoices();
    Voice.voice = vs.find((v) => /pt[-_]BR/i.test(v.lang) && /google|luciana|francisca|maria/i.test(v.name)) || vs.find((v) => /pt[-_]BR/i.test(v.lang)) || vs.find((v) => /^pt/i.test(v.lang)) || null;
  }
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  Voice.say = (text, opts) => {
    if (!window.speechSynthesis) { toast("Este aparelho não tem voz", "err"); return; }
    opts = opts || {};
    if (opts.interrupt !== false) speechSynthesis.cancel();
    const chunks = String(text).split(/(?<=[.!?])\s+/).filter(Boolean);
    chunks.forEach((c, i) => {
      const u = new SpeechSynthesisUtterance(c);
      u.lang = "pt-BR";
      if (Voice.voice) u.voice = Voice.voice;
      u.rate = Voice.rate;
      if (opts.onstart && i === 0) u.onstart = opts.onstart;
      if (opts.onend && i === chunks.length - 1) u.onend = opts.onend;
      speechSynthesis.speak(u);
    });
  };
  Voice.stop = () => window.speechSynthesis && speechSynthesis.cancel();
  window.Voice = Voice;

  // ---- som (campainha) ----
  let actx = null;
  U.unlockAudio = () => { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (e) {} };
  U.chime = (kind) => {
    if (!actx) return;
    const notes = kind === "call" ? [880, 660, 880] : kind === "ok" ? [660, 990] : [523, 659, 784];
    notes.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = "sine"; o.frequency.value = f;
      const t = actx.currentTime + i * 0.18;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.35, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
      o.connect(g).connect(actx.destination);
      o.start(t); o.stop(t + 0.4);
    });
  };

  // modal anima só na primeira vez (não pisca ao redesenhar)
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => {
    if (n.classList && n.classList.contains("backdrop")) setTimeout(() => n.classList.add("drawn"), 250);
  }))).observe(document.documentElement, { childList: true, subtree: true });

  U.modeBadge = () => Store.mode === "servidor" ? "🟢 Conectado ao servidor" : "🟡 Modo demonstração · dados salvos neste navegador";

  window.U = U;
})();

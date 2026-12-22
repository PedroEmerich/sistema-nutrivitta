/* Base de todas as telas: sincronização, formatação, voz, som. */
(function () {
  const LS_KEY = "nv_state_v2";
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

  // ---- modo nuvem (Google Apps Script + Planilhas): vários aparelhos pela internet ----
  // Endereço vem de js/config.js (NV_NUVEM) ou do link ?nuvem=URL (fica salvo no aparelho). ?nuvem=off desliga.
  function cloudUrl() {
    const q = new URLSearchParams(location.search).get("nuvem");
    if (q === "off") { localStorage.removeItem("nv_nuvem"); localStorage.setItem("nv_nuvem_off", "1"); return ""; }
    if (q && /^https:\/\/script\.google(usercontent)?\.com\//.test(q)) { localStorage.setItem("nv_nuvem", q); localStorage.removeItem("nv_nuvem_off"); }
    if (localStorage.getItem("nv_nuvem_off")) return "";
    return localStorage.getItem("nv_nuvem") || window.NV_NUVEM || "";
  }
  Store.cloudUrl = cloudUrl();
  let cloudBusy = 0, cloudTimer = null;
  async function cloudGet(op) {
    const r = await fetch(Store.cloudUrl + "?op=" + op + "&t=" + Date.now(), { cache: "no-store", redirect: "follow" });
    if (!r.ok) throw new Error("nuvem " + r.status);
    return r.json();
  }
  function takeCloud(j) {
    if (j && j.state && (!Store.state || j.state.version >= (Store.state.version || 0) || cloudBusy === 0)) {
      Store.state = j.state; emit();
    }
  }
  async function cloudPoll() {
    clearTimeout(cloudTimer);
    try {
      if (!cloudBusy) {
        const v = await cloudGet("v");
        if (!Store.state || v.version !== Store.state.version) { const j = await cloudGet("state"); if (!cloudBusy) takeCloud(j); }
      }
      setConn(true);
    } catch (e) { setConn(false); }
    cloudTimer = setTimeout(cloudPoll, document.hidden ? 6000 : 2000);
  }
  function startCloud() {
    if (!Store.cloudUrl) return Promise.reject();
    return cloudGet("state").then((j) => {
      Store.mode = "nuvem";
      Store.state = j.state;
      cloudTimer = setTimeout(cloudPoll, 2000);
      document.addEventListener("visibilitychange", () => { if (!document.hidden) cloudPoll(); });
    }).catch((e) => { console.warn("nuvem indisponível", e); toast("Sem conexão com a nuvem — usando modo demonstração", "err"); throw e; });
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
    if (Store.mode === "nuvem") {
      // mostra na hora (otimista) e confirma na nuvem
      action.ts = Date.now();
      try { const tmp = NV.clone(Store.state); NV.reduce(tmp, Object.assign({}, action)); Store.state = tmp; emit(); } catch (e) {}
      cloudBusy++;
      try {
        const r = await fetch(Store.cloudUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(action), redirect: "follow" });
        const j = await r.json();
        if (!j.ok) throw new Error(j.error);
        cloudBusy--;
        Store.state = j.state; emit(); setConn(true);
        return j;
      } catch (e) {
        cloudBusy--;
        setConn(false); toast("Não salvou na nuvem. Tente de novo.", "err");
        cloudPoll();
        throw e;
      }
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

  Store.ready = startCloud().catch(startServer).catch(startLocal).then(() => emit());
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
  // ---- voz ----
  // 1º usa a voz natural gravada (audio/voz/*.mp3, ver js/voz.js).
  // O que não tem gravação (ex.: observação escrita pelo cliente) usa a melhor voz pt-BR do aparelho.
  const Voice = { enabled: true, voice: null, rate: 1 };
  const CLIPS = window.NV_VOZ || {};
  function pickVoice() {
    if (!window.speechSynthesis) return;
    const vs = speechSynthesis.getVoices().filter((v) => /^pt/i.test(v.lang));
    const score = (v) => (/pt[-_]BR/i.test(v.lang) ? 10 : 0) + (/natural|neural|online|premium|enhanced|aprimorad/i.test(v.name) ? 8 : 0) +
      (/google/i.test(v.name) ? 5 : 0) + (/francisca|thalita|luciana|camila|vitoria|vitória|brenda|leila/i.test(v.name) ? 4 : 0) + (v.localService ? 0 : 1);
    vs.sort((x, y) => score(y) - score(x));
    Voice.list = vs;
    const want = localStorage.getItem("nv_voice");
    Voice.voice = vs.find((v) => v.name === want) || vs[0] || null;
  }
  Voice.list = [];
  Voice.setVoice = (name) => { localStorage.setItem("nv_voice", name); pickVoice(); };
  if (window.speechSynthesis) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  const cache = {};
  function clipFor(t) {
    const k = String(t).trim();
    const f = CLIPS[k] || CLIPS[k.replace(/[.!]+$/, "")];
    if (!f) return null;
    return cache[f] || (cache[f] = new Audio("audio/voz/" + f + ".mp3"));
  }
  Voice.has = (t) => !!(CLIPS[String(t).trim()] || CLIPS[String(t).trim().replace(/[.!]+$/, "")]);
  let run = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let curDone = null;
  function playClip(a, id) {
    return new Promise((res) => {
      if (id !== run) return res();
      curDone = res;
      try { a.currentTime = 0; } catch (e) {}
      a.onended = res; a.onerror = res;
      const p = a.play(); if (p && p.catch) p.catch(res);
    });
  }
  function ttsSay(text, id) {
    return new Promise((res) => {
      if (!window.speechSynthesis || id !== run) return res();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "pt-BR"; if (Voice.voice) u.voice = Voice.voice; u.rate = Voice.rate; u.pitch = 1;
      u.onend = res; u.onerror = res;
      speechSynthesis.speak(u);
    });
  }
  // parts: texto ou lista de pedaços. "|" = pausa entre frases.
  let chain = Promise.resolve();
  Voice.say = (parts, opts) => {
    opts = opts || {};
    if (!Array.isArray(parts)) parts = [parts];
    if (opts.interrupt !== false) Voice.stop();
    const id = run;
    const go = async () => {
      if (id !== run) return;
      if (opts.onstart) opts.onstart();
      let buf = [];
      const flush = async () => { if (buf.length) { const t = buf.map((x) => String(x).trim().replace(/[.,]$/, "")).reduce((acc, x, i, a) => acc + x + (i === a.length - 1 ? (/[!?]$/.test(x) ? "" : ".") : a[i + 1] === "e" || /[!?]$/.test(x) || /^(um|uma|dois|duas|três|quatro|cinco|seis|sete|oito|nove|dez|\d+|com adicional de|e|para|mesa)$/i.test(x) ? " " : ", "), ""); buf = []; await ttsSay(t, id); } };
      for (const raw of parts) {
        if (id !== run) break;
        if (raw === "|") { await flush(); await wait(320); continue; }
        if (raw == null || raw === "") continue;
        const a = clipFor(raw);
        if (a) { await flush(); await playClip(a, id); await wait(60); }
        else buf.push(String(raw));
      }
      await flush();
      if (opts.onend && id === run) opts.onend();
    };
    chain = (opts.interrupt === false ? chain : Promise.resolve()).then(go, go);
    return chain;
  };
  Voice.stop = () => {
    run++;
    if (curDone) { const d = curDone; curDone = null; d(); }
    Object.values(cache).forEach((a) => { try { a.pause(); } catch (e) {} });
    if (window.speechSynthesis) speechSynthesis.cancel();
  };
  // pré-carrega as frases mais usadas
  Voice.preload = (list) => list.forEach((t) => { const a = clipFor(t); if (a) a.preload = "auto"; });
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

  U.modeBadge = () => Store.mode === "nuvem" ? "🟢 Conectado na nuvem · todos os aparelhos juntos" : Store.mode === "servidor" ? "🟢 Conectado ao servidor" : "🟡 Modo demonstração · dados salvos neste navegador";

  window.U = U;
})();

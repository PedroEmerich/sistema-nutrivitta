/* Regras do sistema. Mesmo código roda no servidor (Node) e no navegador.
   Toda mudança = uma "ação" passada em reduce(state, action). */
(function (root) {
  const MENU = typeof module !== "undefined" && module.exports ? require("./menu.js") : root.NV_MENU;

  const STATUS = ["novo", "preparo", "pronto", "entregue"];

  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function round2(n) { return Math.round(n * 100) / 100; }

  function lineUnit(line) {
    return round2(line.price + (line.extras || []).reduce((s, e) => s + e.price, 0));
  }
  function lineTotal(line) { return round2(lineUnit(line) * line.qty); }
  function ordersTotal(orders) {
    return round2(orders.reduce((s, o) => s + (o.status === "cancelado" ? 0 : o.items.reduce((a, l) => a + lineTotal(l), 0)), 0));
  }

  function tableOrders(state, mesa) {
    return state.orders.filter((o) => String(o.mesa) === String(mesa) && !o.paid && o.status !== "cancelado");
  }

  function billFor(state, mesa, opts) {
    opts = opts || {};
    const orders = tableOrders(state, mesa);
    const subtotal = ordersTotal(orders);
    const servicePct = opts.service === false ? 0 : state.settings.servicePct;
    const service = round2(subtotal * servicePct / 100);
    const discount = round2(opts.discount || 0);
    const total = round2(Math.max(0, subtotal + service - discount));
    return { orders, subtotal, service, servicePct, discount, total };
  }

  function tableStatus(state, n) {
    const calls = state.calls.filter((c) => !c.done && String(c.mesa) === String(n));
    if (calls.some((c) => c.type === "conta")) return "conta";
    if (calls.some((c) => c.type === "garcom")) return "chamando";
    if (tableOrders(state, n).length) return "ocupada";
    if (state.openTables[n]) return "ocupada";
    return "livre";
  }

  function nextId(state, p) { state.seq += 1; return p + state.seq; }

  function dayKey(ts) {
    const d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function nextOrderNum(state, ts) {
    const k = dayKey(ts);
    if (state.orderDay !== k) { state.orderDay = k; state.orderNum = 0; }
    state.orderNum += 1;
    return state.orderNum;
  }

  function findItem(state, id) { return state.menu.items.find((i) => i.id === id); }

  // Monta linhas a partir do pedido (preço sempre vem do cardápio).
  function buildLines(state, items) {
    const out = [];
    for (const it of items || []) {
      const m = findItem(state, it.itemId);
      if (!m || !m.available) continue;
      const qty = Math.max(1, Math.min(50, parseInt(it.qty, 10) || 1));
      const extras = (it.extras || []).map((n) => m.extras.find((e) => e.name === n)).filter(Boolean);
      const choices = {};
      for (const op of m.options) {
        const v = it.choices && it.choices[op.name];
        choices[op.name] = op.choices.includes(v) ? v : op.choices[0];
      }
      out.push({
        itemId: m.id, name: m.name, emoji: m.emoji, cat: m.cat, sector: m.sector,
        price: m.price, qty, choices, extras, note: String(it.note || "").slice(0, 140),
      });
    }
    return out;
  }

  function makePayment(state, ts, mesa, label, orders, b, method, people) {
    const items = [];
    for (const o of orders) for (const l of o.items) items.push({ itemId: l.itemId, name: l.name, cat: l.cat, qty: l.qty, total: lineTotal(l) });
    const p = {
      id: nextId(state, "p"), mesa, label, ts, method, people: people || 1,
      subtotal: b.subtotal, service: b.service, discount: b.discount, total: b.total,
      orderIds: orders.map((o) => o.id), items,
    };
    state.payments.push(p);
    for (const o of orders) { o.paid = true; o.paymentId = p.id; }
    return p;
  }

  const handlers = {
    PLACE_ORDER(state, a, ts) {
      const lines = buildLines(state, a.items);
      if (!lines.length) throw new Error("Pedido vazio");
      const mesa = a.mesa;
      const groupId = nextId(state, "g");
      const bySector = {};
      for (const l of lines) (bySector[l.sector] = bySector[l.sector] || []).push(l);
      const created = [];
      for (const sector of Object.keys(bySector)) {
        const o = {
          id: nextId(state, "o"), num: nextOrderNum(state, ts), groupId, mesa,
          origin: a.origin || "mesa", customer: a.customer || "", sector,
          items: bySector[sector], status: "novo", ts, updatedAt: ts, paid: false,
        };
        state.orders.push(o);
        created.push(o);
      }
      if (mesa !== "balcao") state.openTables[mesa] = state.openTables[mesa] || { since: ts };
      if (a.payNow) {
        const b = { subtotal: ordersTotal(created), service: 0, discount: 0 };
        b.total = b.subtotal;
        makePayment(state, ts, "balcao", a.customer ? "Balcão · " + a.customer : "Balcão", created, b, a.payNow);
      }
      state.lastEvent = { type: "new_order", ids: created.map((o) => o.id), ts };
    },
    SET_STATUS(state, a, ts) {
      const o = state.orders.find((x) => x.id === a.id);
      if (!o) return;
      if (!STATUS.includes(a.status) && a.status !== "cancelado") return;
      o.status = a.status;
      o.updatedAt = ts;
      if (a.status === "preparo" && !o.startedAt) o.startedAt = ts;
      if (a.status === "pronto") o.readyAt = ts;
      if (a.status === "entregue") o.deliveredAt = ts;
      state.lastEvent = { type: "status", id: o.id, status: a.status, ts };
    },
    CALL(state, a, ts) {
      const dup = state.calls.find((c) => !c.done && String(c.mesa) === String(a.mesa) && c.type === a.kind);
      if (dup) return;
      state.calls.push({ id: nextId(state, "c"), mesa: a.mesa, type: a.kind, ts, done: false });
      state.lastEvent = { type: "call", mesa: a.mesa, call: a.kind, ts };
    },
    CALL_DONE(state, a, ts) {
      const c = state.calls.find((x) => x.id === a.id);
      if (c) { c.done = true; c.doneAt = ts; }
    },
    CLOSE_TABLE(state, a, ts) {
      const b = billFor(state, a.mesa, { service: a.service !== false, discount: a.discount });
      if (b.orders.length) makePayment(state, ts, a.mesa, "Mesa " + a.mesa, b.orders, b, a.method || "dinheiro", a.people);
      for (const c of state.calls) if (!c.done && String(c.mesa) === String(a.mesa)) { c.done = true; c.doneAt = ts; }
      delete state.openTables[a.mesa];
      state.lastEvent = { type: "closed", mesa: a.mesa, ts };
    },
    MENU_UPDATE(state, a) {
      const m = findItem(state, a.id);
      if (!m) return;
      const p = a.patch || {};
      if ("price" in p) m.price = round2(Math.max(0, +p.price || 0));
      if ("available" in p) m.available = !!p.available;
      if ("name" in p && p.name) m.name = String(p.name).slice(0, 80);
      if ("desc" in p) m.desc = String(p.desc).slice(0, 300);
      if ("emoji" in p && p.emoji) m.emoji = String(p.emoji).slice(0, 8);
      if ("img" in p) m.img = String(p.img || "");
    },
    MENU_ADD(state, a) {
      const it = a.item || {};
      const cat = state.menu.categories.find((c) => c.id === it.cat) || state.menu.categories[0];
      const id = nextId(state, "item");
      state.menu.items.push({
        id, cat: cat.id, sector: cat.sector, name: String(it.name || "Novo item").slice(0, 80),
        desc: String(it.desc || ""), price: round2(+it.price || 0), emoji: it.emoji || cat.emoji,
        available: true, img: "", options: [], extras: [], tags: [],
      });
    },
    MENU_DELETE(state, a) {
      state.menu.items = state.menu.items.filter((i) => i.id !== a.id);
    },
    SETTINGS(state, a) {
      const p = a.patch || {};
      if ("tables" in p) state.settings.tables = Math.max(1, Math.min(60, parseInt(p.tables, 10) || 12));
      if ("servicePct" in p) state.settings.servicePct = Math.max(0, Math.min(30, +p.servicePct || 0));
    },
    RESET(state, a, ts) {
      const fresh = seed(ts, a.empty);
      for (const k of Object.keys(state)) delete state[k];
      Object.assign(state, fresh);
    },
  };

  function reduce(state, action) {
    const h = handlers[action.type];
    if (!h) throw new Error("Ação desconhecida: " + action.type);
    const ts = action.ts || Date.now();
    h(state, action, ts);
    state.version = (state.version || 0) + 1;
    return state;
  }

  // ---------- dados de demonstração ----------
  function rng(seedN) {
    let t = seedN >>> 0;
    return function () {
      t += 0x6d2b79f5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seed(now, empty) {
    now = now || Date.now();
    const state = {
      version: 1, seq: 0, orderDay: "", orderNum: 0,
      menu: clone(MENU),
      settings: { tables: 12, servicePct: 10, name: "Nutrivitta" },
      orders: [], calls: [], payments: [], openTables: {}, lastEvent: null,
    };
    if (empty) return state;

    const R = rng(20261217);
    const pick = (arr) => arr[Math.floor(R() * arr.length)];
    const items = state.menu.items;
    const food = items.filter((i) => ["pratos", "massas", "saladas", "risotos", "wraps", "entradas"].includes(i.cat));
    const light = items.filter((i) => ["sanduiches", "omelete", "crepioca", "tapioca", "acai", "kids"].includes(i.cat));
    const drink = items.filter((i) => ["sucos", "bebidas", "drinks", "cafe", "smoothie", "vinhos"].includes(i.cat));
    const dessert = items.filter((i) => i.cat === "sobremesas");
    const weights = {}; // alguns pratos vendem mais
    ["salmao-grelhado", "salada-nutrivitta", "linguine-a-bolonhesa-com-medalhao-de-mignon", "escalope-de-mignon", "file-de-frango", "burrata-a-genovese", "petit-gateau"].forEach((id) => (weights[id] = 1));
    const pickW = (arr) => { const fav = arr.filter((i) => weights[i.id]); return fav.length && R() < 0.4 ? pick(fav) : pick(arr); };
    const methods = ["pix", "pix", "credito", "credito", "debito", "dinheiro"];

    function randomLines(people) {
      const req = [];
      for (let p = 0; p < people; p++) {
        req.push({ itemId: pickW(R() < 0.75 ? food : light).id, qty: 1 });
        if (R() < 0.85) req.push({ itemId: pick(drink).id, qty: 1 });
        if (R() < 0.35) req.push({ itemId: pickW(dessert).id, qty: 1 });
      }
      return req;
    }

    const DAY = 86400000;
    const start = new Date(now); start.setHours(0, 0, 0, 0);
    // 13 dias de histórico + hoje até agora
    for (let d = 13; d >= 0; d--) {
      const day0 = start.getTime() - d * DAY;
      const dow = new Date(day0).getDay();
      if (dow === 1 && d !== 0) continue; // segunda mais fraca: pula alguns
      const base = dow === 0 || dow === 6 ? 34 : dow === 5 ? 30 : 22;
      const nTables = Math.round(base * (0.8 + R() * 0.4));
      for (let k = 0; k < nTables; k++) {
        const hour = R() < 0.55 ? 11 + R() * 3.5 : 18 + R() * 3.5;
        const ts = Math.round(day0 + hour * 3600000);
        if (ts > now - 45 * 60000) continue;
        const mesa = 1 + Math.floor(R() * 12);
        const people = 1 + Math.floor(R() * 4);
        const lines = buildLines(state, randomLines(people));
        const orders = [];
        const bySector = {};
        for (const l of lines) (bySector[l.sector] = bySector[l.sector] || []).push(l);
        for (const sector of Object.keys(bySector)) {
          const prep = sector === "bar" ? 3 + R() * 6 : 10 + R() * 18;
          const o = {
            id: nextId(state, "o"), num: 0, groupId: "", mesa: String(mesa), origin: "mesa", customer: "", sector,
            items: bySector[sector], status: "entregue", ts, startedAt: ts + 60000,
            readyAt: Math.round(ts + prep * 60000), deliveredAt: Math.round(ts + (prep + 2) * 60000), updatedAt: ts, paid: false,
          };
          orders.push(o);
        }
        const subtotal = ordersTotal(orders);
        const service = round2(subtotal * 0.1);
        const b = { subtotal, service, discount: 0, total: round2(subtotal + service) };
        makePayment(state, ts + 55 * 60000, String(mesa), "Mesa " + mesa, orders, b, pick(methods), people);
        if (d === 0) state.orders.push(...orders); // só pedidos de hoje ficam na lista
      }
    }

    // Mesas ativas agora (pedidos ao vivo)
    const live = [
      { mesa: "3", ago: 26, status: ["entregue", "pronto"], items: [{ itemId: "salmao-grelhado", qty: 2, choices: { Molho: "Molho de espinafre", Arroz: "Arroz integral" } }, { itemId: "suco-detox-2", qty: 2 }] },
      { mesa: "5", ago: 12, status: ["preparo", "pronto"], items: [{ itemId: "linguine-a-bolonhesa-com-medalhao-de-mignon", qty: 1 }, { itemId: "salada-caesar", qty: 1, note: "Sem croutons" }, { itemId: "aperol-spritz", qty: 2 }] },
      { mesa: "8", ago: 4, status: ["novo", "novo"], items: [{ itemId: "file-de-frango", qty: 1, choices: { Molho: "Ao limone" }, extras: ["Ovo frito"] }, { itemId: "kids-tirinhas-de-frango", qty: 1 }, { itemId: "suco-simples", qty: 2, choices: { Sabor: "Laranja" } }] },
      { mesa: "10", ago: 40, status: ["entregue", "entregue"], items: [{ itemId: "burrata-a-genovese", qty: 1 }, { itemId: "taca-de-vinho", qty: 2 }] },
    ];
    for (const L of live) {
      const ts = now - L.ago * 60000;
      handlers.PLACE_ORDER(state, { mesa: L.mesa, items: L.items }, ts);
      const mine = state.orders.filter((o) => o.mesa === L.mesa && !o.paid);
      mine.forEach((o, i) => {
        const st = L.status[i] || L.status[0];
        o.status = st;
        if (st !== "novo") o.startedAt = ts + 60000;
        if (st === "pronto" || st === "entregue") o.readyAt = ts + Math.min(L.ago - 1, 15) * 60000;
        if (st === "entregue") o.deliveredAt = o.readyAt + 60000;
      });
    }
    state.calls.push({ id: nextId(state, "c"), mesa: "10", type: "conta", ts: now - 2 * 60000, done: false });
    state.lastEvent = null;
    return state;
  }

  const API = { reduce, seed, billFor, tableStatus, tableOrders, lineUnit, lineTotal, ordersTotal, dayKey, STATUS, clone };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.NV = API;
})(this);

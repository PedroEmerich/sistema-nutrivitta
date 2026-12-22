/* ===== Backend Nutrivitta no Google Apps Script + Planilhas =====
   Guarda o estado do sistema na aba "estado" (em pedaços) e mostra os pedidos na aba "pedidos".
   As telas perguntam a versão a cada 2 s; se mudou, baixam o estado novo. */
var ABA_ESTADO = "estado", ABA_PEDIDOS = "pedidos", PEDACO = 45000;

function doGet(e) {
  var op = (e && e.parameter && e.parameter.op) || "state";
  if (op === "v") return saida({ version: versao() });
  var s = carregar();
  return saida({ version: s.version, state: s });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var action = JSON.parse(e.postData.contents);
    var s = carregar();
    action.ts = Date.now();
    NV.reduce(s, action);
    salvar(s, action);
    return saida({ ok: true, version: s.version, state: s });
  } catch (err) {
    return saida({ ok: false, error: String(err && err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function saida(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function planilha() { return SpreadsheetApp.getActiveSpreadsheet(); }
function aba(nome) { var p = planilha(); return p.getSheetByName(nome) || p.insertSheet(nome); }

function versao() {
  var c = CacheService.getScriptCache().get("v");
  if (c) return Number(c);
  return Number(PropertiesService.getScriptProperties().getProperty("v") || 0);
}

function carregar() {
  var cache = CacheService.getScriptCache();
  var n = Number(cache.get("n") || 0), txt = null;
  if (n) {
    var keys = []; for (var i = 0; i < n; i++) keys.push("p" + i);
    var got = cache.getAll(keys), parts = [];
    for (var j = 0; j < n; j++) { if (got["p" + j] == null) { parts = null; break; } parts.push(got["p" + j]); }
    if (parts) txt = parts.join("");
  }
  if (!txt) {
    var sh = aba(ABA_ESTADO), last = sh.getLastRow();
    if (last > 0) txt = sh.getRange(1, 1, last, 1).getValues().map(function (r) { return r[0]; }).join("");
  }
  if (txt) {
    var st = null;
    try { st = JSON.parse(txt); } catch (e) {}
    if (st) { if (NV.freshen(st, Date.now())) salvar(st, { type: "RESET" }); return st; }
  }
  var s = NV.seed(Date.now());
  salvar(s, null);
  return s;
}

function salvar(s, action) {
  var txt = JSON.stringify(s), parts = [];
  for (var i = 0; i < txt.length; i += PEDACO) parts.push(txt.slice(i, i + PEDACO));
  var sh = aba(ABA_ESTADO);
  sh.clearContents();
  sh.getRange(1, 1, parts.length, 1).setValues(parts.map(function (p) { return [p]; }));
  var cache = CacheService.getScriptCache(), obj = { n: String(parts.length), v: String(s.version) };
  parts.forEach(function (p, k) { obj["p" + k] = p; });
  cache.putAll(obj, 21600);
  PropertiesService.getScriptProperties().setProperty("v", String(s.version));
  if (!action || /PLACE_ORDER|SET_STATUS|CLOSE_TABLE|RESET/.test(action.type)) try { listaPedidos(s); } catch (e) {}
}

// Aba "pedidos": só para olhar na planilha (o sistema não lê daqui)
function listaPedidos(s) {
  var sh = aba(ABA_PEDIDOS);
  var orders = (s.orders || []).slice(-200).reverse();
  var rows = [["Nº", "Hora", "Mesa", "Status", "Itens", "Total (R$)"]];
  orders.forEach(function (o) {
    rows.push([o.num, new Date(o.ts), o.mesa === "balcao" ? "Balcão" : "Mesa " + o.mesa, o.status,
      o.items.map(function (l) { return l.qty + "x " + l.name; }).join(", "), NV.ordersTotal([o])]);
  });
  sh.clearContents();
  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  sh.getRange(1, 1, 1, rows[0].length).setFontWeight("bold");
}

// Rode esta função uma vez pelo editor para autorizar e criar as abas.
function instalar() { var s = carregar(); salvar(s, { type: "RESET" }); Logger.log("Pronto. Versão " + s.version); }

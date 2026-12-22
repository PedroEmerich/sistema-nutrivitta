// Servidor Nutrivitta — sem dependências. Rode: node server.js
const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");
const NV = require("./js/logic.js");

const PORT = +process.env.PORT || 3000;
const PUB = __dirname;
// só serve arquivos do site (nada de data/, .git, server.js)
const ALLOWED = /^\/(index|demo|creditos|mesa|cozinha|caixa|gestao)\.html$|^\/manifest\.webmanifest$|^\/(js|css|img|audio)\/[\w.\/-]+$/;
const DB = path.join(__dirname, "data", "db.json");

let state;
try {
  state = JSON.parse(fs.readFileSync(DB, "utf8"));
} catch {
  state = NV.seed(Date.now());
}
NV.freshen(state, Date.now());

let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    fs.mkdirSync(path.dirname(DB), { recursive: true });
    fs.writeFile(DB + ".tmp", JSON.stringify(state), (e) => {
      if (!e) fs.rename(DB + ".tmp", DB, () => {});
    });
  }, 300);
}
save();

const clients = new Set();
function broadcast() {
  const msg = "data: " + JSON.stringify(state) + "\n\n";
  for (const res of clients) res.write(msg);
}
setInterval(() => { for (const res of clients) res.write(": ping\n\n"); }, 20000);

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json", ".ico": "image/x-icon", ".webmanifest": "application/manifest+json" };

function send(res, code, body, type) {
  res.writeHead(code, { "Content-Type": type || "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(typeof body === "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
}

http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/api/state") return send(res, 200, state);
  if (url.pathname === "/api/events") {
    res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-store", Connection: "keep-alive" });
    res.write("data: " + JSON.stringify(state) + "\n\n");
    clients.add(res);
    req.on("close", () => clients.delete(res));
    return;
  }
  if (url.pathname === "/api/action" && req.method === "POST") {
    let body = "";
    req.on("data", (c) => { body += c; if (body.length > 3e6) req.destroy(); });
    req.on("end", () => {
      try {
        const action = JSON.parse(body);
        action.ts = Date.now();
        NV.reduce(state, action);
        save();
        broadcast();
        send(res, 200, { ok: true, version: state.version });
      } catch (e) {
        send(res, 400, { ok: false, error: String(e.message || e) });
      }
    });
    return;
  }
  // arquivos estáticos
  let p = decodeURIComponent(url.pathname);
  if (p.endsWith("/")) p += "index.html";
  if (p.includes("..") || !ALLOWED.test(p)) return send(res, 404, "Não encontrado", "text/plain; charset=utf-8");
  const file = path.normalize(path.join(PUB, p));
  if (!file.startsWith(PUB)) return send(res, 403, "403", "text/plain");
  fs.readFile(file, (err, data) => {
    if (err) return send(res, 404, "Não encontrado", "text/plain; charset=utf-8");
    send(res, 200, data, TYPES[path.extname(file)] || "application/octet-stream");
  });
}).listen(PORT, () => {
  const ips = Object.values(os.networkInterfaces()).flat().filter((i) => i && i.family === "IPv4" && !i.internal).map((i) => i.address);
  console.log("\n  Nutrivitta rodando!\n");
  console.log("  Neste computador:  http://localhost:" + PORT);
  for (const ip of ips) console.log("  Tablets na rede:   http://" + ip + ":" + PORT);
  console.log("");
});

// demonstração: virou o dia, traz as datas para hoje
setInterval(() => { if (NV.freshen(state, Date.now())) { save(); broadcast(); } }, 3600000);

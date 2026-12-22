// Gera apps-script/Codigo.gs = cardápio + regras + backend (cole no Apps Script)
const fs = require("fs"), path = require("path");
const R = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const out = "/* GERADO por tools/build-apps-script.js — não edite aqui. Cole tudo no Apps Script. */\n" +
  R("js/menu.js") + "\n" + R("js/logic.js") + "\n" + R("apps-script/backend.js");
fs.writeFileSync(path.join(__dirname, "..", "apps-script", "Codigo.gs"), out);
console.log("apps-script/Codigo.gs", out.length, "bytes");

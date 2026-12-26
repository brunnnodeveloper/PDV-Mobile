// Empacota a demonstração em um HTML para uso local.
const fs = require("fs");
const read = name => fs.readFileSync("out/assets/" + name, "utf8");
const html = read("index.html")
  .replace(/<link rel="stylesheet" href="estilo.css"\s*\/?>/, () => "<style>" + read("estilo.css") + "</style>")
  .replace(/<script src="(\w+\.js)"><\/script>/g, (_, name) =>
    "<script>" + read(name).replace(/<\/script/gi, "<\\/script") + "</script>");
fs.writeFileSync("out/Painel.html", html + "\n<!--" + read("THIRD_PARTY.txt") + "-->");

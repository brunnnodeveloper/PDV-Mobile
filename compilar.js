const fs = require("fs"),
  dir = "out/assets/";
fs.mkdirSync(dir, { recursive: true });
for (const f of ["index.html", "estilo.css", "tela.js", "THIRD_PARTY.txt"])
  fs.copyFileSync(f, dir + f);
fs.writeFileSync(
  dir + "motor.js",
  fs.readFileSync("node_modules/opal-runtime/src/opal.js", "utf8") +
    "\n;" +
    require("opal-compiler").Builder.create().build("caixa.rb").toString(),
);

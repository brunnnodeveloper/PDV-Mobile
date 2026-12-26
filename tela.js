"use strict";
const $ = (s) => document.querySelector(s),
  key = "pdv-demo-v1";
const esc = (v) =>
  String(v)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const money = (n) =>
  (n / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const cents = (v) => Math.round(Number(v.replace(",", ".")) * 100);
const methods = ["Pix", "Crédito", "Débito", "Dinheiro"];
const tabs = [
  "Painel",
  "Vender",
  "Catálogo",
  "Vendas",
  "Maquininha",
  "Ajustes",
];
const modal = $("dialog"),
  btn = (text, action, cls = "") =>
    `<button class="${cls}" data-act="${action}">${text}</button>`;
const row = (a, b) => `<div class="row line"><div>${a}</div>${b}</div>`;
const hint = (t) => `<div class="muted">${t}</div>`;
const today = (n) => new Date(n).toLocaleDateString("pt-BR");
function seed() {
  const products = [
    ["Café especial", 1450, 18],
    ["Garrafa térmica", 8990, 3],
    ["Consultoria", 15000, -1],
    ["Camiseta", 6500, 9],
    ["Manutenção", 9500, -1],
    ["Caderno", 2490, 4],
  ];
  const sales = products.map(([name, price, stock], i) => ({
    id: 6 - i,
    time: Date.now() - i * 540000,
    items: [{ name, price, qty: 1 }],
    method: methods[i % 4],
    total: price,
    discount: 0,
    origin: "Exemplo",
  }));
  return {
    name: "Loja Central",
    products,
    sales,
    terminal: null,
    pending: null,
  };
}
let current = location.hash === "#terminal" ? 4 : 0,
  cart = {},
  discount = 0,
  timer;
const read = () => JSON.parse(localStorage.getItem(key));
let data = read() || seed();
function save() {
  localStorage.setItem(key, JSON.stringify(data));
}
if (!read()) save();
function notice(msg) {
  const el = modal.open ? $("#msg") : $("aside");
  el.textContent = msg;
  clearTimeout(timer);
  timer = setTimeout(() => (el.textContent = ""), 3200);
}
function popup(title, html) {
  modal.innerHTML = `<div class="row"><h2>${title}</h2>${btn("Fechar", "close")}</div>${html}<p id="msg" role="alert"></p>`;
  modal.showModal();
}
const listing = (sales) =>
  sales
    .map((s) =>
      row(
        `<b>#${s.id} · ${s.method}</b>${hint(today(s.time) + " · " + new Date(s.time).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }))}`,
        btn(money(s.total), "receipt:" + s.id),
      ),
    )
    .join("") || hint("Sem vendas neste período.");
function dashboard() {
  const sales = data.sales.filter((s) => today(s.time) === today(Date.now()));
  const [sum, avg] = resumo(sales.map((s) => s.total));
  const low = data.products.filter((p) => p[2] >= 0 && p[2] <= 5);
  return `<div class="row"><div><h1>Visão geral</h1>${hint(esc(data.name) + " · " + today(Date.now()))}</div>${btn("＋ Nova venda", "tab:1", "primary")}</div>
 <div class="grid"><section class="hero"><p>Faturamento de hoje</p><b class="big">${money(sum)}</b></section><section><p>Vendas hoje</p><b class="big">${sales.length}</b></section><section><p>Ticket médio</p><b class="big">${money(avg)}</b></section></div>
 <div class="split"><section><div class="row"><h2>Últimas vendas</h2>${btn("Ver todas →", "tab:3")}</div>${listing(data.sales.slice(0, 5))}</section><div><section><h2>Recebimentos de hoje</h2>${methods
   .map((m) => {
     const v = sales
       .filter((s) => s.method === m)
       .reduce((a, b) => a + b.total, 0);
     return `<div class="row">${m}<b>${money(v)}</b></div><div class="bar"><div style="width:${(100 * v) / (sum || 1)}%"></div></div>`;
   })
   .join(
     "",
   )}</section><br><section><h2>Estoque baixo</h2>${low.map((p) => row(esc(p[0]), btn(p[2] + " un.", "edit:" + data.products.indexOf(p)))).join("") || hint("Estoque em dia.")}</section></div></div>`;
}
function cards(filter = "") {
  return (
    data.products
      .map(([name, price, stock], i) =>
        name.toLowerCase().includes(filter.toLowerCase())
          ? btn(
              `<i>${current === 1 ? "＋" : "✎"}</i>${esc(name)}<b>${money(price)}</b>${hint(stock < 0 ? "Serviço" : stock + " em estoque")}`,
              (current === 1 ? "add:" : "edit:") + i,
              "item",
            )
          : "",
      )
      .join("") || hint("Nenhum item encontrado.")
  );
}
const items = () =>
  Object.entries(cart).map(([id, qty]) => {
    const [name, price, stock] = data.products[id];
    return { id, name, price, stock, qty };
  });
const total = (list, d) =>
  calcular(
    list.map((i) => [i.price, i.qty, i.stock]),
    d,
  );
function checkout() {
  const list = items(),
    value = total(list, discount);
  return `<div class="split"><div><input aria-label="Busca" id="search" placeholder="Buscar produto ou serviço"><div class="cards">${cards()}</div></div><section><h2>Venda atual</h2>${list.map((i) => row(esc(i.name) + hint(money(i.price * i.qty)), btn("−", "minus:" + i.id) + " " + i.qty + " " + btn("＋", "add:" + i.id))).join("") || hint("Toque em um item para começar.")}
 ${list.length ? row(btn("Desconto", "discount"), money(discount)) + row("Total", `<b>${value < 0 ? "Revise o desconto" : money(value)}</b>`) + btn("Cobrar", "pay", "primary wide") + btn("Limpar", "clear", "wide") : ""}</section></div>`;
}
function terminal() {
  const t = data.terminal,
    p = data.pending;
  return `<section class="terminal"><span class="tag">TERMINAL SIMULADO</span><h1>${t ? esc(t) : "Vincular maquininha"}</h1>${!t ? `<p>Teste o vínculo local. Use apenas o código fictício <b>DEMO-2026</b>.</p><form id="pair"><select name="brand"><option>Stone</option><option>PagBank</option><option>Cielo</option><option>Rede</option><option>Genérica</option></select><input required name="code" placeholder="Chave de demonstração"><button class="primary">Vincular</button></form>` : p ? `<p>${p.method} · Sem cobrança real</p><b class="big">${money(p.total)}</b>${p.items.map((i) => row(i.qty + " × " + esc(i.name), money(i.price * i.qty))).join("")}${btn("Simular aprovação", "approve", "primary")}${btn("Simular recusa", "reject")}` : `<p>Aguardando cobrança. Abra Vender e escolha enviar para a maquininha.</p>${btn("Nova venda", "tab:1", "primary")}${btn("Desvincular", "unlink")}`}</section>`;
}
function draw() {
  $("#empresa").textContent = data.name;
  $("nav").innerHTML = tabs
    .map((t, i) => btn(t, "tab:" + i, current === i ? "active" : ""))
    .join("");
  $("nav .active").scrollIntoView({ block: "nearest", inline: "nearest" });
  $("main").innerHTML = [
    dashboard,
    () => "<h1>Nova venda</h1>" + (data.pending ? terminal() : checkout()),
    () =>
      `<div class="row"><h1>Catálogo</h1>${btn("＋ Cadastrar", "edit", "primary")}</div><div class="cards">${cards()}</div>`,
    () =>
      "<section><h1>Histórico de vendas</h1>" +
      listing(data.sales) +
      "</section>",
    terminal,
    () =>
      `<section><h1>Ajustes</h1><form id="settings"><label>Nome do negócio<input required maxlength="60" name="name" value="${esc(data.name)}"></label><button class="primary">Salvar</button></form><hr><p>Todos os dados ficam neste dispositivo. Pagamentos e marcas são ilustrativos. Não insira credenciais ou informações reais.</p>${btn("Restaurar exemplos", "reset")}</section>`,
  ][current]();
}
function go(i) {
  modal.close();
  current = i;
  draw();
  window.scrollTo(0, 0);
}
function receipt(s) {
  popup(
    "Venda #" + s.id,
    `<b>${esc(data.name)}</b><p>${new Date(s.time).toLocaleString("pt-BR")} · ${esc(s.origin)}</p>${s.items.map((i) => row(i.qty + " × " + esc(i.name), money(i.price * i.qty))).join("")}${row("Desconto", money(s.discount))}${row(s.method, money(s.total))}<p>Simulação sem valor fiscal ou financeiro.</p>`,
  );
}
function finish(s) {
  if (
    !s ||
    !s.items.length ||
    s.items.some(
      (i) =>
        !data.products[i.id] ||
        data.products[i.id][1] !== i.price ||
        data.products[i.id][2] !== i.stock,
    ) ||
    total(s.items, s.discount) !== s.total ||
    s.total <= 0
  )
    return notice("Revise o estoque e os valores.");
  for (const i of s.items) if (i.stock >= 0) data.products[i.id][2] -= i.qty;
  s.time = Date.now();
  s.id = (data.sales[0]?.id || 0) + 1;
  data.sales.unshift(s);
  data.pending = null;
  save();
  cart = {};
  discount = 0;
  go(0);
  receipt(s);
}
const amount = (label, value) =>
  `<label>${label}<input name="value" inputmode="decimal" pattern="[0-9]{1,7}([,.][0-9]{1,2})?" required value="${(value / 100).toFixed(2).replace(".", ",")}"></label>`;
document.addEventListener("input", (e) => {
  if (e.target.id === "search") $(".cards").innerHTML = cards(e.target.value);
});
document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-act]");
  if (!target) return;
  const [action, arg] = target.dataset.act.split(":"),
    i = Number(arg);
  if (action === "tab") return go(i);
  if (action === "close") return modal.close();
  if (action === "receipt") return receipt(data.sales.find((s) => s.id === i));
  if (action === "reset")
    return popup(
      "Restaurar exemplos?",
      `<p>Apaga todas as vendas, itens e vínculos locais.</p>${btn("Apagar e restaurar", "restore")}`,
    );
  if (action === "restore") {
    data = seed();
    save();
    cart = {};
    discount = 0;
    return go(0);
  }
  if (action === "edit") {
    if (data.pending) return notice("Conclua a cobrança pendente primeiro.");
    const [name, price, stock] = data.products[i] || ["", 0, 0];
    return popup(
      "Produto ou serviço",
      `<form id="product" data-index="${arg ?? ""}"><label>Nome<input required maxlength="60" name="name" value="${esc(name)}"></label>${amount("Preço (R$)", price)}<label>Tipo<select name="type"><option>Produto</option><option ${stock < 0 ? "selected" : ""}>Serviço</option></select></label><label>Estoque (apenas produtos)<input name="stock" type="number" min="0" max="999999" required value="${Math.max(0, stock)}"></label><button class="primary wide">Salvar</button></form>`,
    );
  }
  if (action === "add") {
    const stock = data.products[i][2];
    if (stock >= 0 && (cart[i] || 0) >= stock)
      return notice("Estoque insuficiente.");
    cart[i] = (cart[i] || 0) + 1;
  }
  if (action === "minus" && --cart[i] === 0) delete cart[i];
  if (action === "clear" || !items().length) {
    cart = {};
    discount = 0;
  }
  if (action === "discount")
    return popup(
      "Desconto",
      `<form id="discount">${amount("Valor (R$)", discount)}<button>Aplicar</button></form>`,
    );
  if (action === "pay") {
    const v = total(items(), discount);
    if (v < 1) return notice("Revise o desconto ou o estoque.");
    return popup(
      money(v),
      `<p>Simulação local. Nenhum valor será transferido.</p><form id="payment"><select name="method">${methods.map((m) => `<option>${m}</option>`).join("")}</select><button class="primary wide">Simular recebimento</button>${data.terminal ? '<button class="wide" value="send">Enviar para maquininha</button>' : hint("Vincule um terminal na aba Maquininha para testar o envio.")}</form>`,
    );
  }
  if (action === "unlink") {
    data.terminal = null;
    save();
  }
  if (action === "approve") return finish(data.pending);
  if (action === "reject") {
    data.pending = null;
    save();
    notice("Recusada. Estoque preservado.");
  }
  draw();
});
document.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target,
    f = Object.fromEntries(new FormData(form));
  if (f.name !== undefined && !f.name.trim()) return notice("Informe um nome.");
  switch (form.id) {
    case "settings":
      data.name = f.name.trim();
      notice("Nome atualizado.");
      break;
    case "product":
      if (!(cents(f.value) > 0)) return notice("Informe um preço positivo.");
      data.products[form.dataset.index || data.products.length] = [
        f.name.trim(),
        cents(f.value),
        f.type === "Serviço" ? -1 : Number(f.stock),
      ];
      break;
    case "pair":
      if (f.code !== "DEMO-2026") return notice("Use DEMO-2026.");
      data.terminal = f.brand;
      break;
    case "discount":
      if (total(items(), cents(f.value)) < 1)
        return notice("Desconto inválido.");
      discount = cents(f.value);
      break;
    case "payment": {
      const send = event.submitter?.value === "send";
      const s = {
        items: items(),
        method: f.method,
        discount,
        total: total(items(), discount),
        origin: send ? data.terminal : "Celular",
      };
      if (!send) return finish(s);
      if (f.method === "Dinheiro")
        return notice("Registre dinheiro no celular.");
      data.pending = s;
      save();
      cart = {};
      discount = 0;
      return go(4);
    }
  }
  save();
  modal.close();
  draw();
});
window.addEventListener("storage", (e) => {
  if (e.key !== key) return;
  const wasPending = data.pending;
  data = read();
  modal.close();
  draw();
  if (wasPending && !data.pending)
    notice("Cobrança encerrada. Consulte Vendas.");
});
window.backPanel = () => {
  if (modal.open) modal.close();
  else if (current) go(0);
  else return false;
  return true;
};
draw();

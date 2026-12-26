# backtick_javascript: true
# Valores monetários em centavos. Cada linha contém preço, quantidade e saldo
# disponível. Um serviço tem saldo -1 e não movimenta estoque.
def calcular(linhas, desconto)
  return -1 if linhas.empty? || desconto < 0
  bruto = 0
  linhas.each do |preco, qtd, saldo|
    return -1 if qtd < 1 || preco < 1 || (saldo >= 0 && qtd > saldo)
    bruto += preco * qtd
  end
  return -1 if desconto >= bruto || bruto > 999_999_999
  bruto - desconto
end

def resumo(totais)
  receita = totais.reduce(0) { |s, valor| s + valor }
  [receita, totais.empty? ? 0 : (receita.to_f / totais.size).round]
end

`window.calcular = (itens, desconto) => self.$calcular(itens, desconto);
window.resumo = valores => self.$resumo(valores);`

# PDV Mobile

Caixa e gestão de vendas em português para comércio, alimentação e serviços. Experimente uma venda no celular, confira o estoque e acompanhe o faturamento do dia pelo navegador.

<p align="center"><img src="celular.png" width="315" alt="Painel do celular com faturamento e últimas vendas"></p>

**Protótipo comercial offline.** Todas as vendas são simulações. Use apenas dados fictícios. O aplicativo não movimenta dinheiro, lê cartões, emite documentos fiscais ou se comunica com operadoras.

## Experimente

- [Baixe o APK de demonstração](https://github.com/brunnnodeveloper/PDV-Mobile/raw/refs/heads/main/downloads/PDV-Mobile.apk) para Android 8 ou posterior com Android System WebView atualizado. Confira o [SHA-256](downloads/SHA256SUMS.txt) da versão, abra o arquivo e, se necessário, permita a instalação pelo aplicativo usado para baixar. Revogue essa permissão depois.
- [Baixe o painel web](https://github.com/brunnnodeveloper/PDV-Mobile/raw/refs/heads/main/downloads/Painel.html) e abra o arquivo no Chrome atualizado com armazenamento local habilitado. Para demonstrar duas abas, use o servidor local abaixo.
- O [AAB da versão](downloads/PDV-Mobile.aab) é para avaliação técnica. Não é instalável diretamente. Os dois pacotes Android usam assinatura de demonstração. Não houve envio à Google Play.

## Roteiro de apresentação

1. Em **Ajustes**, personalize o nome da loja. Em **Catálogo**, cadastre um produto com preço e quantidade ou um serviço sem controle de estoque.
2. Em **Vender**, toque nos itens, ajuste as quantidades e aplique um desconto. Toque em **Cobrar**, escolha Pix, crédito, débito ou dinheiro e simule o recebimento. Confira o comprovante em **Vendas**.
3. Em **Maquininha**, selecione uma marca ilustrativa e use a chave fictícia `DEMO-2026`. Na próxima venda, escolha Pix ou cartão e **Enviar para maquininha**. Aprove ou recuse no mesmo aparelho ou na segunda aba.
4. Confira o painel. Apenas vendas aprovadas entram no faturamento. Produtos com até cinco unidades aparecem no alerta. **Restaurar exemplos** apaga os dados locais e recria a loja fictícia.

![Painel web com vendas, formas de pagamento e estoque](painel.png)

## Executar localmente

Com Node.js 22+ e Python 3, na raiz do projeto, execute

```sh
npm ci
node compilar.js
python -m http.server 8097 --bind 127.0.0.1 --directory out/assets
```

Para gerar o HTML independente, execute `node web.js`. Abra [o caixa](http://127.0.0.1:8097/) e [o terminal](http://127.0.0.1:8097/#terminal) em duas abas do mesmo perfil. Elas compartilham localStorage. Use uma venda por vez. Cada navegador e instalação Android mantém dados independentes, sem backup. Limpar os dados apaga o histórico.

Para testar com o servidor ativo, instale Playwright para Python e Chromium em /usr/bin/chromium. Execute `python teste.py`. O teste atualiza as duas capturas com dados de exemplo.

## Arquitetura e distribuição

Ruby compilado com Opal calcula totais e indicadores em centavos. A interface JavaScript usa o mesmo conjunto de arquivos no navegador e no WebView Android. O APK bloqueia acesso à rede. O modo terminal adapta a interface para telas compactas.

Para gerar os pacotes a partir de uma cópia limpa, use Linux, JDK 21, zip, unzip, Android SDK 35 e as dependências do npm. Defina BT (pasta build-tools 35), ANDROID_JAR (android.jar da plataforma), ECJ (compilador Eclipse em JAR), BUNDLE (bundletool 1.18.2 em JAR), KEYSTORE (caminho externo), ALIAS e STOREPASS (segredo do ambiente). Execute `bash gerar.sh`. Os arquivos ficam em out/pdv.apk e out/pdv.aab. Não versione chaves.

## Implantação por cliente

A seleção de marca demonstra a experiência de uso. A chave local não autentica máquinas. Stone, PagBank, Cielo e Rede são exemplos, sem parceria ou compatibilidade certificada.

Para conectar dispositivos distintos, implemente um servidor HTTPS com contas por empresa, pareamento temporário, controle de acesso e registro de transações idempotentes. Mantenha credenciais no servidor e confirme pagamentos com a operadora antes de baixar estoque. Cada fornecedor exige integração própria, SDK ou API autorizada, testes e, quando aplicável, homologação e distribuição na loja do terminal. Recebimento por aproximação no celular depende de solução Tap to Pay habilitada.

Antes da distribuição, substitua os dados fictícios, revise privacidade e requisitos fiscais, valide em aparelhos físicos e configure identificador, assinatura e requisitos atuais da Google Play com o cliente.

[Contato comercial e personalização](https://brunnojob.tech/)

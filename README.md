# PDV Mobile

<p align="center">
  <a href="https://brunnnodeveloper.github.io/PDV-Mobile/demo/"><img src="docs/media/celular-3d.png" width="320" alt="PDV Mobile no celular com faturamento, ticket médio e vendas recentes"></a>
</p>

Transforme o celular em um caixa para comércio, alimentação e serviços. Cadastre produtos, aplique descontos e acompanhe as vendas do dia no painel.

[**Baixar APK**](https://raw.githubusercontent.com/brunnnodeveloper/PDV-Mobile/main/downloads/PDV-Mobile.apk) · [**Abrir demonstração**](https://brunnnodeveloper.github.io/PDV-Mobile/demo/) · [**Assistir em 2× com legendas**](https://brunnnodeveloper.github.io/PDV-Mobile/#video)

**Quer uma versão para sua empresa?** [Solicite uma proposta em brunnojob.tech](https://brunnojob.tech/) para personalizar a marca, integrar meios de pagamento e planejar a distribuição.

## Roteiro de apresentação

Acompanhe uma venda de R$ 14,50 nas três animações em 3D. Clique em cada GIF para testar o PDV. A demonstração usa dados fictícios, sem cobranças reais ou emissão fiscal.

### 1. Celular Android e Google Play

Abra **Vender**, escolha **Café especial** e toque em **Cobrar**. Selecione Pix. Para testar o envio ao terminal, feche a janela de cobrança e vincule a maquininha no próximo passo.

[![Celular em 3D com o catálogo, o carrinho e a escolha de Pix](docs/media/celular.gif)](https://brunnnodeveloper.github.io/PDV-Mobile/demo/)

O APK permite testar o aplicativo agora. Para distribuir a versão comercial na Google Play, o cliente precisará de uma conta de desenvolvedor verificada no Play Console, assinatura de produção e aprovação do aplicativo. O protótipo ainda não foi publicado na loja.

### 2. Maquininha

Em **Maquininha**, escolha uma marca e digite a chave fictícia `DEMO-2026`. Volte a **Vender → Cobrar → Enviar para maquininha**. Confira o valor e toque em **Simular aprovação** para gerar o comprovante. Se recusar, o estoque permanece igual.

[![Terminal em 3D com vínculo de teste, aprovação e comprovante](docs/media/terminal.gif)](https://brunnnodeveloper.github.io/PDV-Mobile/demo/#terminal)

### 3. Painel web

Abra **Painel** no mesmo navegador. No exemplo, o faturamento passa de R$ 439,30 para R$ 453,80. A venda nº 7 aparece em **Vendas** e o saldo do café cai de 18 para 17 unidades em **Catálogo**.

[![Monitor em 3D com faturamento atualizado, histórico e saldo dos produtos](docs/media/web.gif)](https://brunnnodeveloper.github.io/PDV-Mobile/demo/)

Para reproduzir a sequência, use duas abas do mesmo perfil do navegador, uma para o [caixa](https://brunnnodeveloper.github.io/PDV-Mobile/demo/) e outra para o [terminal](https://brunnnodeveloper.github.io/PDV-Mobile/demo/#terminal). O APK e o navegador têm bases locais independentes. Os aparelhos em 3D ilustram os modos de uso. A conexão entre dispositivos físicos depende da integração do cliente.

## Experimente

- [Baixe o APK de demonstração](https://github.com/brunnnodeveloper/PDV-Mobile/raw/refs/heads/main/downloads/PDV-Mobile.apk) para Android 8 ou posterior com Android System WebView atualizado. Confira o [SHA-256](downloads/SHA256SUMS.txt) da versão, abra o arquivo e, se necessário, permita a instalação pelo aplicativo usado para baixar. Revogue essa permissão depois.
- [Baixe o painel web](https://github.com/brunnnodeveloper/PDV-Mobile/raw/refs/heads/main/downloads/Painel.html) e abra o arquivo no Chrome atualizado com armazenamento local habilitado. Para demonstrar duas abas, use o servidor local abaixo.
- O [AAB da versão](downloads/PDV-Mobile.aab) é para avaliação técnica. Não é instalável diretamente. Os dois pacotes Android usam assinatura de demonstração. Não houve envio à Google Play.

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

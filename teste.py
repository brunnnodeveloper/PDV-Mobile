from playwright.sync_api import sync_playwright
import json
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 c=b.new_context(viewport={'width':1280,'height':880})
 p=c.new_page()
 p.set_default_timeout(10000)
 p.on('pageerror',lambda e:print(e))
 url='http://127.0.0.1:8097'
 p.goto(url)
 def click(t,page=p):page.get_by_text(t,exact=True).first.click(timeout=10000)
 def state():return json.loads(p.evaluate("localStorage.getItem('pdv-demo-v1')"))
 p.screenshot(path='painel.png')
 p.set_viewport_size({'width':390,'height':844})
 p.screenshot(path='celular.png')
 click('Maquininha')
 p.fill('[name=code]','DEMO-2026')
 p.locator('form button').click()
 q=c.new_page();q.goto(url);p.bring_to_front();click('Maquininha',q)
 for accept in [False,True]:
  p.bring_to_front();click('Vender');p.locator('.item').first.click()
  click('Desconto');p.fill('[name=value]','1,50');click('Aplicar')
  click('Cobrar');click('Enviar para maquininha')
  q.bring_to_front();click('Simular aprovação' if accept else 'Simular recusa',q)
  assert state()['products'][0][2]==18-int(accept)
  assert len(state()['sales'])==6+int(accept)
 assert state()['sales'][0]['total']==1300
 p.bring_to_front();p.reload();click('Catálogo');click('＋ Cadastrar')
 p.fill('[name=name]','Corte');p.fill('[name=value]','45,90');p.select_option('[name=type]',label='Serviço');click('Salvar')
 click('Vender');p.locator('.item').last.click();click('Cobrar');click('Simular recebimento')
 assert state()['sales'][0]['total']==4590 and state()['products'][-1][2]==-1
 print('Fluxos verificados')

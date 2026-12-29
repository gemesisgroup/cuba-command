"""python still.py out_prefix shot:t[,t] ...  stills from the film page (server on 3991, project root)"""
import sys,base64
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1920,'height':1080}); pg.on('pageerror',lambda e:print('PE',str(e)[:500])); pg.on('console',lambda m:print(m.type,m.text[:600]) if m.type=='error' else None)
    pg.goto('http://localhost:3991/film/film.html'); pg.wait_for_function('window.ready||window.fail',timeout=60000); print(pg.evaluate('window.fail||"ok"'))
    for a in sys.argv[2:]:
        n,ts=a.split(':'); pg.evaluate('n=>go(n)',n); f=0
        for t in map(float,ts.split(',')):
            k=round(t*30)
            while f<k-1: pg.evaluate('frame(30,1,true)'); f+=1
            d=pg.evaluate('frame(30,1,false,.9)'); f+=1; open(f'{sys.argv[1]}_{n}_{t:.2f}.jpg','wb').write(base64.b64decode(d))
        print(n,pg.evaluate('ORDER.length'))
    b.close()

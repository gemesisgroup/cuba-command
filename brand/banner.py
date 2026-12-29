import functools,http.server,threading
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
H=functools.partial(http.server.SimpleHTTPRequestHandler,directory='..'); s=http.server.ThreadingHTTPServer(('127.0.0.1',0),H); threading.Thread(target=s.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome')
    for k,o in ((1,'banner_1500x600.png'),(2,'banner_3000x1200.png')):
        g=b.new_page(viewport={'width':1500,'height':600},device_scale_factor=k); g.goto(f'http://127.0.0.1:{s.server_port}/brand/banner.html'); g.wait_for_function('window.ok'); g.wait_for_load_state('networkidle'); g.locator('#b').screenshot(path=o)
    print(g.evaluate('z')); b.close()
# the profile header as X really cuts it: a 1250x500 window, here at both heights seen or possible
B=Image.open('banner_1500x600.png').convert('RGB'); W=Image.new('RGB',(1250,1400),'#fff'); R=293; a=Image.open('avatar_final.png').convert('RGB').resize((R-16,)*2,Image.LANCZOS); m=Image.new('L',(4*(R-16),)*2,0); ImageDraw.Draw(m).ellipse((0,0,m.width-1,m.width-1),fill=255); m=m.resize(a.size,Image.LANCZOS)
for k,y0 in enumerate((15,50)):
    Y=k*700; W.paste(B.crop((125,y0,1375,y0+500)),(0,Y)); x,y=35,Y+351; ImageDraw.Draw(W).ellipse((x,y,x+R,y+R),fill='#fff'); W.paste(a,(x+8,y+8),m)
W.save('preview_profile.png')

"""python render.py outdir fps sub lanes [shots,...]  every shot becomes outdir/NN_name.mp4 (server on 3991, project root)"""
import sys,base64,subprocess,time,os
from playwright.sync_api import sync_playwright
out,fps,sub,lanes=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]); only=sys.argv[5].split(',') if len(sys.argv)>5 else None
os.makedirs(out,exist_ok=True)
def lane(k):
    t0=time.time()
    with sync_playwright() as p:
        b=p.chromium.launch(channel='chrome',headless=True,args=['--use-angle=gl','--enable-gpu','--ignore-gpu-blocklist']); pg=b.new_page(viewport={'width':1920,'height':1080}); pg.on('pageerror',lambda e:print('PE',str(e)[:400],flush=True))
        pg.goto('http://localhost:3991/film/film.html'); pg.wait_for_function('window.ready||window.fail',timeout=60000); order=pg.evaluate('ORDER'); dur=pg.evaluate('DUR')
        # longest first, dealt round the lanes; a shot always runs from its own first frame
        todo=sorted([n for n in order if not only or n in only],key=lambda n:-dur[n])[k::lanes]
        for n in todo:
            pg.evaluate('n=>go(n)',n); f=f'{out}/{order.index(n)+1:02d}_{n}.mp4'
            ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',str(fps),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-c:v','libx264','-crf','12' if sub>1 else '20','-preset','fast','-pix_fmt','yuv420p',f],stdin=subprocess.PIPE)
            for i in range(round(dur[n]*fps)): ff.stdin.write(base64.b64decode(pg.evaluate(f'frame({fps},{sub},false,{.97 if sub>1 else .92})')))
            ff.stdin.close(); ff.wait(); print(n,round(time.time()-t0),'s',flush=True)
        b.close()
if lanes>1 and os.environ.get('LANE') is None:
    ps=[subprocess.Popen([sys.executable,__file__,*sys.argv[1:]],env={**os.environ,'LANE':str(k)}) for k in range(lanes)]; sys.exit(any(p.wait() for p in ps))
lane(int(os.environ.get('LANE',0)))

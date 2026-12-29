import subprocess,re,json
O='../public/s/'
def cut(n,src,ss,t,af='',rate='80k'):
    base=['ffmpeg','-nostdin','-v','info','-y','-ss',str(ss),'-t',str(t),'-i',src+'.mp3','-ac','1']; f=(af+',' if af else '')+f'afade=t=in:d=0.003,afade=t=out:st={t*.55:.3f}:d={t*.45:.3f}'
    e=subprocess.run(base+['-af',f+',volumedetect','-f','null','-'],capture_output=True,text=True).stderr; g=-1.5-float(re.search(r'max_volume: ([-\d.]+)',e)[1])
    subprocess.run(base+['-af',f'{f},volume={g}dB','-ar','44100','-b:a',rate,O+n+'.mp3'],capture_output=True,check=True)
def loop(n,src,ss,t,vol):
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-ss',str(ss),'-t',str(t),'-i',src+'.mp3','-ac','1','-filter_complex',f'[0]asplit[p][q];[p]atrim=0:0.25,asetpts=PTS-STARTPTS[h];[q]atrim=0.25:{t},asetpts=PTS-STARTPTS[b];[b][h]acrossfade=d=0.25:c1=tri:c2=tri,volume={vol}dB','-ar','44100','-b:a','80k',O+n+'.mp3'],check=True)
loop('mgloop','mg',4,3.2,11); loop('swarm','swarm',5.8,8,12); loop('static','static',2,5,20)
cut('mgtail','deep',0,.7); cut('casing','casings',11.4,1.2); cut('whiz1','whiz',0,.5); cut('whiz2','whiz',1.15,.55); cut('whiz3','whiz',1.95,.55); cut('tvoff','tvoff',0,.9)
l=json.load(open(O+'list.json')); l+=[x for x in('mgloop','swarm','static','mgtail','casing','whiz1','whiz2','whiz3','tvoff') if x not in l]; json.dump(l,open(O+'list.json','w')); print(len(l),'sounds')

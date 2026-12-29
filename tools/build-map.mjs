// Natural Earth (public domain) -> small clipped map. usage: node build-map.mjs <dir with geojson>
import fs from 'node:fs'
const D=process.argv[2], BOX=[-104,9,-56,40]
const load=f=>JSON.parse(fs.readFileSync(`${D}/${f}`)).features
const clip=r=>{const e=[[0,BOX[0],1],[0,BOX[2],-1],[1,BOX[1],1],[1,BOX[3],-1]]
 for(const[a,v,s]of e){const o=[];for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length],pi=(p[a]-v)*s>=0,qi=(q[a]-v)*s>=0
  if(pi)o.push(p);if(pi!==qi){const t=(v-p[a])/(q[a]-p[a]);const n=[p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])];n[a]=v;o.push(n)}}r=o;if(r.length<3)return[]}return r}
const dp=(p,t)=>{if(p.length<3)return p;const k=new Uint8Array(p.length);k[0]=k[p.length-1]=1;const st=[[0,p.length-1]]
 while(st.length){const[a,b]=st.pop();let m=0,x=-1;const[ax,ay]=p[a],[bx,by]=p[b],dx=bx-ax,dy=by-ay,L=dx*dx+dy*dy
  for(let i=a+1;i<b;i++){let u=L?((p[i][0]-ax)*dx+(p[i][1]-ay)*dy)/L:0;u=Math.max(0,Math.min(1,u));const d=Math.hypot(p[i][0]-ax-u*dx,p[i][1]-ay-u*dy);if(d>m){m=d;x=i}}
  if(m>t){k[x]=1;st.push([a,x],[x,b])}}return p.filter((_,i)=>k[i])}
const area=r=>Math.abs(r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-q[0]*p[1]},0)/2)
const rings=(g,t,min)=>(g.type==='Polygon'?[g.coordinates]:g.coordinates).map(p=>clip(p[0].slice(0,-1))).filter(r=>r.length>2&&area(r)>min).map(r=>dp([...r,r[0]],t).slice(0,-1)).filter(r=>r.length>2).map(r=>r.flatMap(p=>[+p[0].toFixed(3),+p[1].toFixed(3)]))
const out={us:[],cu:[],other:[],prov:[],states:[]}
for(const f of load('ne_10m_admin_0_countries.geojson')){const a=f.properties.ADM0_A3,k=a==='USA'?'us':a==='CUB'||a==='USG'?'cu':'other'
 out[k].push(...rings(f.geometry,k==='cu'?.006:.012,k==='cu'?.0006:.0012))}
for(const f of load('ne_10m_admin_1_states_provinces.geojson')){if(!f.geometry)continue;const a=f.properties.adm0_a3
 if(a==='CUB')out.prov.push(...rings(f.geometry,.01,.02));if(a==='USA')out.states.push(...rings(f.geometry,.02,.05))}
const s=JSON.stringify(out);fs.writeFileSync(new URL('../public/map.json',import.meta.url),s)
console.log(s.length,Object.fromEntries(Object.entries(out).map(([k,v])=>[k,v.length])))

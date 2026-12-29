import {createGame} from '../public/sim.js'
const N=+process.argv[2]||200
const only=process.argv[3]
for(const[a,b]of[['normal','normal'],['hard','hard'],['hard','normal'],['normal','hard'],['normal','easy'],['easy','normal']]){if(only&&only!==a+'-'+b)continue;let w={us:0,cu:0,null:0},t=0,hq=0,st={us:0,cu:0}
 for(let i=0;i<N;i++){const g=createGame({seed:i*7919+3,ai:{us:a,cu:b}});while(!g.over){g.step(1/20);g.events.length=0;if(g.t>999||!isFinite(g.sides.us.money))throw'stuck'}
  w[g.over.win]++;t+=g.t;hq+=g.over.why==='hq';st.us+=g.sides.us.stats.shot/N;st.cu+=g.sides.cu.stats.shot/N}
 console.log(`us:${a} cu:${b}`,w,'avg',(t/N).toFixed(0)+'s','hq',(hq/N*100).toFixed(0)+'%','shot',st.us|0,st.cu|0)}

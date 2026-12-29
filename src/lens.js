// The last pass: what the scene is seen through. 0 film (gun), 1 analog video link (drone), 2 thermal observer, 3 no signal.
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js'
import { THREE, CALM } from './stage.js'
export function lensPass(osdCanvas, ex) {
  const osd = new THREE.CanvasTexture(osdCanvas); osd.minFilter = THREE.LinearFilter; osd.magFilter = THREE.NearestFilter; osd.generateMipmaps = false
  const p = new ShaderPass(new THREE.ShaderMaterial({
    uniforms: { tDiffuse: { value: null }, osd: { value: osd }, t: { value: 0 }, sig: { value: 1 }, mode: { value: 1 }, kick: { value: 0 }, ex: { value: ex }, res: { value: new THREE.Vector2(1, 1) }, calm: { value: CALM ? 1 : 0 } },
    vertexShader: 'varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }',
    fragmentShader: `varying vec2 u; uniform sampler2D tDiffuse,osd; uniform float t,sig,kick,ex,calm; uniform int mode; uniform vec2 res;
      float h(vec2 p){ p=fract(p*vec2(.1031,.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
      vec3 aces(vec3 x){ x*=ex*.72; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
      vec3 look(vec2 p){ return pow(aces(max(texture2D(tDiffuse,clamp(p,.001,.999)).rgb,0.)),vec3(1./2.2)); }
      float Y(vec3 c){ return dot(c,vec3(.299,.587,.114)); }
      void main(){ vec2 c=u*2.-1.; float asp=res.x/res.y,r=dot(c*vec2(asp,1.),c*vec2(asp,1.))/pow(max(asp,1.),2.),fr=floor(t*30.); vec3 o;
        if(mode==0){ vec2 d=c*(.0012+kick*.004)*r; o=vec3(look(u+d).r,look(u).g,look(u-d).b); float y=Y(o); o=mix(vec3(y),o,.9); o=mix(o,smoothstep(0.,1.,o),.22); o+=(h(gl_FragCoord.xy+fr*7.)-.5)*.05; o*=1.-r*.42; }
        else if(mode==3){ float line=floor(u.y*240.),n=h(vec2(floor(u.x*res.x*.4)+fr*13.,line+fr*31.)); float roll=smoothstep(.0,.08,abs(fract(u.y+t*.7)-.5)); o=vec3(mix(.16,mix(n,h(vec2(line,fr)),.18),mix(1.,.25,calm))*(.55+.45*roll)); o*=vec3(.93,1.,1.05); }
        else if(mode==2){ vec2 q=u+vec2((h(vec2(floor(u.y*300.),fr))-.5)*.0012,0.); vec3 s=max(texture2D(tDiffuse,q).rgb,0.); float g=Y(s),gx=Y(max(texture2D(tDiffuse,q+vec2(1.6/res.x,0.)).rgb,0.)); g=pow(clamp(g*1.5,0.,2.),.5)*.62+smoothstep(.9,2.4,g)*.6+(g-gx)*.8; g+=(h(floor(gl_FragCoord.xy*.5)+fr*9.)-.5)*.09; g=mix(g,step(.5,h(vec2(floor(u.y*60.),fr)))*.4+g*.6,step(.997,h(vec2(fr,floor(u.y*22.))))); o=vec3(clamp(g,0.03,1.))*vec3(.96,1.,.97)*(1.-r*.35); }
        else { float bad=1.-sig; vec2 q=c*(1.+.055*r+.05*r*r)*.93; if(max(abs(q.x),abs(q.y))>1.){ gl_FragColor=vec4(vec3(.012),1.); return; } vec2 p=q*.5+.5;
          float line=floor(p.y*300.); float burst=smoothstep(1.-bad*.4,1.,h(vec2(floor(p.y*9.+t*2.3),floor(t*9.)))); burst*=step(.12,bad);
          float jit=(h(vec2(line,fr))-.5)*(.0016+bad*.012)+burst*(h(vec2(line*.31,fr))-.5)*.16*bad; jit+=sin(p.y*7.+t*3.)*.0012*(1.+bad*6.); float bar=smoothstep(.06,0.,abs(fract(p.y-t*.13)-.5)); jit+=bar*.004*(1.+bad*5.); p.x+=jit*(1.-calm*.8);
          float px=1./(res.y*asp)*2.2; vec3 a=look(p),l=look(p-vec2(px*1.6,0.)),w=look(p+vec2(px*2.,0.)); float y=Y(a)*1.35-Y(l)*.22-Y(w)*.13;
          vec3 ch=(look(p-vec2(px*5.,0.))+look(p-vec2(px*9.,0.))+look(p+vec2(px*2.,0.)))/3.; ch-=Y(ch); ch*=.78*(1.-bad*.75); ch+=vec3(.012,-.004,.02)*sin(p.y*40.+t*5.)*(.4+bad*2.);
          y=y*.86+.085; y=mix(y,y*y*(3.-2.*y),.35); float n=h(vec2(floor(p.x*res.x*.42),line)+fr*vec2(17.,29.)); y+=(n-.5)*(.07+bad*.3+burst*.6)*(1.-calm*.7); y+=step(.9992-bad*.012,h(vec2(floor(p.x*34.),line+fr*3.)))*.65*(1.-calm); y+=bar*.03;
          o=y+ch; o*=vec3(1.,1.02,.985)*(.94+.06*sin(p.y*600.*3.14159)); vec4 g=texture2D(osd,p+vec2(jit*.35,0.)); o=mix(o,g.rgb*(.93+(n-.5)*.25),g.a*(1.-burst*.65)); o*=1.-r*r*.32; o+=kick*.35; }
        if(mode!=1&&mode!=0){ vec4 g=texture2D(osd,u); o=mix(o,g.rgb,g.a); } gl_FragColor=vec4(o,1.); }` }))
  p.material.depthTest = p.material.depthWrite = false; p.osd = osd; return p
}
// pixel text with the black edge every video overlay chip draws
export function osdCanvas() {
  const c = document.createElement('canvas'), x = c.getContext('2d'); let W = 853
  const api = { c, x, H: 480, get W() { return W }, fit(asp) { const w = Math.round(480 * Math.max(.46, asp)); if (w !== W || c.height !== 480) { W = w; c.width = w; c.height = 480; return true } },
    clear() { x.clearRect(0, 0, W, 480) }, text(s, a, b, z = 24, al = 'left', col = '#fff', sx = 1.18) { x.save(); x.translate(Math.round(a), Math.round(b)); x.scale(sx, 1); x.font = `${z}px VT323`; x.textAlign = al; x.lineJoin = 'round'; x.lineWidth = 5; x.strokeStyle = '#000'; x.strokeText(s, 0, 0); x.fillStyle = col; x.fillText(s, 0, 0); x.restore() },
    line(...p) { for (const [w, s] of [[5, '#000'], [2, '#fff']]) { x.lineWidth = w; x.strokeStyle = s; x.beginPath(); for (let i = 0; i < p.length; i += 2) x[i ? 'lineTo' : 'moveTo'](Math.round(p[i]) + .5, Math.round(p[i + 1]) + .5); x.stroke() } }, box(a, b, w, h) { api.line(a, b, a + w, b, a + w, b + h, a, b + h, a, b) } }
  c.width = W; c.height = 480; return api
}

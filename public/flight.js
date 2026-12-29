var jh="188";var Yh=0,ol=1,Jh=2;var ls=1,Zh=2,Ks=3,Oi=0,xn=1,bn=2,bi=0,ki=1,Fn=2,ll=3,cl=4,$h=5;var js=100,Qh=101,eu=102,tu=103,nu=104,iu=200,su=201,ru=202,au=203,ou=204,lu=205,cu=206,hu=207,uu=208,du=209,fu=210,pu=211,mu=212,gu=213,xu=214,bu=0,_u=1,vu=2,hl=3,yu=4,Mu=5,Su=6,wu=7,Tu=0,Eu=1,Au=2,ii=0,Ar=1,Rr=2,Cr=3,cs=4,Pr=5,Ir=6,Lr=7;var hs=301,Bi=302,Dr=303,Nr=304,_i=1000,Ys=1001,Ka=1002,dn=1003,Js=1004;var Fr=1005;var on=1006,ja=1007;var si=1008;var Xn=1009,Ru=1010,Cu=1011,Ur=1012,ul=1013,zi=1014,Un=1015,tn=1016,dl=1017,fl=1018,us=1020,Pu=35902,Iu=35899,Lu=1021,Du=1022,vi=1023,ds=1026,yi=1027,Nu=1028,pl=1029,fs=1030,ml=1031;var gl=1033,Ya=33776,Ja=33777,Za=33778,$a=33779,xl=35840,bl=35841,_l=35842,vl=35843,yl=36196,Ml=37492,Sl=37496,wl=37488,Tl=37489,Qa=37490,El=37491,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Fl=37816,Ul=37817,Ol=37818,kl=37819,Bl=37820,zl=37821,Gl=36492,Hl=36494,Wl=36495,Vl=36283,ql=36284,eo=36285,Xl=36286;var Kl=2300,to=2301;var jl=0,Or=1,Zs=2;var Yl=0,Fu=1,ps="",Kn="srgb",Pn="srgb-linear",Jl="linear",zt="srgb";var Uu=512,Ou=513,ku=514,Zl=515,Bu=516,zu=517,$l=518,Ql=519;var ec="300 es",tc=2000;function Lf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Df={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Df.Float16Array=Float16Array;function Nf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function qs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Gu(){let e=qs("canvas");return e.style.display="block",e}var Qc={},Xs=null;function Er(...e){let t="THREE."+e.shift();if(Xs)Xs("log",t,...e);else console.log(t,...e)}function Hu(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function nt(...e){e=Hu(e);let t="THREE."+e.shift();if(Xs)Xs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function lt(...e){e=Hu(e);let t="THREE."+e.shift();if(Xs)Xs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Nn(...e){let t=e.join(" ");if(t in Qc)return;Qc[t]=!0,nt(...e)}function Wu(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Vu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Mi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eh=1234567,wr=Math.PI/180,as=180/Math.PI;function ri(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[e&255]+mn[e>>8&255]+mn[e>>16&255]+mn[e>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function Mt(e,t,n){return Math.max(t,Math.min(n,e))}function nc(e,t){return(e%t+t)%t}function Ff(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Uf(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Tr(e,t,n){return(1-n)*e+n*t}function Of(e,t,n,i){return Tr(e,t,1-Math.exp(-n*i))}function kf(e,t=1){return t-Math.abs(nc(e,t*2)-t)}function Bf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function zf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Gf(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Hf(e,t){return e+Math.random()*(t-e)}function Wf(e){return e*(0.5-Math.random())}function Vf(e){if(e!==void 0)eh=e;let t=eh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qf(e){return e*wr}function Xf(e){return e*as}function Kf(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function jf(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function kr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Yf(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),_=r((i-t)/2),x=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*x,l*_,o*c);break;case"YXY":e.set(l*_,o*h,l*x,o*c);break;case"ZYZ":e.set(l*x,l*_,o*h,o*c);break;default:nt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function no(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ic(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=no(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function sc(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=no(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var io={DEG2RAD:wr,RAD2DEG:as,generateUUID:ri,clamp:Mt,euclideanModulo:nc,mapLinear:Ff,inverseLerp:Uf,lerp:Tr,damp:Of,pingpong:kf,smoothstep:Bf,smootherstep:zf,randInt:Gf,randFloat:Hf,randFloatSpread:Wf,seededRandom:Vf,degToRad:qf,radToDeg:Xf,isPowerOfTwo:Kf,ceilPowerOfTwo:jf,floorPowerOfTwo:kr,setQuaternionFromProperEuler:Yf,normalize:sc,denormalize:ic};class Ve{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],_=s[r+2],x=s[r+3];if(h!==x||o!==d||l!==u||c!==_){let y=o*d+l*u+c*_+h*x;if(y<0)d=-d,u=-u,_=-_,x=-x,y=-y;let m=1-a;if(y<0.9995){let p=Math.acos(y),M=Math.sin(p);m=Math.sin(m*p)/M,a=Math.sin(a*p)/M,o=o*m+d*a,l=l*m+u*a,c=c*m+_*a,h=h*m+x*a}else{o=o*m+d*a,l=l*m+u*a,c=c*m+_*a,h=h*m+x*a;let p=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=p,l*=p,c*=p,h*=p}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],_=s[r+3];return e[t]=a*_+c*h+o*u-l*d,e[t+1]=o*_+c*d+l*h-a*u,e[t+2]=l*_+c*u+a*d-o*h,e[t+3]=c*_-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),_=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h-d*u*_;break;case"YXZ":this._x=d*c*h+l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h+d*u*_;break;case"ZXY":this._x=d*c*h-l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h-d*u*_;break;case"ZYX":this._x=d*c*h-l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h+d*u*_;break;case"YZX":this._x=d*c*h+l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h-d*u*_;break;case"XZY":this._x=d*c*h-l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h+d*u*_;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Co.copy(this).projectOnVector(e),this.sub(Co)}reflect(e){return this.sub(Co.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Co=new G,th=new wn;class xt{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],_=n[8],x=i[0],y=i[3],m=i[6],p=i[1],M=i[4],E=i[7],T=i[2],C=i[5],A=i[8];return s[0]=r*x+a*p+o*T,s[3]=r*y+a*M+o*C,s[6]=r*m+a*E+o*A,s[1]=l*x+c*p+h*T,s[4]=l*y+c*M+h*C,s[7]=l*m+c*E+h*A,s[2]=d*x+u*p+_*T,s[5]=d*y+u*M+_*C,s[8]=d*m+u*E+_*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,_=t*h+n*d+i*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return e[0]=h*x,e[1]=(i*l-c*n)*x,e[2]=(a*n-i*r)*x,e[3]=d*x,e[4]=(c*t-i*o)*x,e[5]=(i*s-a*t)*x,e[6]=u*x,e[7]=(n*o-l*t)*x,e[8]=(r*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return Nn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Po.makeScale(e,t)),this}rotate(e){return Nn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Po.makeRotation(-e)),this}translate(e,t){return Nn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Po.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Po=new xt,nh=new xt().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ih=new xt().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Jf(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:nh,fromXYZ:ih,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:nh,fromXYZ:ih,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var yt=Jf();function xi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Vs(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Es;class rc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Es===void 0)Es=qs("canvas");Es.width=e.width,Es.height=e.height;let i=Es.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Es}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=xi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(xi(t[n]/255)*255);else t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Zf=0;class Br{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Io(i[r].image));else s.push(Io(i[r]))}else s=Io(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Io(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return rc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return nt("Texture: Unable to serialize Texture."),{}}var $f=0,Lo=new G;class jt extends Mi{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=jt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=ri(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lo).x}get height(){return this.source.getSize(Lo).y}get depth(){return this.source.getSize(Lo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=300;jt.DEFAULT_ANISOTROPY=1;class It{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],_=o[9],x=o[2],y=o[6],m=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-x)<0.01&&Math.abs(_-y)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+x)<0.1&&Math.abs(_+y)<0.1&&Math.abs(l+u+m-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,E=(u+1)/2,T=(m+1)/2,C=(c+d)/4,A=(h+x)/4,g=(_+y)/4;if(M>E&&M>T)if(M<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(M),i=C/n,s=A/n;else if(E>T)if(E<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(E),n=C/i,s=g/i;else if(T<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(T),n=A/s,i=g/s;return this.set(n,i,s,t),this}let p=Math.sqrt((y-_)*(y-_)+(h-x)*(h-x)+(d-c)*(d-c));if(Math.abs(p)<0.001)p=1;return this.x=(y-_)/p,this.y=(h-x)/p,this.z=(d-c)/p,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ac extends Mi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new jt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yt extends ac{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class so extends jt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class oc extends jt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class pt{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,_,x,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,_,x,y)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,_,x,y){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=h,m[14]=d,m[3]=u,m[7]=_,m[11]=x,m[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/As.setFromMatrixColumn(e,0).length(),s=1/As.setFromMatrixColumn(e,1).length(),r=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,_=a*c,x=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+_*l,t[5]=d-x*l,t[9]=-a*o,t[2]=x-d*l,t[6]=_+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,_=l*c,x=l*h;t[0]=d+x*a,t[4]=_*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-_,t[6]=x+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,_=l*c,x=l*h;t[0]=d-x*a,t[4]=-r*h,t[8]=_+u*a,t[1]=u+_*a,t[5]=r*c,t[9]=x-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,_=a*c,x=a*h;t[0]=o*c,t[4]=_*l-u,t[8]=d*l+x,t[1]=o*h,t[5]=x*l+d,t[9]=u*l-_,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,_=a*o,x=a*l;t[0]=o*c,t[4]=x-d*h,t[8]=_*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+_,t[10]=d-x*h}else if(e.order==="XZY"){let d=r*o,u=r*l,_=a*o,x=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+x,t[5]=r*c,t[9]=u*h-_,t[2]=_*h-u,t[6]=a*c,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qf,e,ep)}lookAt(e,t,n){let i=this.elements;if(Rn.subVectors(e,t),Rn.lengthSq()===0)Rn.z=1;if(Rn.normalize(),Pi.crossVectors(n,Rn),Pi.lengthSq()===0){if(Math.abs(n.z)===1)Rn.x+=0.0001;else Rn.z+=0.0001;Rn.normalize(),Pi.crossVectors(n,Rn)}return Pi.normalize(),da.crossVectors(Rn,Pi),i[0]=Pi.x,i[4]=da.x,i[8]=Rn.x,i[1]=Pi.y,i[5]=da.y,i[9]=Rn.y,i[2]=Pi.z,i[6]=da.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],_=n[2],x=n[6],y=n[10],m=n[14],p=n[3],M=n[7],E=n[11],T=n[15],C=i[0],A=i[4],g=i[8],S=i[12],F=i[1],k=i[5],O=i[9],J=i[13],X=i[2],j=i[6],z=i[10],pe=i[14],Y=i[3],ue=i[7],re=i[11],ae=i[15];return s[0]=r*C+a*F+o*X+l*Y,s[4]=r*A+a*k+o*j+l*ue,s[8]=r*g+a*O+o*z+l*re,s[12]=r*S+a*J+o*pe+l*ae,s[1]=c*C+h*F+d*X+u*Y,s[5]=c*A+h*k+d*j+u*ue,s[9]=c*g+h*O+d*z+u*re,s[13]=c*S+h*J+d*pe+u*ae,s[2]=_*C+x*F+y*X+m*Y,s[6]=_*A+x*k+y*j+m*ue,s[10]=_*g+x*O+y*z+m*re,s[14]=_*S+x*J+y*pe+m*ae,s[3]=p*C+M*F+E*X+T*Y,s[7]=p*A+M*k+E*j+T*ue,s[11]=p*g+M*O+E*z+T*re,s[15]=p*S+M*J+E*pe+T*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],_=e[3],x=e[7],y=e[11],m=e[15],p=o*u-l*d,M=a*u-l*h,E=a*d-o*h,T=r*u-l*c,C=r*d-o*c,A=r*h-a*c;return t*(x*p-y*M+m*E)-n*(_*p-y*T+m*C)+i*(_*M-x*T+m*A)-s*(_*E-x*C+y*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],_=e[12],x=e[13],y=e[14],m=e[15],p=t*a-n*r,M=t*o-i*r,E=t*l-s*r,T=n*o-i*a,C=n*l-s*a,A=i*l-s*o,g=c*x-h*_,S=c*y-d*_,F=c*m-u*_,k=h*y-d*x,O=h*m-u*x,J=d*m-u*y,X=p*J-M*O+E*k+T*F-C*S+A*g;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/X;return e[0]=(a*J-o*O+l*k)*j,e[1]=(i*O-n*J-s*k)*j,e[2]=(x*A-y*C+m*T)*j,e[3]=(d*C-h*A-u*T)*j,e[4]=(o*F-r*J-l*S)*j,e[5]=(t*J-i*F+s*S)*j,e[6]=(y*E-_*A-m*M)*j,e[7]=(c*A-d*E+u*M)*j,e[8]=(r*O-a*F+l*g)*j,e[9]=(n*F-t*O-s*g)*j,e[10]=(_*C-x*E+m*p)*j,e[11]=(h*E-c*C-u*p)*j,e[12]=(a*S-r*k-o*g)*j,e[13]=(t*k-n*S+i*g)*j,e[14]=(x*M-_*T-y*p)*j,e[15]=(c*T-h*M+d*p)*j,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,_=s*h,x=r*c,y=r*h,m=a*h,p=o*l,M=o*c,E=o*h,{x:T,y:C,z:A}=n;return i[0]=(1-(x+m))*T,i[1]=(u+E)*T,i[2]=(_-M)*T,i[3]=0,i[4]=(u-E)*C,i[5]=(1-(d+m))*C,i[6]=(y+p)*C,i[7]=0,i[8]=(_+M)*A,i[9]=(y-p)*A,i[10]=(1-(d+x))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=As.set(i[0],i[1],i[2]).length(),a=As.set(i[4],i[5],i[6]).length(),o=As.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Hn.copy(this);let l=1/r,c=1/a,h=1/o;return Hn.elements[0]*=l,Hn.elements[1]*=l,Hn.elements[2]*=l,Hn.elements[4]*=c,Hn.elements[5]*=c,Hn.elements[6]*=c,Hn.elements[8]*=h,Hn.elements[9]*=h,Hn.elements[10]*=h,t.setFromRotationMatrix(Hn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),_,x;if(o)_=s/(r-s),x=r*s/(r-s);else if(a===2000)_=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)_=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),_,x;if(o)_=1/(r-s),x=r/(r-s);else if(a===2000)_=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)_=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=_,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var As=new G,Hn=new pt,Qf=new G(0,0,0),ep=new G(1,1,1),Pi=new G,da=new G,Rn=new G,sh=new pt,rh=new wn;class ni{constructor(e=0,t=0,n=0,i=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Mt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(Mt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-Mt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class zr{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var tp=0,ah=new G,Rs=new wn,ui=new pt,fa=new G,ur=new G,np=new G,ip=new wn,oh=new G(1,0,0),lh=new G(0,1,0),ch=new G(0,0,1),hh={type:"added"},sp={type:"removed"},Cs={type:"childadded",child:null},Do={type:"childremoved",child:null},No=!0,Fo=!0;class qt extends Mi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();let e=new G,t=new ni,n=new wn,i=new G(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pt},normalMatrix:{value:new xt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=No,this.matrixWorldAutoUpdate=Fo,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(lh,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,t){return ah.copy(e).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(lh,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)fa.copy(e);else fa.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ui.lookAt(ur,fa,this.up);else ui.lookAt(fa,ur,this.up);if(this.quaternion.setFromRotationMatrix(ui),i)ui.extractRotation(i.matrixWorld),Rs.setFromRotationMatrix(ui),this.quaternion.premultiply(Rs.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return lt("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null;else lt("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(sp),Do.child=e,this.dispatchEvent(Do),Do.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld);return e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),_=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(_.length>0)n.nodes=_}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),No}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),No=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fo=e}}qt.DEFAULT_UP=new G(0,1,0);class Sn extends qt{constructor(){super();this.isGroup=!0,this.type="Group"}}var rp={type:"move"};class Gr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let x of e.hand.values()){let y=t.getJointPose(x,n),m=this._getHandJoint(l,x);if(y!==null)m.matrix.fromArray(y.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=y.radius;m.visible=y!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,_=0.005;if(l.inputState.pinching&&d>u+_)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-_)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(rp)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Sn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},ts={h:0,s:0,l:0};function Uo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=yt.workingColorSpace){return this.r=e,this.g=t,this.b=n,yt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=yt.workingColorSpace){if(e=nc(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Uo(r,s,e+0.3333333333333333),this.g=Uo(r,s,e),this.b=Uo(r,s,e-0.3333333333333333)}return yt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)nt("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=qu[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else nt("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Vs(e.r),this.g=Vs(e.g),this.b=Vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return yt.workingToColorSpace(gn.copy(this),e),Math.round(Mt(gn.r*255,0,255))*65536+Math.round(Mt(gn.g*255,0,255))*256+Math.round(Mt(gn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(gn.copy(this),t);let{r:n,g:i,b:s}=gn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e="srgb"){yt.workingToColorSpace(gn.copy(this),e);let{r:t,g:n,b:i}=gn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Wn),e.getHSL(ts),Wn.s===0)Wn.h=ts.h;if(ts.s===0)ts.h=Wn.h;let n=Tr(Wn.h,ts.h,t),i=Tr(Wn.s,ts.s,t),s=Tr(Wn.l,ts.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var gn=new Ie;Ie.NAMES=qu;class Hr{constructor(e,t=1,n=1000){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=n}clone(){return new Hr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Gi extends qt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Vn=new G,di=new G,Oo=new G,fi=new G,Ps=new G,Is=new G,uh=new G,ko=new G,Bo=new G,zo=new G,Go=new It,Ho=new It,Wo=new It;class ei{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Vn.subVectors(e,t),i.cross(Vn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Vn.subVectors(i,t),di.subVectors(n,t),Oo.subVectors(e,t);let r=Vn.dot(Vn),a=Vn.dot(di),o=Vn.dot(Oo),l=di.dot(di),c=di.dot(Oo),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,_=(r*c-a*o)*d;return s.set(1-u-_,_,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,fi)===null)return!1;return fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,fi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,fi.x),o.addScaledVector(r,fi.y),o.addScaledVector(a,fi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Go.setScalar(0),Ho.setScalar(0),Wo.setScalar(0),Go.fromBufferAttribute(e,t),Ho.fromBufferAttribute(e,n),Wo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Go,s.x),r.addScaledVector(Ho,s.y),r.addScaledVector(Wo,s.z),r}static isFrontFacing(e,t,n,i){return Vn.subVectors(n,t),di.subVectors(e,t),Vn.cross(di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Vn.cross(di).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ei.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ps.subVectors(i,n),Is.subVectors(s,n),ko.subVectors(e,n);let o=Ps.dot(ko),l=Is.dot(ko);if(o<=0&&l<=0)return t.copy(n);Bo.subVectors(e,i);let c=Ps.dot(Bo),h=Is.dot(Bo);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Ps,r);zo.subVectors(e,s);let u=Ps.dot(zo),_=Is.dot(zo);if(_>=0&&u<=_)return t.copy(s);let x=u*l-o*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Is,a);let y=c*_-u*h;if(y<=0&&h-c>=0&&u-_>=0)return uh.subVectors(s,i),a=(h-c)/(h-c+(u-_)),t.copy(i).addScaledVector(uh,a);let m=1/(y+x+d);return r=x*m,a=d*m,t.copy(n).addScaledVector(Ps,r).addScaledVector(Is,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class _n{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,qn);else qn.fromBufferAttribute(s,r);qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();pa.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();pa.copy(n.boundingBox)}pa.applyMatrix4(e.matrixWorld),this.union(pa)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(dr),ma.subVectors(this.max,dr),Ls.subVectors(e.a,dr),Ds.subVectors(e.b,dr),Ns.subVectors(e.c,dr),!Vo(ap,Ls,Ds,Ns,ma))return!1;Ii.subVectors(Ds,Ls),Li.subVectors(Ns,Ds),ns.subVectors(Ls,Ns);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-ns.z,ns.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,ns.z,0,-ns.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-ns.y,ns.x,0];if(!Vo(t,Ls,Ds,Ns,ma))return!1;return ga.crossVectors(Ii,Li),t=[ga.x,ga.y,ga.z],Vo(t,Ls,Ds,Ns,ma)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(qn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var pi=[new G,new G,new G,new G,new G,new G,new G,new G],qn=new G,pa=new _n,Ls=new G,Ds=new G,Ns=new G,Ii=new G,Li=new G,ns=new G,dr=new G,ma=new G,ga=new G,is=new G,ap=[1,0,0,0,1,0,0,0,1];function Vo(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){is.fromArray(e,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=t.dot(is),c=n.dot(is),h=i.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var en=new G,xa=new Ve,op=0;class an extends Mi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:op++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?no(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ic(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sc(e,this.array)}}class Wr extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vr extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ht extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}}var lp=new _n,fr=new G,qo=new G;class In{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else lp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(fr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else qo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(qo)),this.expandByPoint(fr.copy(e.center).sub(qo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var cp=0,Dn=new pt,Xo=new qt,Fs=new G,Cn=new _n,pr=new _n,Zn=new G,ba=new G,_a=new G;class Xt extends Mi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Lf(e))?Vr:Wr)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new xt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return Dn.makeRotationFromQuaternion(e),this.applyMatrix4(Dn),this}rotateX(e){return Dn.makeRotationX(e),this.applyMatrix4(Dn),this}rotateY(e){return Dn.makeRotationY(e),this.applyMatrix4(Dn),this}rotateZ(e){return Dn.makeRotationZ(e),this.applyMatrix4(Dn),this}translate(e,t,n){return Dn.makeTranslation(e,t,n),this.applyMatrix4(Dn),this}scale(e,t,n){return Dn.makeScale(e,t,n),this.applyMatrix4(Dn),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Ht(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new _n;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Cn.setFromBufferAttribute(s),this.morphTargetsRelative)ba.addVectors(this.boundingBox.min,Cn.min),_a.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(ba),this.boundingBox.expandByPoint(_a);else this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new In;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(pr.setFromBufferAttribute(a),this.morphTargetsRelative)ba.addVectors(Cn.min,pr.min),_a.addVectors(Cn.max,pr.max),Cn.expandByPoint(ba),Cn.expandByPoint(_a);else Cn.expandByPoint(pr.min),Cn.expandByPoint(pr.max)}Cn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Zn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Zn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Zn.fromBufferAttribute(a,l),o)Fs.fromBufferAttribute(e,l),Zn.add(Fs);i=Math.max(i,n.distanceToSquared(Zn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new an(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)a[S]=new G,o[S]=new G;let c=new G,h=new G,d=new G,u=new Ve,_=new Ve,x=new Ve,y=new G,m=new G;function p(S,F,k){l[S]=l[F]=l[k]=1,c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,F),d.fromBufferAttribute(n,k),u.fromBufferAttribute(s,S),_.fromBufferAttribute(s,F),x.fromBufferAttribute(s,k),h.sub(c),d.sub(c),_.sub(u),x.sub(u);let O=1/(_.x*x.y-x.x*_.y);if(!isFinite(O))return;y.copy(h).multiplyScalar(x.y).addScaledVector(d,-_.y).multiplyScalar(O),m.copy(d).multiplyScalar(_.x).addScaledVector(h,-x.x).multiplyScalar(O),a[S].add(y),a[F].add(y),a[k].add(y),o[S].add(m),o[F].add(m),o[k].add(m)}let M=this.groups;if(M.length===0)M=[{start:0,count:e.count}];for(let S=0,F=M.length;S<F;++S){let k=M[S],{start:O,count:J}=k;for(let X=O,j=Math.min(e.count,O+J);X<j;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let E=new G,T=new G,C=new G,A=new G;function g(S){C.fromBufferAttribute(i,S),A.copy(C);let F=a[S];if(E.copy(F),E.sub(C.multiplyScalar(C.dot(F))).normalize(),E.lengthSq()===0){if(Math.abs(A.x)<0.9)E.set(1,0,0);else E.set(0,1,0);E.crossVectors(A,E).normalize()}T.crossVectors(A,F);let O=T.dot(o[S])<0?-1:1;r.setXYZW(S,E.x,E.y,E.z,O)}for(let S=0,F=n.count;S<F;++S)if(l[S])g(S);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new G,s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G;if(e)for(let d=0,u=e.count;d<u;d+=3){let _=e.getX(d+0),x=e.getX(d+1),y=e.getX(d+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,_),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,_=0;for(let x=0,y=o.length;x<y;x++){if(a.isInterleavedBufferAttribute)u=o[x]*a.data.stride+a.offset;else u=o[x]*c;for(let m=0;m<c;m++)d[_++]=l[u++]}return new an(d,c,h)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Xt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $s{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=dh(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=dh(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function dh(e){if(e.buffer._uuid===void 0)e.buffer._uuid=ri();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var Mn=new G;class Fi{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?no(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Er("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new Fi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){Er("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ic(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sc(e,this.data.array)}}var Ko=new G,hp=new G,up=new xt;class Qn{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ko.subVectors(n,t).cross(hp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Ko),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||up.getNormalMatrix(e),i=this.coplanarPoint(Ko).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var dp=0;class Tn extends Mi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Ie().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Qn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new Ve().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class ms extends Tn{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Us,mr=new G,Os=new G,ks=new G,Bs=new Ve,gr=new Ve,Xu=new pt,va=new G,xr=new G,ya=new G,fh=new Ve,jo=new Ve,ph=new Ve;class Qs extends qt{constructor(e=new ms){super();if(this.isSprite=!0,this.type="Sprite",Us===void 0){Us=new Xt;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new $s(t,5);Us.setIndex([0,1,2,0,2,3]),Us.setAttribute("position",new Fi(n,3,0,!1)),Us.setAttribute("uv",new Fi(n,2,3,!1))}this.geometry=Us,this.material=e,this.center=new Ve(0.5,0.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){if(e.camera===null)lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Os.setFromMatrixScale(this.matrixWorld),Xu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Os.multiplyScalar(-ks.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;Ma(va.set(-0.5,-0.5,0),ks,r,Os,i,s),Ma(xr.set(0.5,-0.5,0),ks,r,Os,i,s),Ma(ya.set(0.5,0.5,0),ks,r,Os,i,s),fh.set(0,0),jo.set(1,0),ph.set(1,1);let a=e.ray.intersectTriangle(va,xr,ya,!1,mr);if(a===null){if(Ma(xr.set(-0.5,0.5,0),ks,r,Os,i,s),jo.set(0,1),a=e.ray.intersectTriangle(va,ya,xr,!1,mr),a===null)return}let o=e.ray.origin.distanceTo(mr);if(o<e.near||o>e.far)return;t.push({distance:o,point:mr.clone(),uv:ei.getInterpolation(mr,va,xr,ya,fh,jo,ph,new Ve),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Ma(e,t,n,i,s,r){if(Bs.subVectors(e,n).addScalar(0.5).multiply(i),s!==void 0)gr.x=r*Bs.x-s*Bs.y,gr.y=s*Bs.x+r*Bs.y;else gr.copy(Bs);e.copy(t),e.x+=gr.x,e.y+=gr.y,e.applyMatrix4(Xu)}var mi=new G,Yo=new G,Sa=new G,wa=new G;class gs{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Yo.copy(e).add(t).multiplyScalar(0.5),Sa.copy(t).sub(e).normalize(),wa.copy(this.origin).sub(Yo);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Sa),a=wa.dot(this.direction),o=-wa.dot(Sa),l=wa.lengthSq(),c=Math.abs(1-r*r),h,d,u,_;if(c>0)if(h=r*o-a,d=r*a-o,_=s*c,h>=0)if(d>=-_)if(d<=_){let x=1/c;h*=x,d*=x,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-_)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=_)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Yo).addScaledVector(Sa,d);return u}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),i=mi.dot(mi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,_=t.x-r.x,x=t.y-r.y,y=t.z-r.z,m=n.x-r.x,p=n.y-r.y,M=n.z-r.z,E=Math.abs(o),T=Math.abs(l),C=Math.abs(c),A,g,S,F,k,O,J,X,j,z,pe,Y;if(E>=T&&E>=C)if(S=o,O=h,j=_,Y=m,o>=0)A=l,g=c,F=d,k=u,J=x,X=y,z=p,pe=M;else A=c,g=l,F=u,k=d,J=y,X=x,z=M,pe=p;else if(T>=C)if(S=l,O=d,j=x,Y=p,l>=0)A=c,g=o,F=u,k=h,J=y,X=_,z=M,pe=m;else A=o,g=c,F=h,k=u,J=_,X=y,z=m,pe=M;else if(S=c,O=u,j=y,Y=M,c>=0)A=o,g=l,F=h,k=d,J=_,X=x,z=m,pe=p;else A=l,g=o,F=d,k=h,J=x,X=_,z=p,pe=m;if(S===0)return null;let ue=A/S,re=g/S,ae=1/S,Ne=F-ue*O,Oe=k-re*O,de=J-ue*j,ve=X-re*j,Be=z-ue*Y,We=pe-re*Y,Xe=Be*ve-We*de,Pe=Ne*We-Oe*Be,dt=de*Oe-ve*Ne;if(i){if(Xe<0||Pe<0||dt<0)return null}else if((Xe<0||Pe<0||dt<0)&&(Xe>0||Pe>0||dt>0))return null;let He=Xe+Pe+dt;if(He===0)return null;let Ye=ae*(Xe*O+Pe*j+dt*Y);if(He>0?Ye<0:Ye>0)return null;return this.at(Ye/He,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vn extends Tn{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var mh=new pt,ss=new gs,Ta=new In,gh=new G,Ea=new G,Aa=new G,Ra=new G,xh=new G,bh=new G,_h=new G,Ca=new Ve,Pa=new Ve,Ia=new Ve,Jo=new It,La=new It,vh=new G,Da=new G;class Nt extends qt{constructor(e=new Xt,t=new vn){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){La.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(Jo.fromBufferAttribute(r[l],t),a)La.addScaledVector(Jo,h);else La.addScaledVector(Jo.sub(n),h)}n.add(La)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),ss.copy(e.ray).recast(e.near),Ta.containsPoint(ss.origin)===!1){if(ss.intersectSphere(Ta,gh)===null)return;if(ss.origin.distanceToSquared(gh)>(e.far-e.near)**2)return}if(mh.copy(s).invert(),ss.copy(e.ray).applyMatrix4(mh),n.boundingBox!==null){if(ss.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,ss)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let _=0,x=d.length;_<x;_++){let y=d[_],m=r[y.materialIndex],p=Math.max(y.start,u.start),M=Math.min(a.count,Math.min(y.start+y.count,u.start+u.count));for(let E=p,T=M;E<T;E+=3){let C=a.getX(E),A=a.getX(E+1),g=a.getX(E+2);if(i=Na(this,m,e,n,l,c,h,C,A,g),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let _=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let y=_,m=x;y<m;y+=3){let p=a.getX(y),M=a.getX(y+1),E=a.getX(y+2);if(i=Na(this,r,e,n,l,c,h,p,M,E),i)i.faceIndex=Math.floor(y/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let _=0,x=d.length;_<x;_++){let y=d[_],m=r[y.materialIndex],p=Math.max(y.start,u.start),M=Math.min(o.count,Math.min(y.start+y.count,u.start+u.count));for(let E=p,T=M;E<T;E+=3){let C=E,A=E+1,g=E+2;if(i=Na(this,m,e,n,l,c,h,C,A,g),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=y.materialIndex,t.push(i)}}else{let _=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let y=_,m=x;y<m;y+=3){let p=y,M=y+1,E=y+2;if(i=Na(this,r,e,n,l,c,h,p,M,E),i)i.faceIndex=Math.floor(y/3),t.push(i)}}}}function fp(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Da.copy(o),Da.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Da);if(c<n.near||c>n.far)return null;return{distance:c,point:Da.clone(),object:e}}function Na(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Ea),e.getVertexAttribute("position",l,Aa),e.getVertexAttribute("position",c,Ra);let h=fp(e,t,n,i,Ea,Aa,Ra,vh);if(h){let d=new G;if(ei.getBarycoord(vh,Ea,Aa,Ra,d),s)e.getVertexAttribute("uv",o,Ca),e.getVertexAttribute("uv",l,Pa),e.getVertexAttribute("uv",c,Ia),h.uv=new Ve().addScaledVector(Ca,d.x).addScaledVector(Pa,d.y).addScaledVector(Ia,d.z);if(r)e.getVertexAttribute("uv1",o,Ca),e.getVertexAttribute("uv1",l,Pa),e.getVertexAttribute("uv1",c,Ia),h.uv1=new Ve().addScaledVector(Ca,d.x).addScaledVector(Pa,d.y).addScaledVector(Ia,d.z);if(a){if(e.getVertexAttribute("normal",o,xh),e.getVertexAttribute("normal",l,bh),e.getVertexAttribute("normal",c,_h),h.normal=new G().addScaledVector(xh,d.x).addScaledVector(bh,d.y).addScaledVector(_h,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new G,materialIndex:0};ei.getNormal(Ea,Aa,Ra,u.normal),h.face=u,h.barycoord=d}return h}var br=new It,yh=new It,Mh=new It,Sh=new It,_r=new It,Fa=new G,Zo=new In,wh=new pt,$o=new gs;class ro extends Nt{constructor(e,t){super(e,t);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new pt,this.bindMatrixInverse=new pt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;if(this.boundingBox===null)this.boundingBox=new _n;this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let e=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new In;this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;if(n===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Zo.copy(this.boundingSphere),Zo.applyMatrix4(i),e.ray.intersectsSphere(Zo)===!1)return;if(wh.copy(i).invert(),$o.copy(e.ray).applyMatrix4(wh),this.boundingBox!==null){if($o.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(e,t,$o)}getVertexAttribute(e,t,n){if(super.getVertexAttribute(e,t,n),e==="position")this.applyBoneTransform(t,n);else if(e==="normal"||e==="tangent")_r.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,_r),n.x=_r.x,n.y=_r.y,n.z=_r.z;return n}bind(e,t){if(this.skeleton=e,t===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld;this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new It,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();if(s!==1/0)e.multiplyScalar(s);else e.set(1,0,0,0);t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;if(yh.fromBufferAttribute(i.attributes.skinIndex,e),Mh.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4)br.copy(t),t.set(0,0,0,0);else br.set(t.x,t.y,t.z,1),t.set(0,0,0);br.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let r=Mh.getComponent(s);if(r!==0){let a=yh.getComponent(s);Sh.copy(br).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Sh,r)}}if(t.isVector4)t.w=br.w;return t.applyMatrix4(this.bindMatrixInverse)}}class qr extends qt{constructor(){super();this.isBone=!0,this.type="Bone"}}class Xr extends jt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var Th=new pt,pp=new pt;class Kr{constructor(e=[],t=[]){this.uuid=ri(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new pt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new pt;if(this.bones[e])n.copy(this.bones[e].matrixWorld).invert();this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n)n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];if(n){if(n.parent&&n.parent.isBone)n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld);else n.matrix.copy(n.matrixWorld);n.matrix.decompose(n.position,n.quaternion,n.scale)}}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let s=0,r=e.length;s<r;s++){let a=e[s]?e[s].matrixWorld:pp;Th.multiplyMatrices(a,t[s]),Th.toArray(n,s*16)}if(i!==null)i.needsUpdate=!0}clone(){return new Kr(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Xr(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null;if(this.previousBoneTexture!==null)this.previousBoneTexture.dispose(),this.previousBoneTexture=null}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let s=e.bones[n],r=t[s];if(r===void 0)nt("Skeleton: No bone found with UUID:",s),r=new qr;this.bones.push(r),this.boneInverses.push(new pt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,s=t.length;i<s;i++){let r=t[i];e.bones.push(r.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}}class Ui extends an{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var zs=new pt,Eh=new pt,Ua=[],Ah=new _n,mp=new pt,vr=new Nt,yr=new In;class Hi extends Nt{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,mp)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new _n;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),Ah.copy(e.boundingBox).applyMatrix4(zs),this.boundingBox.union(Ah)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new In;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zs),yr.copy(e.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(vr.geometry=this.geometry,vr.material=this.material,vr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,zs),Eh.multiplyMatrices(n,zs),vr.matrixWorld=Eh,vr.raycast(e,Ua);for(let r=0,a=Ua.length;r<a;r++){let o=Ua[r];o.instanceId=s,o.object=this,t.push(o)}Ua.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Xr(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var rs=new In,gp=new Ve(0.5,0.5),Oa=new G;class os{constructor(e=new Qn,t=new Qn,n=new Qn,i=new Qn,s=new Qn,r=new Qn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],_=s[8],x=s[9],y=s[10],m=s[11],p=s[12],M=s[13],E=s[14],T=s[15];if(i[0].setComponents(l-r,u-c,m-_,T-p).normalize(),i[1].setComponents(l+r,u+c,m+_,T+p).normalize(),i[2].setComponents(l+a,u+h,m+x,T+M).normalize(),i[3].setComponents(l-a,u-h,m-x,T-M).normalize(),n)i[4].setComponents(o,d,y,E).normalize(),i[5].setComponents(l-o,u-d,m-y,T-E).normalize();else if(i[4].setComponents(l-o,u-d,m-y,T-E).normalize(),t===2000)i[5].setComponents(l+o,u+d,m+y,T+E).normalize();else if(t===2001)i[5].setComponents(o,d,y,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=gp.distanceTo(e.center);return rs.radius=0.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Oa.x=i.normal.x>0?e.max.x:e.min.x,Oa.y=i.normal.y>0?e.max.y:e.min.y,Oa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Rh=new pt;class ao{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Rh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new os;n[i].setFromProjectionMatrix(Rh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new os;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new ao().copy(this)}}class Wi extends Tn{constructor(e){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}var qa=new G,Xa=new G,Ch=new pt,Mr=new gs,ka=new In,Qo=new G,Ph=new G;class er extends qt{constructor(e=new Xt,t=new Wi){super();this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)qa.fromBufferAttribute(t,i-1),Xa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=qa.distanceTo(Xa);e.setAttribute("lineDistance",new Ht(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(ka.copy(n.boundingSphere),ka.applyMatrix4(i),ka.radius+=s,e.ray.intersectsSphere(ka)===!1)return;Ch.copy(i).invert(),Mr.copy(e.ray).applyMatrix4(Ch);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=this.isLineSegments?2:1,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,r.start),_=Math.min(c.count,r.start+r.count);for(let x=u,y=_-1;x<y;x+=l){let m=c.getX(x),p=c.getX(x+1),M=Ba(this,e,Mr,o,m,p,x);if(M)t.push(M)}if(this.isLineLoop){let x=c.getX(_-1),y=c.getX(u),m=Ba(this,e,Mr,o,x,y,_-1);if(m)t.push(m)}}else{let u=Math.max(0,r.start),_=Math.min(d.count,r.start+r.count);for(let x=u,y=_-1;x<y;x+=l){let m=Ba(this,e,Mr,o,x,x+1,x);if(m)t.push(m)}if(this.isLineLoop){let x=Ba(this,e,Mr,o,_-1,u,_-1);if(x)t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ba(e,t,n,i,s,r,a){let o=e.geometry.attributes.position;if(qa.fromBufferAttribute(o,s),Xa.fromBufferAttribute(o,r),n.distanceSqToSegment(qa,Xa,Qo,Ph)>i)return;Qo.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Qo);if(c<t.near||c>t.far)return;return{distance:c,point:Ph.clone().applyMatrix4(e.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:e}}var Ih=new G,Lh=new G;class xs extends er{constructor(e,t){super(e,t);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Ih.fromBufferAttribute(t,i),Lh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ih.distanceTo(Lh);e.setAttribute("lineDistance",new Ht(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class oo extends er{constructor(e,t){super(e,t);this.isLineLoop=!0,this.type="LineLoop"}}class jr extends Tn{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Dh=new pt,rl=new gs,za=new In,Ga=new G;class Yr extends qt{constructor(e=new Xt,t=new jr){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(za.copy(n.boundingSphere),za.applyMatrix4(i),za.radius+=s,e.ray.intersectsSphere(za)===!1)return;Dh.copy(i).invert(),rl.copy(e.ray).applyMatrix4(Dh);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let _=d,x=u;_<x;_++){let y=l.getX(_);Ga.fromBufferAttribute(h,y),Nh(Ga,y,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let _=d,x=u;_<x;_++)Ga.fromBufferAttribute(h,_),Nh(Ga,_,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Nh(e,t,n,i,s,r,a){let o=rl.distanceSqToPoint(e);if(o<n){let l=new G;rl.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class lo extends jt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class bs extends jt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vi extends jt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class co extends Vi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ho extends jt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qi extends Xt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;_("z","y","x",-1,-1,n,t,e,r,s,0),_("z","y","x",1,-1,n,t,-e,r,s,1),_("x","z","y",1,1,e,n,t,i,r,2),_("x","z","y",1,-1,e,n,-t,i,r,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2));function _(x,y,m,p,M,E,T,C,A,g,S){let F=E/A,k=T/g,O=E/2,J=T/2,X=C/2,j=A+1,z=g+1,pe=0,Y=0,ue=new G;for(let re=0;re<z;re++){let ae=re*k-J;for(let Ne=0;Ne<j;Ne++){let Oe=Ne*F-O;ue[x]=Oe*p,ue[y]=ae*M,ue[m]=X,l.push(ue.x,ue.y,ue.z),ue[x]=0,ue[y]=0,ue[m]=C>0?1:-1,c.push(ue.x,ue.y,ue.z),h.push(Ne/A),h.push(1-re/g),pe+=1}}for(let re=0;re<g;re++)for(let ae=0;ae<A;ae++){let Ne=d+ae+j*re,Oe=d+ae+j*(re+1),de=d+(ae+1)+j*(re+1),ve=d+(ae+1)+j*re;o.push(Ne,Oe,ve),o.push(Oe,de,ve),Y+=6}a.addGroup(u,Y,S),u+=Y,d+=pe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class tr extends Xt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],_=0,x=[],y=n/2,m=0;if(p(),r===!1){if(e>0)M(!0);if(t>0)M(!1)}this.setIndex(c),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(u,2));function p(){let E=new G,T=new G,C=0,A=(t-e)/n;for(let g=0;g<=s;g++){let S=[],F=g/s,k=F*(t-e)+e;for(let O=0;O<=i;O++){let J=O/i,X=J*o+a,j=Math.sin(X),z=Math.cos(X);T.x=k*j,T.y=-F*n+y,T.z=k*z,h.push(T.x,T.y,T.z),E.set(j,A,z).normalize(),d.push(E.x,E.y,E.z),u.push(J,1-F),S.push(_++)}x.push(S)}for(let g=0;g<i;g++)for(let S=0;S<s;S++){let F=x[S][g],k=x[S+1][g],O=x[S+1][g+1],J=x[S][g+1];if(e>0||S!==0)c.push(F,k,J),C+=3;if(t>0||S!==s-1)c.push(k,O,J),C+=3}l.addGroup(m,C,0),m+=C}function M(E){let T=_,C=new Ve,A=new G,g=0,S=E===!0?e:t,F=E===!0?1:-1;for(let O=1;O<=i;O++)h.push(0,y*F,0),d.push(0,F,0),u.push(0.5,0.5),_++;let k=_;for(let O=0;O<=i;O++){let X=O/i*o+a,j=Math.cos(X),z=Math.sin(X);A.x=S*z,A.y=y*F,A.z=S*j,h.push(A.x,A.y,A.z),d.push(0,F,0),C.x=j*0.5+0.5,C.y=z*0.5*F+0.5,u.push(C.x,C.y),_++}for(let O=0;O<i;O++){let J=T+O,X=k+O;if(E===!0)c.push(X,X+1,J);else c.push(X+1,X,J);g+=3}l.addGroup(m,g,E===!0?1:2),m+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lc{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new Ve:new G);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,i=[],s=[],r=[],a=new G,o=new pt;for(let u=0;u<=e;u++){let _=u/e;i[u]=this.getTangentAt(_,new G)}s[0]=new G,r[0]=new G;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(Mt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,_))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(Mt(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let _=1;_<=e;_++)s[_].applyMatrix4(o.makeRotationAxis(i[_],u*_)),r[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}function cc(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,_=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,_*=h,s(a,o,u,_)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Fh=new G,Uh=new G,el=new cc,tl=new cc,nl=new cc;class hc extends lc{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new G){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Uh.subVectors(i[0],i[1]).add(i[0]),l=Uh;let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Fh.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Fh;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,_=Math.pow(l.distanceToSquared(h),u),x=Math.pow(h.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(c),u);if(x<0.0001)x=1;if(_<0.0001)_=x;if(y<0.0001)y=x;el.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,_,x,y),tl.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,_,x,y),nl.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,_,x,y)}else if(this.curveType==="catmullrom")el.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),tl.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),nl.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(el.calc(o),tl.calc(o),nl.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new G().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}class On extends Xt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],_=[],x=[],y=[];for(let m=0;m<c;m++){let p=m*d-r;for(let M=0;M<l;M++){let E=M*h-s;_.push(E,-p,0),x.push(0,0,1),y.push(M/a),y.push(1-m/o)}}for(let m=0;m<o;m++)for(let p=0;p<a;p++){let M=p+l*m,E=p+l*(m+1),T=p+1+l*(m+1),C=p+1+l*m;u.push(M,E,C),u.push(E,T,C)}this.setIndex(u),this.setAttribute("position",new Ht(_,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.width,e.height,e.widthSegments,e.heightSegments)}}class Jr extends Xt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],h=e,d=(t-e)/i,u=new G,_=new Ve;for(let x=0;x<=i;x++){for(let y=0;y<=n;y++){let m=s+y/n*r;u.x=h*Math.cos(m),u.y=h*Math.sin(m),o.push(u.x,u.y,u.z),l.push(0,0,1),_.x=(u.x/t+1)/2,_.y=(u.y/t+1)/2,c.push(_.x,_.y)}h+=d}for(let x=0;x<i;x++){let y=x*(n+1);for(let m=0;m<n;m++){let p=m+y,M=p,E=p+n+1,T=p+n+2,C=p+1;a.push(M,E,C),a.push(E,T,C)}}this.setIndex(a),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class _s extends Xt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new G,d=new G,u=[],_=[],x=[],y=[];for(let m=0;m<=n;m++){let p=[],M=m/n,E=r+M*a,T=e*Math.cos(E),C=Math.sqrt(e*e-T*T),A=0;if(m===0&&r===0)A=0.5/t;else if(m===n&&o===Math.PI)A=-0.5/t;for(let g=0;g<=t;g++){let S=g/t,F=i+S*s;h.x=-C*Math.cos(F),h.y=T,h.z=C*Math.sin(F),_.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),y.push(S+A,1-M),p.push(l++)}c.push(p)}for(let m=0;m<n;m++)for(let p=0;p<t;p++){let M=c[m][p+1],E=c[m][p],T=c[m+1][p],C=c[m+1][p+1];if(m!==0||r>0)u.push(M,E,C);if(m!==n-1||o<Math.PI)u.push(E,T,C)}this.setIndex(u),this.setAttribute("position",new Ht(_,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function vs(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Oh(s))if(s.isRenderTargetTexture)nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Oh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function yn(e){let t={};for(let n=0;n<e.length;n++){let i=vs(e[n]);for(let s in i)t[s]=i[s]}return t}function Oh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function xp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function uc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return yt.workingColorSpace}var Si={clone:vs,merge:yn},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gt extends Tn{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=_p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(i.value);break;case"v3":this.uniforms[n].value=new G().fromArray(i.value);break;case"v4":this.uniforms[n].value=new It().fromArray(i.value);break;case"m3":this.uniforms[n].value=new xt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Zr extends Gt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wi extends Tn{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class En extends wi{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Nn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class dc extends Tn{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fc extends Tn{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ni(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Sr(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function vp(e){function t(s,r){return e[s]-e[r]}let n=e.length,i=Array(n);for(let s=0;s!==n;++s)i[s]=s;return i.sort(t),i}function kh(e,t,n){let i=e.length,s=new e.constructor(i);for(let r=0,a=0;a!==i;++r){let o=n[r]*t;for(let l=0;l!==t;++l)s[a++]=e[o+l]}return s}function yp(e,t,n,i){let s=1,r=e[0];while(r!==void 0&&r[i]===void 0)r=e[s++];if(r===void 0)return;let a=r[i];if(a===void 0)return;if(Array.isArray(a))do{if(a=r[i],a!==void 0)t.push(r.time),n.push(...a);r=e[s++]}while(r!==void 0);else if(a.toArray!==void 0)do{if(a=r[i],a!==void 0)t.push(r.time),a.toArray(n,n.length);r=e[s++]}while(r!==void 0);else do{if(a=r[i],a!==void 0)t.push(r.time),n.push(a);r=e[s++]}while(r!==void 0)}class Ti{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class pc extends Ti{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-t)/(i-t),x=_*_,y=x*_,m=-d*y+2*d*x-d*_,p=(1+d)*y+(-1.5-2*d)*x+(-0.5+d)*_+1,M=(-1-u)*y+(1.5+u)*x+0.5*_,E=u*y-u*x;for(let T=0;T!==a;++T)s[T]=m*r[c+T]+p*r[l+T]+M*r[o+T]+E*r[h+T];return s}}class mc extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class gc extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class xc extends Ti{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let _=(n-t)/(i-t),x=1-_;for(let y=0;y!==a;++y)s[y]=r[l+y]*x+r[o+y]*_;return s}let d=a*2,u=e-1;for(let _=0;_!==a;++_){let x=r[l+_],y=r[o+_],m=u*d+_*2,p=h[m],M=h[m+1],E=e*d+_*2,T=c[E],C=c[E+1],A=Sp(n,t,p,T,i);s[_]=Ku(A,x,M,C,y)}return s}}function Ku(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Mp(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Sp(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Ku(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=Mp(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Ln{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ni(t,this.TimeBufferType),this.values=Ni(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ni(e.times,Array),values:Ni(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Sr(e.settings))n.settings={inTangents:Ni(e.settings.inTangents,Array),outTangents:Ni(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xc(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Sr(this.settings))Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Sr(this.settings))zh(this.settings.inTangents,e),zh(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)lt("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)lt("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){lt("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){lt("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Nf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){lt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let _=0;_!==n;++_){let x=t[h+_];if(x!==t[d+_]||x!==t[u+_]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Sr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Bh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function zh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=2301;class Xi extends Ln{constructor(e,t,n){super(e,t,n)}}Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=2300;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;class uo extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}uo.prototype.ValueTypeName="color";class Ki extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}Ki.prototype.ValueTypeName="number";class bc extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)wn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class ji extends Ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new bc(this.times,this.values,this.getValueSize(),e)}}ji.prototype.ValueTypeName="quaternion";ji.prototype.InterpolantFactoryMethodSmooth=void 0;class Yi extends Ln{constructor(e,t,n){super(e,t,n)}}Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=2300;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;class ys extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}ys.prototype.ValueTypeName="vector";class fo{constructor(e="",t=-1,n=[],i=2500){if(this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ri(),this.userData={},this.duration<0)this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let r=0,a=n.length;r!==a;++r)t.push(Tp(n[r]).scale(i));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,r=n.length;s!==r;++s)t.push(Ln.toJSON(n[s]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let s=t.length,r=[];for(let a=0;a<s;a++){let o=[],l=[];o.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let c=vp(o);if(o=kh(o,1,c),l=kh(l,1,c),!i&&o[0]===0)o.push(s),l.push(l[0]);r.push(new Ki(".morphTargetInfluences["+t[a].name+"]",o,l).scale(1/n))}return new this(e,-1,r)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,o=e.length;a<o;a++){let l=e[a],c=l.name.match(s);if(c&&c.length>1){let h=c[1],d=i[h];if(!d)i[h]=d=[];d.push(l)}}let r=[];for(let a in i)r.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return r}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function wp(e){switch(e.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ki;case"vector":case"vector2":case"vector3":case"vector4":return ys;case"color":return uo;case"quaternion":return ji;case"bool":case"boolean":return Xi;case"string":return Yi}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+e)}function Tp(e){if(e.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=wp(e.type);if(e.times===void 0){let i=[],s=[];yp(e.keys,i,s,"value"),e.times=i,e.values=s}let n;if(t.parse!==void 0)n=t.parse(e);else n=new t(e.name,e.times,e.values,e.interpolation);if(Sr(e.settings))n.settings={inTangents:Ni(e.settings.inTangents,Float32Array),outTangents:Ni(e.settings.outTangents,Float32Array)};return n}var ti={enabled:!1,files:{},add:function(e,t){if(this.enabled===!1)return;if(Gh(e))return;this.files[e]=t},get:function(e){if(this.enabled===!1)return;if(Gh(e))return;return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Gh(e){try{let t=e.slice(e.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch(t){return!1}}class _c{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],_=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var ju=new _c;class Ei{constructor(e){if(this.manager=e!==void 0?e:ju,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var gi={};class Yu extends Error{constructor(e,t){super(e);this.response=t}}class $r extends Ei{constructor(e){super(e);this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=ti.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{if(t)t(s);this.manager.itemEnd(e)},0);return}if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:i});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:i});let r=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,o=this.responseType;fetch(r).then((l)=>{if(l.status===200||l.status===0){if(l.status===0)nt("FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=gi[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=d?parseInt(d):0,_=u!==0,x=0,y=new ReadableStream({start(m){p();function p(){h.read().then(({done:M,value:E})=>{if(M)m.close();else{x+=E.byteLength;let T=new ProgressEvent("progress",{lengthComputable:_,loaded:x,total:u});for(let C=0,A=c.length;C<A;C++){let g=c[C];if(g.onProgress)g.onProgress(T)}m.enqueue(E),p()}},(M)=>{m.error(M)})}}});return new Response(y)}else throw new Yu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then((l)=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then((c)=>new DOMParser().parseFromString(c,a));case"json":return l.json();default:if(a==="")return l.text();else{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,u=new TextDecoder(d);return l.arrayBuffer().then((_)=>u.decode(_))}}}).then((l)=>{ti.add(`file:${e}`,l);let c=gi[e];delete gi[e];for(let h=0,d=c.length;h<d;h++){let u=c[h];if(u.onLoad)u.onLoad(l)}}).catch((l)=>{let c=gi[e];if(c===void 0)throw this.manager.itemError(e),l;delete gi[e];for(let h=0,d=c.length;h<d;h++){let u=c[h];if(u.onError)u.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var Gs=new WeakMap;class vc extends Ei{constructor(e){super(e)}load(e,t,n,i){if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=ti.get(`image:${e}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(e),setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);else{let h=Gs.get(r);if(h===void 0)h=[],Gs.set(r,h);h.push({onLoad:t,onError:i})}return r}let a=qs("img");function o(){if(c(),t)t(this);let h=Gs.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];if(u.onLoad)u.onLoad(this)}Gs.delete(this),s.manager.itemEnd(e)}function l(h){if(c(),i)i(h);ti.remove(`image:${e}`);let d=Gs.get(this)||[];for(let u=0;u<d.length;u++){let _=d[u];if(_.onError)_.onError(h)}Gs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function c(){a.removeEventListener("load",o,!1),a.removeEventListener("error",l,!1)}if(a.addEventListener("load",o,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)a.crossOrigin=this.crossOrigin}return ti.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}}class Qr extends Ei{constructor(e){super(e)}load(e,t,n,i){let s=new jt,r=new vc(this.manager);return r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){if(s.image=a,s.needsUpdate=!0,t!==void 0)t(s)},n,i),s}}class nr extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ea extends nr{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var il=new pt,Hh=new G,Wh=new G;class ta{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Hh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(il,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Ha=new G,Wa=new wn,$n=new G;class po extends qt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Ha,Wa,$n),$n.x===1&&$n.y===1&&$n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ha,Wa,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Ha,Wa,$n),$n.x===1&&$n.y===1&&$n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Ha,Wa,$n.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Di=new G,Vh=new Ve,qh=new Ve;class rn extends po{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=as*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return as*2*Math.atan(Math.tan(wr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Vh,qh),t.subVectors(qh,Vh)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ju extends ta{constructor(){super(new rn(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=as*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;if(n!==t.fov||i!==t.aspect||s!==t.far)t.fov=n,t.aspect=i,t.far=s,t.updateProjectionMatrix();super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class mo extends nr{constructor(e,t,n=0,i=Math.PI/3,s=0,r=2){super(e,t);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=i,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new Ju}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);if(t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture)t.object.map=this.map.toJSON(e).uuid;return t.object.shadow=this.shadow.toJSON(),t}}class Zu extends ta{constructor(){super(new rn(90,1,0.5,500));this.isPointLightShadow=!0}}class Ji extends nr{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Zu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ai extends po{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class $u extends ta{constructor(){super(new Ai(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ms extends nr{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new $u}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Zi{static extractUrlBase(e){let t=e.lastIndexOf("/");if(t===-1)return"./";return e.slice(0,t+1)}static resolveURL(e,t){if(typeof e!=="string"||e==="")return"";if(/^https?:\/\//i.test(t)&&/^\//.test(e))t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(e))return e;if(/^data:.*,.*$/i.test(e))return e;if(/^blob:.*$/i.test(e))return e;return t+e}}var sl=new WeakMap;class go extends Ei{constructor(e){super(e);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")nt("ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")nt("ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){if(e===void 0)e="";if(this.path!==void 0)e=this.path+e;e=this.manager.resolveURL(e);let s=this,r=ti.get(`image-bitmap:${e}`);if(r!==void 0){if(s.manager.itemStart(e),r.then){r.then((l)=>{if(sl.has(r)===!0){if(i)i(sl.get(r));s.manager.itemError(e),s.manager.itemEnd(e)}else{if(t)t(l);s.manager.itemEnd(e)}});return}setTimeout(function(){if(t)t(r);s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any==="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){if(ti.add(`image-bitmap:${e}`,l),t)t(l);return s.manager.itemEnd(e),l}).catch(function(l){if(i)i(l);sl.set(o,l),ti.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});ti.add(`image-bitmap:${e}`,o),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}var Hs=-90,Ws=1;class na extends qt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new rn(Hs,Ws,e,t);i.layers=this.layers,this.add(i);let s=new rn(Hs,Ws,e,t);s.layers=this.layers,this.add(s);let r=new rn(Hs,Ws,e,t);r.layers=this.layers,this.add(r);let a=new rn(Hs,Ws,e,t);a.layers=this.layers,this.add(a);let o=new rn(Hs,Ws,e,t);o.layers=this.layers,this.add(o);let l=new rn(Hs,Ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(e.isWebGLRenderer===!0)y=e.state.buffers.depth.getReversed();else y=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),y&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),y&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class yc extends rn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class xo{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=Ep.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function Ep(){if(this._document.hidden===!1)this.reset()}var Mc="\\[\\]\\.:\\/",Ap=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",Rp="[^"+Mc.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",Sc),Pp=/(WCOD+)?/.source.replace("WCOD",Rp),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),Dp=new RegExp("^"+Cp+Pp+Ip+Lp+"$"),Np=["material","materials","bones","map"],Va=["__proto__","constructor","prototype"];class Qu{constructor(e,t,n){let i=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Ot{constructor(e,t,n){this.path=t,this.parsedPath=n||Ot.parseTrackName(t),this.node=Ot.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Ot(e,t,n);else return new Ot.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ap,"")}static parseTrackName(e){let t=Dp.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Np.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Ot.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Va.includes(n)||Va.includes(t.objectIndex)||Va.includes(i)||Va.includes(s)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ot.Composite=Qu;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e_=new Float32Array(1);var Xh=new pt;class wc{constructor(e,t,n=0,i=1/0){this.ray=new gs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){if(t.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,0.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t;else if(t.isOrthographicCamera)this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t;else lt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xh),this}intersectObject(e,t=!0,n=[]){return al(e,this,n,t),n.sort(Kh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,s=e.length;i<s;i++)al(e[i],this,n,t);return n.sort(Kh),n}}function Kh(e,t){return e.distance-t.distance}function al(e,t,n,i){let s=!0;if(e.layers.test(t.layers)){if(e.raycast(t,n)===!1)s=!1}if(s===!0&&i===!0){let r=e.children;for(let a=0,o=r.length;a<o;a++)al(r[a],t,n,!0)}}class ed{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Tc(e,t,n,i){let s=Fp(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Fp(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)nt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Md(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function Up(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,_=e.createBuffer();e.bindBuffer(c,_),e.bufferData(c,h,d),l.onUploadCallback();let x;if(h instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=e.HALF_FLOAT;else if(h instanceof Uint16Array)x=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=e.SHORT;else if(h instanceof Uint32Array)x=e.UNSIGNED_INT;else if(h instanceof Int32Array)x=e.INT;else if(h instanceof Int8Array)x=e.BYTE;else if(h instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let _=0;for(let x=1;x<u.length;x++){let y=u[_],m=u[x];if(m.start<=y.start+y.count+1)y.count=Math.max(y.count,m.start+m.count-y.start);else++_,u[_]=m}u.length=_+1;for(let x=0,y=u.length;x<y;x++){let m=u[x];e.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Bp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Jp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Zp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,am=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,om=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,um=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Em=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Am=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Rm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Im=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Nm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Fm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Xm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Qm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,tg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ug=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,yg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ig=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`;var Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Og=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Wg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Vg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,qg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Zg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,e0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,t0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,n0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,i0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,s0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,r0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,o0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,l0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,c0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,u0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,d0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,f0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,p0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,m0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,St={alphahash_fragment:Op,alphahash_pars_fragment:kp,alphamap_fragment:Bp,alphamap_pars_fragment:zp,alphatest_fragment:Gp,alphatest_pars_fragment:Hp,aomap_fragment:Wp,aomap_pars_fragment:Vp,batching_pars_vertex:qp,batching_vertex:Xp,begin_vertex:Kp,beginnormal_vertex:jp,bsdfs:Yp,iridescence_fragment:Jp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Qp,clipping_planes_pars_vertex:em,clipping_planes_vertex:tm,color_fragment:nm,color_pars_fragment:im,color_pars_vertex:sm,color_vertex:rm,common:am,defaultnormal_vertex:om,displacementmap_pars_vertex:lm,displacementmap_vertex:cm,emissivemap_fragment:hm,emissivemap_pars_fragment:um,colorspace_fragment:dm,colorspace_pars_fragment:fm,envmap_fragment:pm,envmap_common_pars_fragment:mm,envmap_pars_fragment:gm,envmap_pars_vertex:xm,envmap_physical_pars_fragment:Rm,envmap_vertex:bm,fog_vertex:_m,fog_pars_vertex:vm,fog_fragment:ym,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:wm,lights_lambert_fragment:Tm,lights_lambert_pars_fragment:Em,lights_pars_begin:Am,lights_toon_fragment:Cm,lights_toon_pars_fragment:Pm,lights_phong_fragment:Im,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Nm,lights_fragment_begin:Fm,lights_fragment_maps:Um,lights_fragment_end:Om,lightprobes_pars_fragment:km,logdepthbuf_fragment:Bm,logdepthbuf_pars_fragment:zm,logdepthbuf_pars_vertex:Gm,logdepthbuf_vertex:Hm,map_fragment:Wm,map_pars_fragment:Vm,map_particle_fragment:qm,map_particle_pars_fragment:Xm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:jm,morphinstance_vertex:Ym,morphcolor_vertex:Jm,morphnormal_vertex:Zm,morphtarget_pars_vertex:$m,morphtarget_vertex:Qm,normal_fragment_begin:eg,normal_fragment_maps:tg,normal_pars_fragment:ng,normal_pars_vertex:ig,normal_vertex:sg,normalmap_pars_fragment:rg,clearcoat_normal_fragment_begin:ag,clearcoat_normal_fragment_maps:og,clearcoat_pars_fragment:lg,iridescence_pars_fragment:cg,opaque_fragment:hg,packing:ug,premultiplied_alpha_fragment:dg,project_vertex:fg,dithering_fragment:pg,dithering_pars_fragment:mg,roughnessmap_fragment:gg,roughnessmap_pars_fragment:xg,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:_g,shadowmap_vertex:vg,shadowmask_pars_fragment:yg,skinbase_vertex:Mg,skinning_pars_vertex:Sg,skinning_vertex:wg,skinnormal_vertex:Tg,specularmap_fragment:Eg,specularmap_pars_fragment:Ag,tonemapping_fragment:Rg,tonemapping_pars_fragment:Cg,transmission_fragment:Pg,transmission_pars_fragment:Ig,uv_pars_fragment:Lg,uv_pars_vertex:Dg,uv_vertex:Ng,worldpos_vertex:Fg,background_vert:Ug,background_frag:Og,backgroundCube_vert:kg,backgroundCube_frag:Bg,cube_vert:zg,cube_frag:Gg,depth_vert:Hg,depth_frag:Wg,distance_vert:Vg,distance_frag:qg,equirect_vert:Xg,equirect_frag:Kg,linedashed_vert:jg,linedashed_frag:Yg,meshbasic_vert:Jg,meshbasic_frag:Zg,meshlambert_vert:$g,meshlambert_frag:Qg,meshmatcap_vert:e0,meshmatcap_frag:t0,meshnormal_vert:n0,meshnormal_frag:i0,meshphong_vert:s0,meshphong_frag:r0,meshphysical_vert:a0,meshphysical_frag:o0,meshtoon_vert:l0,meshtoon_frag:c0,points_vert:h0,points_frag:u0,shadow_vert:d0,shadow_frag:f0,sprite_vert:p0,sprite_frag:m0};class yo extends Yt{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new lo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new qi(5,5,5),s=new Gt({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:bi});s.uniforms.tEquirect.value=t;let r=new Nt(i,s),a=t.minFilter;if(t.minFilter===si)t.minFilter=on;return new na(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Cc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new na(1,10,null),this._boxMesh=new Nt(new qi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===hs||e.mapping===Bi){if(this._cubemapMaterial===null)this._cubemapMaterial=nd(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=td(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=nd(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=td(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function vo(e,t,n){return new yo(e,{minFilter:si,generateMipmaps:t,type:tn,colorSpace:Pn,depthBuffer:n})}function sr(e,t,n){return new Gt({name:e,uniforms:t,vertexShader:St.cube_vert,fragmentShader:n,side:xn,blending:bi,depthTest:!1,depthWrite:!1})}function td(e){return sr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nd(e){return sr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var g0=256,id=256,x0=512;class Sd{constructor(e){this._cubeMapGenerator=new Cc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(kr(6/s),16),g0),a=Math.min(2*r,id),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=vo(r,!1,!1),n.texture.minFilter=on;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=b0();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===hs||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(kr(i),id),x0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=vo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function b0(){return sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ge={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ve(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},oi={basic:{uniforms:yn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:yn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:yn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:yn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:yn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ie(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:yn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:yn([Ge.points,Ge.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:yn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:yn([Ge.common,Ge.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:yn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:yn([Ge.sprite,Ge.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:yn([Ge.common,Ge.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:yn([Ge.lights,Ge.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};oi.physical={uniforms:yn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var bo={r:0,b:0,g:0},_0=new pt,wd=new xt;wd.set(-1,0,0,0,1,0,0,0,1);function v0(e,t,n,i,s,r){let a=new Ie(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,_=new WeakMap,x=null;function y(C){let A=C.isScene===!0?C.background:null;if(A&&A.isTexture){let g=A.mapping;if((g===hs||g===Bi||g===Dr||g===Nr)&&C.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=m(C);else A=t.get(A)}return A}function m(C){let A=C.background,g=_.get(C);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},_.set(C,g);let S=C.backgroundBlurriness;if(g.texture!==A||g.version!==A.pmremVersion||g.blurriness!==S){let F=A.image;if(!(F&&(A.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;if(x===null)x=new Sd(e);if(g.renderTarget=x.fromTexture(A,S,g.renderTarget),g.texture!==A){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);A.addEventListener("dispose",g.onTextureDispose),g.texture=A}g.version=A.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function p(C){let A=!1,g=y(C);if(g===null)E(a,o);else if(g&&g.isColor)E(g,1),A=!0;let S=e.xr.getEnvironmentBlendMode();if(S==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(S==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function M(C,A){let g=y(A);if(g&&g.isCubeTexture){if(c===void 0)c=new Nt(new qi(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:vs(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,F,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(_0.makeRotationFromEuler(A.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(wd);if(c.material.toneMapped=yt.getTransfer(g.colorSpace)!==zt,h!==g||d!==g.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=g,d=g.version,u=e.toneMapping;c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new Nt(new On(2,2),new Gt({name:"BackgroundMaterial",uniforms:vs(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=yt.getTransfer(g.colorSpace)!==zt,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),h!==g||d!==g.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=g,d=g.version,u=e.toneMapping;l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)}}function E(C,A){C.getRGB(bo,uc(e)),n.buffers.color.setClear(bo.r,bo.g,bo.b,A,r)}function T(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(_=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(C,A=1){a.set(C),o=A,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,E(a,o)},render:p,addToRenderList:M,dispose:T}}function y0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(O,J,X,j,z){let pe=!1,Y=d(O,j,X,J);if(r!==Y)r=Y,c(r.object);if(pe=_(O,j,X,z),pe)x(O,j,X,z);if(z!==null)t.update(z,e.ELEMENT_ARRAY_BUFFER);if(pe||a){if(a=!1,T(O,J,X,j),z!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer)}}function l(){return e.createVertexArray()}function c(O){return e.bindVertexArray(O)}function h(O){return e.deleteVertexArray(O)}function d(O,J,X,j){let z=j.wireframe===!0,pe=i[J.id];if(pe===void 0)pe={},i[J.id]=pe;let Y=O.isInstancedMesh===!0?O.id:0,ue=pe[Y];if(ue===void 0)ue={},pe[Y]=ue;let re=ue[X.id];if(re===void 0)re={},ue[X.id]=re;let ae=re[z];if(ae===void 0)ae=u(l()),re[z]=ae;return ae}function u(O){let J=[],X=[],j=[];for(let z=0;z<n;z++)J[z]=0,X[z]=0,j[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:X,attributeDivisors:j,object:O,attributes:{},index:null}}function _(O,J,X,j){let z=r.attributes,pe=J.attributes,Y=0,ue=X.getAttributes();for(let re in ue)if(ue[re].location>=0){let Ne=z[re],Oe=pe[re];if(Oe===void 0){if(re==="instanceMatrix"&&O.instanceMatrix)Oe=O.instanceMatrix;if(re==="instanceColor"&&O.instanceColor)Oe=O.instanceColor}if(Ne===void 0)return!0;if(Ne.attribute!==Oe)return!0;if(Oe&&Ne.data!==Oe.data)return!0;Y++}if(r.attributesNum!==Y)return!0;if(r.index!==j)return!0;return!1}function x(O,J,X,j){let z={},pe=J.attributes,Y=0,ue=X.getAttributes();for(let re in ue)if(ue[re].location>=0){let Ne=pe[re];if(Ne===void 0){if(re==="instanceMatrix"&&O.instanceMatrix)Ne=O.instanceMatrix;if(re==="instanceColor"&&O.instanceColor)Ne=O.instanceColor}let Oe={};if(Oe.attribute=Ne,Ne&&Ne.data)Oe.data=Ne.data;z[re]=Oe,Y++}r.attributes=z,r.attributesNum=Y,r.index=j}function y(){let O=r.newAttributes;for(let J=0,X=O.length;J<X;J++)O[J]=0}function m(O){p(O,0)}function p(O,J){let X=r.newAttributes,j=r.enabledAttributes,z=r.attributeDivisors;if(X[O]=1,j[O]===0)e.enableVertexAttribArray(O),j[O]=1;if(z[O]!==J)e.vertexAttribDivisor(O,J),z[O]=J}function M(){let O=r.newAttributes,J=r.enabledAttributes;for(let X=0,j=J.length;X<j;X++)if(J[X]!==O[X])e.disableVertexAttribArray(X),J[X]=0}function E(O,J,X,j,z,pe,Y){if(Y===!0)e.vertexAttribIPointer(O,J,X,z,pe);else e.vertexAttribPointer(O,J,X,j,z,pe)}function T(O,J,X,j){y();let z=j.attributes,pe=X.getAttributes(),Y=J.defaultAttributeValues;for(let ue in pe){let re=pe[ue];if(re.location>=0){let ae=z[ue];if(ae===void 0){if(ue==="instanceMatrix"&&O.instanceMatrix)ae=O.instanceMatrix;if(ue==="instanceColor"&&O.instanceColor)ae=O.instanceColor}if(ae!==void 0){let Ne=ae.normalized,Oe=ae.itemSize,de=t.get(ae);if(de===void 0)continue;let{buffer:ve,type:Be,bytesPerElement:We}=de,Xe=Be===e.INT||Be===e.UNSIGNED_INT||ae.gpuType===ul;if(ae.isInterleavedBufferAttribute){let Pe=ae.data,dt=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,He=ae.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let Ye=0;Ye<re.locationSize;Ye++)p(re.location+Ye,Pe.meshPerAttribute);if(O.isInstancedMesh!==!0&&j._maxInstanceCount===void 0)j._maxInstanceCount=Pe.meshPerAttribute*Pe.count}else for(let Ye=0;Ye<re.locationSize;Ye++)m(re.location+Ye);e.bindBuffer(e.ARRAY_BUFFER,ve);for(let Ye=0;Ye<re.locationSize;Ye++)E(re.location+Ye,Oe/re.locationSize,Be,Ne,dt*We,(He+Oe/re.locationSize*Ye)*We,Xe)}else{if(ae.isInstancedBufferAttribute){for(let Pe=0;Pe<re.locationSize;Pe++)p(re.location+Pe,ae.meshPerAttribute);if(O.isInstancedMesh!==!0&&j._maxInstanceCount===void 0)j._maxInstanceCount=ae.meshPerAttribute*ae.count}else for(let Pe=0;Pe<re.locationSize;Pe++)m(re.location+Pe);e.bindBuffer(e.ARRAY_BUFFER,ve);for(let Pe=0;Pe<re.locationSize;Pe++)E(re.location+Pe,Oe/re.locationSize,Be,Ne,Oe*We,Oe/re.locationSize*Pe*We,Xe)}}else if(Y!==void 0){let Ne=Y[ue];if(Ne!==void 0)switch(Ne.length){case 2:e.vertexAttrib2fv(re.location,Ne);break;case 3:e.vertexAttrib3fv(re.location,Ne);break;case 4:e.vertexAttrib4fv(re.location,Ne);break;default:e.vertexAttrib1fv(re.location,Ne)}}}}M()}function C(){F();for(let O in i){let J=i[O];for(let X in J){let j=J[X];for(let z in j){let pe=j[z];for(let Y in pe)h(pe[Y].object),delete pe[Y];delete j[z]}}delete i[O]}}function A(O){if(i[O.id]===void 0)return;let J=i[O.id];for(let X in J){let j=J[X];for(let z in j){let pe=j[z];for(let Y in pe)h(pe[Y].object),delete pe[Y];delete j[z]}}delete i[O.id]}function g(O){for(let J in i){let X=i[J];for(let j in X){let z=X[j];if(z[O.id]===void 0)continue;let pe=z[O.id];for(let Y in pe)h(pe[Y].object),delete pe[Y];delete z[O.id]}}}function S(O){for(let J in i){let X=i[J],j=O.isInstancedMesh===!0?O.id:0,z=X[j];if(z===void 0)continue;for(let pe in z){let Y=z[pe];for(let ue in Y)h(Y[ue].object),delete Y[ue];delete z[pe]}if(delete X[j],Object.keys(X).length===0)delete i[J]}}function F(){if(k(),a=!0,r===s)return;r=s,c(r.object)}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:k,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function M0(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let _=0;_<h;_++)u+=c[_];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function S0(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==vi&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let S=g===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==Xn&&g!==Un&&!S&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),M=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),C=e.getParameter(e.MAX_SAMPLES),A=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:_,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:T,maxSamples:C,samples:A}}function w0(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Qn,o=new xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let _=d.length!==0||u||i!==0||s;return s=u,i=d.length,_},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,_){let{clippingPlanes:x,clipIntersection:y,clipShadows:m}=d,p=e.get(d);if(!s||x===null||x.length===0||r&&!m)if(r)h(null);else c();else{let M=r?0:i,E=M*4,T=p.clippingState||null;l.value=T,T=h(x,u,E,_);for(let C=0;C!==E;++C)T[C]=n[C];p.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,_,x){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let p=_+y*4,M=u.matrixWorldInverse;if(o.getNormalMatrix(M),m===null||m.length<p)m=new Float32Array(p);for(let E=0,T=_;E!==y;++E,T+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var sd=256,T0=3,E0=20,Td=256,Ed=16,A0=3,R0=new G,C0=new Ie;class ir{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=R0}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:_}=o,x=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)e.background=o.getClearColor(C0);let y=new na(n,i,c);if(y.position.copy(a),y.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=_,e.background=x,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sd,kr(e))}_fromTexture(e,t){if(e.mapping===hs||e.mapping===Bi)this._setSize(e.image.length===0?sd:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vo(e,!1,!1),n=Math.log2(e)-T0;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=vo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=P0(),this._integrationMaterial=I0();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Ed);for(let r=0;r<=n;r++){let a=ir.lodToRoughness(r,n);if(r>n-A0)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(Td*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=L0();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function P0(){return sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Td}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function I0(){return sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ed}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function L0(){return sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function D0(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,_=!1){if(u===null||u===void 0)return null;if(_)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let _=u.mapping;if(_===Dr||_===Nr)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new yo(x.height);return y.fromEquirectangularTexture(e,u),t.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let _=u.mapping,x=_===Dr||_===Nr,y=_===hs||_===Bi;if(x||y){let m=n.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p){if(i===null)i=new ir(e);return m=x?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture}else if(m!==void 0)return m.texture;else{let M=u.image;if(x&&M&&M.height>0||y&&M&&l(M)){if(i===null)i=new ir(e);return m=x?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",h),m.texture}else return null}}}return u}function o(u,_){if(_===Dr)u.mapping=hs;else if(_===Nr)u.mapping=Bi;return u}function l(u){let _=0,x=6;for(let y=0;y<x;y++)if(u[y]!==void 0)_++;return _===x}function c(u){let _=u.target;_.removeEventListener("dispose",c);let x=t.get(_);if(x!==void 0)t.delete(_),x.dispose()}function h(u){let _=u.target;_.removeEventListener("dispose",h);let x=n.get(_);if(x!==void 0)n.delete(_),x.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function N0(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Nn("WebGLRenderer: "+i+" extension not supported.");return s}}}function F0(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);if(y)t.remove(y),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function h(x){let y=x.attributes;for(let m in y)t.update(y[m],e.ARRAY_BUFFER)}function d(x){let y=x.index,m=x.attributes.position,p=0;if(m===void 0)return;let M=y!==null?y.count:m.count-1,T=new(m.count>=65535?Vr:Wr)(Math.ceil(M/3)*6,1),C=T.array;if(y!==null){let g=y.array;p=y.version;for(let S=0,F=0;S<M;S+=3){let k=g[S+0],O=g[S+1],J=g[S+2];C[F++]=k,C[F++]=O,C[F++]=O,C[F++]=J,C[F++]=J,C[F++]=k}}else{p=m.version;for(let g=0,S=0;g<M;g+=3){let F=g+0,k=g+1,O=g+2;C[S++]=F,C[S++]=k,C[S++]=k,C[S++]=O,C[S++]=O,C[S++]=F}}T.version=p;let A=r.get(x);if(A)t.remove(A);r.set(x,T)}function u(x){let y=r.get(x);if(y){let m=x.index;if(m!==null){if(y.version<m.version)d(x)}}else d(x);return r.get(x)}function _(){for(let x in s){let y=s[x].deref();if(y!==void 0)l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:_}}function U0(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,_){if(_===0)return;e.drawElementsInstanced(i,u,r,d*a,_),n.update(u,i,_)}function h(d,u,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,_);let y=0;for(let m=0;m<_;m++)y+=u[m];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function O0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function k0(e,t,n){let i=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let F=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",F)};if(u!==void 0)u.texture.dispose();let _=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;if(_===!0)E=1;if(x===!0)E=2;if(y===!0)E=3;let T=o.attributes.position.count*E,C=1;if(T>t.maxTextureSize)C=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize;let A=new Float32Array(T*C*4*d),g=new so(A,T,C,d);g.type=Un,g.needsUpdate=!0;let S=E*4;for(let k=0;k<d;k++){let O=m[k],J=p[k],X=M[k],j=T*C*4*k;for(let z=0;z<O.count;z++){let pe=z*S;if(_===!0)s.fromBufferAttribute(O,z),A[j+pe+0]=s.x,A[j+pe+1]=s.y,A[j+pe+2]=s.z,A[j+pe+3]=0;if(x===!0)s.fromBufferAttribute(J,z),A[j+pe+4]=s.x,A[j+pe+5]=s.y,A[j+pe+6]=s.z,A[j+pe+7]=0;if(y===!0)s.fromBufferAttribute(X,z),A[j+pe+8]=s.x,A[j+pe+9]=s.y,A[j+pe+10]=s.z,A[j+pe+11]=X.itemSize===4?s.w:1}}u={count:d,texture:g,size:new Ve(T,C)},i.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let _=0;for(let y=0;y<c.length;y++)_+=c[y];let x=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",x),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function B0(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let _=c.skeleton;if(r.get(_)!==h)_.update(),r.set(_,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var z0={[Ar]:"LINEAR_TONE_MAPPING",[Rr]:"REINHARD_TONE_MAPPING",[Cr]:"CINEON_TONE_MAPPING",[cs]:"ACES_FILMIC_TONE_MAPPING",[Ir]:"AGX_TONE_MAPPING",[Lr]:"NEUTRAL_TONE_MAPPING",[Pr]:"CUSTOM_TONE_MAPPING"};function G0(e,t,n,i,s,r){let a=new Yt(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xt;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let d=new Zr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Nt(h,d),_=new Ai(-1,1,1,-1,0,1),x=null,y=null,m=!1,p,M=null,E=[],T=!1,C=performance.now();this.setSize=function(A,g){if(a.setSize(A,g),o!==null)o.setSize(A,g);if(l!==null)l.setSize(A,g);for(let S=0;S<E.length;S++){let F=E[S];if(F.setSize)F.setSize(A,g)}},this.setEffects=function(A){E=A,T=E.length>0&&E[0].isRenderPass===!0;let{width:g,height:S}=a;if(E.length>0&&o===null)o=new Yt(g,S,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new Yt(g,S,{type:tn,depthBuffer:!1,stencilBuffer:!1});let F=s===!0&&E.some((k)=>k.needsDepthTexture===!0);if(F!==(a.depthTexture!==null)){if(F===!0&&c===null){if(c=new Vi(g,S),r===!0)c.format=yi,c.type=us}a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F}for(let k=0;k<E.length;k++){let O=E[k];if(O.setSize)O.setSize(g,S);if(F&&O.needsDepthTexture===!0&&O.setDepthTexture)O.setDepthTexture(c)}},this.begin=function(A,g){if(m)return!1;if(A.toneMapping===ii&&E.length===0)return!1;if(M=g,g!==null){let{width:S,height:F}=g;if(a.width!==S||a.height!==F)this.setSize(S,F)}if(T===!1)A.setRenderTarget(a);return p=A.toneMapping,A.toneMapping=ii,!0},this.hasRenderPass=function(){return T},this.end=function(A){A.toneMapping=p,m=!0;let g=performance.now(),S=(g-C)/1000;C=g;let F=a,k=o;for(let O=0;O<E.length;O++){let J=E[O];if(J.enabled===!1)continue;if(J.render(A,k,F,S),J.needsSwap!==!1)F=k,k=k===o?l:o}if(x!==A.outputColorSpace||y!==A.toneMapping){if(x=A.outputColorSpace,y=A.toneMapping,d.defines={},yt.getTransfer(x)===zt)d.defines.SRGB_TRANSFER="";let O=z0[y];if(O)d.defines[O]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,A.setRenderTarget(M),A.render(u,_),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Ad=new jt,Rd=new Vi(1,1),Cd=new co(1),Pd=new so,Id=new oc,Ld=new lo,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function rr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=rd[s];if(r===void 0)r=new Float32Array(s),rd[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function ln(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function cn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Mo(e,t){let n=ad[t];if(n===void 0)n=new Int32Array(t),ad[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function H0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function W0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(ln(n,t))return;e.uniform2fv(this.addr,t),cn(n,t)}}function V0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(ln(n,t))return;e.uniform3fv(this.addr,t),cn(n,t)}}function q0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(ln(n,t))return;e.uniform4fv(this.addr,t),cn(n,t)}}function X0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ln(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cn(n,t)}else{if(ln(n,i))return;cd.set(i),e.uniformMatrix2fv(this.addr,!1,cd),cn(n,i)}}function K0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ln(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cn(n,t)}else{if(ln(n,i))return;ld.set(i),e.uniformMatrix3fv(this.addr,!1,ld),cn(n,i)}}function j0(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ln(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cn(n,t)}else{if(ln(n,i))return;od.set(i),e.uniformMatrix4fv(this.addr,!1,od),cn(n,i)}}function Y0(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function J0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(ln(n,t))return;e.uniform2iv(this.addr,t),cn(n,t)}}function Z0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(ln(n,t))return;e.uniform3iv(this.addr,t),cn(n,t)}}function $0(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(ln(n,t))return;e.uniform4iv(this.addr,t),cn(n,t)}}function Q0(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function ex(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(ln(n,t))return;e.uniform2uiv(this.addr,t),cn(n,t)}}function tx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(ln(n,t))return;e.uniform3uiv(this.addr,t),cn(n,t)}}function nx(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(ln(n,t))return;e.uniform4uiv(this.addr,t),cn(n,t)}}function So(e){if(e.version===0)e.compareFunction=Ql,e.needsUpdate=!0;return e}function ix(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=So(Rd);else r=Ad;n.setTexture2D(t||r,s)}function sx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Id,s)}function rx(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=So(Cd);else r=Ld;n.setTextureCube(t||r,s)}function ax(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Pd,s)}function ox(e){switch(e){case 5126:return H0;case 35664:return W0;case 35665:return V0;case 35666:return q0;case 35674:return X0;case 35675:return K0;case 35676:return j0;case 5124:case 35670:return Y0;case 35667:case 35671:return J0;case 35668:case 35672:return Z0;case 35669:case 35673:return $0;case 5125:return Q0;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}function lx(e,t){e.uniform1fv(this.addr,t)}function cx(e,t){let n=rr(t,this.size,2);e.uniform2fv(this.addr,n)}function hx(e,t){let n=rr(t,this.size,3);e.uniform3fv(this.addr,n)}function ux(e,t){let n=rr(t,this.size,4);e.uniform4fv(this.addr,n)}function dx(e,t){let n=rr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function fx(e,t){let n=rr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function px(e,t){let n=rr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function mx(e,t){e.uniform1iv(this.addr,t)}function gx(e,t){e.uniform2iv(this.addr,t)}function xx(e,t){e.uniform3iv(this.addr,t)}function bx(e,t){e.uniform4iv(this.addr,t)}function _x(e,t){e.uniform1uiv(this.addr,t)}function vx(e,t){e.uniform2uiv(this.addr,t)}function yx(e,t){e.uniform3uiv(this.addr,t)}function Mx(e,t){e.uniform4uiv(this.addr,t)}function Sx(e,t,n){let i=this.cache,s=t.length,r=Mo(n,s);if(!ln(i,r))e.uniform1iv(this.addr,r),cn(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=So(Rd);else a=Ad;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function wx(e,t,n){let i=this.cache,s=t.length,r=Mo(n,s);if(!ln(i,r))e.uniform1iv(this.addr,r),cn(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Id,r[a])}function Tx(e,t,n){let i=this.cache,s=t.length,r=Mo(n,s);if(!ln(i,r))e.uniform1iv(this.addr,r),cn(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=So(Cd);else a=Ld;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Ex(e,t,n){let i=this.cache,s=t.length,r=Mo(n,s);if(!ln(i,r))e.uniform1iv(this.addr,r),cn(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Pd,r[a])}function Ax(e){switch(e){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return bx;case 5125:return _x;case 36294:return vx;case 36295:return yx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ex}}class Dd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ox(t.type)}}class Nd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ax(t.type)}}class Fd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Ec=/(\w+)(\])?(\[|\.)?/g;function hd(e,t){e.seq.push(t),e.map[t.id]=t}function Rx(e,t,n){let i=e.name,s=i.length;Ec.lastIndex=0;while(!0){let r=Ec.exec(i),a=Ec.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){hd(n,c===void 0?new Dd(o,e,t):new Nd(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Fd(o),hd(n,d);n=d}}}class ra{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);Rx(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function ud(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Cx=37297,Px=0;function Ix(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var dd=new xt;function Lx(e){yt._getMatrix(dd,yt.workingColorSpace,e);let t=`mat3( ${dd.elements.map((n)=>n.toFixed(4))} )`;switch(yt.getTransfer(e)){case Jl:return[t,"LinearTransferOETF"];case zt:return[t,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function fd(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Ix(e.getShaderSource(t),o)}else return r}function Dx(e,t){let n=Lx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Nx={[Ar]:"Linear",[Rr]:"Reinhard",[Cr]:"Cineon",[cs]:"ACESFilmic",[Ir]:"AgX",[Lr]:"Neutral",[Pr]:"Custom"};function Fx(e,t){let n=Nx[t];if(n===void 0)return nt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var _o=new G;function Ux(){yt.getLuminanceCoefficients(_o);let e=_o.x.toFixed(4),t=_o.y.toFixed(4),n=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Ox(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function kx(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function Bx(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function sa(e){return e!==""}function pd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function md(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rc(e){return e.replace(zx,Gx)}function Gx(e,t){let n=St[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Rc(n)}var Hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(e){return e.replace(Hx,Wx)}function Wx(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;if(e.precision==="highp")t+=`
#define HIGH_PRECISION`;else if(e.precision==="mediump")t+=`
#define MEDIUM_PRECISION`;else if(e.precision==="lowp")t+=`
#define LOW_PRECISION`;return t}var Vx={[ls]:"SHADOWMAP_TYPE_PCF",[Ks]:"SHADOWMAP_TYPE_VSM"};function qx(e){return Vx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xx={[Bi]:"ENVMAP_MODE_REFRACTION"};function Kx(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Xx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jx={[Tu]:"ENVMAP_BLENDING_MULTIPLY",[Eu]:"ENVMAP_BLENDING_MIX",[Au]:"ENVMAP_BLENDING_ADD"};function Yx(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return jx[e.combine]||"ENVMAP_BLENDING_NONE"}function Jx(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=qx(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kx(n),d=Yx(n),u=Ox(n),_=kx(r),x=s.createProgram(),y,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(sa).join(`
`),y.length>0)y+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(sa).join(`
`),m.length>0)m+=`
`}else y=[xd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),m=[xd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ii?"#define TONE_MAPPING":"",n.toneMapping!==ii?St.tonemapping_pars_fragment:"",n.toneMapping!==ii?Fx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,Dx("linearToOutputTexel",n.outputColorSpace),Ux(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(sa).join(`
`);if(a=Rc(a),a=pd(a,n),a=md(a,n),o=Rc(o),o=pd(o,n),o=md(o,n),a=gd(a),o=gd(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",n.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let M=p+y+a,E=p+m+o,T=ud(s,s.VERTEX_SHADER,M),C=ud(s,s.FRAGMENT_SHADER,E);if(s.attachShader(x,T),s.attachShader(x,C),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function A(k){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",J=s.getShaderInfoLog(T)||"",X=s.getShaderInfoLog(C)||"",j=O.trim(),z=J.trim(),pe=X.trim(),Y=!0,ue=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,x,T,C);else{let re=fd(s,T,"vertex"),ae=fd(s,C,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+j+`
`+re+`
`+ae)}else if(j!=="")nt("WebGLProgram: Program Info Log:",j);else if(z===""||pe==="")ue=!1;if(ue)k.diagnostics={runnable:Y,programLog:j,vertexShader:{log:z,prefix:y},fragmentShader:{log:pe,prefix:m}}}s.deleteShader(T),s.deleteShader(C),g=new ra(s,x),S=Bx(s,x)}let g;this.getUniforms=function(){if(g===void 0)A(this);return g};let S;this.getAttributes=function(){if(S===void 0)A(this);return S};let F=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(F===!1)F=s.getProgramParameter(x,Cx);return F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Px++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=C,this}var Zx=0;class Ud{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Od(e),t.set(e,n);return n}}class Od{constructor(e){this.id=Zx++,this.code=e,this.usedTimes=0}}function $x(e){return e===fs||e===Qa||e===eo}function Qx(e,t,n,i,s,r){let a=new zr,o=new Ud,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function x(g,S,F,k,O,J){let X=k.fog,j=O.geometry,z=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?k.environment:null,pe=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Y=t.get(g.envMap||z,pe),ue=u[g.type],re=i.precision;if(g.precision!==null){if(re=i.getMaxPrecision(g.precision),re!==g.precision)nt("WebGLProgram.getParameters:",g.precision,"not supported, using",re,"instead.")}let ae=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ne=ae!==void 0?ae.length:0,Oe=0;if(j.morphAttributes.position!==void 0)Oe=1;if(j.morphAttributes.normal!==void 0)Oe=2;if(j.morphAttributes.color!==void 0)Oe=3;let de,ve,Be,We;if(ue){let W=oi[ue];de=W.vertexShader,ve=W.fragmentShader}else{de=g.vertexShader,ve=g.fragmentShader;let W=o.getVertexShaderStage(g),Te=o.getFragmentShaderStage(g);o.update(g,W,Te),Be=W.id,We=Te.id}let Xe=e.getRenderTarget(),Pe=e.state.buffers.depth.getReversed(),dt=O.isInstancedMesh===!0,He=O.isBatchedMesh===!0,Ye=!!g.map,Ke=!!g.matcap,Ze=!!Y,gt=Ze&&Y.isPMREMTexture===!0,bt=!!g.aoMap,Ct=!!g.lightMap,Lt=!!g.bumpMap&&g.wireframe===!1,ft=!!g.normalMap,wt=!!g.displacementMap,Pt=!!g.emissiveMap,vt=!!g.metalnessMap,Wt=!!g.roughnessMap,B=g.anisotropy>0,$t=g.clearcoat>0,st=g.diffuseRoughness>0,te=g.dispersion>0,L=g.retroreflectivity>0,ge=g.iridescence>0,be=g.sheen>0,Ce=g.transmission>0,rt=B&&!!g.anisotropyMap,R=$t&&!!g.clearcoatMap,v=$t&&!!g.clearcoatNormalMap,K=$t&&!!g.clearcoatRoughnessMap,fe=st&&!!g.diffuseRoughnessMap,ce=ge&&!!g.iridescenceMap,Se=ge&&!!g.iridescenceThicknessMap,Ee=be&&!!g.sheenColorMap,Z=be&&!!g.sheenRoughnessMap,he=!!g.specularMap,Re=!!g.specularColorMap,$e=!!g.specularIntensityMap,N=Ce&&!!g.transmissionMap,ie=Ce&&!!g.thicknessMap,xe=!!g.gradientMap,Ae=!!g.alphaMap,Le=g.alphaTest>0,De=!!g.alphaHash,ze=!!g.extensions,_e=ii;if(g.toneMapped){if(Xe===null||Xe.isXRRenderTarget===!0)_e=e.toneMapping}let Qe=gt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Fe={shaderID:ue,shaderType:g.type,shaderName:g.name,vertexShader:de,fragmentShader:ve,defines:g.defines,customVertexShaderID:Be,customFragmentShaderID:We,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:re,batching:He,batchingColor:He&&O._colorsTexture!==null,instancing:dt,instancingColor:dt&&O.instanceColor!==null,instancingMorph:dt&&O.morphTexture!==null,outputColorSpace:Xe===null?e.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Ye,matcap:Ke,envMap:Ze,envMapMode:Ze&&Y.mapping,envMapPMREM:gt,envMapMaxLod:gt?Qe.length-1:null,envMapSize:gt?Qe[0].width:null,aoMap:bt,lightMap:Ct,bumpMap:Lt,normalMap:ft,displacementMap:wt,emissiveMap:Pt,normalMapObjectSpace:ft&&g.normalMapType===Fu,normalMapTangentSpace:ft&&g.normalMapType===Yl,packedNormalMap:ft&&g.normalMapType===Yl&&$x(g.normalMap.format),metalnessMap:vt,roughnessMap:Wt,anisotropy:B,anisotropyMap:rt,clearcoat:$t,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:K,diffuseRoughness:st,diffuseRoughnessMap:fe,dispersion:te,retroreflection:L,iridescence:ge,iridescenceMap:ce,iridescenceThicknessMap:Se,sheen:be,sheenColorMap:Ee,sheenRoughnessMap:Z,specularMap:he,specularColorMap:Re,specularIntensityMap:$e,transmission:Ce,transmissionMap:N,thicknessMap:ie,gradientMap:xe,opaque:g.transparent===!1&&g.blending===ki&&g.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Le,alphaHash:De,combine:g.combine,mapUv:Ye&&_(g.map.channel),aoMapUv:bt&&_(g.aoMap.channel),lightMapUv:Ct&&_(g.lightMap.channel),bumpMapUv:Lt&&_(g.bumpMap.channel),normalMapUv:ft&&_(g.normalMap.channel),displacementMapUv:wt&&_(g.displacementMap.channel),emissiveMapUv:Pt&&_(g.emissiveMap.channel),metalnessMapUv:vt&&_(g.metalnessMap.channel),roughnessMapUv:Wt&&_(g.roughnessMap.channel),anisotropyMapUv:rt&&_(g.anisotropyMap.channel),clearcoatMapUv:R&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&_(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&_(g.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&_(g.sheenRoughnessMap.channel),specularMapUv:he&&_(g.specularMap.channel),specularColorMapUv:Re&&_(g.specularColorMap.channel),specularIntensityMapUv:$e&&_(g.specularIntensityMap.channel),transmissionMapUv:N&&_(g.transmissionMap.channel),thicknessMapUv:ie&&_(g.thicknessMap.channel),alphaMapUv:Ae&&_(g.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ft||B),vertexNormals:!!j.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(Ye||Ae),fog:!!X,useFog:g.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||j.attributes.normal===void 0&&ft===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Pe,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:j.attributes.position!==void 0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:Ne,morphTextureStride:Oe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter((W)=>W.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&F.length>0,shadowMapType:e.shadowMap.type,toneMapping:_e,decodeVideoTexture:Ye&&g.map.isVideoTexture===!0&&yt.getTransfer(g.map.colorSpace)===zt,decodeVideoTextureEmissive:Pt&&g.emissiveMap.isVideoTexture===!0&&yt.getTransfer(g.emissiveMap.colorSpace)===zt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===bn,flipSided:g.side===xn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ze&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&g.extensions.multiDraw===!0||He)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function y(g){let S=[];if(g.shaderID)S.push(g.shaderID);else S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let F in g.defines)S.push(F),S.push(g.defines[F]);if(g.isRawShaderMaterial===!1)m(S,g),p(S,g);return S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function p(g,S){if(a.disableAll(),S.instancing)a.enable(0);if(S.instancingColor)a.enable(1);if(S.instancingMorph)a.enable(2);if(S.matcap)a.enable(3);if(S.envMap)a.enable(4);if(S.normalMapObjectSpace)a.enable(5);if(S.normalMapTangentSpace)a.enable(6);if(S.clearcoat)a.enable(7);if(S.iridescence)a.enable(8);if(S.alphaTest)a.enable(9);if(S.vertexColors)a.enable(10);if(S.vertexAlphas)a.enable(11);if(S.vertexUv1s)a.enable(12);if(S.vertexUv2s)a.enable(13);if(S.vertexUv3s)a.enable(14);if(S.vertexTangents)a.enable(15);if(S.anisotropy)a.enable(16);if(S.alphaHash)a.enable(17);if(S.batching)a.enable(18);if(S.dispersion)a.enable(19);if(S.retroreflection)a.enable(24);if(S.diffuseRoughness)a.enable(25);if(S.batchingColor)a.enable(20);if(S.gradientMap)a.enable(21);if(S.packedNormalMap)a.enable(22);if(S.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),S.fog)a.enable(0);if(S.useFog)a.enable(1);if(S.flatShading)a.enable(2);if(S.logarithmicDepthBuffer)a.enable(3);if(S.reversedDepthBuffer)a.enable(4);if(S.skinning)a.enable(5);if(S.morphTargets)a.enable(6);if(S.morphNormals)a.enable(7);if(S.morphColors)a.enable(8);if(S.premultipliedAlpha)a.enable(9);if(S.shadowMapEnabled)a.enable(10);if(S.doubleSided)a.enable(11);if(S.flipSided)a.enable(12);if(S.useDepthPacking)a.enable(13);if(S.dithering)a.enable(14);if(S.transmission)a.enable(15);if(S.sheen)a.enable(16);if(S.opaque)a.enable(17);if(S.pointsUvs)a.enable(18);if(S.decodeVideoTexture)a.enable(19);if(S.decodeVideoTextureEmissive)a.enable(20);if(S.alphaToCoverage)a.enable(21);if(S.numLightProbeGrids>0)a.enable(22);if(S.hasPositionAttribute)a.enable(23);g.push(a.mask)}function M(g){let S=u[g.type],F;if(S){let k=oi[S];F=Si.clone(k.uniforms)}else F=g.uniforms;return F}function E(g,S){let F=h.get(S);if(F!==void 0)++F.usedTimes;else F=new Jx(e,S,g,s),c.push(F),h.set(S,F);return F}function T(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function C(g){o.remove(g)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:M,acquireProgram:E,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:A}}function eb(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function tb(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function bd(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function _d(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let _=0;if(u.isInstancedMesh)_+=2;if(u.isSkinnedMesh)_+=1;return _}function o(u,_,x,y,m,p){let M=e[t];if(M===void 0)M={id:u.id,object:u,geometry:_,material:x,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:p},e[t]=M;else M.id=u.id,M.object=u,M.geometry=_,M.material=x,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=m,M.group=p;return t++,M}function l(u,_,x,y,m,p,M){if(M.reversedDepth===!0)m=-m;let E=o(u,_,x,y,m,p);if(x.transmission>0)i.push(E);else if(x.transparent===!0)s.push(E);else n.push(E)}function c(u,_,x,y,m,p){let M=o(u,_,x,y,m,p);if(x.transmission>0)i.unshift(M);else if(x.transparent===!0)s.unshift(M);else n.unshift(M)}function h(u,_){if(n.length>1)n.sort(u||tb);if(i.length>1)i.sort(_||bd);if(s.length>1)s.sort(_||bd)}function d(){for(let u=t,_=e.length;u<_;u++){let x=e[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function nb(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new _d,e.set(i,[a]);else if(s>=r.length)a=new _d,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function ib(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new G,color:new Ie};break;case"SpotLight":n={position:new G,direction:new G,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":n={color:new Ie,position:new G,halfWidth:new G,halfHeight:new G};break}return e[t.id]=n,n}}}function sb(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var rb=0;function ab(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function ob(e){let t=new ib,n=sb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new pt,a=new pt;function o(c){let h=0,d=0,u=0,_=0,x=0,y=0,m=0,p=0,M=0,E=0,T=0,C=0,A=0,g=0,S=0,F=0;c.sort(ab);for(let O=0,J=c.length;O<J;O++){let X=c[O],{color:j,intensity:z,distance:pe}=X,Y=null;if(X.shadow&&X.shadow.map)if(X.shadow.map.texture.format===fs)Y=X.shadow.map.texture;else Y=X.shadow.map.depthTexture||X.shadow.map.texture;if(X.isAmbientLight)h+=j.r*z,d+=j.g*z,u+=j.b*z;else if(X.isSunLight){let ue=t.get(X);if(ue.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let re=X.shadow,ae=n.get(X);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[x]=ae,i.sunShadowMap[x]=Y;let Ne=re.getViewportCount();for(let Oe=0;Oe<Ne;Oe++)i.sunShadowMatrix[y+Oe]=re.getMatrix(Oe),i.sunShadowCascade[y+Oe]=re._cascadeData[Oe];y+=Ne,x++}i.sun[_]=ue,_++}else if(X.isDirectionalLight){let ue=t.get(X);if(ue.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let re=X.shadow,ae=n.get(X);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,i.directionalShadow[m]=ae,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=X.shadow.matrix,C++}i.directional[m]=ue,m++}else if(X.isSpotLight){let ue=t.get(X);ue.position.setFromMatrixPosition(X.matrixWorld),ue.color.copy(j).multiplyScalar(z),ue.distance=pe,ue.coneCos=Math.cos(X.angle),ue.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),ue.decay=X.decay,i.spot[M]=ue;let re=X.shadow;if(X.map){if(i.spotLightMap[S]=X.map,S++,re.updateMatrices(X),X.castShadow)F++}if(i.spotLightMatrix[M]=re.matrix,X.castShadow){let ae=n.get(X);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,i.spotShadow[M]=ae,i.spotShadowMap[M]=Y,g++}M++}else if(X.isRectAreaLight){let ue=t.get(X);ue.color.copy(j).multiplyScalar(z),ue.halfWidth.set(X.width*0.5,0,0),ue.halfHeight.set(0,X.height*0.5,0),i.rectArea[E]=ue,E++}else if(X.isPointLight){let ue=t.get(X);if(ue.color.copy(X.color).multiplyScalar(X.intensity),ue.distance=X.distance,ue.decay=X.decay,X.castShadow){let re=X.shadow,ae=n.get(X);ae.shadowIntensity=re.intensity,ae.shadowBias=re.bias,ae.shadowNormalBias=re.normalBias,ae.shadowRadius=re.radius,ae.shadowMapSize=re.mapSize,ae.shadowCameraNear=re.camera.near,ae.shadowCameraFar=re.camera.far,i.pointShadow[p]=ae,i.pointShadowMap[p]=Y,i.pointShadowMatrix[p]=X.shadow.matrix,A++}i.point[p]=ue,p++}else if(X.isHemisphereLight){let ue=t.get(X);ue.skyColor.copy(X.color).multiplyScalar(z),ue.groundColor.copy(X.groundColor).multiplyScalar(z),i.hemi[T]=ue,T++}}if(E>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2;else i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let k=i.hash;if(k.sunLength!==_||k.directionalLength!==m||k.pointLength!==p||k.spotLength!==M||k.rectAreaLength!==E||k.hemiLength!==T||k.numSunShadows!==x||k.numDirectionalShadows!==C||k.numPointShadows!==A||k.numSpotShadows!==g||k.numSpotMaps!==S)i.sun.length=_,i.directional.length=m,i.spot.length=M,i.rectArea.length=E,i.point.length=p,i.hemi.length=T,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-F,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=F,k.sunLength=_,k.directionalLength=m,k.pointLength=p,k.spotLength=M,k.rectAreaLength=E,k.hemiLength=T,k.numSunShadows=x,k.numDirectionalShadows=C,k.numPointShadows=A,k.numSpotShadows=g,k.numSpotMaps=S,i.version=rb++}function l(c,h){let d=0,u=0,_=0,x=0,y=0,m=0,p=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let T=c[M];if(T.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(p),d++}else if(T.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),u++}else if(T.isSpotLight){let C=i.spot[x];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(p),x++}else if(T.isRectAreaLight){let C=i.rectArea[y];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),C.halfWidth.set(T.width*0.5,0,0),C.halfHeight.set(0,T.height*0.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let C=i.point[_];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),_++}else if(T.isHemisphereLight){let C=i.hemi[m];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function vd(e){let t=new ob(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lb(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new vd(e),t.set(s,[o]);else if(r>=a.length)o=new vd(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ub=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],db=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],yd=new pt,ia=new G,Ac=new G;function fb(e,t,n){let i=new os,s=new Ve,r=new Ve,a=new It,o=new dc,l=new fc,c={},h=n.maxTextureSize,d={[Oi]:xn,[xn]:Oi,[bn]:bn},u=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:cb,fragmentShader:hb}),_=u.clone();_.defines.HORIZONTAL_PASS=1;let x=new Xt;x.setAttribute("position",new an(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let y=new Nt(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let p=this.type;this.render=function(A,g,S){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(A.length===0)return;if(this.type===Zh)nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls;let F=e.getRenderTarget(),k=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),J=e.state;if(J.setBlending(bi),J.buffers.depth.getReversed()===!0)J.buffers.color.setClear(0,0,0,0);else J.buffers.color.setClear(1,1,1,1);J.buffers.depth.setTest(!0),J.setScissorTest(!1);let X=p!==this.type;if(X)g.traverse(function(j){if(j.material)if(Array.isArray(j.material))j.material.forEach((z)=>z.needsUpdate=!0);else j.material.needsUpdate=!0});for(let j=0,z=A.length;j<z;j++){let pe=A[j],Y=pe.shadow;if(Y===void 0){nt("WebGLShadowMap:",pe,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ue=Y.getFrameExtents();if(s.multiply(ue),r.copy(Y.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,Y.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,Y.mapSize.y=r.y}let re=e.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=re,Y.map===null||X===!0){if(Y.map!==null){if(Y.map.depthTexture!==null)Y.map.depthTexture.dispose(),Y.map.depthTexture=null;Y.map.dispose()}if(this.type===Ks){if(pe.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Yt(s.x,s.y,{format:fs,type:tn,minFilter:on,magFilter:on,generateMipmaps:!1}),Y.map.texture.name=pe.name+".shadowMap",Y.map.depthTexture=new Vi(s.x,s.y,Un),Y.map.depthTexture.name=pe.name+".shadowMapDepth",Y.map.depthTexture.format=ds,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=dn,Y.map.depthTexture.magFilter=dn}else{if(pe.isPointLight)Y.map=new yo(s.x),Y.map.depthTexture=new co(s.x,zi);else Y.map=new Yt(s.x,s.y),Y.map.depthTexture=new Vi(s.x,s.y,zi);if(Y.map.depthTexture.name=pe.name+".shadowMap",Y.map.depthTexture.format=ds,this.type===ls)Y.map.depthTexture.compareFunction=re?$l:Zl,Y.map.depthTexture.minFilter=on,Y.map.depthTexture.magFilter=on;else Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=dn,Y.map.depthTexture.magFilter=dn}Y.camera.updateProjectionMatrix()}if(Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y))Y.map.setSize(s.x,s.y);let ae=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();if(pe.isPointLight!==!0)Y.updateMatrices(pe,S);let Ne=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:S.layers;for(let Oe=0;Oe<ae;Oe++){let de=Y.getCamera(Oe);if(pe.isPointLight){let{camera:ve,matrix:Be}=Y,We=pe.distance||ve.far;if(We!==ve.far)ve.far=We,ve.updateProjectionMatrix();ia.setFromMatrixPosition(pe.matrixWorld),ve.position.copy(ia),Ac.copy(ve.position),Ac.add(ub[Oe]),ve.up.copy(db[Oe]),ve.lookAt(Ac),ve.updateMatrixWorld(),Be.makeTranslation(-ia.x,-ia.y,-ia.z),yd.multiplyMatrices(ve.projectionMatrix,ve.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(yd,ve.coordinateSystem,ve.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)e.setRenderTarget(Y.map,Oe),e.clear();else{if(Oe===0)e.setRenderTarget(Y.map),e.clear();let ve=Y.getViewport(Oe);a.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),J.viewport(a)}i=Y.getFrustum(Oe),T(g,S,de,pe,Ne,this.type)}if(Y.isPointLightShadow!==!0&&this.type===Ks)M(Y,S);Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(F,k,O)};function M(A,g){let S=t.update(y);if(u.defines.VSM_SAMPLES!==A.blurSamples)u.defines.VSM_SAMPLES=A.blurSamples,_.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,_.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new Yt(s.x,s.y,{format:fs,type:tn});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(g,null,S,u,y,null),_.uniforms.shadow_pass.value=A.mapPass.texture,_.uniforms.resolution.value.set(A.map.width,A.map.height),_.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(g,null,S,_,y,null)}function E(A,g,S,F){let k=null,O=S.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(O!==void 0)k=O;else if(k=S.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let J=k.uuid,X=g.uuid,j=c[J];if(j===void 0)j={},c[J]=j;let z=j[X];if(z===void 0)z=k.clone(),j[X]=z,g.addEventListener("dispose",C);k=z}if(k.visible=g.visible,k.wireframe=g.wireframe,F===Ks)k.side=g.shadowSide!==null?g.shadowSide:g.side;else k.side=g.shadowSide!==null?g.shadowSide:d[g.side];if(k.alphaMap=g.alphaMap,k.alphaTest=g.alphaToCoverage===!0?0.5:g.alphaTest,k.map=g.map,k.clipShadows=g.clipShadows,k.clippingPlanes=g.clippingPlanes,k.clipIntersection=g.clipIntersection,k.displacementMap=g.displacementMap,k.displacementScale=g.displacementScale,k.displacementBias=g.displacementBias,k.wireframeLinewidth=g.wireframeLinewidth,k.linewidth=g.linewidth,S.isPointLight===!0&&k.isMeshDistanceMaterial===!0){let J=e.properties.get(k);J.light=S}return k}function T(A,g,S,F,k,O){if(A.visible===!1)return;if(A.layers.test(k)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&O===Ks)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,A.matrixWorld);let j=t.update(A),z=A.material;if(Array.isArray(z)){let pe=j.groups;for(let Y=0,ue=pe.length;Y<ue;Y++){let re=pe[Y],ae=z[re.materialIndex];if(ae&&ae.visible){let Ne=E(A,ae,F,O);A.onBeforeShadow(e,A,g,S,j,Ne,re),e.renderBufferDirect(S,null,j,Ne,A,re),A.onAfterShadow(e,A,g,S,j,Ne,re)}}}else if(z.visible){let pe=E(A,z,F,O);A.onBeforeShadow(e,A,g,S,j,pe,null),e.renderBufferDirect(S,null,j,pe,A,null),A.onAfterShadow(e,A,g,S,j,pe,null)}}}let X=A.children;for(let j=0,z=X.length;j<z;j++)T(X[j],g,S,F,k,O)}function C(A){A.target.removeEventListener("dispose",C);for(let S in c){let F=c[S],k=A.target.uuid;if(k in F)F[k].dispose(),delete F[k]}}}function pb(e,t){function n(){let N=!1,ie=new It,xe=null,Ae=new It(0,0,0,0);return{setMask:function(Le){if(xe!==Le&&!N)e.colorMask(Le,Le,Le,Le),xe=Le},setLocked:function(Le){N=Le},setClear:function(Le,De,ze,_e,Qe){if(Qe===!0)Le*=_e,De*=_e,ze*=_e;if(ie.set(Le,De,ze,_e),Ae.equals(ie)===!1)e.clearColor(Le,De,ze,_e),Ae.copy(ie)},reset:function(){N=!1,xe=null,Ae.set(-1,0,0,0)}}}function i(){let N=!1,ie=!1,xe=null,Ae=null,Le=null;return{setReversed:function(De){if(ie!==De){let ze=t.get("EXT_clip_control");if(De)ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT);else ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);ie=De;let _e=Le;Le=null,this.setClear(_e)}},getReversed:function(){return ie},setTest:function(De){if(De)Pe(e.DEPTH_TEST);else dt(e.DEPTH_TEST)},setMask:function(De){if(xe!==De&&!N)e.depthMask(De),xe=De},setFunc:function(De){if(ie)De=Vu[De];if(Ae!==De){switch(De){case bu:e.depthFunc(e.NEVER);break;case _u:e.depthFunc(e.ALWAYS);break;case vu:e.depthFunc(e.LESS);break;case hl:e.depthFunc(e.LEQUAL);break;case yu:e.depthFunc(e.EQUAL);break;case Mu:e.depthFunc(e.GEQUAL);break;case Su:e.depthFunc(e.GREATER);break;case wu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ae=De}},setLocked:function(De){N=De},setClear:function(De){if(Le!==De){if(Le=De,ie)De=1-De;e.clearDepth(De)}},reset:function(){N=!1,xe=null,Ae=null,Le=null,ie=!1}}}function s(){let N=!1,ie=null,xe=null,Ae=null,Le=null,De=null,ze=null,_e=null,Qe=null;return{setTest:function(Fe){if(!N)if(Fe)Pe(e.STENCIL_TEST);else dt(e.STENCIL_TEST)},setMask:function(Fe){if(ie!==Fe&&!N)e.stencilMask(Fe),ie=Fe},setFunc:function(Fe,W,Te){if(xe!==Fe||Ae!==W||Le!==Te)e.stencilFunc(Fe,W,Te),xe=Fe,Ae=W,Le=Te},setOp:function(Fe,W,Te){if(De!==Fe||ze!==W||_e!==Te)e.stencilOp(Fe,W,Te),De=Fe,ze=W,_e=Te},setLocked:function(Fe){N=Fe},setClear:function(Fe){if(Qe!==Fe)e.clearStencil(Fe),Qe=Fe},reset:function(){N=!1,ie=null,xe=null,Ae=null,Le=null,De=null,ze=null,_e=null,Qe=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},_=new WeakMap,x=[],y=null,m=!1,p=null,M=null,E=null,T=null,C=null,A=null,g=null,S=new Ie(0,0,0),F=0,k=!1,O=null,J=null,X=null,j=null,z=null,pe=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ue=0,re=e.getParameter(e.VERSION);if(re.indexOf("WebGL")!==-1)ue=parseFloat(/^WebGL (\d)/.exec(re)[1]),Y=ue>=1;else if(re.indexOf("OpenGL ES")!==-1)ue=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),Y=ue>=2;let ae=null,Ne={},Oe=e.getParameter(e.SCISSOR_BOX),de=e.getParameter(e.VIEWPORT),ve=new It().fromArray(Oe),Be=new It().fromArray(de);function We(N,ie,xe,Ae){let Le=new Uint8Array(4),De=e.createTexture();e.bindTexture(N,De),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ze=0;ze<xe;ze++)if(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texImage3D(ie,0,e.RGBA,1,1,Ae,0,e.RGBA,e.UNSIGNED_BYTE,Le);else e.texImage2D(ie+ze,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Le);return De}let Xe={};Xe[e.TEXTURE_2D]=We(e.TEXTURE_2D,e.TEXTURE_2D,1),Xe[e.TEXTURE_CUBE_MAP]=We(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[e.TEXTURE_2D_ARRAY]=We(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Xe[e.TEXTURE_3D]=We(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pe(e.DEPTH_TEST),a.setFunc(hl),ft(!1),wt(ol),Pe(e.CULL_FACE),Ct(bi);function Pe(N){if(h[N]!==!0)e.enable(N),h[N]=!0}function dt(N){if(h[N]!==!1)e.disable(N),h[N]=!1}function He(N,ie){if(N===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===ie&&u[e.READ_FRAMEBUFFER]===ie)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,ie),u[e.DRAW_FRAMEBUFFER]=ie,u[e.READ_FRAMEBUFFER]=ie,!0}if(u[N]===ie)return!1;return e.bindFramebuffer(N,ie),u[N]=ie,!0}function Ye(N){if(N===e.FRAMEBUFFER)N=e.DRAW_FRAMEBUFFER;return u[N]||null}function Ke(N,ie){let xe=x,Ae=!1;if(N){if(xe=_.get(ie),xe===void 0)xe=[],_.set(ie,xe);let Le=N.textures;if(xe.length!==Le.length||xe[0]!==e.COLOR_ATTACHMENT0){for(let De=0,ze=Le.length;De<ze;De++)xe[De]=e.COLOR_ATTACHMENT0+De;xe.length=Le.length,Ae=!0}}else if(xe[0]!==e.BACK)xe[0]=e.BACK,Ae=!0;if(Ae)e.drawBuffers(xe)}function Ze(N){if(y!==N)return e.useProgram(N),y=N,!0;return!1}let gt={[js]:e.FUNC_ADD,[Qh]:e.FUNC_SUBTRACT,[eu]:e.FUNC_REVERSE_SUBTRACT};gt[tu]=e.MIN,gt[nu]=e.MAX;let bt={[iu]:e.ZERO,[su]:e.ONE,[ru]:e.SRC_COLOR,[ou]:e.SRC_ALPHA,[fu]:e.SRC_ALPHA_SATURATE,[uu]:e.DST_COLOR,[cu]:e.DST_ALPHA,[au]:e.ONE_MINUS_SRC_COLOR,[lu]:e.ONE_MINUS_SRC_ALPHA,[du]:e.ONE_MINUS_DST_COLOR,[hu]:e.ONE_MINUS_DST_ALPHA,[pu]:e.CONSTANT_COLOR,[mu]:e.ONE_MINUS_CONSTANT_COLOR,[gu]:e.CONSTANT_ALPHA,[xu]:e.ONE_MINUS_CONSTANT_ALPHA};function Ct(N,ie,xe,Ae,Le,De,ze,_e,Qe,Fe){if(N===bi){if(m===!0)dt(e.BLEND),m=!1;return}if(m===!1)Pe(e.BLEND),m=!0;if(N!==$h){if(N!==p||Fe!==k){if(M!==js||C!==js)e.blendEquation(e.FUNC_ADD),M=js,C=js;if(Fe)switch(N){case ki:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Fn:e.blendFunc(e.ONE,e.ONE);break;case ll:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case cl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:lt("WebGLState: Invalid blending: ",N);break}else switch(N){case ki:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Fn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ll:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",N);break}E=null,T=null,A=null,g=null,S.set(0,0,0),F=0,p=N,k=Fe}return}if(Le=Le||ie,De=De||xe,ze=ze||Ae,ie!==M||Le!==C)e.blendEquationSeparate(gt[ie],gt[Le]),M=ie,C=Le;if(xe!==E||Ae!==T||De!==A||ze!==g)e.blendFuncSeparate(bt[xe],bt[Ae],bt[De],bt[ze]),E=xe,T=Ae,A=De,g=ze;if(_e.equals(S)===!1||Qe!==F)e.blendColor(_e.r,_e.g,_e.b,Qe),S.copy(_e),F=Qe;p=N,k=!1}function Lt(N,ie){N.side===bn?dt(e.CULL_FACE):Pe(e.CULL_FACE);let xe=N.side===xn;if(ie)xe=!xe;ft(xe),N.blending===ki&&N.transparent===!1?Ct(bi):Ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ae=N.stencilWrite;if(o.setTest(Ae),Ae)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);vt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Pe(e.SAMPLE_ALPHA_TO_COVERAGE):dt(e.SAMPLE_ALPHA_TO_COVERAGE)}function ft(N){if(O!==N){if(N)e.frontFace(e.CW);else e.frontFace(e.CCW);O=N}}function wt(N){if(N!==Yh){if(Pe(e.CULL_FACE),N!==J)if(N===ol)e.cullFace(e.BACK);else if(N===Jh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else dt(e.CULL_FACE);J=N}function Pt(N){if(N!==X){if(Y)e.lineWidth(N);X=N}}function vt(N,ie,xe){if(N){if(Pe(e.POLYGON_OFFSET_FILL),j!==ie||z!==xe){if(j=ie,z=xe,a.getReversed())ie=-ie,xe=-xe;e.polygonOffset(ie,xe)}}else dt(e.POLYGON_OFFSET_FILL)}function Wt(N){if(N)Pe(e.SCISSOR_TEST);else dt(e.SCISSOR_TEST)}function B(N){if(N===void 0)N=e.TEXTURE0+pe-1;if(ae!==N)e.activeTexture(N),ae=N}function $t(N,ie,xe){if(xe===void 0)if(ae===null)xe=e.TEXTURE0+pe-1;else xe=ae;let Ae=Ne[xe];if(Ae===void 0)Ae={type:void 0,texture:void 0},Ne[xe]=Ae;if(Ae.type!==N||Ae.texture!==ie){if(ae!==xe)e.activeTexture(xe),ae=xe;e.bindTexture(N,ie||Xe[N]),Ae.type=N,Ae.texture=ie}}function st(){let N=Ne[ae];if(N!==void 0&&N.type!==void 0)e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function te(){try{e.compressedTexImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function L(){try{e.compressedTexImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function ge(){try{e.texSubImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function be(){try{e.texSubImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function Ce(){try{e.compressedTexSubImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function rt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function R(){try{e.texStorage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function v(){try{e.texStorage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function K(){try{e.texImage2D(...arguments)}catch(N){lt("WebGLState:",N)}}function fe(){try{e.texImage3D(...arguments)}catch(N){lt("WebGLState:",N)}}function ce(N){if(d[N]!==void 0)return d[N];else return e.getParameter(N)}function Se(N,ie){if(d[N]!==ie)e.pixelStorei(N,ie),d[N]=ie}function Ee(N){if(ve.equals(N)===!1)e.scissor(N.x,N.y,N.z,N.w),ve.copy(N)}function Z(N){if(Be.equals(N)===!1)e.viewport(N.x,N.y,N.z,N.w),Be.copy(N)}function he(N,ie){let xe=c.get(ie);if(xe===void 0)xe=new WeakMap,c.set(ie,xe);let Ae=xe.get(N);if(Ae===void 0)Ae=e.getUniformBlockIndex(ie,N.name),e.uniformBlockBinding(ie,Ae,Ae),xe.set(N,Ae)}function Re(N,ie,xe){let Le=c.get(ie).get(N);if(l[Le]!==xe)e.bindBufferBase(e.UNIFORM_BUFFER,Le,xe),l[Le]=xe}function $e(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},ae=null,Ne={},u={},l={},_=new WeakMap,x=[],y=null,m=!1,p=null,M=null,E=null,T=null,C=null,A=null,g=null,S=new Ie(0,0,0),F=0,k=!1,O=null,J=null,X=null,j=null,z=null,ve.set(0,0,e.canvas.width,e.canvas.height),Be.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Pe,disable:dt,bindFramebuffer:He,getBoundFramebuffer:Ye,drawBuffers:Ke,useProgram:Ze,setBlending:Ct,setMaterial:Lt,setFlipSided:ft,setCullFace:wt,setLineWidth:Pt,setPolygonOffset:vt,setScissorTest:Wt,activeTexture:B,bindTexture:$t,unbindTexture:st,compressedTexImage2D:te,compressedTexImage3D:L,texImage2D:K,texImage3D:fe,pixelStorei:Se,getParameter:ce,updateUBOMapping:he,uniformBlockBinding:Re,texStorage2D:R,texStorage3D:v,texSubImage2D:ge,texSubImage3D:be,compressedTexSubImage2D:Ce,compressedTexSubImage3D:rt,scissor:Ee,viewport:Z,reset:$e}}function mb(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,h=new WeakMap,d=new Set,u,_=new WeakMap,x=new Set,y=new FinalizationRegistry((R)=>x.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function p(R,v){return m?new OffscreenCanvas(R,v):qs("canvas")}function M(R,v,K){let fe=1,ce=rt(R);if(ce.width>K||ce.height>K)fe=K/Math.max(ce.width,ce.height);if(fe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Se=Math.floor(fe*ce.width),Ee=Math.floor(fe*ce.height);if(u===void 0)u=p(Se,Ee);let Z=v?p(Se,Ee):u;return Z.width=Se,Z.height=Ee,Z.getContext("2d").drawImage(R,0,0,Se,Ee),nt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Se+"x"+Ee+")."),Z}else{if("data"in R)nt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+").");return R}return R}function E(R){if(R.type===Un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return R.generateMipmaps}function T(R){e.generateMipmap(R)}function C(R){if(R.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function A(R,v,K,fe,ce,Se=!1){if(R!==null){if(e[R]!==void 0)return e[R];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ee;if(fe){if(Ee=t.get("EXT_texture_norm16"),!Ee)nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=v;if(v===e.RED){if(K===e.FLOAT)Z=e.R32F;if(K===e.HALF_FLOAT)Z=e.R16F;if(K===e.UNSIGNED_BYTE)Z=e.R8;if(K===e.UNSIGNED_SHORT&&Ee)Z=Ee.R16_EXT;if(K===e.SHORT&&Ee)Z=Ee.R16_SNORM_EXT}if(v===e.RED_INTEGER){if(K===e.UNSIGNED_BYTE)Z=e.R8UI;if(K===e.UNSIGNED_SHORT)Z=e.R16UI;if(K===e.UNSIGNED_INT)Z=e.R32UI;if(K===e.BYTE)Z=e.R8I;if(K===e.SHORT)Z=e.R16I;if(K===e.INT)Z=e.R32I}if(v===e.RG){if(K===e.FLOAT)Z=e.RG32F;if(K===e.HALF_FLOAT)Z=e.RG16F;if(K===e.UNSIGNED_BYTE)Z=e.RG8;if(K===e.UNSIGNED_SHORT&&Ee)Z=Ee.RG16_EXT;if(K===e.SHORT&&Ee)Z=Ee.RG16_SNORM_EXT}if(v===e.RG_INTEGER){if(K===e.UNSIGNED_BYTE)Z=e.RG8UI;if(K===e.UNSIGNED_SHORT)Z=e.RG16UI;if(K===e.UNSIGNED_INT)Z=e.RG32UI;if(K===e.BYTE)Z=e.RG8I;if(K===e.SHORT)Z=e.RG16I;if(K===e.INT)Z=e.RG32I}if(v===e.RGB_INTEGER){if(K===e.UNSIGNED_BYTE)Z=e.RGB8UI;if(K===e.UNSIGNED_SHORT)Z=e.RGB16UI;if(K===e.UNSIGNED_INT)Z=e.RGB32UI;if(K===e.BYTE)Z=e.RGB8I;if(K===e.SHORT)Z=e.RGB16I;if(K===e.INT)Z=e.RGB32I}if(v===e.RGBA_INTEGER){if(K===e.UNSIGNED_BYTE)Z=e.RGBA8UI;if(K===e.UNSIGNED_SHORT)Z=e.RGBA16UI;if(K===e.UNSIGNED_INT)Z=e.RGBA32UI;if(K===e.BYTE)Z=e.RGBA8I;if(K===e.SHORT)Z=e.RGBA16I;if(K===e.INT)Z=e.RGBA32I}if(v===e.RGB){if(K===e.UNSIGNED_SHORT&&Ee)Z=Ee.RGB16_EXT;if(K===e.SHORT&&Ee)Z=Ee.RGB16_SNORM_EXT;if(K===e.UNSIGNED_INT_5_9_9_9_REV)Z=e.RGB9_E5;if(K===e.UNSIGNED_INT_10F_11F_11F_REV)Z=e.R11F_G11F_B10F}if(v===e.RGBA){let he=Se?Jl:yt.getTransfer(ce);if(K===e.FLOAT)Z=e.RGBA32F;if(K===e.HALF_FLOAT)Z=e.RGBA16F;if(K===e.UNSIGNED_BYTE)Z=he===zt?e.SRGB8_ALPHA8:e.RGBA8;if(K===e.UNSIGNED_SHORT&&Ee)Z=Ee.RGBA16_EXT;if(K===e.SHORT&&Ee)Z=Ee.RGBA16_SNORM_EXT;if(K===e.UNSIGNED_SHORT_4_4_4_4)Z=e.RGBA4;if(K===e.UNSIGNED_SHORT_5_5_5_1)Z=e.RGB5_A1}if(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)t.get("EXT_color_buffer_float");return Z}function g(R,v){let K;if(R){if(v===null||v===zi||v===us)K=e.DEPTH24_STENCIL8;else if(v===Un)K=e.DEPTH32F_STENCIL8;else if(v===Ur)K=e.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===zi||v===us)K=e.DEPTH_COMPONENT24;else if(v===Un)K=e.DEPTH_COMPONENT32F;else if(v===Ur)K=e.DEPTH_COMPONENT16;return K}function S(R,v){if(E(R)===!0||R.isFramebufferTexture&&R.minFilter!==dn&&R.minFilter!==on)return Math.log2(Math.max(v.width,v.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return v.mipmaps.length;else return 1}function F(R){let v=new WeakRef(R);i.get(R).__ref=v,x.add(v),y.register(R,v,v)}function k(R){let v=i.get(R).__ref;if(v===void 0)return;x.delete(v),y.unregister(v)}function O(R){X(R.target)}function J(R){j(R.target)}function X(R){if(R.removeEventListener("dispose",O),k(R),pe(R),R.isVideoTexture)h.delete(R);if(R.isHTMLTexture)d.delete(R)}function j(R){R.removeEventListener("dispose",J),k(R),ue(R)}function z(){for(let R of x){let v=R.deref();if(v===void 0)continue;if(v.isRenderTarget===!0)j(v);else X(v)}x.clear(),d.clear()}function pe(R){let v=i.get(R);if(v.__webglInit===void 0)return;let K=R.source,fe=_.get(K);if(fe){let ce=fe[v.__cacheKey];if(ce.usedTimes--,ce.usedTimes===0)Y(R);if(Object.keys(fe).length===0)_.delete(K)}i.remove(R)}function Y(R){let v=i.get(R);e.deleteTexture(v.__webglTexture);let K=R.source,fe=_.get(K);delete fe[v.__cacheKey],a.memory.textures--}function ue(R){let v=i.get(R);if(v.__depthDisposeCallback)v.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R)X(K);if(R.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(v.__webglFramebuffer[ce]))for(let Se=0;Se<v.__webglFramebuffer[ce].length;Se++)e.deleteFramebuffer(v.__webglFramebuffer[ce][Se]);else e.deleteFramebuffer(v.__webglFramebuffer[ce]);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer[ce])}else{if(Array.isArray(v.__webglFramebuffer))for(let ce=0;ce<v.__webglFramebuffer.length;ce++)e.deleteFramebuffer(v.__webglFramebuffer[ce]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)e.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let ce=0;ce<v.__webglColorRenderbuffer.length;ce++)if(v.__webglColorRenderbuffer[ce])e.deleteRenderbuffer(v.__webglColorRenderbuffer[ce])}if(v.__webglDepthRenderbuffer)e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let fe=R.textures;for(let ce=0,Se=fe.length;ce<Se;ce++){let Ee=i.get(fe[ce]);if(Ee.__webglTexture)e.deleteTexture(Ee.__webglTexture),a.memory.textures--;i.remove(fe[ce])}i.remove(R)}let re=0;function ae(){re=0}function Ne(){return re}function Oe(R){re=R}function de(){let R=re;if(R>=s.maxTextures)nt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures);return re+=1,R}function ve(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function Be(R,v){let K=i.get(R);if(R.isVideoTexture)be(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let fe=R.image;if(fe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(K,R,v);return}}else if(R.isExternalTexture)K.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,K.__webglTexture,e.TEXTURE0+v)}function We(R,v){let K=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Ct(K,R,v);return}else if(R.isExternalTexture)K.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,K.__webglTexture,e.TEXTURE0+v)}function Xe(R,v){let K=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){Ct(K,R,v);return}n.bindTexture(e.TEXTURE_3D,K.__webglTexture,e.TEXTURE0+v)}function Pe(R,v){let K=i.get(R);if(R.version>0&&K.__version!==R.version){Lt(K,R,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture,e.TEXTURE0+v)}let dt={[_i]:e.REPEAT,[Ys]:e.CLAMP_TO_EDGE,[Ka]:e.MIRRORED_REPEAT},He={[dn]:e.NEAREST,[Js]:e.NEAREST_MIPMAP_NEAREST,[Fr]:e.NEAREST_MIPMAP_LINEAR,[on]:e.LINEAR,[ja]:e.LINEAR_MIPMAP_NEAREST,[si]:e.LINEAR_MIPMAP_LINEAR},Ye={[Uu]:e.NEVER,[Ql]:e.ALWAYS,[Ou]:e.LESS,[Zl]:e.LEQUAL,[ku]:e.EQUAL,[$l]:e.GEQUAL,[Bu]:e.GREATER,[zu]:e.NOTEQUAL};function Ke(R,v){let{magFilter:K,minFilter:fe}=v;if(v.type===Un&&v.format!==ds&&v.format!==yi&&t.has("OES_texture_float_linear")===!1){if(K!==dn||fe!==dn&&fe!==Js)Nn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");K=dn,fe=fe!==dn&&fe!==on&&v.mipmaps.length>0?Js:dn}if(e.texParameteri(R,e.TEXTURE_WRAP_S,dt[v.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,dt[v.wrapT]),R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texParameteri(R,e.TEXTURE_WRAP_R,dt[v.wrapR]);if(e.texParameteri(R,e.TEXTURE_MAG_FILTER,He[K]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,He[fe]),v.compareFunction)e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,Ye[v.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===dn)return;if(v.minFilter!==Fr&&v.minFilter!==si)return;if(v.type===Un&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let ce=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Ze(R,v){let K=!1;if(R.__webglInit===void 0)R.__webglInit=!0,v.addEventListener("dispose",O),F(v);let fe=v.source,ce=_.get(fe);if(ce===void 0)ce={},_.set(fe,ce);let Se=ve(v);if(Se!==R.__cacheKey){if(ce[Se]===void 0)ce[Se]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,K=!0;ce[Se].usedTimes++;let Ee=ce[R.__cacheKey];if(Ee!==void 0){if(ce[R.__cacheKey].usedTimes--,Ee.usedTimes===0)Y(v)}R.__cacheKey=Se,R.__webglTexture=ce[Se].texture}return K}function gt(R,v,K){return Math.floor(Math.floor(R/K)/v)}function bt(R,v,K,fe){let Se=R.updateRanges;if(Se.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,K,fe,v.data);else{Se.sort(($e,N)=>$e.start-N.start);let Ee=0;for(let $e=1;$e<Se.length;$e++){let N=Se[Ee],ie=Se[$e],xe=N.start+N.count,Ae=gt(ie.start,v.width,4),Le=gt(N.start,v.width,4);if(ie.start<=xe+1&&Ae===Le&&gt(ie.start+ie.count-1,v.width,4)===Ae)N.count=Math.max(N.count,ie.start+ie.count-N.start);else++Ee,Se[Ee]=ie}Se.length=Ee+1;let Z=n.getParameter(e.UNPACK_ROW_LENGTH),he=n.getParameter(e.UNPACK_SKIP_PIXELS),Re=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let $e=0,N=Se.length;$e<N;$e++){let ie=Se[$e],xe=Math.floor(ie.start/4),Ae=Math.ceil(ie.count/4),Le=xe%v.width,De=Math.floor(xe/v.width),ze=Ae,_e=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Le),n.pixelStorei(e.UNPACK_SKIP_ROWS,De),n.texSubImage2D(e.TEXTURE_2D,0,Le,De,ze,1,K,fe,v.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Z),n.pixelStorei(e.UNPACK_SKIP_PIXELS,he),n.pixelStorei(e.UNPACK_SKIP_ROWS,Re)}}function Ct(R,v,K){let fe=e.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)fe=e.TEXTURE_2D_ARRAY;if(v.isData3DTexture)fe=e.TEXTURE_3D;let ce=Ze(R,v),Se=v.source;n.bindTexture(fe,R.__webglTexture,e.TEXTURE0+K);let Ee=i.get(Se);if(Se.version!==Ee.__version||ce===!0){if(n.activeTexture(e.TEXTURE0+K),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let _e=yt.getPrimaries(yt.workingColorSpace),Qe=v.colorSpace===ps?null:yt.getPrimaries(v.colorSpace),Fe=v.colorSpace===ps||_e===Qe?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment);let he=M(v.image,!1,s.maxTextureSize);he=Ce(v,he);let Re=r.convert(v.format,v.colorSpace),$e=r.convert(v.type),N=A(v.internalFormat,Re,$e,v.normalized,v.colorSpace,v.isVideoTexture);Ke(fe,v);let ie,xe=v.mipmaps,Ae=v.isVideoTexture!==!0,Le=Ee.__version===void 0||ce===!0,De=Se.dataReady,ze=S(v,he);if(v.isDepthTexture){if(N=g(v.format===yi,v.type),Le)if(Ae)n.texStorage2D(e.TEXTURE_2D,1,N,he.width,he.height);else n.texImage2D(e.TEXTURE_2D,0,N,he.width,he.height,0,Re,$e,null)}else if(v.isDataTexture)if(xe.length>0){if(Ae&&Le)n.texStorage2D(e.TEXTURE_2D,ze,N,xe[0].width,xe[0].height);for(let _e=0,Qe=xe.length;_e<Qe;_e++)if(ie=xe[_e],Ae){if(De)n.texSubImage2D(e.TEXTURE_2D,_e,0,0,ie.width,ie.height,Re,$e,ie.data)}else n.texImage2D(e.TEXTURE_2D,_e,N,ie.width,ie.height,0,Re,$e,ie.data);v.generateMipmaps=!1}else if(Ae){if(Le)n.texStorage2D(e.TEXTURE_2D,ze,N,he.width,he.height);if(De)bt(v,he,Re,$e)}else n.texImage2D(e.TEXTURE_2D,0,N,he.width,he.height,0,Re,$e,he.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(Ae&&Le)n.texStorage3D(e.TEXTURE_2D_ARRAY,ze,N,xe[0].width,xe[0].height,he.depth);for(let _e=0,Qe=xe.length;_e<Qe;_e++)if(ie=xe[_e],v.format!==vi)if(Re!==null)if(Ae){if(De)if(v.layerUpdates.size>0){let Fe=Tc(ie.width,ie.height,v.format,v.type);for(let W of v.layerUpdates){let Te=ie.data.subarray(W*Fe/ie.data.BYTES_PER_ELEMENT,(W+1)*Fe/ie.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,_e,0,0,W,ie.width,ie.height,1,Re,Te)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,_e,0,0,0,ie.width,ie.height,he.depth,Re,ie.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,_e,N,ie.width,ie.height,he.depth,0,ie.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ae){if(De)n.texSubImage3D(e.TEXTURE_2D_ARRAY,_e,0,0,0,ie.width,ie.height,he.depth,Re,$e,ie.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,_e,N,ie.width,ie.height,he.depth,0,Re,$e,ie.data);if(v.layerUpdates.size>0)v.clearLayerUpdates()}else{if(Ae&&Le)n.texStorage2D(e.TEXTURE_2D,ze,N,xe[0].width,xe[0].height);for(let _e=0,Qe=xe.length;_e<Qe;_e++)if(ie=xe[_e],v.format!==vi)if(Re!==null)if(Ae){if(De)n.compressedTexSubImage2D(e.TEXTURE_2D,_e,0,0,ie.width,ie.height,Re,ie.data)}else n.compressedTexImage2D(e.TEXTURE_2D,_e,N,ie.width,ie.height,0,ie.data);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(Ae){if(De)n.texSubImage2D(e.TEXTURE_2D,_e,0,0,ie.width,ie.height,Re,$e,ie.data)}else n.texImage2D(e.TEXTURE_2D,_e,N,ie.width,ie.height,0,Re,$e,ie.data)}else if(v.isDataArrayTexture)if(Ae){if(Le)n.texStorage3D(e.TEXTURE_2D_ARRAY,ze,N,he.width,he.height,he.depth);if(De)if(v.layerUpdates.size>0){let _e=Tc(he.width,he.height,v.format,v.type);for(let Qe of v.layerUpdates){let Fe=he.data.subarray(Qe*_e/he.data.BYTES_PER_ELEMENT,(Qe+1)*_e/he.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Qe,he.width,he.height,1,Re,$e,Fe)}v.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Re,$e,he.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,N,he.width,he.height,he.depth,0,Re,$e,he.data);else if(v.isData3DTexture)if(Ae){if(Le)n.texStorage3D(e.TEXTURE_3D,ze,N,he.width,he.height,he.depth);if(De)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Re,$e,he.data)}else n.texImage3D(e.TEXTURE_3D,0,N,he.width,he.height,he.depth,0,Re,$e,he.data);else if(v.isFramebufferTexture){if(Le)if(Ae)n.texStorage2D(e.TEXTURE_2D,ze,N,he.width,he.height);else{let _e=he.width,Qe=he.height;for(let Fe=0;Fe<ze;Fe++)n.texImage2D(e.TEXTURE_2D,Fe,N,_e,Qe,0,Re,$e,null),_e>>=1,Qe>>=1}}else if(v.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let _e=e.canvas;if(_e.getAttribute("content")!=="drawable")_e.setAttribute("content","drawable");if(!he.hasAttribute("drawable"))he.setAttribute("drawable","");if(he.parentNode!==_e){_e.appendChild(he),d.add(v),_e.onpaint=(Te)=>{let se=Te.changedElements;for(let at of d)if(se.includes(at.image))at.needsUpdate=!0},_e.requestPaint();return}let Qe;try{Qe=_e.getElementImageDefaultSize(he)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;_e.requestPaint();return}let Fe=Math.ceil(Qe.width),W=Math.ceil(Qe.height);if(Fe===0||W===0)return;if(Le||R.__width!==Fe||R.__height!==W)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Fe,W,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=Fe,R.__height=W;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,he,{width:Fe,height:W}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(xe.length>0){if(Ae&&Le){let _e=rt(xe[0]);n.texStorage2D(e.TEXTURE_2D,ze,N,_e.width,_e.height)}for(let _e=0,Qe=xe.length;_e<Qe;_e++)if(ie=xe[_e],Ae){if(De)n.texSubImage2D(e.TEXTURE_2D,_e,0,0,Re,$e,ie)}else n.texImage2D(e.TEXTURE_2D,_e,N,Re,$e,ie);v.generateMipmaps=!1}else if(Ae){if(Le){let _e=rt(he);n.texStorage2D(e.TEXTURE_2D,ze,N,_e.width,_e.height)}if(De)n.texSubImage2D(e.TEXTURE_2D,0,0,0,Re,$e,he)}else n.texImage2D(e.TEXTURE_2D,0,N,Re,$e,he);if(E(v)&&v.mipmapsAutoUpdate===!0)T(fe);if(Ee.__version=Se.version,v.onUpdate)v.onUpdate(v)}R.__version=v.version}function Lt(R,v,K){if(v.image.length!==6)return;let fe=Ze(R,v),ce=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+K);let Se=i.get(ce);if(ce.version!==Se.__version||fe===!0){n.activeTexture(e.TEXTURE0+K);let Ee=yt.getPrimaries(yt.workingColorSpace),Z=v.colorSpace===ps?null:yt.getPrimaries(v.colorSpace),he=v.colorSpace===ps||Ee===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Re=v.isCompressedTexture||v.image[0].isCompressedTexture,$e=v.image[0]&&v.image[0].isDataTexture,N=[];for(let W=0;W<6;W++){if(!Re&&!$e)N[W]=M(v.image[W],!0,s.maxCubemapSize);else N[W]=$e?v.image[W].image:v.image[W];N[W]=Ce(v,N[W])}let ie=N[0],xe=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),Le=A(v.internalFormat,xe,Ae,v.normalized,v.colorSpace),De=v.isVideoTexture!==!0,ze=Se.__version===void 0||fe===!0,_e=ce.dataReady,Qe=S(v,ie);Ke(e.TEXTURE_CUBE_MAP,v);let Fe;if(v.isDepthTexture){if(Le=g(v.format===yi,v.type),ze)if(De)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Le,ie.width,ie.height);else for(let W=0;W<6;W++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Le,ie.width,ie.height,0,xe,Ae,null)}else if(Re){if(De&&ze)n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,Le,ie.width,ie.height);for(let W=0;W<6;W++){Fe=N[W].mipmaps;for(let Te=0;Te<Fe.length;Te++){let se=Fe[Te];if(v.format!==vi)if(xe!==null)if(De){if(_e)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te,0,0,se.width,se.height,xe,se.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te,Le,se.width,se.height,0,se.data);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(De){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te,0,0,se.width,se.height,xe,Ae,se.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te,Le,se.width,se.height,0,xe,Ae,se.data)}}}else{if(Fe=v.mipmaps,De&&ze){if(Fe.length>0)Qe++;let W=rt(N[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Qe,Le,W.width,W.height)}for(let W=0;W<6;W++)if($e){if(De){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,N[W].width,N[W].height,xe,Ae,N[W].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Le,N[W].width,N[W].height,0,xe,Ae,N[W].data);for(let Te=0;Te<Fe.length;Te++){let at=Fe[Te].image[W].image;if(De){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te+1,0,0,at.width,at.height,xe,Ae,at.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te+1,Le,at.width,at.height,0,xe,Ae,at.data)}}else{if(De){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,0,0,xe,Ae,N[W])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,0,Le,xe,Ae,N[W]);for(let Te=0;Te<Fe.length;Te++){let se=Fe[Te];if(De){if(_e)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te+1,0,0,xe,Ae,se.image[W])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te+1,Le,xe,Ae,se.image[W])}}}if(E(v)&&v.mipmapsAutoUpdate===!0)T(e.TEXTURE_CUBE_MAP);if(Se.__version=ce.version,v.onUpdate)v.onUpdate(v)}R.__version=v.version}function ft(R,v,K,fe,ce,Se){let Ee=r.convert(K.format,K.colorSpace),Z=r.convert(K.type),he=A(K.internalFormat,Ee,Z,K.normalized,K.colorSpace),Re=i.get(v),$e=i.get(K);if($e.__renderTarget=v,!Re.__hasExternalTextures){let N=Math.max(1,v.width>>Se),ie=Math.max(1,v.height>>Se);if(ce===e.TEXTURE_3D||ce===e.TEXTURE_2D_ARRAY)n.texImage3D(ce,Se,he,N,ie,v.depth,0,Ee,Z,null);else n.texImage2D(ce,Se,he,N,ie,0,Ee,Z,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,R),ge(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,fe,ce,$e.__webglTexture,0,L(v));else if(ce===e.TEXTURE_2D||ce>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,fe,ce,$e.__webglTexture,Se);n.bindFramebuffer(e.FRAMEBUFFER,null)}function wt(R,v,K){if(e.bindRenderbuffer(e.RENDERBUFFER,R),v.depthBuffer){let fe=v.depthTexture,ce=fe&&fe.isDepthTexture?fe.type:null,Se=g(v.stencilBuffer,ce),Ee=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(ge(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(v),Se,v.width,v.height);else if(K)e.renderbufferStorageMultisample(e.RENDERBUFFER,L(v),Se,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,Se,v.width,v.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Ee,e.RENDERBUFFER,R)}else{let fe=v.textures;for(let ce=0;ce<fe.length;ce++){let Se=fe[ce],Ee=r.convert(Se.format,Se.colorSpace),Z=r.convert(Se.type),he=A(Se.internalFormat,Ee,Z,Se.normalized,Se.colorSpace);if(ge(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(v),he,v.width,v.height);else if(K)e.renderbufferStorageMultisample(e.RENDERBUFFER,L(v),he,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,he,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Pt(R,v,K){let fe=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=i.get(v.depthTexture);ce.__renderTarget=v;let Se=fe?v.depthTexture.image[0]:v.depthTexture.image;if(!ce.__webglTexture||Se.width!==v.width||Se.height!==v.height)Se.width=v.width,Se.height=v.height,v.depthTexture.needsUpdate=!0;if(fe)Pe(v.depthTexture,0);else Be(v.depthTexture,0);let Ee=ce.__webglTexture,Z=L(v),he=fe?e.TEXTURE_CUBE_MAP_POSITIVE_X+K:e.TEXTURE_2D,Re=v.depthTexture.format===yi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(v.depthTexture.format===ds)if(ge(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Re,he,Ee,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,Re,he,Ee,0);else if(v.depthTexture.format===yi)if(ge(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Re,he,Ee,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,Re,he,Ee,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(R){let v=i.get(R),K=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let fe=R.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(fe){let ce=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,fe.removeEventListener("dispose",ce)};fe.addEventListener("dispose",ce),v.__depthDisposeCallback=ce}v.__boundDepthTexture=fe}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(K)for(let fe=0;fe<6;fe++)Pt(v.__webglFramebuffer[fe],R,fe);else if(R.texture.mipmaps.length>0)Pt(v.__webglFramebuffer[0],R,0);else Pt(v.__webglFramebuffer,R,0);else if(K){v.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[fe]),v.__webglDepthbuffer[fe]===void 0)v.__webglDepthbuffer[fe]=e.createRenderbuffer(),wt(v.__webglDepthbuffer[fe],R,!1);else{let ce=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=v.__webglDepthbuffer[fe];e.bindRenderbuffer(e.RENDERBUFFER,Se),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,Se)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer);if(v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),wt(v.__webglDepthbuffer,R,!1);else{let ce=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Se),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,Se)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Wt(R,v,K){let fe=i.get(R);if(v!==void 0)ft(fe.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(K!==void 0)vt(R)}function B(R){let v=R.texture,K=i.get(R),fe=i.get(v);R.addEventListener("dispose",J),F(R);let ce=R.textures,Se=R.isWebGLCubeRenderTarget===!0,Ee=ce.length>1;if(!Ee){if(fe.__webglTexture===void 0)fe.__webglTexture=e.createTexture();fe.__version=v.version,a.memory.textures++}if(Se){K.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){K.__webglFramebuffer[Z]=[];for(let he=0;he<v.mipmaps.length;he++)K.__webglFramebuffer[Z][he]=e.createFramebuffer()}else K.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(v.mipmaps.length>0){K.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)K.__webglFramebuffer[Z]=e.createFramebuffer()}else K.__webglFramebuffer=e.createFramebuffer();if(Ee)for(let Z=0,he=ce.length;Z<he;Z++){let Re=i.get(ce[Z]);if(Re.__webglTexture===void 0)Re.__webglTexture=e.createTexture(),a.memory.textures++}if(R.samples>0&&ge(R)===!1){K.__webglMultisampledFramebuffer=e.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let Z=0;Z<ce.length;Z++){let he=ce[Z];K.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,K.__webglColorRenderbuffer[Z]);let Re=r.convert(he.format,he.colorSpace),$e=r.convert(he.type),N=A(he.internalFormat,Re,$e,he.normalized,he.colorSpace,R.isXRRenderTarget===!0),ie=L(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,ie,N,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,K.__webglColorRenderbuffer[Z])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer)K.__webglDepthRenderbuffer=e.createRenderbuffer(),wt(K.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Se){n.bindTexture(e.TEXTURE_CUBE_MAP,fe.__webglTexture),Ke(e.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)ft(K.__webglFramebuffer[Z][he],R,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,he);else ft(K.__webglFramebuffer[Z],R,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(E(v))T(e.TEXTURE_CUBE_MAP);else if(v.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}else if(Ee){for(let Z=0,he=ce.length;Z<he;Z++){let Re=ce[Z],$e=i.get(Re),N=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)N=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(N,$e.__webglTexture),Ke(N,Re),ft(K.__webglFramebuffer,R,Re,e.COLOR_ATTACHMENT0+Z,N,0),E(Re))T(N)}n.unbindTexture()}else{let Z=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)Z=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,fe.__webglTexture),Ke(Z,v),v.mipmaps.length>0)for(let he=0;he<v.mipmaps.length;he++)ft(K.__webglFramebuffer[he],R,v,e.COLOR_ATTACHMENT0,Z,he);else ft(K.__webglFramebuffer,R,v,e.COLOR_ATTACHMENT0,Z,0);if(E(v))T(Z);else if(v.mipmaps.length>0)e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)vt(R)}function $t(R){let v=R.textures;for(let K=0,fe=v.length;K<fe;K++){let ce=v[K];if(E(ce)&&ce.mipmapsAutoUpdate===!0){let Se=C(R),Ee=i.get(ce).__webglTexture;n.bindTexture(Se,Ee),T(Se),n.unbindTexture()}}}let st=[];function te(R){if(R.samples>0){if(ge(R)===!1){let{textures:v,width:K,height:fe}=R,ce=e.COLOR_BUFFER_BIT,Se=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ee=i.get(R),Z=v.length>1;if(Z)for(let Re=0;Re<v.length;Re++)n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Re=0;Re<v.length;Re++){if(R.resolveDepthBuffer){if(R.depthBuffer)ce|=e.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)ce|=e.STENCIL_BUFFER_BIT}if(Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[Re]);let $e=i.get(v[Re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,$e,0)}if(e.blitFramebuffer(0,0,K,fe,0,0,K,fe,ce,e.NEAREST),l===!0){if(st.length=0,st.push(e.COLOR_ATTACHMENT0+Re),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)st.push(Se);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,st)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let Re=0;Re<v.length;Re++){n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.RENDERBUFFER,Ee.__webglColorRenderbuffer[Re]);let $e=i.get(v[Re]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Ee.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Re,e.TEXTURE_2D,$e,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function L(R){return Math.min(s.maxSamples,R.samples)}function ge(R){let v=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function be(R){let v=a.render.frame;if(h.get(R)!==v)h.set(R,v),R.update()}function Ce(R,v){let{colorSpace:K,format:fe,type:ce}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return v;if(K!==Pn&&K!==ps)if(yt.getTransfer(K)===zt){if(fe!==vi||ce!==Xn)nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else lt("WebGLTextures: Unsupported texture color space:",K);return v}function rt(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=de,this.resetTextureUnits=ae,this.getTextureUnits=Ne,this.setTextureUnits=Oe,this.setTexture2D=Be,this.setTexture2DArray=We,this.setTexture3D=Xe,this.setTextureCube=Pe,this.rebindTextures=Wt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=$t,this.updateMultisampleRenderTarget=te,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=ge,this.dispose=z}function gb(e,t){function n(i,s=ps){let r,a=yt.getTransfer(s);if(i===Xn)return e.UNSIGNED_BYTE;if(i===dl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===fl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Pu)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Iu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ru)return e.BYTE;if(i===Cu)return e.SHORT;if(i===Ur)return e.UNSIGNED_SHORT;if(i===ul)return e.INT;if(i===zi)return e.UNSIGNED_INT;if(i===Un)return e.FLOAT;if(i===tn)return e.HALF_FLOAT;if(i===Lu)return e.ALPHA;if(i===Du)return e.RGB;if(i===vi)return e.RGBA;if(i===ds)return e.DEPTH_COMPONENT;if(i===yi)return e.DEPTH_STENCIL;if(i===Nu)return e.RED;if(i===pl)return e.RED_INTEGER;if(i===fs)return e.RG;if(i===ml)return e.RG_INTEGER;if(i===gl)return e.RGBA_INTEGER;if(i===Ya||i===Ja||i===Za||i===$a)if(a===zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xl||i===bl||i===_l||i===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yl||i===Ml||i===Sl||i===wl||i===Tl||i===Qa||i===El)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yl||i===Ml)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wl)return r.COMPRESSED_R11_EAC;if(i===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Qa)return r.COMPRESSED_RG11_EAC;if(i===El)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Al||i===Rl||i===Cl||i===Pl||i===Il||i===Ll||i===Dl||i===Nl||i===Fl||i===Ul||i===Ol||i===kl||i===Bl||i===zl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Al)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Il)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ll)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ul)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ol)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zl)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gl||i===Hl||i===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Gl)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===ql||i===eo||i===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===us)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class kd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ho(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:xb,fragmentShader:bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new On(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Bd extends Mi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,_=null,x=typeof XRWebGLBinding<"u",y=new kd,m={},p=t.getContextAttributes(),M=null,E=null,T=[],C=[],A=new Ve,g=null,S=null,F=new rn;F.viewport=new It;let k=new rn;k.viewport=new It;let O=[F,k],J=new yc,X=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let ve=T[de];if(ve===void 0)ve=new Gr,T[de]=ve;return ve.getTargetRaySpace()},this.getControllerGrip=function(de){let ve=T[de];if(ve===void 0)ve=new Gr,T[de]=ve;return ve.getGripSpace()},this.getHand=function(de){let ve=T[de];if(ve===void 0)ve=new Gr,T[de]=ve;return ve.getHandSpace()};function z(de){let ve=C.indexOf(de.inputSource);if(ve===-1)return;let Be=T[ve];if(Be!==void 0)Be.update(de.inputSource,de.frame,l||r),Be.dispatchEvent({type:de.type,data:de.inputSource})}function pe(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",pe),i.removeEventListener("inputsourceschange",Y);for(let de=0;de<T.length;de++){let ve=C[de];if(ve===null)continue;C[de]=null,T[de].disconnect(ve)}X=null,j=null,y.reset();for(let de in m)delete m[de];if(e.setRenderTarget(M),u=null,d=null,h=null,i=null,E=null,Oe.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(A.width,A.height,!1),S!==null){let de=S.camera;de.fov=S.fov,de.zoom=S.zoom,de.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){if(s=de,n.isPresenting===!0)nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){if(a=de,n.isPresenting===!0)nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(de){l=de},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(de){if(i=de,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",pe),i.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(A),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Be={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,Be),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new Yt(u.framebufferWidth,u.framebufferHeight,{format:vi,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Be=null,We=null,Xe=null;if(p.depth)Xe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=p.stencil?yi:ds,We=p.stencil?us:zi;let Pe={colorFormat:t.RGBA8,depthFormat:Xe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Pe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Yt(d.textureWidth,d.textureHeight,{format:vi,type:Xn,depthTexture:new Vi(d.textureWidth,d.textureHeight,We,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Oe.setContext(i),Oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Y(de){for(let ve=0;ve<de.removed.length;ve++){let Be=de.removed[ve],We=C.indexOf(Be);if(We>=0)C[We]=null,T[We].disconnect(Be)}for(let ve=0;ve<de.added.length;ve++){let Be=de.added[ve],We=C.indexOf(Be);if(We===-1){for(let Pe=0;Pe<T.length;Pe++)if(Pe>=C.length){C.push(Be),We=Pe;break}else if(C[Pe]===null){C[Pe]=Be,We=Pe;break}if(We===-1)break}let Xe=T[We];if(Xe)Xe.connect(Be)}}function ue(de,ve){if(ve===null)de.matrixWorld.copy(de.matrix);else de.matrixWorld.multiplyMatrices(ve.matrixWorld,de.matrix);de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(i===null)return;let{near:ve,far:Be}=de;if(y.texture!==null){if(y.depthNear>0)ve=y.depthNear;if(y.depthFar>0)Be=y.depthFar}if(J.near=k.near=F.near=ve,J.far=k.far=F.far=Be,X!==J.near||j!==J.far)i.updateRenderState({depthNear:J.near,depthFar:J.far}),X=J.near,j=J.far;J.layers.mask=de.layers.mask|6,F.layers.mask=J.layers.mask&-5,k.layers.mask=J.layers.mask&-3;let We=de.parent,Xe=J.cameras;ue(J,We);for(let Pe=0;Pe<Xe.length;Pe++)ue(Xe[Pe],We);if(J.projectionMatrix.copy(F.projectionMatrix),J.projectionMatrixInverse.copy(F.projectionMatrixInverse),S===null&&de.isPerspectiveCamera)S={camera:de,fov:de.fov,zoom:de.zoom};re(de,J,We)};function re(de,ve,Be){if(Be===null)de.matrix.copy(ve.matrixWorld);else de.matrix.copy(Be.matrixWorld),de.matrix.invert(),de.matrix.multiply(ve.matrixWorld);if(de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(ve.projectionMatrix),de.projectionMatrixInverse.copy(ve.projectionMatrixInverse),de.isPerspectiveCamera)de.fov=as*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1}this.getCamera=function(){return J},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(de){if(o=de,d!==null)d.fixedFoveation=de;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=de},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(J)},this.getCameraTexture=function(de){return m[de]};let ae=null;function Ne(de,ve){if(c=ve.getViewerPose(l||r),_=ve,c!==null){let Be=c.views;if(u!==null)e.setRenderTargetFramebuffer(E,u.framebuffer),e.setRenderTarget(E);let We=!1;if(Be.length!==J.cameras.length)J.cameras.length=0,We=!0;for(let He=0;He<Be.length;He++){let Ye=Be[He],Ke=null;if(u!==null)Ke=u.getViewport(Ye);else{let gt=h.getViewSubImage(d,Ye);if(Ke=gt.viewport,He===0)e.setRenderTargetTextures(E,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(E)}let Ze=O[He];if(Ze===void 0)Ze=new rn,Ze.layers.enable(He),Ze.viewport=new It,O[He]=Ze;if(Ze.matrix.fromArray(Ye.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Ye.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),He===0)J.matrix.copy(Ze.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale);if(We===!0)J.cameras.push(Ze)}let Xe=i.enabledFeatures;if(Xe&&Xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let He=h.getDepthInformation(Be[0]);if(He&&He.isValid&&He.texture)y.init(He,i.renderState)}if(Xe&&Xe.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let He=0;He<Be.length;He++){let Ye=Be[He].camera;if(Ye){let Ke=m[Ye];if(!Ke)Ke=new ho,m[Ye]=Ke;let Ze=h.getCameraImage(Ye);Ke.sourceTexture=Ze}}}}for(let Be=0;Be<T.length;Be++){let We=C[Be],Xe=T[Be];if(We!==null&&Xe!==void 0)Xe.update(We,ve,l||r)}if(ae)ae(de,ve);if(ve.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:ve});_=null}let Oe=new Md;Oe.setAnimationLoop(Ne),this.setAnimationLoop=function(de){ae=de},this.dispose=function(){}}}var _b=new pt,zd=new xt;zd.set(-1,0,0,0,1,0,0,0,1);function vb(e,t){function n(m,p){if(m.matrixAutoUpdate===!0)m.updateMatrix();p.value.copy(m.matrix)}function i(m,p){if(p.color.getRGB(m.fogColor.value,uc(e)),p.isFog)m.fogNear.value=p.near,m.fogFar.value=p.far;else if(p.isFogExp2)m.fogDensity.value=p.density}function s(m,p,M,E,T){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(m,p);else if(p.isMeshLambertMaterial){if(r(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(m,p),d(m,p);else if(p.isMeshPhongMaterial){if(r(m,p),h(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(m,p),u(m,p),p.isMeshPhysicalMaterial)_(m,p,T)}else if(p.isMeshMatcapMaterial)r(m,p),x(m,p);else if(p.isMeshDepthMaterial)r(m,p);else if(p.isMeshDistanceMaterial)r(m,p),y(m,p);else if(p.isMeshNormalMaterial)r(m,p);else if(p.isLineBasicMaterial){if(a(m,p),p.isLineDashedMaterial)o(m,p)}else if(p.isPointsMaterial)l(m,p,M,E);else if(p.isSpriteMaterial)c(m,p);else if(p.isShadowMaterial)m.color.value.copy(p.color),m.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(m,p){if(m.opacity.value=p.opacity,p.color)m.diffuse.value.copy(p.color);if(p.emissive)m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.bumpMap){if(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===xn)m.bumpScale.value*=-1}if(p.normalMap){if(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===xn)m.normalScale.value.negate()}if(p.displacementMap)m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias;if(p.emissiveMap)m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform);if(p.specularMap)m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest;let M=t.get(p),{envMap:E,envMapRotation:T}=M;if(E){if(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(T)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(zd);m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio}if(p.lightMap)m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform);if(p.aoMap)m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform)}function a(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map)m.map.value=p.map,n(p.map,m.mapTransform)}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,E){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=E*0.5,p.map)m.map.value=p.map,n(p.map,m.uvTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function c(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,0.0001)}function d(m,p){if(p.gradientMap)m.gradientMap.value=p.gradientMap}function u(m,p){if(m.metalness.value=p.metalness,p.metalnessMap)m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=p.roughness,p.roughnessMap)m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform);if(p.envMap)m.envMapIntensity.value=p.envMapIntensity}function _(m,p,M){if(m.ior.value=p.ior,p.diffuseRoughness>0){if(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(p.sheen>0){if(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform);if(p.sheenRoughnessMap)m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform);if(p.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===xn)m.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)m.dispersion.value=p.dispersion;if(p.retroreflectivity>0)m.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform);if(p.iridescenceThicknessMap)m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(p.transmission>0){if(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap)m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=p.thickness,p.thicknessMap)m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap)m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform);if(p.specularIntensityMap)m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform)}function x(m,p){if(p.matcap)m.matcap.value=p.matcap}function y(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yb(e,t,n,i){let s={},r={};function a(M,E){let T=E.program;i.uniformBlockBinding(M,T,s[M.id])}function o(M,E){let T=s[M.id];if(T===void 0)x(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",m);let C=E.program;i.updateUBOMapping(M,C);let A=t.render.frame;if(r[M.id]!==A)c(M),r[M.id]=A}function l(M){let E=e.createBuffer(),{__size:T,usage:C}=M;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,T,C),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(M){let E=s[M.id],{uniforms:T,__cache:C}=M;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let A=0,g=T.length;A<g;A++){let S=T[A];if(Array.isArray(S))for(let F=0,k=S.length;F<k;F++)h(S[F],A,F,C);else h(S,A,0,C)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(M,E,T,C){if(u(M,E,T,C)===!0){let{__offset:A,value:g}=M;if(Array.isArray(g)){let S=0;for(let F=0;F<g.length;F++){let k=g[F],O=y(k,!0);d(k,M.__data,S),S+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,M.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,A,M.__data)}}function d(M,E,T){if(typeof M==="number"||typeof M==="boolean")E[T]=M;else if(M.isMatrix3)E[T]=M.elements[0],E[T+1]=M.elements[1],E[T+2]=M.elements[2],E[T+3]=0,E[T+4]=M.elements[3],E[T+5]=M.elements[4],E[T+6]=M.elements[5],E[T+7]=0,E[T+8]=M.elements[6],E[T+9]=M.elements[7],E[T+10]=M.elements[8],E[T+11]=0;else if(ArrayBuffer.isView(M))E.set(M.subarray(0,E.length-T),T);else M.toArray(E,T)}function u(M,E,T,C){let A=M.value,g=E+"_"+T;if(Array.isArray(A)){if(C[g]===void 0)C[g]=[];let S=C[g],F=!1;for(let k=0;k<A.length;k++)if(_(A[k],S,k)===!0)F=!0;return F}return _(A,C,g)}function _(M,E,T){if(E[T]===void 0){if(typeof M==="number"||typeof M==="boolean")E[T]=M;else if(ArrayBuffer.isView(M))E[T]=M.slice();else E[T]=M.clone();return!0}else{let C=E[T];if(typeof M==="number"||typeof M==="boolean"){if(C!==M)return E[T]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(C.equals(M)===!1)return C.copy(M),!0}return!1}function x(M){let E=M.uniforms,T=0,C=16;for(let g=0,S=E.length;g<S;g++){let F=Array.isArray(E[g])?E[g]:[E[g]];for(let k=0,O=F.length;k<O;k++){let J=F[k],X=Array.isArray(J.value)?J.value:[J.value],j=Array.isArray(E[g])||Array.isArray(J.value),z=T;for(let Y=0,ue=X.length;Y<ue;Y++){let re=X[Y],ae=y(re,j),Ne=T%C,Oe=Ne%ae.boundary,de=Ne+Oe;if(T+=Oe,de!==0&&C-de<ae.storage)T+=C-de;if(Y===0)z=T;T+=ae.storage}let pe=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new pe((T-z)/Float32Array.BYTES_PER_ELEMENT),J.__offset=z}}let A=T%C;if(A>0)T+=C-A;return M.__size=T,M.__cache={},this}function y(M,E){let T={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")T.boundary=4,T.storage=4;else if(M.isVector2)T.boundary=8,T.storage=8;else if(M.isVector3||M.isColor)T.boundary=16,T.storage=12;else if(M.isVector4)T.boundary=16,T.storage=16;else if(M.isMatrix3)T.boundary=16,T.storage=48;else if(M.isMatrix4)T.boundary=16,T.storage=64;else if(M.isTexture)nt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))T.boundary=16,T.storage=M.byteLength;else nt("WebGLRenderer: Unsupported uniform value type.",M);if(E===!0)T.boundary=16,T.storage=Math.ceil(T.storage/16)*16;return T}function m(M){let E=M.target;E.removeEventListener("dispose",m),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let M in s)e.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:p}}var Mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ai=null;function Sb(){if(ai===null)ai=new Xr(Mb,16,16,fs,tn),ai.name="DFG_LUT",ai.minFilter=on,ai.magFilter=on,ai.wrapS=Ys,ai.wrapT=Ys,ai.generateMipmaps=!1,ai.needsUpdate=!0;return ai}class Pc{constructor(e={}){let{canvas:t=Gu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Xn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;let x=u,y=new Set([gl,ml,pl]),m=new Set([Xn,zi,Ur,us,dl,fl]),p=new Uint32Array(4),M=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,C=null,A=[],g=[],S=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,k=!1,O=null,J=null,X=null,j=null;this._outputColorSpace=Kn;let z=0,pe=0,Y=null,ue=-1,re=null,ae=new It,Ne=new It,Oe=null,de=new Ie(0),ve=0,{width:Be,height:We}=t,Xe=1,Pe=null,dt=null,He=new It(0,0,Be,We),Ye=new It(0,0,Be,We),Ke=!1,Ze=new os,gt=new ao,bt=!1,Ct=!1,Lt=new pt,ft=new G,wt=new It,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Wt(){return Y===null?Xe:1}let B=n;function $t(f,I){return t.getContext(f,I)}let st,te,L,ge,be,Ce,rt,R,v,K,fe,ce,Se,Ee,Z,he,Re,$e,N,ie,xe,Ae,Le;try{let f={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${jh}`);if(t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),B===null){if(B=$t("webgl2",f),B===null)if($t("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(f){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),lt("WebGLRenderer: "+f.message),f}function De(){if(st=new N0(B),st.init(),xe=new gb(B,st),te=new S0(B,st,e,xe),L=new pb(B,st),te.reversedDepthBuffer&&d)L.buffers.depth.setReversed(!0);J=B.createFramebuffer(),X=B.createFramebuffer(),j=B.createFramebuffer(),ge=new O0(B),be=new eb,Ce=new mb(B,st,L,be,te,xe,ge),rt=new D0(F),R=new Up(B),Ae=new y0(B,R),v=new F0(B,R,ge,Ae),K=new B0(B,v,R,Ae,ge),$e=new k0(B,te,Ce),Z=new w0(be),fe=new Qx(F,rt,st,te,Ae,Z),ce=new vb(F,be),Se=new nb,Ee=new lb(st),Re=new v0(F,rt,L,K,_,o),he=new fb(F,K,te),Le=new yb(B,ge,te,L),N=new M0(B,st,ge),ie=new U0(B,st,ge),ge.programs=fe.programs,F.capabilities=te,F.extensions=st,F.properties=be,F.renderLists=Se,F.shadowMap=he,F.state=L,F.info=ge}if(x!==Xn)S=new G0(x,t.width,t.height,a,i,s);let ze=new Bd(F,B);this.xr=ze,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let f=st.get("WEBGL_lose_context");if(f)f.loseContext()},this.forceContextRestore=function(){let f=st.get("WEBGL_lose_context");if(f)f.restoreContext()},this.getPixelRatio=function(){return Xe},this.setPixelRatio=function(f){if(f===void 0||f===Xe)return;Xe=f,this.setSize(Be,We,!1)},this.getSize=function(f){return f.set(Be,We)},this.setSize=function(f,I,V=!0){if(ze.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Be=f,We=I,t.width=Math.floor(f*Xe),t.height=Math.floor(I*Xe),V===!0)t.style.width=f+"px",t.style.height=I+"px";if(S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,f,I)},this.getDrawingBufferSize=function(f){return f.set(Be*Xe,We*Xe).floor()},this.setDrawingBufferSize=function(f,I,V){if(Be=f,We=I,Xe=V,t.width=Math.floor(f*V),t.height=Math.floor(I*V),S!==null)S.setSize(t.width,t.height);this.setViewport(0,0,f,I)},this.setEffects=function(f){if(x===Xn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(f){for(let I=0;I<f.length;I++)if(f[I].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(f||[])},this.getCurrentViewport=function(f){return f.copy(ae)},this.getViewport=function(f){return f.copy(He)},this.setViewport=function(f,I,V,b){if(f.isVector4)He.set(f.x,f.y,f.z,f.w);else He.set(f,I,V,b);L.viewport(ae.copy(He).multiplyScalar(Wt()).round())},this.getScissor=function(f){return f.copy(Ye)},this.setScissor=function(f,I,V,b){if(f.isVector4)Ye.set(f.x,f.y,f.z,f.w);else Ye.set(f,I,V,b);L.scissor(Ne.copy(Ye).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(f){L.setScissorTest(Ke=f)},this.setOpaqueSort=function(f){Pe=f},this.setTransparentSort=function(f){dt=f},this.getClearColor=function(f){return f.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor(...arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha(...arguments)},this.clear=function(f=!0,I=!0,V=!0){let b=0;if(f){let w=!1;if(Y!==null){let P=Y.texture.format;w=y.has(P)}if(w){let P=Y.texture.type,U=m.has(P),q=Re.getClearColor(),oe=Re.getClearAlpha(),{r:D,g:ne,b:H}=q;if(U)p[0]=D,p[1]=ne,p[2]=H,p[3]=oe,B.clearBufferuiv(B.COLOR,0,p);else M[0]=D,M[1]=ne,M[2]=H,M[3]=oe,B.clearBufferiv(B.COLOR,0,M)}else b|=B.COLOR_BUFFER_BIT}if(I)b|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(V)b|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(b!==0)B.clear(b)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(f){f.setRenderer(this),O=f},this.dispose=function(){if(t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),S!==null)S.dispose();Re.dispose(),Se.dispose(),Ee.dispose(),Ce.dispose(),be.dispose(),rt.dispose(),K.dispose(),v.dispose(),Ae.dispose(),Le.dispose(),fe.dispose(),ze.dispose(),ze.removeEventListener("sessionstart",ct),ze.removeEventListener("sessionend",it),Ut.stop()};function _e(f){f.preventDefault(),Er("WebGLRenderer: Context Lost."),k=!0}function Qe(){Er("WebGLRenderer: Context Restored."),k=!1;let f=ge.autoReset,I=he.enabled,V=he.autoUpdate,b=he.needsUpdate,w=he.type;De(),ge.autoReset=f,he.enabled=I,he.autoUpdate=V,he.needsUpdate=b,he.type=w}function Fe(f){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",f.statusMessage)}function W(f){let I=f.target;I.removeEventListener("dispose",W),Te(I)}function Te(f){se(f),be.remove(f)}function se(f){let I=be.get(f).programs;if(I!==void 0){if(I.forEach(function(V){fe.releaseProgram(V)}),f.isShaderMaterial||f.isNodeMaterial)fe.releaseShaderCache(f)}}this.renderBufferDirect=function(f,I,V,b,w,P){if(I===null)I=Pt;let U=w.isMesh&&w.matrixWorld.determinantAffine()<0,q=ot(f,I,V,b,w);L.setMaterial(b,U);let oe=V.index,D=1;if(b.wireframe===!0){if(oe=v.getWireframeAttribute(V),oe===void 0)return;D=2}let ne=V.drawRange,H=V.attributes.position,ee=ne.start*D,me=(ne.start+ne.count)*D;if(P!==null)ee=Math.max(ee,P.start*D),me=Math.min(me,(P.start+P.count)*D);if(oe!==null)ee=Math.max(ee,0),me=Math.min(me,oe.count);else if(H!==void 0&&H!==null)ee=Math.max(ee,0),me=Math.min(me,H.count);let ye=me-ee;if(ye<0||ye===1/0)return;Ae.setup(w,b,q,V,oe);let Ue,qe=N;if(oe!==null)Ue=R.get(oe),qe=ie,qe.setIndex(Ue);if(w.isMesh)if(b.wireframe===!0)L.setLineWidth(b.wireframeLinewidth*Wt()),qe.setMode(B.LINES);else qe.setMode(B.TRIANGLES);else if(w.isLine){let _t=b.linewidth;if(_t===void 0)_t=1;if(L.setLineWidth(_t*Wt()),w.isLineSegments)qe.setMode(B.LINES);else if(w.isLineLoop)qe.setMode(B.LINE_LOOP);else qe.setMode(B.LINE_STRIP)}else if(w.isPoints)qe.setMode(B.POINTS);else if(w.isSprite)qe.setMode(B.TRIANGLES);if(w.isBatchedMesh)if(!st.get("WEBGL_multi_draw")){let{_multiDrawStarts:_t,_multiDrawCounts:ke,_multiDrawCount:Bt}=w,mt=oe?R.get(oe).bytesPerElement:1,fn=be.get(b).currentProgram.getUniforms();for(let Kt=0;Kt<Bt;Kt++)fn.setValue(B,"_gl_DrawID",Kt),qe.render(_t[Kt]/mt,ke[Kt])}else qe.renderMultiDraw(w._multiDrawStarts,w._multiDrawCounts,w._multiDrawCount);else if(w.isInstancedMesh)qe.renderInstances(ee,ye,w.count);else if(V.isInstancedBufferGeometry){let _t=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ke=Math.min(V.instanceCount,_t);qe.renderInstances(ee,ye,ke)}else qe.render(ee,ye)};function at(f,I,V,b){if(O!==null&&f.isNodeMaterial)O.setObject(b,f);if(bt===!0)Z.setState(f,V,!1);if(f.transparent===!0&&f.side===bn&&f.forceSinglePass===!1)f.side=xn,f.needsUpdate=!0,le(f,I,b),f.side=Oi,f.needsUpdate=!0,le(f,I,b),f.side=bn;else le(f,I,b)}this.compile=function(f,I,V=null){if(V===null)V=f;if(O!==null)O.renderStart(f,I,V);if(C=Ee.get(V),C.init(I),g.push(C),V.traverseVisible(function(w){if(w.isLight&&w.layers.test(I.layers)){if(C.pushLight(w),w.castShadow)C.pushShadow(w)}}),f!==V)f.traverseVisible(function(w){if(w.isLight&&w.layers.test(I.layers)){if(C.pushLight(w),w.castShadow)C.pushShadow(w)}});if(C.setupLights(),O!==null)O.updateLights(C.state.lightsArray);if(Ct=this.localClippingEnabled,bt=Z.init(this.clippingPlanes,Ct),bt===!0)Z.setGlobalState(this.clippingPlanes,I);if(O!==null)he.render(C.state.shadowsArray,V,I);let b=new Set;if(f.traverse(function(w){if(!(w.isMesh||w.isPoints||w.isLine||w.isSprite))return;let P=w.material;if(P)if(Array.isArray(P))for(let U=0;U<P.length;U++){let q=P[U];at(q,V,I,w),b.add(q)}else at(P,V,I,w),b.add(P)}),C=g.pop(),O!==null)O.renderEnd();return b},this.compileAsync=function(f,I,V=null){let b=this.compile(f,I,V);return new Promise((w)=>{function P(){if(b.forEach(function(U){let oe=be.get(U).currentProgram;if(oe===void 0||oe.isReady())b.delete(U)}),b.size===0){w(f);return}setTimeout(P,10)}if(st.get("KHR_parallel_shader_compile")!==null)P();else setTimeout(P,10)})};let Dt=null;function An(f){if(Dt)Dt(f)}function ct(){Ut.stop()}function it(){Ut.start()}let Ut=new Md;if(Ut.setAnimationLoop(An),typeof self<"u")Ut.setContext(self);this.setAnimationLoop=function(f){Dt=f,ze.setAnimationLoop(f),f===null?Ut.stop():Ut.start()},ze.addEventListener("sessionstart",ct),ze.addEventListener("sessionend",it),this.render=function(f,I){if(I!==void 0&&I.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;if(O!==null)O.renderStart(f,I);let V=ze.enabled===!0&&ze.isPresenting===!0,b=S!==null&&(Y===null||V)&&S.begin(F,Y);if(f.matrixWorldAutoUpdate===!0)f.updateMatrixWorld();if(I.parent===null&&I.matrixWorldAutoUpdate===!0)I.updateMatrixWorld();if(ze.enabled===!0&&ze.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(ze.cameraAutoUpdate===!0)ze.updateCamera(I);I=ze.getCamera()}if(f.isScene===!0)f.onBeforeRender(F,f,I,Y);if(C=Ee.get(f,g.length),C.init(I),C.state.textureUnits=Ce.getTextureUnits(),g.push(C),Lt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera)gt.setFromArrayCamera(I);else Ze.setFromProjectionMatrix(Lt,tc,I.reversedDepth);if(Ct=this.localClippingEnabled,bt=Z.init(this.clippingPlanes,Ct),T=Se.get(f,A.length),T.init(),A.push(T),this.info.render.frame++,ze.enabled===!0&&ze.isPresenting===!0){let U=F.xr.getDepthSensingMesh();if(U!==null)Qt(U,I,-1/0,F.sortObjects)}if(Qt(f,I,0,F.sortObjects),T.finish(),O!==null)O.updateLights(C.state.lightsArray);if(F.sortObjects===!0)T.sort(Pe,dt);if(vt=ze.enabled===!1||ze.isPresenting===!1||ze.hasDepthSensing()===!1,vt)Re.addToRenderList(T,f);if(this.info.autoReset===!0)this.info.reset();if(bt===!0)Z.beginShadows();let w=C.state.shadowsArray;if(he.render(w,f,I),bt===!0)Z.endShadows();if((b&&S.hasRenderPass())===!1){let U=T.opaque,q=T.transmissive;if(C.setupLights(),I.isArrayCamera){let oe=I.cameras;if(q.length>0)for(let D=0,ne=oe.length;D<ne;D++){let H=oe[D];un(U,q,f,H)}if(vt)Re.render(f);for(let D=0,ne=oe.length;D<ne;D++){let H=oe[D];nn(T,f,H,H.viewport)}}else{if(q.length>0)un(U,q,f,I);if(vt)Re.render(f);nn(T,f,I)}}if(Y!==null&&pe===0)Ce.updateMultisampleRenderTarget(Y),Ce.updateRenderTargetMipmap(Y);if(b)S.end(F);if(f.isScene===!0)f.onAfterRender(F,f,I);if(Ae.resetDefaultState(),ue=-1,re=null,g.pop(),g.length>0){if(C=g[g.length-1],Ce.setTextureUnits(C.state.textureUnits),bt===!0)Z.setGlobalState(F.clippingPlanes,C.state.camera)}else C=null;if(A.pop(),A.length>0)T=A[A.length-1];else T=null;if(O!==null)O.renderEnd()};function Qt(f,I,V,b){if(f.visible===!1)return;if(f.layers.test(I.layers)){if(f.isGroup)V=f.renderOrder;else if(f.isLOD){if(f.autoUpdate===!0)f.update(I)}else if(f.isLight){if(C.pushLight(f),f.castShadow)C.pushShadow(f)}else if(f.isSprite){let U=I.isArrayCamera?gt:Ze;if(!f.frustumCulled||f.intersectsFrustum(U)){if(b)wt.setFromMatrixPosition(f.matrixWorld).applyMatrix4(Lt);let q=K.update(f),oe=f.material;if(oe.visible)T.push(f,q,oe,V,wt.z,null,I)}}else if(f.isMesh||f.isLine||f.isPoints){let U=I.isArrayCamera?gt:Ze;if(!f.frustumCulled||f.intersectsFrustum(U)){let q=K.update(f),oe=f.material;if(b){if(f.boundingSphere!==void 0){if(f.boundingSphere===null)f.computeBoundingSphere();wt.copy(f.boundingSphere.center)}else{if(q.boundingSphere===null)q.computeBoundingSphere();wt.copy(q.boundingSphere.center)}wt.applyMatrix4(f.matrixWorld).applyMatrix4(Lt)}if(Array.isArray(oe)){let D=q.groups;for(let ne=0,H=D.length;ne<H;ne++){let ee=D[ne],me=oe[ee.materialIndex];if(me&&me.visible)T.push(f,q,me,V,wt.z,ee,I)}}else if(oe.visible)T.push(f,q,oe,V,wt.z,null,I)}}}let P=f.children;for(let U=0,q=P.length;U<q;U++)Qt(P[U],I,V,b)}function nn(f,I,V,b){let{opaque:w,transmissive:P,transparent:U}=f;if(C.setupLightsView(V),bt===!0)Z.setGlobalState(F.clippingPlanes,V);if(b)L.viewport(ae.copy(b));if(w.length>0)ht(w,I,V);if(P.length>0)ht(P,I,V);if(U.length>0)ht(U,I,V);L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function un(f,I,V,b){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[b.id]===void 0){let ee=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");C.state.transmissionRenderTarget[b.id]=new Yt(1,1,{generateMipmaps:!0,type:ee?tn:Xn,minFilter:si,samples:Math.max(4,te.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}let P=C.state.transmissionRenderTarget[b.id],U=b.viewport||ae;P.setSize(U.z*F.transmissionResolutionScale,U.w*F.transmissionResolutionScale);let q=F.getRenderTarget(),oe=F.getActiveCubeFace(),D=F.getActiveMipmapLevel();if(F.setRenderTarget(P),F.getClearColor(de),ve=F.getClearAlpha(),ve<1)F.setClearColor(16777215,0.5);if(F.clear(),vt)Re.render(V);let ne=F.toneMapping;F.toneMapping=ii;let H=b.viewport;if(b.viewport!==void 0)b.viewport=void 0;if(C.setupLightsView(b),bt===!0)Z.setGlobalState(F.clippingPlanes,b);if(ht(f,V,b),Ce.updateMultisampleRenderTarget(P),Ce.updateRenderTargetMipmap(P),st.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let me=0,ye=I.length;me<ye;me++){let Ue=I[me],{object:qe,geometry:_t,material:ke,group:Bt}=Ue;if(ke.side===bn&&qe.layers.test(b.layers)){let mt=ke.side;ke.side=xn,ke.needsUpdate=!0,At(qe,V,b,_t,ke,Bt),ke.side=mt,ke.needsUpdate=!0,ee=!0}}if(ee===!0)Ce.updateMultisampleRenderTarget(P),Ce.updateRenderTargetMipmap(P)}if(F.setRenderTarget(q,oe,D),F.setClearColor(de,ve),H!==void 0)b.viewport=H;F.toneMapping=ne}function ht(f,I,V){let b=I.isScene===!0?I.overrideMaterial:null;for(let w=0,P=f.length;w<P;w++){let U=f[w],{object:q,geometry:oe,group:D}=U,ne=U.material;if(ne.allowOverride===!0&&b!==null)ne=b;if(q.layers.test(V.layers))At(q,I,V,oe,ne,D)}}function At(f,I,V,b,w,P){if(O!==null&&w.isNodeMaterial)O.setObject(f,w);if(f.onBeforeRender(F,I,V,b,w,P),f.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,f.matrixWorld),f.normalMatrix.getNormalMatrix(f.modelViewMatrix),w.onBeforeRender(F,I,V,b,f,P),w.transparent===!0&&w.side===bn&&w.forceSinglePass===!1)w.side=xn,w.needsUpdate=!0,F.renderBufferDirect(V,I,b,w,f,P),w.side=Oi,w.needsUpdate=!0,F.renderBufferDirect(V,I,b,w,f,P),w.side=bn;else F.renderBufferDirect(V,I,b,w,f,P);f.onAfterRender(F,I,V,b,w,P)}function Q(f){let I=0;for(let V of f)if(V.texture!==null)I++;return I}function le(f,I,V){if(I.isScene!==!0)I=Pt;let b=be.get(f),w=C.state.lights,P=C.state.shadowsArray,U=w.state.version,q=fe.getParameters(f,w.state,P,I,V,C.state.lightProbeGridArray),oe=fe.getProgramCacheKey(q),D=b.programs;b.environment=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?I.environment:null,b.fog=I.fog;let ne=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap;if(b.envMap=rt.get(f.envMap||b.environment,ne),b.envMapRotation=b.environment!==null&&f.envMap===null?I.environmentRotation:f.envMapRotation,D===void 0)f.addEventListener("dispose",W),D=new Map,b.programs=D,b.programVariants=new Map;let H=D.get(oe);if(H!==void 0){if(b.currentProgram===H&&b.lightsStateVersion===U)return kt(f,q),H}else{if(q.uniforms=fe.getUniforms(f),O!==null&&f.isNodeMaterial)O.build(f,V,q);f.onBeforeCompile(q,F),H=fe.acquireProgram(q,oe),D.set(oe,H),b.uniforms=q.uniforms}let ee=b.uniforms;if(!f.isShaderMaterial&&!f.isRawShaderMaterial||f.clipping===!0)ee.clippingPlanes=Z.uniform;if(kt(f,q),b.needsLights=Me(f),b.lightsStateVersion=U,b.needsLights)ee.ambientLightColor.value=w.state.ambient,ee.sunLights.value=w.state.sun,ee.sunLightShadows.value=w.state.sunShadow,ee.directionalLights.value=w.state.directional,ee.directionalLightShadows.value=w.state.directionalShadow,ee.spotLights.value=w.state.spot,ee.spotLightShadows.value=w.state.spotShadow,ee.rectAreaLights.value=w.state.rectArea,ee.ltc_1.value=w.state.rectAreaLTC1,ee.ltc_2.value=w.state.rectAreaLTC2,ee.pointLights.value=w.state.point,ee.pointLightShadows.value=w.state.pointShadow,ee.hemisphereLights.value=w.state.hemi,ee.sunShadowMatrix.value=w.state.sunShadowMatrix,ee.sunShadowCascade.value=w.state.sunShadowCascade,ee.directionalShadowMatrix.value=w.state.directionalShadowMatrix,ee.spotLightMatrix.value=w.state.spotLightMatrix,ee.spotLightMap.value=w.state.spotLightMap,ee.pointShadowMatrix.value=w.state.pointShadowMatrix;return b.numLightProbeGrids=Q(C.state.lightProbeGridArray),b.currentProgram=H,b.uniformsList=null,H}function we(f,I,V,b,w){let P=be.get(f),U=P.currentProgram.id+","+b+","+w,q=P.programVariants.get(U);if(q===void 0)q=le(f,I,V),P.programVariants.set(U,q);else P.currentProgram=q,P.uniformsList=null,P.outputColorSpace=b,P.toneMapping=w;return q}function tt(f){if(f.uniformsList===null){let I=f.currentProgram.getUniforms();f.uniformsList=ra.seqWithValue(I.seq,f.uniforms)}return f.uniformsList}function kt(f,I){let V=be.get(f);V.outputColorSpace=I.outputColorSpace,V.batching=I.batching,V.batchingColor=I.batchingColor,V.instancing=I.instancing,V.instancingColor=I.instancingColor,V.instancingMorph=I.instancingMorph,V.skinning=I.skinning,V.morphTargets=I.morphTargets,V.morphNormals=I.morphNormals,V.morphColors=I.morphColors,V.morphTargetsCount=I.morphTargetsCount,V.numClippingPlanes=I.numClippingPlanes,V.numIntersection=I.numClipIntersection,V.vertexAlphas=I.vertexAlphas,V.vertexTangents=I.vertexTangents,V.toneMapping=I.toneMapping}function ot(f,I,V,b,w){if(I.isScene!==!0)I=Pt;Ce.resetTextureUnits();let P=I.fog,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,q=Y===null?F.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:yt.workingColorSpace,oe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,D=rt.get(b.envMap||U,oe),ne=b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,H=!!V.attributes.tangent&&(!!b.normalMap||b.anisotropy>0),ee=!!V.morphAttributes.position,me=!!V.morphAttributes.normal,ye=!!V.morphAttributes.color,Ue=ii;if(b.toneMapped){if(Y===null||Y.isXRRenderTarget===!0)Ue=F.toneMapping}let qe=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_t=qe!==void 0?qe.length:0,ke=be.get(b),Bt=C.state.lights;if(bt===!0){if(Ct===!0||f!==re){let Vt=f===re&&b.id===ue;Z.setState(b,f,Vt)}}let mt=!1,fn=!1;if(b.version===ke.__version){if(ke.needsLights&&ke.lightsStateVersion!==Bt.state.version)mt=!0;else if(w.isBatchedMesh&&ke.batching===!1)mt=!0;else if(!w.isBatchedMesh&&ke.batching===!0)mt=!0;else if(w.isBatchedMesh&&ke.batchingColor===!0&&w._colorsTexture===null)mt=!0;else if(w.isBatchedMesh&&ke.batchingColor===!1&&w._colorsTexture!==null)mt=!0;else if(w.isInstancedMesh&&ke.instancing===!1)mt=!0;else if(!w.isInstancedMesh&&ke.instancing===!0)mt=!0;else if(w.isSkinnedMesh&&ke.skinning===!1)mt=!0;else if(!w.isSkinnedMesh&&ke.skinning===!0)mt=!0;else if(w.isInstancedMesh&&ke.instancingColor===!0&&w.instanceColor===null)mt=!0;else if(w.isInstancedMesh&&ke.instancingColor===!1&&w.instanceColor!==null)mt=!0;else if(w.isInstancedMesh&&ke.instancingMorph===!0&&w.morphTexture===null)mt=!0;else if(w.isInstancedMesh&&ke.instancingMorph===!1&&w.morphTexture!==null)mt=!0;else if(ke.envMap!==D)mt=!0;else if(b.fog===!0&&ke.fog!==P)mt=!0;else if(ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==Z.numPlanes||ke.numIntersection!==Z.numIntersection))mt=!0;else if(ke.vertexAlphas!==ne)mt=!0;else if(ke.vertexTangents!==H)mt=!0;else if(ke.morphTargets!==ee)mt=!0;else if(ke.morphNormals!==me)mt=!0;else if(ke.morphColors!==ye)mt=!0;else if(ke.morphTargetsCount!==_t)mt=!0;else if(ke.numLightProbeGrids!==Q(C.state.lightProbeGridArray))mt=!0;else if(ke.outputColorSpace!==q||ke.toneMapping!==Ue)fn=!0}else mt=!0,ke.__version=b.version;let Kt=ke.currentProgram;if(mt===!0||fn===!0){if(Kt=fn===!0?we(b,I,w,q,Ue):le(b,I,w),O&&b.isNodeMaterial)O.onUpdateProgram(b,Kt,ke)}let pn=!1,zn=!1,Yn=!1,Rt=Kt.getUniforms(),hn=ke.uniforms;if(L.useProgram(Kt.program))pn=!0,zn=!0,Yn=!0;if(b.id!==ue)ue=b.id,zn=!0;if(pn||re!==f){if(L.buffers.depth.getReversed()&&f.reversedDepth!==!0)f._reversedDepth=!0,f.updateProjectionMatrix();Rt.setValue(B,"projectionMatrix",f.projectionMatrix),Rt.setValue(B,"viewMatrix",f.matrixWorldInverse);let sn=Rt.map.cameraPosition;if(sn!==void 0)sn.setValue(B,ft.setFromMatrixPosition(f.matrixWorld));if(te.logarithmicDepthBuffer)Rt.setValue(B,"logDepthBufFC",2/(Math.log(f.far+1)/Math.LN2));if(b.isMeshPhongMaterial||b.isMeshToonMaterial||b.isMeshLambertMaterial||b.isMeshBasicMaterial||b.isMeshStandardMaterial||b.isShaderMaterial)Rt.setValue(B,"isOrthographic",f.isOrthographicCamera===!0);if(re!==f)re=f,zn=!0,Yn=!0}if(ke.needsLights){if(Bt.state.sunShadowMap.length>0)Rt.setValue(B,"sunShadowMap",Bt.state.sunShadowMap,Ce);if(Bt.state.directionalShadowMap.length>0)Rt.setValue(B,"directionalShadowMap",Bt.state.directionalShadowMap,Ce);if(Bt.state.spotShadowMap.length>0)Rt.setValue(B,"spotShadowMap",Bt.state.spotShadowMap,Ce);if(Bt.state.pointShadowMap.length>0)Rt.setValue(B,"pointShadowMap",Bt.state.pointShadowMap,Ce)}if(w.isSkinnedMesh){Rt.setOptional(B,w,"bindMatrix"),Rt.setOptional(B,w,"bindMatrixInverse");let Vt=w.skeleton;if(Vt){if(Vt.boneTexture===null)Vt.computeBoneTexture();Rt.setValue(B,"boneTexture",Vt.boneTexture,Ce)}}if(w.isBatchedMesh){if(Rt.setOptional(B,w,"batchingTexture"),Rt.setValue(B,"batchingTexture",w._matricesTexture,Ce),Rt.setOptional(B,w,"batchingIdTexture"),Rt.setValue(B,"batchingIdTexture",w._indirectTexture,Ce),Rt.setOptional(B,w,"batchingColorTexture"),w._colorsTexture!==null)Rt.setValue(B,"batchingColorTexture",w._colorsTexture,Ce)}let Gn=V.morphAttributes;if(Gn.position!==void 0||Gn.normal!==void 0||Gn.color!==void 0)$e.update(w,V,Kt);if(zn||ke.receiveShadow!==w.receiveShadow)ke.receiveShadow=w.receiveShadow,Rt.setValue(B,"receiveShadow",w.receiveShadow);if((b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial)&&b.envMap===null&&I.environment!==null)hn.envMapIntensity.value=I.environmentIntensity;if(hn.dfgLUT!==void 0)hn.dfgLUT.value=Sb();if(zn){if(Rt.setValue(B,"toneMappingExposure",F.toneMappingExposure),ke.needsLights)je(hn,Yn);if(P&&b.fog===!0)ce.refreshFogUniforms(hn,P);if(ce.refreshMaterialUniforms(hn,b,Xe,We,C.state.transmissionRenderTarget[f.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Vt=E,sn=0;for(let Jn of C.state.lightProbeGridArray){if(Jn.texture===null)continue;Vt.textures[sn]=Jn.texture,Vt.min[sn]=Jn.boundingBox.min,Vt.max[sn]=Jn.boundingBox.max,Vt.resolution[sn]=Jn.resolution,Vt.intensity[sn]=Jn.intensity,sn++}for(let Jn in Vt)Vt[Jn].length=sn;hn.probesSH.value=Vt.textures,hn.probesMin.value=Vt.min,hn.probesMax.value=Vt.max,hn.probesResolution.value=Vt.resolution,hn.probesIntensity.value=Vt.intensity}ra.upload(B,tt(ke),hn,Ce)}if(b.isShaderMaterial&&b.uniformsNeedUpdate===!0)ra.upload(B,tt(ke),hn,Ce),b.uniformsNeedUpdate=!1;if(b.isSpriteMaterial)Rt.setValue(B,"center",w.center);if(Rt.setValue(B,"modelViewMatrix",w.modelViewMatrix),Rt.setValue(B,"normalMatrix",w.normalMatrix),Rt.setValue(B,"modelMatrix",w.matrixWorld),b.uniformsGroups!==void 0){let Vt=b.uniformsGroups;for(let sn=0,Jn=Vt.length;sn<Jn;sn++){let $c=Vt[sn];Le.update($c,Kt),Le.bind($c,Kt)}}return Kt}function je(f,I){f.ambientLightColor.needsUpdate=I,f.sunLights.needsUpdate=I,f.sunLightShadows.needsUpdate=I,f.directionalLights.needsUpdate=I,f.directionalLightShadows.needsUpdate=I,f.pointLights.needsUpdate=I,f.pointLightShadows.needsUpdate=I,f.spotLights.needsUpdate=I,f.spotLightShadows.needsUpdate=I,f.rectAreaLights.needsUpdate=I,f.hemisphereLights.needsUpdate=I}function Me(f){return f.isMeshLambertMaterial||f.isMeshToonMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isShadowMaterial||f.isShaderMaterial&&f.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(f,I,V){let b=be.get(f);if(b.__autoAllocateDepthBuffer=f.resolveDepthBuffer===!1,b.__autoAllocateDepthBuffer===!1)b.__useRenderToTexture=!1;be.get(f.texture).__webglTexture=I,be.get(f.depthTexture).__webglTexture=b.__autoAllocateDepthBuffer?void 0:V,b.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(f,I){let V=be.get(f);V.__webglFramebuffer=I,V.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(f,I=0,V=0){Y=f,z=I,pe=V;let b=null,w=!1,P=!1;if(f){let q=be.get(f);if(q.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(B.FRAMEBUFFER,q.__webglFramebuffer),ae.copy(f.viewport),Ne.copy(f.scissor),Oe=f.scissorTest,L.viewport(ae),L.scissor(Ne),L.setScissorTest(Oe),ue=-1;return}else if(q.__webglFramebuffer===void 0)Ce.setupRenderTarget(f);else if(q.__hasExternalTextures)Ce.rebindTextures(f,be.get(f.texture).__webglTexture,be.get(f.depthTexture).__webglTexture);else if(f.depthBuffer){let ne=f.depthTexture;if(q.__boundDepthTexture!==ne){if(ne!==null&&be.has(ne)&&(f.width!==ne.image.width||f.height!==ne.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(f)}}let oe=f.texture;if(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)P=!0;let D=be.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget){if(Array.isArray(D[I]))b=D[I][V];else b=D[I];w=!0}else if(f.samples>0&&Ce.useMultisampledRTT(f)===!1)b=be.get(f).__webglMultisampledFramebuffer;else if(Array.isArray(D))b=D[V];else b=D;ae.copy(f.viewport),Ne.copy(f.scissor),Oe=f.scissorTest}else ae.copy(He).multiplyScalar(Xe).round(),Ne.copy(Ye).multiplyScalar(Xe).round(),Oe=Ke;if(V!==0)b=J;if(L.bindFramebuffer(B.FRAMEBUFFER,b))L.drawBuffers(f,b);if(L.viewport(ae),L.scissor(Ne),L.setScissorTest(Oe),w){let q=be.get(f.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+I,q.__webglTexture,V)}else if(P){let q=I;for(let oe=0;oe<f.textures.length;oe++){let D=be.get(f.textures[oe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+oe,D.__webglTexture,V,q)}}else if(f!==null&&V!==0){let q=be.get(f.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,q.__webglTexture,V)}ue=-1};function et(f){let I=be.get(f);if(I.__readFormat!==f.format||I.__readType!==f.type)I.__readFormat=f.format,I.__readType=f.type,I.__formatReadable=te.textureFormatReadable(f.format),I.__typeReadable=te.textureTypeReadable(f.type);return I}if(this.readRenderTargetPixels=function(f,I,V,b,w,P,U,q=0){if(!(f&&f.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let oe=be.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&U!==void 0)oe=oe[U];if(Array.isArray(oe))oe=oe[0];if(oe){let D=L.getBoundFramebuffer(B.READ_FRAMEBUFFER);L.bindFramebuffer(B.READ_FRAMEBUFFER,oe);try{let ne=f.textures[q],{format:H,type:ee}=ne;if(f.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+q);let me=et(ne);if(me.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(I>=0&&I<=f.width-b&&(V>=0&&V<=f.height-w))B.readPixels(I,V,b,w,xe.convert(H),xe.convert(ee),P)}finally{L.bindFramebuffer(B.READ_FRAMEBUFFER,D)}}},this.readRenderTargetPixelsAsync=async function(f,I,V,b,w,P,U,q=0){if(!(f&&f.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let oe=be.get(f).__webglFramebuffer;if(f.isWebGLCubeRenderTarget&&U!==void 0)oe=oe[U];if(Array.isArray(oe))oe=oe[0];if(oe)if(I>=0&&I<=f.width-b&&(V>=0&&V<=f.height-w)){let D=L.getBoundFramebuffer(B.READ_FRAMEBUFFER);L.bindFramebuffer(B.READ_FRAMEBUFFER,oe);let ne=f.textures[q],{format:H,type:ee}=ne;if(f.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+q);let me=et(ne);if(me.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ye=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ye),B.bufferData(B.PIXEL_PACK_BUFFER,P.byteLength,B.STREAM_READ),B.readPixels(I,V,b,w,xe.convert(H),xe.convert(ee),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(B.READ_FRAMEBUFFER,D);let Ue=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Wu(B,Ue,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ye),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,P),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ye),B.deleteSync(Ue),P}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(f,I=null,V=0){let b=Math.pow(2,-V),w=Math.floor(f.image.width*b),P=Math.floor(f.image.height*b),U=I!==null?I.x:0,q=I!==null?I.y:0;Ce.setTexture2D(f,0),L.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,V,0,0,U,q,w,P),L.unbindTexture()},this.copyTextureToTexture=function(f,I,V=null,b=null,w=0,P=0){let U,q,oe,D,ne,H,ee,me,ye,Ue=f.isCompressedTexture?f.mipmaps[P]:f.image;if(V!==null)U=V.max.x-V.min.x,q=V.max.y-V.min.y,oe=V.isBox3?V.max.z-V.min.z:1,D=V.min.x,ne=V.min.y,H=V.isBox3?V.min.z:0;else{let Rt=Math.pow(2,-w);if(U=Math.floor(f.width*Rt),q=Math.floor(f.height*Rt),f.isDataArrayTexture)oe=Ue.depth;else if(f.isData3DTexture)oe=Math.floor(Ue.depth*Rt);else oe=1;D=0,ne=0,H=0}if(b!==null)ee=b.x,me=b.y,ye=b.z;else ee=0,me=0,ye=0;let qe=xe.convert(I.format),_t=xe.convert(I.type),ke;if(I.isData3DTexture)Ce.setTexture3D(I,0),ke=B.TEXTURE_3D;else if(I.isDataArrayTexture||I.isCompressedArrayTexture)Ce.setTexture2DArray(I,0),ke=B.TEXTURE_2D_ARRAY;else Ce.setTexture2D(I,0),ke=B.TEXTURE_2D;L.activeTexture(B.TEXTURE0),L.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,I.flipY),L.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),L.pixelStorei(B.UNPACK_ALIGNMENT,I.unpackAlignment);let Bt=L.getParameter(B.UNPACK_ROW_LENGTH),mt=L.getParameter(B.UNPACK_IMAGE_HEIGHT),fn=L.getParameter(B.UNPACK_SKIP_PIXELS),Kt=L.getParameter(B.UNPACK_SKIP_ROWS),pn=L.getParameter(B.UNPACK_SKIP_IMAGES);L.pixelStorei(B.UNPACK_ROW_LENGTH,Ue.width),L.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ue.height),L.pixelStorei(B.UNPACK_SKIP_PIXELS,D),L.pixelStorei(B.UNPACK_SKIP_ROWS,ne),L.pixelStorei(B.UNPACK_SKIP_IMAGES,H);let zn=f.isDataArrayTexture||f.isData3DTexture,Yn=I.isDataArrayTexture||I.isData3DTexture;if(f.isDepthTexture){let Rt=be.get(f),hn=be.get(I),Gn=be.get(Rt.__renderTarget),Vt=be.get(hn.__renderTarget);L.bindFramebuffer(B.READ_FRAMEBUFFER,Gn.__webglFramebuffer),L.bindFramebuffer(B.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let sn=0;sn<oe;sn++){if(zn)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(f).__webglTexture,w,H+sn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.get(I).__webglTexture,P,ye+sn);B.blitFramebuffer(D,ne,D+U,ne+q,ee,me,ee+U,me+q,B.DEPTH_BUFFER_BIT,B.NEAREST)}L.bindFramebuffer(B.READ_FRAMEBUFFER,null),L.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(w!==0||f.isRenderTargetTexture||be.has(f)){let Rt=be.get(f),hn=be.get(I);L.bindFramebuffer(B.READ_FRAMEBUFFER,X),L.bindFramebuffer(B.DRAW_FRAMEBUFFER,j);for(let Gn=0;Gn<oe;Gn++){if(zn)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Rt.__webglTexture,w,H+Gn);else B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Rt.__webglTexture,w);if(Yn)B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,hn.__webglTexture,P,ye+Gn);else B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,hn.__webglTexture,P);if(w!==0)B.blitFramebuffer(D,ne,D+U,ne+q,ee,me,ee+U,me+q,B.COLOR_BUFFER_BIT,B.NEAREST);else if(Yn)B.copyTexSubImage3D(ke,P,ee,me,ye+Gn,D,ne,U,q);else B.copyTexSubImage2D(ke,P,ee,me,D,ne,U,q)}L.bindFramebuffer(B.READ_FRAMEBUFFER,null),L.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Yn)if(f.isDataTexture||f.isData3DTexture)B.texSubImage3D(ke,P,ee,me,ye,U,q,oe,qe,_t,Ue.data);else if(I.isCompressedArrayTexture)B.compressedTexSubImage3D(ke,P,ee,me,ye,Ue.width,Ue.height,oe,qe,Ue.data);else B.texSubImage3D(ke,P,ee,me,ye,U,q,oe,qe,_t,Ue);else if(f.isDataTexture)B.texSubImage2D(B.TEXTURE_2D,P,ee,me,U,q,qe,_t,Ue.data);else if(f.isCompressedTexture)B.compressedTexSubImage2D(B.TEXTURE_2D,P,ee,me,Ue.width,Ue.height,qe,Ue.data);else B.texSubImage2D(B.TEXTURE_2D,P,ee,me,U,q,qe,_t,Ue);if(L.pixelStorei(B.UNPACK_ROW_LENGTH,Bt),L.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt),L.pixelStorei(B.UNPACK_SKIP_PIXELS,fn),L.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),L.pixelStorei(B.UNPACK_SKIP_IMAGES,pn),P===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0)B.generateMipmap(ke);L.unbindTexture()},this.initRenderTarget=function(f){if(be.get(f).__webglFramebuffer===void 0)Ce.setupRenderTarget(f)},this.initTexture=function(f){if(f.isCubeTexture)Ce.setTextureCube(f,0);else if(f.isData3DTexture)Ce.setTexture3D(f,0);else if(f.isDataArrayTexture||f.isCompressedArrayTexture)Ce.setTexture2DArray(f,0);else Ce.setTexture2D(f,0);L.unbindTexture()},this.resetState=function(){z=0,pe=0,Y=null,L.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return tc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}var wb=new Float64Array(1),fM=new Int32Array(wb.buffer);function Ic(e,t){if(t===jl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===Zs||t===Or){let n=e.getIndex();if(n===null){let r=[],a=e.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);e.setIndex(r),n=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let i=n.count-2,s=[];if(t===Zs)for(let r=1;r<=i;r++)s.push(n.getX(0)),s.push(n.getX(r)),s.push(n.getX(r+1));else for(let r=0;r<i;r++)if(r%2===0)s.push(n.getX(r)),s.push(n.getX(r+1)),s.push(n.getX(r+2));else s.push(n.getX(r+2)),s.push(n.getX(r+1)),s.push(n.getX(r));if(s.length/3!==i)console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");return e.setIndex(s),e.clearGroups(),e}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}function Gd(e){let t=new Map,n=new Map,i=e.clone();return Hd(e,i,function(s,r){t.set(r,s),n.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=t.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return n.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),i}function Hd(e,t,n){n(e,t);for(let i=0;i<e.children.length;i++)Hd(e.children[i],t.children[i],n)}class kc extends Ei{constructor(e){super(e);this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Jd(t)}),this.register(function(t){return new Zd(t)}),this.register(function(t){return new $d(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new Yd(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new Qd(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new Kd(t)}),this.register(function(t){return new Fc(t,Tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fc(t,Tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new uf(t)})}load(e,t,n,i){let s=this,r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){let l=Zi.extractUrlBase(e);r=Zi.resolveURL(l,this.path)}else r=Zi.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){if(i)i(l);else console.error(l);s.manager.itemError(e),s.manager.itemEnd(e)},o=new $r(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){try{s.parse(l,r,function(c){t(c),s.manager.itemEnd(e)},a)}catch(c){a(c)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){if(this.pluginCallbacks.indexOf(e)===-1)this.pluginCallbacks.push(e);return this}unregister(e){if(this.pluginCallbacks.indexOf(e)!==-1)this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1);return this}parse(e,t,n,i){let s,r={},a={},o=new TextDecoder;if(typeof e==="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(o.decode(new Uint8Array(e,0,4))===df){try{r[Tt.KHR_BINARY_GLTF]=new ff(e)}catch(h){if(i)i(h);return}s=JSON.parse(r[Tt.KHR_BINARY_GLTF].content)}else s=JSON.parse(o.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){if(i)i(Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new bf(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let h=this.pluginCallbacks[c](l);if(!h.name)console.error("THREE.GLTFLoader: Invalid plugin found: missing name");a[h.name]=h,r[h.name]=!0}if(s.extensionsUsed)for(let c=0;c<s.extensionsUsed.length;++c){let h=s.extensionsUsed[c],d=s.extensionsRequired||[];switch(h){case Tt.KHR_MATERIALS_UNLIT:r[h]=new jd;break;case Tt.KHR_DRACO_MESH_COMPRESSION:r[h]=new pf(s,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:r[h]=new mf;break;case Tt.KHR_MESH_QUANTIZATION:r[h]=new gf;break;default:if(d.indexOf(h)>=0&&a[h]===void 0)console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(r),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,s){n.parse(e,t,i,s)})}}function Tb(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Jt(e,t,n){let i=e.json.materials[t];if(i.extensions&&i.extensions[n])return i.extensions[n];return null}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Kd{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let s=t[n];if(s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0)e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let s=t.json,o=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,c=new Ie(16777215);if(o.color!==void 0)c.setRGB(o.color[0],o.color[1],o.color[2],Pn);let h=o.range!==void 0?o.range:0;switch(o.type){case"directional":l=new Ms(c),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ji(c),l.distance=h;break;case"spot":l=new mo(c),l.distance=h,o.spot=o.spot||{},o.spot.innerConeAngle=o.spot.innerConeAngle!==void 0?o.spot.innerConeAngle:0,o.spot.outerConeAngle=o.spot.outerConeAngle!==void 0?o.spot.outerConeAngle:Math.PI/4,l.angle=o.spot.outerConeAngle,l.penumbra=1-o.spot.innerConeAngle/o.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw Error("THREE.GLTFLoader: Unexpected light type: "+o.type)}if(l.position.set(0,0,0),li(l,o),o.intensity!==void 0)l.intensity=o.intensity;return l.name=t.createUniqueName(o.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e!=="light")return;return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;if(a===void 0)return null;return this._loadLight(a).then(function(o){return n._getNodeRef(t.cache,a,o)})}}class jd{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return vn}extendParams(e,t,n){let i=[];e.color=new Ie(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let r=s.baseColorFactor;e.color.setRGB(r[0],r[1],r[2],Pn),e.opacity=r[3]}if(s.baseColorTexture!==void 0)i.push(n.assignTexture(e,"map",s.baseColorTexture,Kn))}return Promise.all(i)}}class Yd{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(n.emissiveStrength!==void 0)t.emissiveIntensity=n.emissiveStrength;return Promise.resolve()}}class Jd{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0)t.clearcoat=n.clearcoatFactor;if(n.clearcoatTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture));if(n.clearcoatRoughnessFactor!==void 0)t.clearcoatRoughness=n.clearcoatRoughnessFactor;if(n.clearcoatRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture));if(n.clearcoatNormalTexture!==void 0){if(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0){let s=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ve(s,s)}}return Promise.all(i)}}class Zd{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture));return Promise.all(i)}}class $d{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();return t.dispersion=n.dispersion!==void 0?n.dispersion:0,Promise.resolve()}}class Qd{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.iridescenceFactor!==void 0)t.iridescence=n.iridescenceFactor;if(n.iridescenceTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture));if(n.iridescenceIor!==void 0)t.iridescenceIOR=n.iridescenceIor;if(n.iridescenceThicknessMinimum!==void 0)t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum;if(n.iridescenceThicknessMaximum!==void 0)t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum;if(n.iridescenceThicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture));return Promise.all(i)}}class ef{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Pn)}if(n.sheenRoughnessFactor!==void 0)t.sheenRoughness=n.sheenRoughnessFactor;if(n.sheenColorTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Kn));if(n.sheenRoughnessTexture!==void 0)i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture));return Promise.all(i)}}class tf{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.transmissionFactor!==void 0)t.transmission=n.transmissionFactor;if(n.transmissionTexture!==void 0)i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture));return Promise.all(i)}}class nf{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0)i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture));t.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(s[0],s[1],s[2],Pn),Promise.all(i)}}class sf{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();if(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0)t.ior=1000;return Promise.resolve()}}class rf{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0)i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];if(t.specularColor=new Ie().setRGB(s[0],s[1],s[2],Pn),n.specularColorTexture!==void 0)i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Kn));return Promise.all(i)}}class af{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0)i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture));return Promise.all(i)}}class of{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Jt(this.parser,e,this.name)!==null?En:null}extendMaterialParams(e,t){let n=Jt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.anisotropyStrength!==void 0)t.anisotropy=n.anisotropyStrength;if(n.anisotropyRotation!==void 0)t.anisotropyRotation=n.anisotropyRotation;if(n.anisotropyTexture!==void 0)i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture));return Promise.all(i)}}class lf{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let s=i.extensions[this.name],r=t.options.ktx2Loader;if(!r)if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");else return null;return t.loadTextureImage(e,s.source,r)}}class cf{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);if(l!==null)o=l}return n.loadTextureImage(e,r.source,o)}}class hf{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,s=i.textures[e];if(!s.extensions||!s.extensions[t])return null;let r=s.extensions[t],a=i.images[r.source],o=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);if(l!==null)o=l}return n.loadTextureImage(e,r.source,o)}}class Fc{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],s=this.parser.getDependency("buffer",i.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported)if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");else return null;return s.then(function(a){let o=i.byteOffset||0,l=i.byteLength||0,{count:c,byteStride:h}=i,d=new Uint8Array(a,o,l);if(r.decodeGltfBufferAsync)return r.decodeGltfBufferAsync(c,h,d,i.mode,i.filter).then(function(u){return u.buffer});else return r.ready.then(function(){let u=new ArrayBuffer(c*h);return r.decodeGltfBuffer(new Uint8Array(u),c,h,d,i.mode,i.filter),u})})}else return null}}class uf{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let l of i.primitives)if(l.mode!==kn.TRIANGLES&&l.mode!==kn.TRIANGLE_STRIP&&l.mode!==kn.TRIANGLE_FAN&&l.mode!==void 0)return null;let r=n.extensions[this.name].attributes,a=[],o={};for(let l in r)a.push(this.parser.getDependency("accessor",r[l]).then((c)=>(o[l]=c,o[l])));if(a.length<1)return null;return a.push(this.parser.createNodeMesh(e)),Promise.all(a).then((l)=>{let c=l.pop(),h=c.isGroup?c.children:[c],d=l[0].count,u=[];for(let _ of h){let x=new pt,y=new G,m=new wn,p=new G(1,1,1),M=new Hi(_.geometry,_.material,d);for(let T=0;T<d;T++){if(o.TRANSLATION)y.fromBufferAttribute(o.TRANSLATION,T);if(o.ROTATION)m.fromBufferAttribute(o.ROTATION,T);if(o.SCALE)p.fromBufferAttribute(o.SCALE,T);M.setMatrixAt(T,x.compose(y,m,p))}let E=null;for(let T in o)if(T==="_COLOR_0"){let C=o[T];M.instanceColor=new Ui(C.array,C.itemSize,C.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(E===null){let A=M.geometry;E=new Xt,E.name=A.name;for(let g in A.attributes)E.setAttribute(g,A.attributes[g]);for(let g in A.morphAttributes)E.morphAttributes[g]=A.morphAttributes[g];if(A.index!==null)E.setIndex(A.index);E.morphTargetsRelative=A.morphTargetsRelative;for(let g of A.groups)E.addGroup(g.start,g.count,g.materialIndex);if(A.boundingBox!==null)E.boundingBox=A.boundingBox.clone();if(A.boundingSphere!==null)E.boundingSphere=A.boundingSphere.clone();E.drawRange.start=A.drawRange.start,E.drawRange.count=A.drawRange.count,E.userData=Object.assign({},A.userData),M.geometry=E}let C=o[T];E.setAttribute(T,new Ui(C.array,C.itemSize,C.normalized))}qt.prototype.copy.call(M,_),this.parser.assignFinalMaterial(M),u.push(M)}if(c.isGroup)return c.clear(),c.add(...u),c;return u[0]})}}var df="glTF",oa=12,Wd={JSON:1313821514,BIN:5130562};class ff{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,oa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==df)throw Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");else if(this.header.version<2)throw Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-oa,s=new DataView(e,oa),r=0;while(r<i){let a=s.getUint32(r,!0);r+=4;let o=s.getUint32(r,!0);if(r+=4,o===Wd.JSON){let l=new Uint8Array(e,oa+r,a);this.content=n.decode(l)}else if(o===Wd.BIN){let l=oa+r;this.body=e.slice(l,l+a)}r+=a}if(this.content===null)throw Error("THREE.GLTFLoader: JSON content not found.")}}class pf{constructor(e,t){if(!t)throw Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,s=e.extensions[this.name].bufferView,r=e.extensions[this.name].attributes,a={},o={},l={};for(let c in r){let h=Uc[c]||c.toLowerCase();a[h]=r[c]}for(let c in e.attributes){let h=Uc[c]||c.toLowerCase();if(r[c]!==void 0){let d=n.accessors[e.attributes[c]],u=ar[d.componentType];l[h]=u.name,o[h]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(c){return new Promise(function(h,d){i.decodeDracoFile(c,function(u){for(let _ in u.attributes){let x=u.attributes[_],y=o[_];if(y!==void 0)x.normalized=y}h(u)},a,l,Pn,d)})})}}class mf{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0)e.channel=t.texCoord;if(t.offset!==void 0)e.offset.fromArray(t.offset);if(t.rotation!==void 0)e.rotation=t.rotation;if(t.scale!==void 0)e.repeat.fromArray(t.scale);if(t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class gf{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}}class Bc extends Ti{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i*3+i;for(let r=0;r!==i;r++)t[r]=n[s+r];return t}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=a*2,l=a*3,c=i-t,h=(n-t)/c,d=h*h,u=d*h,_=e*l,x=_-l,y=-2*u+3*d,m=u-d,p=1-y,M=m-d+h;for(let E=0;E!==a;E++){let T=r[x+E+a],C=r[x+E+o]*c,A=r[_+E+a],g=r[_+E]*c;s[E]=p*T+M*C+y*A+m*g}return s}}var Eb=new wn;class xf extends Bc{interpolate_(e,t,n,i){let s=super.interpolate_(e,t,n,i);return Eb.fromArray(s).normalize().toArray(s),s}}var kn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ar={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vd={9728:dn,9729:on,9984:Js,9985:ja,9986:Fr,9987:si},qd={33071:Ys,33648:Ka,10497:_i},Lc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Uc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$i={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Ab={CUBICSPLINE:void 0,LINEAR:to,STEP:Kl},Dc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Rb(e){if(e.DefaultMaterial===void 0)e.DefaultMaterial=new wi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Oi});return e.DefaultMaterial}function Ss(e,t,n){for(let i in n.extensions)if(e[i]===void 0)t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=n.extensions[i]}function li(e,t){if(t.extras!==void 0)if(typeof t.extras==="object")Object.assign(e.userData,t.extras);else console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras)}function Cb(e,t,n){let i=!1,s=!1,r=!1;for(let c=0,h=t.length;c<h;c++){let d=t[c];if(d.POSITION!==void 0)i=!0;if(d.NORMAL!==void 0)s=!0;if(d.COLOR_0!==void 0)r=!0;if(i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(e);let a=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){let d=t[c];if(i){let u=d.POSITION!==void 0?n.getDependency("accessor",d.POSITION):e.attributes.position;a.push(u)}if(s){let u=d.NORMAL!==void 0?n.getDependency("accessor",d.NORMAL):e.attributes.normal;o.push(u)}if(r){let u=d.COLOR_0!==void 0?n.getDependency("accessor",d.COLOR_0):e.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];if(i)e.morphAttributes.position=h;if(s)e.morphAttributes.normal=d;if(r)e.morphAttributes.color=u;return e.morphTargetsRelative=!0,e})}function Pb(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,i=t.weights.length;n<i;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let i=0,s=n.length;i<s;i++)e.morphTargetDictionary[n[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Ib(e){let t,n=e.extensions&&e.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(n)t="draco:"+n.bufferView+":"+n.indices+":"+Nc(n.attributes);else t=e.indices+":"+Nc(e.attributes)+":"+e.mode;if(e.targets!==void 0)for(let i=0,s=e.targets.length;i<s;i++)t+=":"+Nc(e.targets[i]);return t}function Nc(e){let t="",n=Object.keys(e).sort();for(let i=0,s=n.length;i<s;i++)t+=n[i]+":"+e[n[i]]+";";return t}function Oc(e){switch(e){case Int8Array:return 0.007874015748031496;case Uint8Array:return 0.00392156862745098;case Int16Array:return 0.00003051850947599719;case Uint16Array:return 0.000015259021896696422;default:throw Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Lb(e){if(e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0)return"image/jpeg";if(e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0)return"image/webp";if(e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0)return"image/ktx2";return"image/png"}var Db=new pt;class bf{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Tb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,i=-1,s=!1,r=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let o=a.match(/Version\/(\d+)/);i=n&&o?parseInt(o[1],10):-1,s=a.indexOf("Firefox")>-1,r=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}if(typeof createImageBitmap>"u"||n&&i<17||s&&r<98)this.textureLoader=new Qr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);else this.textureLoader=new go(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache);if(this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $r(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),this.options.withCredentials||this.options.crossOrigin==="use-credentials")this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(r){let a={scene:r[0][i.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:i.asset,parser:n,userData:{}};return Ss(s,a,i),li(a,i),Promise.all(n._invokeAll(function(o){return o.afterRoot&&o.afterRoot(a)})).then(function(){for(let o of a.scenes)o.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i].joints;for(let a=0,o=r.length;a<o;a++)e[r[a]].isBone=!0}for(let i=0,s=e.length;i<s;i++){let r=e[i];if(r.mesh!==void 0){if(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0)n[r.mesh].isSkinnedMesh=!0}if(r.camera!==void 0)this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){if(t===void 0)return;if(e.refs[t]===void 0)e.refs[t]=e.uses[t]=0;e.refs[t]++}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),s=(r,a)=>{let o=this.associations.get(r);if(o!=null)this.associations.set(a,o);for(let[l,c]of r.children.entries())s(c,a.children[l])};return s(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)n.push(s)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":i=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!i)throw Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(s,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(s,r){n.load(Zi.resolveURL(t.uri,i.path),s,void 0,function(){r(Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let r=Lc[i.type],a=ar[i.componentType],o=i.normalized===!0,l=new a(i.count*r);return Promise.resolve(new an(l,r,o))}let s=[];if(i.bufferView!==void 0)s.push(this.getDependency("bufferView",i.bufferView));else s.push(null);if(i.sparse!==void 0)s.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",i.sparse.values.bufferView));return Promise.all(s).then(function(r){let a=r[0],o=Lc[i.type],l=ar[i.componentType],c=l.BYTES_PER_ELEMENT,h=c*o,d=i.byteOffset||0,u=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0,x,y;if(u&&u!==h){let m=Math.floor(d/u),p="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count,M=t.cache.get(p);if(!M)x=new l(a,m*u,i.count*u/c),M=new $s(x,u/c),t.cache.add(p,M);y=new Fi(M,o,d%u/c,_)}else{if(a===null)x=new l(i.count*o);else x=new l(a,d,i.count*o);y=new an(x,o,_)}if(i.sparse!==void 0){let m=Lc.SCALAR,p=ar[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,E=i.sparse.values.byteOffset||0,T=new p(r[1],M,i.sparse.count*m),C=new l(r[2],E,i.sparse.count*o);if(a!==null)y=new an(y.array.slice(),y.itemSize,y.normalized);y.normalized=!1;for(let A=0,g=T.length;A<g;A++){let S=T[A];if(y.setX(S,C[A*o]),o>=2)y.setY(S,C[A*o+1]);if(o>=3)y.setZ(S,C[A*o+2]);if(o>=4)y.setW(S,C[A*o+3]);if(o>=5)throw Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}y.normalized=_}return y})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,r=t.images[s],a=this.textureLoader;if(r.uri){let o=n.manager.getHandler(r.uri);if(o!==null)a=o}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let i=this,s=this.json,r=s.textures[e],a=s.images[t],o=(a.uri||a.bufferView)+":"+r.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(t,n).then(function(c){if(c.flipY=!1,c.name=r.name||a.name||"",c.name===""&&typeof a.uri==="string"&&a.uri.startsWith("data:image/")===!1)c.name=a.uri;let d=(s.samplers||{})[r.sampler]||{};return c.magFilter=Vd[d.magFilter]||on,c.minFilter=Vd[d.minFilter]||si,c.wrapS=qd[d.wrapS]||_i,c.wrapT=qd[d.wrapT]||_i,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==dn&&c.minFilter!==on,i.associations.set(c,{textures:e}),c}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(e,t){let n=this,i=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then((d)=>d.clone());let r=i.images[e],a=self.URL||self.webkitURL,o=r.uri||"",l=!1,c;if(t.isKTX2Loader===!0&&r.bufferView!==void 0)c=n.getDependency("bufferView",r.bufferView).then(function(d){return new Promise(function(u,_){t.parse(d,u,_)})});else{if(r.bufferView!==void 0)o=n.getDependency("bufferView",r.bufferView).then(function(d){l=!0;let u=new Blob([d],{type:r.mimeType});return o=a.createObjectURL(u),o});else if(r.uri===void 0)throw Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");c=Promise.resolve(o).then(function(d){return new Promise(function(u,_){let x=u;if(t.isImageBitmapLoader===!0)x=function(y){let m=new jt(y);m.needsUpdate=!0,u(m)};t.load(Zi.resolveURL(d,s.path),x,void 0,_)})})}let h=c.then(function(d){if(l===!0)a.revokeObjectURL(o);return li(d,r),d.userData.mimeType=r.mimeType||Lb(r.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let s=this;return this.getDependency("texture",n.index).then(function(r){if(!r)return null;if(n.texCoord!==void 0&&n.texCoord>0)r=r.clone(),r.channel=n.texCoord;if(s.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let o=s.associations.get(r);r=s.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(r,a),s.associations.set(r,o)}}if(i!==void 0)r.colorSpace=i;return e[t]=r,r})}assignFinalMaterial(e){let{geometry:t,material:n}=e,i=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,r=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new jr,Tn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,o.sizeAttenuation=!1,this.cache.add(a,o);n=o}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,o=this.cache.get(a);if(!o)o=new Wi,Tn.prototype.copy.call(o,n),o.color.copy(n.color),o.map=n.map,this.cache.add(a,o);n=o}if(i||s||r){let a="ClonedMaterial:"+n.uuid+":";if(i)a+="derivative-tangents:";if(s)a+="vertex-colors:";if(r)a+="flat-shading:";let o=this.cache.get(a);if(!o){if(o=n.clone(),s)o.vertexColors=!0;if(r)o.flatShading=!0;if(i){if(o.normalScale)o.normalScale.y*=-1;if(o.clearcoatNormalScale)o.clearcoatNormalScale.y*=-1}this.cache.add(a,o),this.associations.set(o,this.associations.get(n))}n=o}e.material=n}getMaterialType(){return wi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,s=n.materials[e],r,a={},o=s.extensions||{},l=[];if(o[Tt.KHR_MATERIALS_UNLIT]){let h=i[Tt.KHR_MATERIALS_UNLIT];r=h.getMaterialType(),l.push(h.extendParams(a,s,t))}else{let h=s.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Pn),a.opacity=d[3]}if(h.baseColorTexture!==void 0)l.push(t.assignTexture(a,"map",h.baseColorTexture,Kn));if(a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0)l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture));r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}if(s.doubleSided===!0)a.side=bn;let c=s.alphaMode||Dc.OPAQUE;if(c===Dc.BLEND)a.transparent=!0,a.depthWrite=!1;else if(a.transparent=!1,c===Dc.MASK)a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:0.5;if(s.normalTexture!==void 0&&r!==vn){if(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ve(1,1),s.normalTexture.scale!==void 0){let h=s.normalTexture.scale;a.normalScale.set(h,h)}}if(s.occlusionTexture!==void 0&&r!==vn){if(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0)a.aoMapIntensity=s.occlusionTexture.strength}if(s.emissiveFactor!==void 0&&r!==vn){let h=s.emissiveFactor;a.emissive=new Ie().setRGB(h[0],h[1],h[2],Pn)}if(s.emissiveTexture!==void 0&&r!==vn)l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,Kn));return Promise.all(l).then(function(){let h=new r(a);if(s.name)h.name=s.name;if(li(h,s),t.associations.set(h,{materials:e}),s.extensions)Ss(i,h,s);return h})}createUniqueName(e){let t=Ot.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function s(a){return n[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(o){return Xd(o,a,t)})}let r=[];for(let a=0,o=e.length;a<o;a++){let l=e[a],c=Ib(l),h=i[c];if(h)r.push(h.promise);else{let d;if(l.extensions&&l.extensions[Tt.KHR_DRACO_MESH_COMPRESSION])d=s(l);else d=Xd(new Xt,l,t);if(l.mode===kn.TRIANGLE_STRIP)d=d.then((u)=>Ic(u,Or));else if(l.mode===kn.TRIANGLE_FAN)d=d.then((u)=>Ic(u,Zs));i[c]={primitive:l,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(e){let t=this,n=this.json,i=this.extensions,s=n.meshes[e],r=s.primitives,a=[];for(let o=0,l=r.length;o<l;o++){let c=r[o].material===void 0?Rb(this.cache):this.getDependency("material",r[o].material);a.push(c)}return a.push(t.loadGeometries(r)),Promise.all(a).then(async function(o){let l=o.slice(0,o.length-1),c=o[o.length-1],h=[];for(let u=0,_=c.length;u<_;u++){let x=c[u],y=r[u],m,p=l[u];if(y.mode===kn.TRIANGLES||y.mode===kn.TRIANGLE_STRIP||y.mode===kn.TRIANGLE_FAN||y.mode===void 0){let M=s.isSkinnedMesh===!0,E=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");if(M&&E===!1)console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.");if(m=M&&E?new ro(x,p):new Nt(x,p),m.isSkinnedMesh===!0)m.normalizeSkinWeights()}else if(y.mode===kn.LINES)m=new xs(x,p);else if(y.mode===kn.LINE_STRIP)m=new er(x,p);else if(y.mode===kn.LINE_LOOP)m=new oo(x,p);else if(y.mode===kn.POINTS)m=new Yr(x,p);else throw Error("THREE.GLTFLoader: Primitive mode unsupported: "+y.mode);if(Object.keys(m.geometry.morphAttributes).length>0)Pb(m,s);if(m.name=t.createUniqueName(s.name||"mesh_"+e),li(m,s),y.extensions)Ss(i,m,y);t.assignFinalMaterial(m),h.push(m)}for(let u=0,_=h.length;u<_;u++)t.associations.set(h[u],{meshes:e,primitives:u});if(h.length===1){if(s.extensions)Ss(i,h[0],s);return h[0]}let d=new Sn;if(s.extensions)Ss(i,d,s);t.associations.set(d,{meshes:e});for(let u=0,_=h.length;u<_;u++)d.add(h[u]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}if(n.type==="perspective")t=new rn(io.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2000000);else if(n.type==="orthographic")t=new Ai(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar);if(n.name)t.name=this.createUniqueName(n.name);return li(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,s=t.joints.length;i<s;i++)n.push(this._loadNodeShallow(t.joints[i]));if(t.inverseBindMatrices!==void 0)n.push(this.getDependency("accessor",t.inverseBindMatrices));else n.push(null);return Promise.all(n).then(function(i){let s=i.pop(),r=i,a=[],o=[];for(let l=0,c=r.length;l<c;l++){let h=r[l];if(h){a.push(h);let d=new pt;if(s!==null)d.fromArray(s.array,l*16);o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Kr(a,o)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],s=i.name?i.name:"animation_"+e,r=[],a=[],o=[],l=[],c=[];for(let h=0,d=i.channels.length;h<d;h++){let u=i.channels[h],_=i.samplers[u.sampler],x=u.target,y=x.node,m=i.parameters!==void 0?i.parameters[_.input]:_.input,p=i.parameters!==void 0?i.parameters[_.output]:_.output;if(x.node===void 0)continue;r.push(this.getDependency("node",y)),a.push(this.getDependency("accessor",m)),o.push(this.getDependency("accessor",p)),l.push(_),c.push(x)}return Promise.all([Promise.all(r),Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c)]).then(function(h){let d=h[0],u=h[1],_=h[2],x=h[3],y=h[4],m=[];for(let M=0,E=d.length;M<E;M++){let T=d[M],C=u[M],A=_[M],g=x[M],S=y[M];if(T===void 0)continue;if(T.updateMatrix)T.updateMatrix();let F=n._createAnimationTracks(T,C,A,g,S);if(F)for(let k=0;k<F.length;k++)m.push(F[k])}let p=new fo(s,void 0,m);return li(p,i),p})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];if(i.mesh===void 0)return null;return n.getDependency("mesh",i.mesh).then(function(s){let r=n._getNodeRef(n.meshCache,i.mesh,s);if(i.weights!==void 0)r.traverse(function(a){if(!a.isMesh)return;for(let o=0,l=i.weights.length;o<l;o++)a.morphTargetInfluences[o]=i.weights[o]});return r})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],s=n._loadNodeShallow(e),r=[],a=i.children||[];for(let l=0,c=a.length;l<c;l++)r.push(n.getDependency("node",a[l]));let o=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([s,Promise.all(r),o]).then(function(l){let c=l[0],h=l[1],d=l[2];if(d!==null)c.traverse(function(u){if(!u.isSkinnedMesh)return;u.bind(d,Db)});for(let u=0,_=h.length;u<_;u++)c.add(h[u]);if(c.userData.pivot!==void 0&&h.length>0){let u=c.userData.pivot,_=h[0];c.pivot=new G().fromArray(u),c.position.x-=u[0],c.position.y-=u[1],c.position.z-=u[2],_.position.set(0,0,0),delete c.userData.pivot}return c})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],r=s.name?i.createUniqueName(s.name):"",a=[],o=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});if(o)a.push(o);if(s.camera!==void 0)a.push(i.getDependency("camera",s.camera).then(function(l){return i._getNodeRef(i.cameraCache,s.camera,l)}));return i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let c;if(s.isBone===!0)c=new qr;else if(l.length>1)c=new Sn;else if(l.length===1)c=l[0];else c=new qt;if(c!==l[0])for(let h=0,d=l.length;h<d;h++)c.add(l[h]);if(s.name)c.userData.name=s.name,c.name=r;if(li(c,s),s.extensions)Ss(n,c,s);if(s.matrix!==void 0){let h=new pt;h.fromArray(s.matrix),c.applyMatrix4(h)}else{if(s.translation!==void 0)c.position.fromArray(s.translation);if(s.rotation!==void 0)c.quaternion.fromArray(s.rotation);if(s.scale!==void 0)c.scale.fromArray(s.scale)}if(!i.associations.has(c))i.associations.set(c,{});else if(s.mesh!==void 0&&i.meshCache.refs[s.mesh]>1){let h=i.associations.get(c);i.associations.set(c,{...h})}return i.associations.get(c).nodes=e,c}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,s=new Sn;if(n.name)s.name=i.createUniqueName(n.name);if(li(s,n),n.extensions)Ss(t,s,n);let r=n.nodes||[],a=[];for(let o=0,l=r.length;o<l;o++)a.push(i.getDependency("node",r[o]));return Promise.all(a).then(function(o){for(let c=0,h=o.length;c<h;c++){let d=o[c];if(d.parent!==null)s.add(Gd(d));else s.add(d)}let l=(c)=>{let h=new Map;for(let[d,u]of i.associations)if(d instanceof Tn||d instanceof jt)h.set(d,u);return c.traverse((d)=>{let u=i.associations.get(d);if(u!=null)h.set(d,u)}),h};return i.associations=l(s),s})}_createAnimationTracks(e,t,n,i,s){let r=[],a=e.name?e.name:e.uuid,o=[];function l(u){if(u.morphTargetInfluences)o.push(u.name?u.name:u.uuid)}if($i[s.path]===$i.weights){if(l(e),e.isGroup)e.children.forEach(l)}else o.push(a);let c;switch($i[s.path]){case $i.weights:c=Ki;break;case $i.rotation:c=ji;break;case $i.translation:case $i.scale:c=ys;break;default:switch(n.itemSize){case 1:c=Ki;break;case 2:case 3:default:c=ys;break}break}let h=i.interpolation!==void 0?Ab[i.interpolation]:to,d=this._getArrayFromAccessor(n);for(let u=0,_=o.length;u<_;u++){let x=new c(o[u]+"."+$i[s.path],t.array,d,h);if(i.interpolation==="CUBICSPLINE")this._createCubicSplineTrackInterpolant(x);r.push(x)}return r}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Oc(t.constructor),i=new Float32Array(t.length);for(let s=0,r=t.length;s<r;s++)i[s]=t[s]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){return new(this instanceof ji?xf:Bc)(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Nb(e,t,n){let i=t.attributes,s=new _n;if(i.POSITION!==void 0){let o=n.json.accessors[i.POSITION],{min:l,max:c}=o;if(l!==void 0&&c!==void 0){if(s.set(new G(l[0],l[1],l[2]),new G(c[0],c[1],c[2])),o.normalized){let h=Oc(ar[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let o=new G,l=new G;for(let c=0,h=r.length;c<h;c++){let d=r[c];if(d.POSITION!==void 0){let u=n.json.accessors[d.POSITION],{min:_,max:x}=u;if(_!==void 0&&x!==void 0){if(l.setX(Math.max(Math.abs(_[0]),Math.abs(x[0]))),l.setY(Math.max(Math.abs(_[1]),Math.abs(x[1]))),l.setZ(Math.max(Math.abs(_[2]),Math.abs(x[2]))),u.normalized){let y=Oc(ar[u.componentType]);l.multiplyScalar(y)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}e.boundingBox=s;let a=new In;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,e.boundingSphere=a}function Xd(e,t,n){let i=t.attributes,s=[];function r(a,o){return n.getDependency("accessor",a).then(function(l){e.setAttribute(o,l)})}for(let a in i){let o=Uc[a]||a.toLowerCase();if(o in e.attributes)continue;s.push(r(i[a],o))}if(t.indices!==void 0&&!e.index){let a=n.getDependency("accessor",t.indices).then(function(o){e.setIndex(o)});s.push(a)}if(yt.workingColorSpace!==Pn&&"COLOR_0"in i)console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${yt.workingColorSpace}" not supported.`);return li(e,t),Nb(e,t,n),Promise.all(s).then(function(){return t.targets!==void 0?Cb(e,t.targets,n):e})}var _f=function(){var e="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",t="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",n=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=="object")return{supported:!1};var s=WebAssembly.validate(n)?o(t):o(e),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){var M=new Uint8Array(p.length);for(var E=0;E<p.length;++E){var T=p.charCodeAt(E);M[E]=T>96?T-97:T>64?T-39:T+4}var C=0;for(var E=0;E<p.length;++E)M[C++]=M[E]<60?i[M[E]]:(M[E]-60)*64+M[++E];return M.buffer.slice(0,C)}function l(p,M,E,T,C,A,g){var S=p.exports.sbrk,F=T+3&-4,k=S(F*C),O=S(A.length),J=new Uint8Array(p.exports.memory.buffer);J.set(A,O);var X=M(k,T,C,O,A.length);if(X==0&&g)g(k,F,C);if(E.set(J.subarray(k,k+T*C)),S(k-S(0)),X!=0)throw Error("Malformed buffer data: "+X)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function _(p){var M={object:new Worker(p),pending:0,requests:{}};return M.object.onmessage=function(E){var T=E.data;M.pending-=T.count,M.requests[T.id][T.action](T.value),delete M.requests[T.id]},M}function x(p){var M="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+l.toString()+m.toString(),E=new Blob([M],{type:"text/javascript"}),T=URL.createObjectURL(E);for(var C=d.length;C<p;++C)d[C]=_(T);for(var C=p;C<d.length;++C)d[C].object.postMessage({});d.length=p,URL.revokeObjectURL(T)}function y(p,M,E,T,C){var A=d[0];for(var g=1;g<d.length;++g)if(d[g].pending<A.pending)A=d[g];return new Promise(function(S,F){var k=new Uint8Array(E),O=++u;A.pending+=p,A.requests[O]={resolve:S,reject:F},A.object.postMessage({id:O,count:p,size:M,source:k,mode:T,filter:C},[k.buffer])})}function m(p){var M=p.data;self.ready.then(function(E){if(!M.id)return self.close();try{var T=new Uint8Array(M.count*M.size);l(E,E.exports[M.mode],T,M.count,M.size,M.source,E.exports[M.filter]),self.postMessage({id:M.id,count:M.count,action:"resolve",value:T},[T.buffer])}catch(C){self.postMessage({id:M.id,count:M.count,action:"reject",value:C})}})}return{ready:a,supported:!0,useWorkers:function(p){x(p)},decodeVertexBuffer:function(p,M,E,T,C){l(r,r.exports.meshopt_decodeVertexBuffer,p,M,E,T,r.exports[c[C]])},decodeIndexBuffer:function(p,M,E,T){l(r,r.exports.meshopt_decodeIndexBuffer,p,M,E,T)},decodeIndexSequence:function(p,M,E,T){l(r,r.exports.meshopt_decodeIndexSequence,p,M,E,T)},decodeGltfBuffer:function(p,M,E,T,C,A){l(r,r.exports[h[C]],p,M,E,T,r.exports[c[A]])},decodeGltfBufferAsync:function(p,M,E,T,C){if(d.length>0)return y(p,M,E,h[T],c[C]);return a.then(function(){var A=new Uint8Array(p*M);return l(r,r.exports[h[T]],A,p,M,E,r.exports[c[C]]),A})}}}();var or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Bn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var Fb=new Ai(-1,1,1,-1,0,1);class vf extends Xt{constructor(){super();this.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ht([0,2,0,0,2,0],2))}}var Ub=new vf;class ws{constructor(e){this._mesh=new Nt(Ub,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Fb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class la extends Bn{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof Gt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=Si.clone(e.uniforms),this.material=new Gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new ws(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class wo extends Bn{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class zc extends Bn{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ca{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ve);this._width=n.width,this._height=n.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new la(or),this.copyPass.material.blending=bi,this.timer=new xo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(wo!==void 0){if(r instanceof wo)n=!0;else if(r instanceof zc)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ha extends Bn{constructor(e,t,n=null,i=null,s=null){super();this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ie}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let s,r;if(this.overrideMaterial!==null)r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha());if(this.clearAlpha!==null)s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)e.clearDepth();if(e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);if(e.render(this.scene,this.camera),this.clearColor!==null)e.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)e.setClearAlpha(s);if(this.overrideMaterial!==null)this.scene.overrideMaterial=r;e.autoClear=i}}var yf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Ri extends Bn{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Ve(e.x,e.y):new Ve(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(s,r,{type:tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let h=new Yt(s,r,{type:tn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Yt(s,r,{type:tn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}let a=yf;this.highPassUniforms=Si.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new Gt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ve(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Si.clone(or.uniforms),this.blendMaterial=new Gt({uniforms:this.copyUniforms,vertexShader:or.vertexShader,fragmentShader:or.fragmentShader,premultipliedAlpha:!0,blending:Fn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new vn,this._fsQuad=new ws(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new Ve(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=Ri.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=Ri.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new Gt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ve(0.5,0.5)},direction:{value:new Ve(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Ri.BlurDirectionX=new Ve(1,0);Ri.BlurDirectionY=new Ve(0,1);function Mf(e,t){let n=new bs(e);n.minFilter=on,n.magFilter=dn,n.generateMipmaps=!1;let i=new la(new Gt({uniforms:{tDiffuse:{value:null},osd:{value:n},t:{value:0},sig:{value:1},mode:{value:1},kick:{value:0},ex:{value:t},res:{value:new Ve(1,1)},calm:{value:Zt?1:0}},vertexShader:"varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 u; uniform sampler2D tDiffuse,osd; uniform float t,sig,kick,ex,calm; uniform int mode; uniform vec2 res;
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
        if(mode!=1&&mode!=0){ vec4 g=texture2D(osd,u); o=mix(o,g.rgb,g.a); } gl_FragColor=vec4(o,1.); }`}));return i.material.depthTest=i.material.depthWrite=!1,i.osd=n,i}function Sf(){let e=document.createElement("canvas"),t=e.getContext("2d"),n=853,i={c:e,x:t,H:480,get W(){return n},fit(s){let r=Math.round(480*Math.max(0.46,s));if(r!==n||e.height!==480)return n=r,e.width=r,e.height=480,!0},clear(){t.clearRect(0,0,n,480)},text(s,r,a,o=24,l="left",c="#fff",h=1.18){t.save(),t.translate(Math.round(r),Math.round(a)),t.scale(h,1),t.font=`${o}px VT323`,t.textAlign=l,t.lineJoin="round",t.lineWidth=5,t.strokeStyle="#000",t.strokeText(s,0,0),t.fillStyle=c,t.fillText(s,0,0),t.restore()},line(...s){for(let[r,a]of[[5,"#000"],[2,"#fff"]]){t.lineWidth=r,t.strokeStyle=a,t.beginPath();for(let o=0;o<s.length;o+=2)t[o?"lineTo":"moveTo"](Math.round(s[o])+0.5,Math.round(s[o+1])+0.5);t.stroke()}},box(s,r,a,o){i.line(s,r,s+a,r,s+a,r+o,s,r+o,s,r)}};return e.width=n,e.height=480,i}var Je=(e=0,t=0,n=0)=>new G(e,t,n),ut=(e,t,n)=>Math.max(t,Math.min(n,e)),Ob=Math.PI*2,To={},kb=["hyper","heli","boat","crate","rig","drone","cruise","sam","radar","plant","missile","lab","cash_us","cash_cu","hq","fuel","town1","town2","tower1","tower2","palm","gun","gunb","nest","car","town3","wall","cont","power","oil","dock","jammer","bunker","usv","decoy","emp","buster"],Bb={drone:"plant",cruise:"missile",hyper:"lab",sam:"sam",cash:"cash",command:"hq",fuel:"fuel",radar:"radar",power:"power",oil:"oil",dock:"dock",jammer:"jammer",bunker:"bunker"},zb={drone:"Drone plant",cruise:"Missile plant",hyper:"Hypersonic lab",sam:"Air defense",cash:"Cash building",command:"Command post",fuel:"Fuel depot",radar:"Radar",power:"Power station",oil:"Refinery",dock:"Navy yard",jammer:"Jammer",bunker:"Bunker"},Zt=matchMedia("(prefers-reduced-motion: reduce)").matches,Hc=Je(-0.42,0.2,-1).normalize(),Vc=20,qc=800,ci={top:new Ie,mid:new Ie,low:new Ie,sea:new Ie,sun:new Ie},wf={dusk:{top:"#35547a",mid:"#c48f74",low:"#f3c892",sea:"#0d2a40",sun:"#ff9f4d",fog:"#b59a88",key:["#ffd9b0",3.2],hemi:["#6f97dc","#5a4a48",0.85],ex:1.05,lit:0.95,night:0,cover:0.5,wind:0},night:{top:"#050a1c",mid:"#10234a",low:"#2b4a78",sea:"#040d1c",sun:"#9fc2ff",fog:"#1a3052",key:["#a9c8ff",1.5],hemi:["#4468b8","#1c2030",0.75],ex:1.25,lit:2.3,night:1,cover:0.56,wind:0},storm:{top:"#141c26",mid:"#36444f",low:"#6d7c80",sea:"#0c1c24",sun:"#8fa4aa",fog:"#4c5a62",key:["#b9cbd4",1.1],hemi:["#7d97ab","#3a3d3c",1.15],ex:1.12,lit:1.7,night:0,cover:0.16,wind:1}},Ef={value:0.95},jn=null,Ft,es,lr,Gb=null,Qi,Tf,Eo,Af,Wc;function Ts(){return Gb||=(async()=>{let e=new kc().setMeshoptDecoder(_f),t={};await Promise.all(kb.map(async(n)=>{let i=await e.loadAsync(`m/${n}.glb`);i.scene.updateMatrixWorld(!0);let s;i.scene.traverse((c)=>{if(c.isMesh)s=c});let r=s.material;for(let c of[r.map,r.normalMap,r.roughnessMap,r.aoMap])if(c)c.anisotropy=4;r.onBeforeCompile=(c)=>{c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>","float lit = smoothstep(.42, .62, diffuseColor.r - diffuseColor.b) * smoothstep(.3, .42, diffuseColor.g); totalEmissiveRadiance += diffuseColor.rgb * lit * uLit;").replace("void main() {",`uniform float uLit;
void main() {`),c.uniforms.uLit=Ef};let a=new Sn,o=new Nt(s.geometry,r);s.matrixWorld.decompose(o.position,o.quaternion,o.scale),o.updateMatrix(),o.castShadow=o.receiveShadow=!0,a.add(o);let l=new _n().setFromObject(a);t[n]={node:a,me:o,box:l}})),await Promise.all(["asphalt","grass","sand","conc"].map((n)=>new Promise((i,s)=>{let r=new Image;r.onload=()=>{To[n]=r,i()},r.onerror=s,r.src=`t/${n}.webp`}))),jn=t})()}var hi=(e)=>{let t=new Sn,n=jn[e].me.clone();return t.add(n),t};function Gc(e,t){let n=(c,h)=>{let d=Math.sin(c*127.1+h*311.7)*43758.5453;return d-Math.floor(d)},i=Math.floor(e),s=Math.floor(t),r=e-i,a=t-s,o=r*r*(3-2*r),l=a*a*(3-2*a);return(n(i,s)*(1-o)+n(i+1,s)*o)*(1-l)+(n(i,s+1)*(1-o)+n(i+1,s+1)*o)*l}var Xc=(e,t)=>Gc(e,t)*0.55+Gc(e*2.1,t*2.1)*0.28+Gc(e*4.3,t*4.3)*0.17,Ci=(e)=>395+Math.sin(e*0.006)*34+Xc(e*0.012+9,3)*46;function cr(e){if(Ft)return;Ft=new Pc({canvas:e,antialias:!0,powerPreference:"high-performance"}),Ft.toneMapping=cs,Ft.toneMappingExposure=1.05,Ft.shadowMap.enabled=!0,Ft.shadowMap.type=ls,Ft.shadowMap.autoUpdate=!1,es=new Gt({side:xn,depthWrite:!1,fog:!1,uniforms:{t:{value:0},sun:{value:Hc},top:{value:ci.top},mid:{value:ci.mid},low:{value:ci.low},sunC:{value:ci.sun},night:{value:0},cover:{value:0.5},flash:{value:0}},vertexShader:"varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 d; uniform vec3 sun,top,mid,low,sunC; uniform float t,night,cover,flash;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float f(vec2 p){return n(p)*.5+n(p*2.1)*.27+n(p*4.4)*.15+n(p*9.)*.08;}
      void main(){ vec3 v=normalize(d); float y=max(v.y,0.); vec3 c=mix(low,mid,smoothstep(0.,.16,y)); c=mix(c,top,smoothstep(.08,.55,y)); float s=max(dot(v,sun),0.); c+=sunC*(pow(s,6.)*mix(.35,.12,night)+pow(s,60.)*.5)*(1.-smoothstep(.3,.1,cover))+mix(vec3(1.,.85,.6),vec3(.9,.95,1.),night)*smoothstep(.9988,.9993,s)*5.*smoothstep(.2,.4,cover);
      vec3 q=floor(v*170.); float st=h(q.xy+q.z*17.3); c+=night*vec3(.8,.9,1.)*step(.9965,st)*smoothstep(.04,.3,y)*(.5+.5*sin(t*2.+st*900.))*1.3;
      vec2 p=v.xz/(v.y+.12)*1.3+t*.004; float cl=smoothstep(cover,cover+.28,f(p*vec2(1.,1.7)))*smoothstep(.02,.2,y); c=mix(c,mix(mix(vec3(.2,.2,.3),top*1.3,max(night,1.-smoothstep(.2,.4,cover))),mix(low,sunC,.5),pow(s,2.)*.8+.2),cl*.75); c+=flash*vec3(.7,.8,1.)*(.4+cl); gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`}),Wc=new Gi,Wc.add(new Nt(new _s(50,32,16),es)),Af=new ir(Ft);let t=document.createElement("canvas");t.width=t.height=128;let n=t.getContext("2d");for(let i=0;i<26;i++){let s=Math.random()*Ob,r=Math.random()*30,a=18+Math.random()*22,o=64+Math.cos(s)*r,l=64+Math.sin(s)*r,c=n.createRadialGradient(o,l,0,o,l,a);c.addColorStop(0,"rgba(255,255,255,.3)"),c.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=c,n.fillRect(0,0,128,128)}lr=new bs(t)}function Hb(e,t){let n=innerWidth<820?2048:4096,s=document.createElement("canvas");s.width=s.height=n;let r=s.getContext("2d"),a=(x,y)=>[(x+750)/1500*n,(y+850)/1500*n],o=n/1500,l=(x,y)=>{let m=r.createPattern(To[x],"repeat");return m.setTransform(new DOMMatrix().scale(y*o/To[x].width)),m};r.fillStyle=l("grass",46),r.fillRect(0,0,n,n),r.globalCompositeOperation="soft-light";for(let x=0;x<260;x++){let y=Math.random()*n,m=Math.random()*n,p=40+Math.random()*170,M=r.createRadialGradient(y,m,0,y,m,p);M.addColorStop(0,x%2?"#00000055":"#fff0c044"),M.addColorStop(1,"#0000"),r.fillStyle=M,r.fillRect(y-p,m-p,p*2,p*2)}r.globalCompositeOperation="source-over",r.fillStyle=l("sand",40),r.beginPath(),r.moveTo(0,n);for(let x=0;x<=80;x++){let y=-750+x/80*1500;r.lineTo(...a(y,Ci(y)-34-Xc(x*0.7,2)*16))}r.lineTo(n,n),r.fill();for(let x=0;x<1800;x++){let y=-750+Math.random()*1500,[m,p]=a(y,Ci(y)-30+Math.random()*60);r.fillStyle=Math.random()<0.5?"#c4ad8060":"#e9d9b660",r.fillRect(m,p,5,3)}let c=(x,y,m,p,M)=>{r.lineCap="butt",r.strokeStyle=l("conc",14),r.lineWidth=(M+5)*o,r.beginPath(),r.moveTo(...a(x,y)),r.lineTo(...a(m,p)),r.stroke(),r.strokeStyle=l("asphalt",22),r.lineWidth=M*o,r.stroke(),r.strokeStyle="#16181c99",r.stroke(),r.strokeStyle="#c9c4ad90",r.lineWidth=0.6*o,r.setLineDash([6*o,7*o]),r.stroke(),r.setLineDash([])};for(let x=-8;x<=8;x++)c(x*62,-600,x*62,318,13);for(let x=-9;x<=5;x++)c(-600,x*62,600,x*62,13);c(0,-600,0,352,22),c(-740,322,740,322,18);let[h,d]=a(-172,-172),u=344*o;r.fillStyle=l("conc",24),r.fillRect(h,d,u,u);for(let x=0;x<46;x++){let y=(8+Math.random()*30)*o,m=h+Math.random()*u,p=d+Math.random()*u,M=r.createRadialGradient(m,p,0,m,p,y);M.addColorStop(0,"#1a181655"),M.addColorStop(1,"#1a181600"),r.fillStyle=M,r.fillRect(m-y,p-y,y*2,y*2)}for(let x=0;x<30;x++){r.strokeStyle="#1515173a",r.lineWidth=0.5*o;let y=h+Math.random()*u,m=d+Math.random()*u,p=30*o;r.beginPath(),r.moveTo(y,m),r.quadraticCurveTo(y+p,m+(Math.random()-0.5)*p,y+p*1.6,m+(Math.random()-0.5)*p*2),r.stroke(),r.beginPath(),r.moveTo(y,m+2*o),r.quadraticCurveTo(y+p,m+2*o,y+p*1.6,m+(Math.random()-0.5)*p*2),r.stroke()}r.strokeStyle="#6f6b6388",r.lineWidth=1;for(let x=0;x<=20;x++)r.beginPath(),r.moveTo(h+x*u/20,d),r.lineTo(h+x*u/20,d+u),r.moveTo(h,d+x*u/20),r.lineTo(h+u,d+x*u/20),r.stroke();r.strokeStyle="#e0a526",r.lineWidth=1.4*o,r.strokeRect(h+8,d+8,u-16,u-16);let _=new bs(s);return _.colorSpace=Kn,_.anisotropy=8,_}function Kc(e){let t=wf[e]||wf.dusk;for(let n of["top","mid","low","sea","sun"])ci[n].set(t[n]);return Ef.value=t.lit,es.uniforms.night.value=t.night,es.uniforms.cover.value=t.cover,es.uniforms.flash.value=0,Eo?.dispose(),Eo=Af.fromScene(Wc,0,0.1,100),t}var Rf=()=>Eo.texture;function Ao(e){let t=innerWidth<820,n=((te)=>()=>{te=te+1831565813|0;let L=Math.imul(te^te>>>15,1|te);return L=L+Math.imul(L^L>>>7,61|L)^L,((L^L>>>14)>>>0)/4294967296})(e.seed|0),i=Kc(e.hour),s=new Gi;s.environment=Eo.texture,s.environmentIntensity=0.62,s.fog=new Hr(i.fog,e.hour==="storm"?220:420,e.hour==="storm"?1500:2100);let r=new rn(66,1,0.3,4200),a=new Nt(new _s(3000,48,24),es);a.frustumCulled=!1,s.add(a);let o=new ea(...i.hemi),l=new Ms(...i.key);l.position.copy(Hc).multiplyScalar(700).add(Je(0,130,0)),l.castShadow=!0,Object.assign(l.shadow.camera,{left:-430,right:430,top:380,bottom:-380,near:50,far:1500}),l.shadow.mapSize.set(t?1024:2048,t?1024:2048),l.shadow.bias=-0.0006,l.shadow.normalBias=1.2,s.add(l,o);let c=[],h=(te)=>(c.push(te),te),d=h(new On(1500,1500,90,90));d.rotateX(-Math.PI/2),d.translate(0,0,-100);{let te=d.attributes.position;for(let L=0;L<te.count;L++){let ge=te.getX(L),be=te.getZ(L),Ce=Ci(ge)-be,rt=ut(Math.max(Math.abs(ge)-470,-be-470)/260,0,1);te.setY(L,Ce<0?-6:Ce<30?-3+Ce*0.1:rt*rt*150*Xc(ge*0.006,be*0.006))}d.computeVertexNormals()}let u=h(Hb(e.seed,e.foe)),_=h(new wi({map:u,roughness:0.95})),x=h(new jt(To.asphalt));x.wrapS=x.wrapT=_i,x.anisotropy=8,x.needsUpdate=!0,_.onBeforeCompile=(te)=>{te.uniforms.grain={value:x},te.fragmentShader=te.fragmentShader.replace("void main() {",`uniform sampler2D grain;
void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
 float gr = texture2D(grain, vMapUv * 190.).g * .6 + texture2D(grain, vMapUv * 47.).g * .4; diffuseColor.rgb *= mix(1., gr * 2.3, .75);`)};let y=new Nt(d,_);y.receiveShadow=!0,s.add(y);let m=h(new Gt({uniforms:{t:{value:0},sun:{value:Hc},deep:{value:ci.sea},low:{value:ci.low},mid:{value:ci.mid},top:{value:ci.top},sunC:{value:ci.sun},fogc:{value:s.fog.color}},vertexShader:"varying vec3 w; void main(){ vec4 p=modelMatrix*vec4(position,1.); w=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }",fragmentShader:`varying vec3 w; uniform float t; uniform vec3 sun,deep,low,mid,top,fogc,sunC; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      float H(vec2 p){return n(p*.045+t*.35)*1.6+n(p*.13-t*.5)*.7+n(p*.4+t*.9)*.28;} void main(){ vec3 v=normalize(cameraPosition-w); float D=length(cameraPosition-w),e=.6; float a=H(w.xz),b=H(w.xz+vec2(e,0)),c=H(w.xz+vec2(0,e)); float k=mix(1.,.12,smoothstep(60.,900.,D)); vec3 N=normalize(vec3((a-b)*k,e,(a-c)*k)); float F=.03+.97*pow(1.-max(dot(N,v),0.),5.); vec3 r=reflect(-v,N); float y=max(r.y,0.); vec3 s=mix(low,mid,smoothstep(0.,.16,y)); s=mix(s,top,smoothstep(.08,.55,y)); float g=max(dot(r,sun),0.); s+=sunC*(pow(g,240.)*7.+pow(g,20.)*.4); vec3 col=mix(deep+vec3(.0,.05,.06)*a*.4,s,F); col+=vec3(.7,.75,.75)*smoothstep(2.02,2.3,a)*.35*k; col=mix(col,fogc,smoothstep(500.,1900.,D)*.85); gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})),p=new Nt(h(new On(7000,7000)),m);p.rotation.x=-Math.PI/2,p.position.y=-1.4,s.add(p);let M=[[-92,70],[92,70],[-98,-40],[98,-40],[0,96],[-92,-122],[92,-122]],E=[],T=[],C=(te,L,ge,be,Ce)=>{let rt=te==="cash"?"cash_"+e.foe:Bb[te],R=hi(rt);R.scale.setScalar(be),R.rotation.y=Ce,R.position.set(L,0,ge),s.add(R),R.updateMatrixWorld(!0);let v=new _n().setFromObject(R),K={kind:te,name:te==="command"?e.base.name+(e.base.hq?" HQ":" command"):zb[te],g:R,box:v,c:v.getCenter(Je()),dead:!1,cd:2+n()*2};return E.push(K),K};if(C("command",0,-18,e.base.hq?4.4:3.3,0),[...e.base.build].sort((te,L)=>(L.lv||1)-(te.lv||1)).slice(0,5).forEach((te,L)=>C(te.kind,...M[L],te.kind==="sam"?4.6:3.7,0)),C("fuel",...M[5],3.8,0),C("radar",...M[6],4.8,0),!e.base.build.some((te)=>te.kind==="sam")&&e.level==="hard")C("sam",...M[4],4.6,0);let A={},g=(te,L,ge,be,Ce)=>(A[te]||=[]).push([L,ge,be,Ce]);for(let te=0;te<9;te++)for(let[L,ge,be]of[[-160+te*40,-174,0],[-160+te*40,174,0],[-174,-160+te*40,Math.PI/2],[174,-160+te*40,Math.PI/2]])if(!(ge>0&&be===0&&te===4))g("wall",L,ge,3.4,be);for(let[te,L]of[[-45,128],[48,134],[-142,12],[142,18],[-40,-138],[44,-142],[-148,-84],[146,-88],[-34,46],[36,52]])g("cont",te+n()*8-4,L,2.1+n()*0.5,Math.floor(n()*4)*Math.PI/2+(n()-0.5)*0.3);for(let te=-8;te<8;te++)for(let L=-9;L<5;L++){let ge=te*62+31,be=L*62+31;if(Math.abs(ge)<190&&Math.abs(be)<190)continue;if(n()<0.13){g("palm",ge-12,be+8,1.5+n(),n()*6),g("palm",ge+9,be-10,1.6+n(),n()*6);continue}let Ce=e.foe==="us",rt=Ce?n()<0.5&&be<190:n()<0.07,R=rt?n()<0.5?"tower1":"tower2":["town1","town2","town3"][Math.floor(n()*3)],v=Math.floor(n()*4)*Math.PI/2;if(rt)g(R,ge,be,1.7+n()*0.9,v);else for(let[K,fe]of[[-11,-11],[12,11]])g(["town1","town2","town3"][Math.floor(n()*3)],ge+K,be+fe,1.35+n()*0.55,v)}for(let te=-20;te<=20;te++){let L=te*31+n()*12;g("palm",L,Ci(L)-38-n()*10,1.7+n()*0.9,n()*6)}let S=new pt,F=new wn;for(let[te,L]of Object.entries(A)){let ge=jn[te],be=new Hi(ge.me.geometry,ge.me.material,L.length);if(L.forEach(([Ce,rt,R,v],K)=>{if(S.compose(Je(Ce,0,rt),F.setFromAxisAngle(Je(0,1,0),v),Je(R,R,R)),be.setMatrixAt(K,S.clone().multiply(ge.me.matrix)),te!=="palm"&&te!=="wall")T.push(ge.box.clone().applyMatrix4(S))}),/^to/.test(te)){let Ce=te[2]==="w"&&te[1]==="o"&&te.startsWith("town")?["#ffffff","#ffd9b8","#bfe3d6","#c9dcf5","#ffe9a8","#f3b9b0","#e8e4da"]:["#ffffff","#e9eef2","#f4e9da","#d5dde4"];L.forEach((rt,R)=>be.setColorAt(R,new Ie(Ce[Math.floor(n()*Ce.length)])))}be.castShadow=be.receiveShadow=!0,be.frustumCulled=!1,s.add(be),c.push(be)}let k=t?36:90,O=new Hi(jn.car.me.geometry,jn.car.me.material,k),J=Array.from({length:k},(te,L)=>({ax:L%2,l:(Math.floor(n()*15)-7)*62,p:n()*900-560,d:n()<0.5?1:-1,v:9+n()*12}));J.forEach((te,L)=>O.setColorAt(L,new Ie(["#ffffff","#c33a2c","#3c6ea8","#e0c04a","#62b0a2","#444a52"][L%6]))),O.frustumCulled=!1,s.add(O),c.push(O);let X=(te)=>{J.forEach((L,ge)=>{if(L.p+=L.d*L.v*te,L.p>300)L.p=-560;if(L.p<-560)L.p=300;let be=3.4*L.d,Ce=L.ax?L.p:L.l-be,rt=L.ax?L.l+be:L.p,R=Math.abs(Ce)<178&&Math.abs(rt)<178||rt>316;S.compose(Je(Ce,R?-20:0.1,rt),F.setFromAxisAngle(Je(0,1,0),L.ax?L.d>0?-Math.PI/2:Math.PI/2:L.d>0?Math.PI:0),Je(1.5,1.5,1.5)),O.setMatrixAt(ge,S.multiply(jn.car.me.matrix))}),O.instanceMatrix.needsUpdate=!0},j=[[-150,150],[150,150],[0,160],[-160,-20],[160,-20]].slice(0,{easy:2,normal:3,hard:5}[e.level]).map(([te,L])=>({p:Je(te,11,L),cd:n()*2,g:(()=>{let ge=hi("gun");return ge.scale.setScalar(3),ge.position.set(te,0,L),s.add(ge),ge})()}));Ft.shadowMap.needsUpdate=!0;let z=new Ji("#ffb070",0,160,1.6);s.add(z);let pe=Array.from({length:t?110:220},()=>{let te=new Qs(new ms({map:lr,transparent:!0,depthWrite:!1,opacity:0}));return te.visible=!1,s.add(te),c.push(te.material),{s:te,t:1,d:1,v:Je(),g:1,r:1,o:1,hot:0}}),Y=0,ue=new Ie(2.1,1.05,0.32),re=new Ie(1.8,0.5,0.12),ae=new Ie("#2b2724"),Ne=(te,L,ge,be,Ce,rt,R=1)=>{let v=pe[Y=(Y+1)%pe.length];v.s.position.copy(te),v.v.copy(L),v.t=0,v.d=ge,v.r=be,v.g=Ce,v.hot=rt,v.o=R,v.s.visible=!0,v.s.material.rotation=Math.random()*6,v.s.material.blending=rt>1?Fn:ki},Oe=[],de=[],ve=new Xt,Be=260,We=new Float32Array(Be*6),Xe=Array.from({length:Be},()=>({p:Je(0,-99,0),v:Je(),t:9}));ve.setAttribute("position",new an(We,3));let Pe=0,dt=new xs(ve,h(new Wi({color:new Ie(4,2.2,0.8),transparent:!0})));dt.frustumCulled=!1,s.add(dt),c.push(ve);let He=(te,L=1)=>{for(let be=0;be<26*L;be++){let Ce=Je(Math.random()-0.5,Math.random()*0.9,Math.random()-0.5).normalize();Ne(te.clone().addScaledVector(Ce,4*L),Ce.clone().multiplyScalar((14+Math.random()*30)*L),0.5+Math.random()*0.7,12*L,26*L,be%3?2:1)}for(let be=0;be<18*L;be++){let Ce=Je(Math.random()-0.5,0.4+Math.random(),Math.random()-0.5);Ne(te,Ce.multiplyScalar(16*L),2.4+Math.random()*2,12*L,20*L,0,0.8)}for(let be=0;be<90*L;be++){let Ce=Xe[Pe=(Pe+1)%Be];Ce.p.copy(te),Ce.v.set(Math.random()-0.5,Math.random()*0.9,Math.random()-0.5).normalize().multiplyScalar(40+Math.random()*120*L),Ce.t=0}let ge=new Nt(new Jr(0.86,1,56),new vn({color:new Ie(2.4,1.7,1),transparent:!0,side:bn,depthWrite:!1}));ge.rotation.x=-Math.PI/2,ge.position.copy(te).setY(Math.max(2,te.y*0.4)),s.add(ge),Oe.push({m:ge,t:0,r:90*L}),z.position.copy(te).setY(te.y+14),z.intensity=11000*L},Ye=Sf(),Ke=null,Ze=0,gt=0,bt=1,Ct=()=>{Ze=innerWidth,gt=innerHeight,bt=Math.min(devicePixelRatio||1,t?1.4:1.6),Ft.setPixelRatio(bt),Ft.setSize(Ze,gt,!1),r.aspect=Ze/gt,r.updateProjectionMatrix();for(let ge of[e.hud])ge.width=Ze*bt,ge.height=gt*bt;let te=e.lens===1,L=te?Math.min(bt,760/gt):bt;if(Ft.setPixelRatio(bt),Qi?.dispose?.(),Qi=new ca(Ft,new Yt(Ze*L,gt*L,{type:tn,samples:t?0:4})),Qi.addPass(new ha(s,r)),!t)Tf=new Ri(new Ve(Ze/2,gt/2),0.3,0.45,1.05),Qi.addPass(Tf);Ke=Mf(Ye.c,i.ex*(e.lens===0?i.night?2.1:1.15:i.night?1.25:1)),Ke.uniforms.mode.value=e.lens,Ke.uniforms.res.value.set(Ze*bt,gt*bt),Qi.addPass(Ke),Ye.fit(Ze/gt)};Ct(),addEventListener("resize",Ct);let Lt=2.5,ft=null,wt=t?260:700;if(e.hour==="storm"){let te=h(new Xt),L=new Float32Array(wt*6);for(let ge=0;ge<wt;ge++){let be=(Math.random()-0.5)*120,Ce=Math.random()*60-20,rt=(Math.random()-0.5)*120;L.set([be,Ce,rt,be+0.5,Ce+3.2,rt],ge*6)}te.setAttribute("position",new an(L,3)),ft=new xs(te,h(new Wi({color:"#b8d0dc",transparent:!0,opacity:0.32}))),ft.frustumCulled=!1,s.add(ft)}function Pt(te){if(!ft)return;let L=ft.geometry.attributes.position;for(let be=0;be<wt;be++){let Ce=L.getY(be*2)-95*te;if(Ce<-30)Ce+=60;L.setY(be*2,Ce),L.setY(be*2+1,Ce+3.2)}L.needsUpdate=!0,ft.position.copy(r.position);let ge=es.uniforms.flash;if(ge.value=Math.max(0,ge.value-te*3.4),(Lt-=te)<0)Lt=3+Math.random()*7,ge.value=Zt?0.2:1,setTimeout(()=>e.sound("far",1),300+Math.random()*900);o.intensity=i.hemi[2]+ge.value*3.2}let vt=[];if(i.night)for(let te=0;te<5;te++){let L=h(new tr(16,0.8,420,20,1,!0).translate(0,210,0)),ge=new Nt(L,h(new Gt({transparent:!0,depthWrite:!1,side:bn,blending:Fn,vertexShader:"varying vec3 n,v; varying float y; void main(){ y=uv.y; vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-p.xyz); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 n,v; varying float y; void main(){ float f=pow(abs(dot(normalize(n),normalize(v))),2.4); gl_FragColor=vec4(vec3(.55,.7,1.)*f*(1.-y)*.32,1.); }"})));ge.position.set([-150,150,-150,150,0][te],2,[140,140,-140,-140,160][te]),ge.rotation.order="YXZ",s.add(ge),vt.push({m:ge,p:n()*9})}let Wt=(te)=>{for(let L of vt)L.p+=te*0.5,L.m.rotation.set(0.45+Math.sin(L.p*1.3)*0.3,L.p+Math.sin(L.p*0.7),0)};function B(te){Pt(te),X(te),Wt(te);for(let L of pe){if(L.t>=L.d){if(L.s.visible)L.s.visible=!1;continue}L.t+=te;let ge=L.t/L.d;if(L.s.position.addScaledVector(L.v,te),L.v.multiplyScalar(1-1.9*te),!L.hot)L.v.y+=5*te;L.s.scale.setScalar(L.r+L.g*Math.sqrt(ge));let be=L.s.material.color;L.hot>1?be.copy(ue).lerp(re,ge):L.hot?be.copy(re).lerp(ae,Math.min(1,ge*1.6)):be.copy(ae),L.s.material.opacity=L.o*(L.hot>1?(1-ge)*0.42:(1-ge)*0.75)}for(let L=0;L<Be;L++){let ge=Xe[L];if(ge.t+=te,ge.t<1.6)ge.v.y-=55*te,ge.p.addScaledVector(ge.v,te);else ge.p.y=-99;We.set([ge.p.x,ge.p.y,ge.p.z,ge.p.x-ge.v.x*0.03,ge.p.y-ge.v.y*0.03,ge.p.z-ge.v.z*0.03],L*6)}ve.attributes.position.needsUpdate=!0;for(let L of Oe)if(L.t+=te/0.8,L.m.scale.setScalar(1+L.r*Math.sqrt(L.t)),L.m.material.opacity=Math.max(0,1-L.t)*0.7,L.t>1)s.remove(L.m),L.m.geometry.dispose(),L.m.material.dispose();for(let L=Oe.length;L--;)if(Oe[L].t>1)Oe.splice(L,1);for(let L of de)if((L.t-=te)<=0)L.t=0.09,Ne(L.p.clone().add(Je((Math.random()-0.5)*14,0,(Math.random()-0.5)*14)),Je(5,13,0),3.4,7,17,Math.random()<0.35?1:0,0.6);for(let L of E){if(L.sink!==void 0&&L.sink<1){if(L.sink+=te*1.4,L.g.scale.y=L.g.scale.x*(1-0.52*Math.min(1,L.sink)),L.g.rotation.z=0.07*L.sink,L.sink>=1)Ft.shadowMap.needsUpdate=!0}if(L.kind==="radar"&&!L.dead)L.g.rotation.y+=te*0.7}z.intensity*=Math.exp(-te*5)}return Ft.toneMappingExposure=i.ex,{osd:Ye,get lens(){return Ke.uniforms},small:t,rnd:n,scene:s,cam:r,targets:E,solids:T,guns:j,keep:h,trash:c,glow:z,emit:Ne,burst:He,fires:de,tick:B,draw:(te)=>{es.uniforms.t.value=m.uniforms.t.value=te,a.position.copy(r.position),Ke.uniforms.t.value=te%600,Ke.osd.needsUpdate=!0,Qi.render()},end:()=>{removeEventListener("resize",Ct);for(let te of c)te.dispose?.();Qi?.dispose?.(),Qi=null,Lt=1e9},hour:i,get W(){return Ze},get H(){return gt},get dpr(){return bt}}}var Wb=180/Math.PI,Ro=(e,t)=>String(e).padStart(t,"0");async function Vb(e){await Ts(),cr(e.canvas),e.lens=1;let t=Ao(e),{small:n,rnd:i,scene:s,cam:r,targets:a,solids:o,guns:l,keep:c,trash:h,emit:d,burst:u,fires:_,osd:x}=t;e.hud.width=e.hud.height=1;let y=hi("drone"),m=y.children[0];m.material=m.material.clone(),m.material.color.set(e.foe==="us"?"#ff4a3c":"#5a9dff").multiplyScalar(5),m.material.roughness=1,m.material.envMapIntensity=0.5,h.push(m.material),y.scale.setScalar(1.5),m.castShadow=!1,s.add(y);let p=[],M=[],E=[],T=c(new qi(0.3,0.3,9)),C=c(new vn({color:new Ie(6,2.8,0.8)})),A={x:0,y:0,boost:!1},g={},S=null,F=null,k=(W)=>{let Te=W.key.toLowerCase();if(g[Te]=W.type==="keydown",W.type==="keydown"&&!W.repeat&&Te==="f")Ee();if([" ","arrowup","arrowdown","arrowleft","arrowright"].includes(Te))W.preventDefault()},O=(W)=>{if(W.pointerType==="touch"){if(W.pointerId===S)A.x=ut((W.clientX-F[0])/70,-1,1),A.y=ut((W.clientY-F[1])/70,-1,1)}else A.x=ut((W.clientX/t.W-0.5)*2.6,-1,1),A.y=ut((W.clientY/t.H-0.5)*2.6,-1,1)},J=(W)=>{if(W.pointerType==="touch"){if(S===null)S=W.pointerId,F=[W.clientX,W.clientY]}else if(W.button===0)A.boost=!0;else Ee()},X=(W)=>{if(W.pointerId===S)S=null,A.x=A.y=0;if(W.pointerType!=="touch")A.boost=!1},j=(W)=>W.preventDefault();addEventListener("keydown",k),addEventListener("keyup",k),addEventListener("pointermove",O),e.hud.addEventListener("pointerdown",J),addEventListener("pointerup",X),addEventListener("pointercancel",X),e.hud.addEventListener("contextmenu",j);let z=Je(),pe=Je(0,0,-1),Y=Je(),ue=new wn,re=new ni(0,0,0,"YXZ"),ae=0,Ne=0,Oe=0,de=0,ve=3,Be=2,We=30,Xe=0,Pe="fly",dt=0,He=0,Ye=0,Ke=0,Ze=0,gt=0,bt=0,Ct=0,Lt=0,ft=1,wt=0,Pt=1,vt=0,Wt=!1,B=null,$t="",st=0,te=1,L="",ge=0,be=Je(),Ce=0,rt=0,R=0,v=0,K=0,fe=[],ce=(W,Te=1.4)=>{L=W,ge=Te},Se=()=>{Xe++,z.set((Xe-2)*-80+(Xe===1?40:0),58,qc),ae=0,Ne=-0.03,Oe=0,de=80,ve=3,Be=2,We=30,Pe="fly",ft=1,y.visible=!0,B=null,vt=1,Ze=0;for(let W of p)s.remove(W.g);p.length=0;for(let W of a)W.near=1e9;e.loop("static",!1),e.loop("fpv",!0,1),ce(Xe===1?n?"DRAG TO STEER":"MOUSE STEERS  CLICK BOOST  F FLARE":`DRONE ${Xe} OF 3`,3)};function Ee(){if(Pe!=="fly"||Be<1)return;Be--,e.sound("flare");for(let W=0;W<8;W++)E.push({p:z.clone(),v:Je((Math.random()-0.5)*50,6+Math.random()*16,30*Math.random()).addScaledVector(pe,40),t:0});for(let W of p)if(W.p.distanceTo(z)<340)W.bait=E.at(-1)}function Z(W,Te){if(Pe="snow",dt=0,$t=W,B=Te||null,be.copy(Te?Te.c:z),y.visible=!1,e.loop("fpv",!1),e.loop("static",!0,1),e.sound("tvoff",1),Ce=Math.random()*6,fe.push(Te?Te.kind:null),Te)Te.dead=!0}function he(){Pe="see",dt=0,e.loop("static",!1);let W=B;if(W){let Te=e.hit(W.kind),se=Math.round(20+Ze*12);bt+=Te,gt+=se,L=`-${Math.round(Te)}`,u(W.c.clone(),W.kind==="fuel"?2.1:1.6),He=1,e.sound("boom",1),setTimeout(()=>{if(!Wt)e.sound("rubble",0.9)},420);let at=W.g.children[0];at.material=at.material.clone(),at.material.color.setScalar(0.12),at.material.onBeforeCompile=()=>{},h.push(at.material),W.sink=0,_.push({p:W.c.clone().setY(W.box.max.y*0.4),t:0},{p:W.c.clone().add(Je(9,0,5)).setY(3),t:0});for(let Dt=1;Dt<(W.kind==="fuel"?6:3);Dt++)setTimeout(()=>{if(!Wt)u(W.c.clone().add(Je((Math.random()-0.5)*40,Math.random()*14,(Math.random()-0.5)*40)),0.7+Math.random()*0.6),He=0.7,e.sound("boom",0.55)},Dt*260)}else u(be.clone(),0.8),e.sound("far",0.8)}function Re(){Wt=!0,cancelAnimationFrame(_e),e.loop("fpv",!1),e.loop("static",!1),removeEventListener("keydown",k),removeEventListener("keyup",k),removeEventListener("pointermove",O),removeEventListener("pointerup",X),removeEventListener("pointercancel",X),e.hud.removeEventListener("pointerdown",J),e.hud.removeEventListener("contextmenu",j),t.end()}function $e(){if(Wt)return;Re(),e.done({results:fe,cash:gt,dmg:bt})}let N=0,ie=(W)=>{if(Ye<N)return;if(N=Ye+0.45,ve-=W,vt=1,He=1.2,e.sound("hit",0.9),ve<=0)Z("shot")};function xe(W){let Te={easy:0.7,normal:1,hard:1.35}[e.level];if(Ke+=W,Pe==="fly"){let se=(g.d||g.arrowright?1:0)-(g.a||g.arrowleft?1:0),at=(g.s||g.arrowdown?1:0)-(g.w||g.arrowup?1:0),Dt=se||Math.sign(A.x)*Math.abs(A.x)**1.3,An=at||Math.sign(A.y)*Math.abs(A.y)**1.3,ct=(A.boost||g[" "]||g.shift||e.boost?.())&&ft>0.02;ft=ut(ft+(ct?-0.3:0.15)*W,0,1),wt+=((ct?1:0)-wt)*Math.min(1,W*5),rt+=W*(22+wt*40),v+=((Math.random()-0.5)*2.4-v)*W*7,K+=((Math.random()-0.5)*2.4-K)*W*7;let it=t.hour.wind?2.6:1;if(ae-=(Dt*1.42+v*0.05*it)*W,Ne=ut(Ne+(-An*1.05+K*0.035*it-Ne)*W*3,-1.15,0.75),Oe+=(-Dt*1+v*0.07*it-Oe)*Math.min(1,W*6),de+=(80+wt*62-Ne*26-de)*Math.min(1,W*2),pe.set(-Math.sin(ae)*Math.cos(Ne),Math.sin(Ne),-Math.cos(ae)*Math.cos(Ne)),z.addScaledVector(pe,de*W),t.hour.wind)z.x+=(Math.sin(Ye*0.7)+Math.sin(Ye*1.9+2))*6*W;if(z.y>190)z.y=190;e.loop("fpv",!0,0.92+wt*0.5+Math.abs(Dt)*0.2+Math.max(0,-Ne)*0.25);let Ut=z.y<Vc,Qt=1e9;for(let ht of a)if(!ht.dead)Qt=Math.min(Qt,ht.box.distanceToPoint(z));let nn=ut(1-(3-ve)*0.16-(z.y<9?0.14:0)-ut((70-Qt)/70,0,1)*0.2-(t.hour.wind?0.13:0),0.1,1);if(Pt+=(nn-Pt)*W*3,vt=Math.max(0,vt-W*1.9),Math.random()<W*(0.22+(1-Pt)))vt=Math.max(vt,0.3+Math.random()*0.4);if((We-=W)<=0)return Z("fuse");Lt-=W,R-=W;for(let ht of a)if(!ht.dead){let At=ht.box.distanceToPoint(z);if(At<2.4||At<7.5&&At>ht.near)return Z("target",ht);ht.near=At}let un=z.z<Ci(z.x)?0:-1;if(z.y<un+1.6){let ht=a.filter((At)=>!At.dead&&At.box.distanceToPoint(z)<11)[0];return ht?Z("target",ht):Z(z.z>Ci(z.x)?"sea":"ground")}for(let ht of o){let At=ht.distanceToPoint(z);if(At<1.3)return Z("building");if(At<7&&Lt<=0)Lt=0.7,Ze++,gt+=6,vt=Math.max(vt,0.35),He=Math.max(He,0.5),ce(`CLOSE CALL X${Ze}  +$6`,0.8),e.sound("pass",0.7,1.2)}for(let ht of a)if(ht.kind==="sam"&&!ht.dead&&!e.jam&&(ht.cd-=W*Te)<=0&&!Ut&&ht.c.distanceTo(z)<760){ht.cd=4;let At=hi("cruise");At.scale.setScalar(1.3);let Q=ht.c.clone().setY(16);At.position.copy(Q),s.add(At),p.push({g:At,p:Q,v:z.clone().sub(Q).normalize().multiplyScalar(60).add(Je(0,40,0)),t:0}),e.sound("launch",0.8),u(Q.clone().setY(6),0.35)}for(let ht of l){let At=ht.p.distanceTo(z);if(At<600)ht.g.rotation.y=Math.atan2(z.x-ht.p.x,z.z-ht.p.z);if(At<(Ut?240:560)&&(ht.cd-=W*Te)<=0){if(ht.n=(ht.n||0)+1,ht.cd=ht.n%9?0.075:1.1,ht.n%9===1)e.sound("gun",ut(1.1-At/560,0.15,0.8));let Q=At/300,le=z.clone().addScaledVector(pe,de*Q).add(Je((Math.random()-0.5)*At*0.1,(Math.random()-0.5)*At*0.08,(Math.random()-0.5)*At*0.1)),we=new Nt(T,C),tt=le.sub(ht.p).normalize().multiplyScalar(300);we.position.copy(ht.p),we.lookAt(ht.p.clone().add(tt)),s.add(we),M.push({m:we,v:tt,t:0})}}if(!Ut&&Math.hypot(z.x,z.z)<760&&(te-=W*Te)<=0){te=0.22+Math.random()*0.4;let ht=z.clone().addScaledVector(pe,60+Math.random()*90).add(Je((Math.random()-0.5)*70,(Math.random()-0.5)*46,0));d(ht,Je(),0.16,5,9,2);for(let Q=0;Q<5;Q++)d(ht.clone().add(Je((Math.random()-0.5)*5,(Math.random()-0.5)*5,0)),Je((Math.random()-0.5)*8,2,0),2.2,4,9,0,0.95);let At=ht.distanceTo(z);if(e.sound("far",ut(1.1-At/170,0.15,0.9),1.3),At<75)He=Math.max(He,0.55),vt=Math.max(vt,0.22)}if(z.z<-390||Math.abs(z.x)>620||z.z>qc+160){if(We>5)We=5,ce("TURN BACK  LINK RANGE",1.6)}}else if(dt+=W,Pe==="snow"&&dt>(B?0.5:0.75))he();else if(Pe==="see"&&dt>(B?3:1.5)){if(Xe>=3||a.every((se)=>se.dead))return $e();Se()}Ct=0;for(let se of p){se.t+=W;let at=se.bait&&se.bait.t<2.5?se.bait.p:Pe==="fly"?z:se.p.clone().add(se.v),Dt=Y.copy(at).sub(se.p).normalize(),An=Math.min(150,60+se.t*48);se.v.normalize().lerp(Dt,ut((se.t<0.5?0.5:1.75)*W,0,1)).normalize().multiplyScalar(An),se.p.addScaledVector(se.v,W),se.g.position.copy(se.p),se.g.lookAt(se.p.clone().sub(se.v)),d(se.p.clone(),Je(0,1,0),1.1,1.4,5,Math.random()<0.3?2:0,0.6);let ct=se.p.distanceTo(z);if(Pe==="fly"&&!se.bait)Ct=Math.max(Ct,ut(1-ct/480,0.05,1));if(Pe==="fly"&&ct<6)se.t=99,Z("shot");else if(se.t>8||se.p.y<1||se.bait&&se.p.distanceTo(se.bait.p)<8){if(u(se.p.clone(),0.5),e.sound("boom",0.3),se.t=99,Pe==="fly")Ze++,gt+=15,ce("MISSILE DODGED  +$15",1)}if(se.t>=99)s.remove(se.g)}for(let se=p.length;se--;)if(p[se].t>=99)p.splice(se,1);for(let se of M){if(se.t+=W,se.m.position.addScaledVector(se.v,W),Pe==="fly"){let at=se.m.position.distanceTo(z);if(at<2.8)se.t=9,ie(1);else if(at<9&&R<=0)R=0.16,e.sound("whiz",0.8),vt=Math.max(vt,0.22)}if(se.t>2.4||se.m.position.y<0){if(se.m.position.y<0)d(se.m.position.clone(),Je(0,9,0),0.6,1.5,4,0,0.6);se.t=9}if(se.t>=9)s.remove(se.m)}for(let se=M.length;se--;)if(M[se].t>=9)M.splice(se,1);for(let se of E)if(se.t+=W,se.v.y-=16*W,se.p.addScaledVector(se.v,W),se.t<2.5)d(se.p.clone(),Je(),0.25,2,1,2),d(se.p.clone(),Je(0,2,0),0.9,1,4,0,0.5);while(E[0]?.t>3)E.shift();t.tick(W)}function Ae(W){He=Math.max(0,He-W*1.7);let Te=t.lens;if(Pe==="see"){let se=Ce+dt*0.09,at=215-dt*9;r.position.set(be.x+Math.sin(se)*at,be.y+150,be.z+Math.cos(se)*at);let Dt=Zt?0:He*2.4+0.25;if(Y.copy(be).add(Je(Math.sin(Ye*1.7)*Dt,Math.sin(Ye*2.3)*Dt,0)),r.up.set(0,1,0),r.lookAt(Y),r.fov+=((dt<0.9?30:19)-r.fov)*Math.min(1,W*7),dt<W*2)r.fov=30}else{let se=Zt?0:0.0035+wt*0.004+He*0.05;re.set(Ne-0.06+(Math.random()-0.5)*se,ae+(Math.random()-0.5)*se,Oe+(Math.random()-0.5)*se),ue.setFromEuler(re),y.position.copy(z),y.quaternion.copy(ue),r.quaternion.copy(ue),r.position.copy(z).add(Y.set(0,0.86,1.25).applyQuaternion(ue)),r.fov=(n?88:80)+wt*12,y.visible=Pe==="fly"}r.near=0.15,r.updateProjectionMatrix(),Te.mode.value=Pe==="snow"?3:Pe==="see"?2:1,Te.sig.value=ut(Pt-vt*0.75,0,1),Te.kick.value=Zt?0:Math.max(0,He-0.5)*0.3}function Le(W){x.clear();let{W:Te,H:se}=x,at=x.x,Dt=Te<420,An=Dt?20:25,ct=(je,Me,et,f,I=An)=>x.text(je,Me,et,I,f),it=Te/2,Ut=Math.sin(Ye*12)>0;if(ge-=W,Pe==="snow"){if(dt>0.08)ct("NO SIGNAL",it,se/2,"center",40),ct({target:"IMPACT",ground:"TERRAIN",sea:"WATER",building:"OBSTACLE  NO SCORE",shot:"SHOT DOWN",fuse:"BATTERY EMPTY"}[$t],it,se/2+34,"center");return}if(Pe==="see"){x.line(it-90,se/2,it-26,se/2),x.line(it+26,se/2,it+90,se/2),x.line(it,se/2-70,it,se/2-26),x.line(it,se/2+26,it,se/2+70);for(let[Me,et]of[[-1,-1],[1,-1],[1,1],[-1,1]])x.line(it+Me*120,se/2+et*66,it+Me*120,se/2+et*90,it+Me*92,se/2+et*90);if(ct(Dt?"OBSERVER  WHT":"OBSERVER 2   WHT HOT",18,34),ct("RNG 1.9 KM",Te-18,34,"right"),ct(e.base.name.toUpperCase(),18,se-22),ct(De(),Te-18,se-22,"right"),ct(B?"HIT CONFIRMED":"NO DAMAGE SEEN",it,se-84,"center",Dt?30:38),B)ct(`${B.name.toUpperCase()}  ${L}`,it,se-56,"center");ze(it,Dt?62:30);return}let Qt=Math.round(Math.hypot(z.x,z.z)),nn=(-ae*Wb%360+360)%360,un=e.base.lat-z.z/111320,ht=e.base.lon+z.x/102000,At=(je,Me,et)=>`${Ro(Math.floor(Math.abs(je)),2)}.${(Math.abs(je)%1*60).toFixed(4).padStart(7,"0")}'${je<0?et:Me}`;if(ct(`SPD ${Math.round(de)}`,16,30),!Dt)ct(`DST ${Qt}`,Te*0.23,30),ct(`COG ${Ro(Math.round(nn),3)}`,Te*0.62,30);ct(`ALT ${Math.round(z.y)}`,Te-16,30,"right"),ct(De(),16,58),ze(it,24);for(let je=0;je<3;je++){let Me=44+je*15;if(x.box(Te-62,Me,42,10),je>=3-ve)at.fillStyle="#fff",at.fillRect(Te-60,Me+2,39,7)}ct(`FLR ${Be}`,Te-74,62,"right");let Q=(je,Me,et,f,I)=>{let V=se/2-14;for(let w=-4;w<=4;w++){let P=(Math.round(et/f)+w)*f,U=V-(P-et)/f*24;if(Math.abs(U-V)>92)continue;if(x.line(je,U,je+Me*(P%(f*2)?7:13),U),!(P%(f*2))&&P>=0&&Math.abs(U-V)>17)ct(String(P),je+Me*-8,U+7,Me>0?"right":"left",Dt?17:21)}let b=String(Math.round(et));at.fillStyle="#000b",at.fillRect(Me>0?je-54:je+4,V-13,50,26),x.box(Me>0?je-54:je+4,V-13,50,26),ct(b,Me>0?je-10:je+48,V+8,"right",24)};if(!Dt)Q(84,1,de,10),Q(Te-84,-1,z.y,10);at.save(),at.translate(it,se/2-14),at.rotate(Oe);let le=ut(Ne*210,-120,120);x.line(-120,le,-46,le),x.line(46,le,120,le),at.restore(),x.line(it-16,se/2-14,it-5,se/2-14),x.line(it+5,se/2-14,it+16,se/2-14),x.line(it,se/2-26,it,se/2-19),x.box(it-2,se/2-16,4,4);let we=se-62;x.line(it-130,we,it+130,we);for(let je=-7;je<=7;je++){let Me=Math.round(nn/15)*15+je*15,et=it+(Me-nn)*2.1;if(Math.abs(et-it)>128)continue;x.line(et,we,et,we-(Me%45?5:10));let f={0:"N",90:"E",180:"S",270:"W"}[(Me+360)%360];if(f)ct(f,et,we-13,"center",22)}if(x.line(it-6,we+11,it,we+3,it+6,we+11),Dt)ct(`DST ${Qt}`,16,se-176),ct(`${Math.round(ft*100)}%`,16,se-152);else ct(At(un,"N","S"),16,se-46),ct(At(ht,"E","W"),Te-16,se-46,"right"),ct(`AMP ${(8+wt*21+Math.random()*1.4).toFixed(1)}`,16,se-18),ct(`MAH ${Math.round(410+rt)}`,Te-16,se-18,"right"),ct(`THR ${Math.round(ft*100)}%`,it,se-18,"center",21);let tt=null,kt=1e9,ot=(je)=>{let Me=je.c.clone().project(r);return Me.z>1?null:[(Me.x*0.5+0.5)*Te,(-Me.y*0.5+0.5)*se]};for(let je of a)if(!je.dead){let Me=ot(je);if(!Me)continue;let et=Math.hypot(Me[0]-it,Me[1]-se/2+14);if(et<kt)kt=et,tt=je}for(let je of a){if(je.dead)continue;let Me=ot(je);if(!Me||Me[0]<8||Me[0]>Te-8||Me[1]<70||Me[1]>se-90)continue;let et=je.c.distanceTo(z),f=ut(2600/et,6,40);if(je===tt){for(let[I,V]of[[-1,-1],[1,-1],[1,1],[-1,1]])x.line(Me[0]+I*f,Me[1]+V*f*0.4,Me[0]+I*f,Me[1]+V*f,Me[0]+I*f*0.4,Me[1]+V*f);ct(`${je.name.toUpperCase()} ${Math.round(et)}`,Me[0],Me[1]-f-9,"center",21)}else if(x.line(Me[0]-4,Me[1],Me[0],Me[1]-5,Me[0]+4,Me[1],Me[0],Me[1]+5,Me[0]-4,Me[1]),je.kind==="sam")ct("SAM",Me[0],Me[1]-9,"center",18)}if(z.y<Vc)ct("BELOW RADAR",it,86,"center",21);if(We<9&&Ut)ct(`LAND NOW  ${Math.ceil(We)}`,it,se-104,"center");if(Pt<0.55&&Ut)ct("RSSI LOW",it,110,"center",21);if(Ct>0){if(Math.sin(Ye*(10+Ct*26))>0)ct("MISSILE",it,138,"center",40);if((st-=W)<=0)st=0.5-Ct*0.38,e.sound("lock",0.5);let je=p.find((Me)=>!Me.bait);if(je){let Me=je.p.clone().sub(z).applyAxisAngle(Je(0,1,0),-ae),et=Math.atan2(Me.x,-Me.z),I=it+Math.sin(et)*118,V=se/2-14-Math.cos(et)*118;x.line(I,V,I-Math.sin(et-0.5)*18,V+Math.cos(et-0.5)*18,I-Math.sin(et+0.5)*18,V+Math.cos(et+0.5)*18,I,V)}}else if(ge>0)ct(L,it,138,"center",Dt?21:27);if(gt)ct(`+$${gt}`,it,58,"center",21)}let De=()=>`${Ro(Math.floor(Ke/60),2)}:${Ro(Math.floor(Ke%60),2)}`,ze=(W,Te)=>{for(let se=0;se<3;se++){let at=W-26+se*26,Dt=fe[se];if(x.box(at-7,Te-8,14,14),Dt)x.x.fillStyle="#fff",x.x.fillRect(at-4,Te-5,9,9);else if(Dt===null)x.line(at-4,Te-5,at+4,Te+3)}},_e=0,Qe=performance.now(),Fe=(W)=>{_e=requestAnimationFrame(Fe);let Te=Math.min(0.05,(W-Qe)/1000);if(Qe=W,document.hidden||e.paused?.())return;if(Ye+=Te,xe(Te),Wt)return;Ae(Te),Le(Te),t.draw(Ye)};return Se(),_e=requestAnimationFrame(Fe),{stop:Re,flare:Ee,dbg:{P:z,targets:a,solids:o,set(W,Te=0,se=0){z.copy(W),ae=Te,Ne=se;for(let at of a)at.near=1e9},info:()=>Ft.info.render,get mode(){return Pe},get results(){return fe}}}}var qb={drone:96,ace:100,cruise:165,hyper:300},Xb={drone:10.5,ace:13,cruise:11,hyper:13},Kb={drone:1,ace:5,cruise:3,hyper:4},jc=900,jb=2;async function Yb(e){await Ts(),cr(e.canvas),e.foe=e.base.side,e.lens=0;let t=Ao(e),{small:n,rnd:i,scene:s,cam:r,targets:a,keep:o,trash:l,emit:c,burst:h,fires:d}=t,u=0,_=224,x=hi("tower2");x.scale.setScalar(2.1),x.position.set(u,0,_-6),x.rotation.y=Math.PI,s.add(x);let y=new _n().setFromObject(x).max.y-3.2,m=hi("nest");m.scale.setScalar(1.25),m.position.set(u,y,_),s.add(m);let p=new Sn,M=hi("gunb");p.position.set(u,y+4.6,_),M.scale.setScalar(1.05),p.add(M),p.rotation.order="YXZ",s.add(p);for(let Q of t.guns)Q.cd=i();Ft.shadowMap.needsUpdate=!0,r.near=0.25;let E=new Ji("#ffb35c",0,70,1.5);E.position.set(0,1.4,6.5),p.add(E);let T=o(new qi(0.24,0.24,12)),C=o(new vn({color:new Ie(7,3.4,1)})),A=o(new vn({color:new Ie(6,1.1,0.5)})),g=o(new ms({map:lr,color:new Ie(9,2.6,0.8),transparent:!0,blending:Fn,depthWrite:!1})),S=[],F=[],k=[],O=[],J=[],X=o(new tr(0.05,0.05,0.3,6)),j=o(new wi({color:"#d9a441",metalness:1,roughness:0.3})),z={};for(let Q of e.wave)z[Q]=(z[Q]||0)+1;let pe=Object.entries(z).flatMap(([Q,le])=>Array(Q==="drone"?ut(le*jb,12,26):le).fill(Q)),Y=pe.length,ue=p.position,re=[],ae=(Q,le,we,tt=0)=>Je(ue.x+Math.sin(Q)*le+Math.cos(Q)*tt,we,ue.z+Math.cos(Q)*le-Math.sin(Q)*tt);function Ne(Q,le,we,tt,kt){let ot=Math.sign(le)||1,je=we-(tt-1)/2,Me=ue.y;if(Q==="dive"){let f=je*34,I=we*62;return[ae(le,640+I,Me+125,f),ae(le,430,Me+125,f),ae(le,300,Me+107.5,f*0.8),ae(le,150,Me+53.75,f*0.4),ue.clone()]}if(Q==="low"){let et=(we%2?1:-1)*Math.ceil(we/2),f=et*40,I=we*55,V=Math.min(30,Me*0.6);return[ae(le,660+I,V,f),ae(le,420,V,f),ae(le,250,V+(Me-V)*0.12,f*0.8),ae(le,120,V+(Me-V)*0.56,f*0.38),ue.clone()]}if(Q==="cross"){let et=we*56;return[ae(ot*0.8,640+et,Me+62),ae(ot*0.62,430,Me+58),ae(ot*0.1,265,Me+46),ae(-ot*0.62,205,Me+34),ae(-ot*1.45,170,Me+22),kt.c.clone()]}if(Q==="cruise"){let et=ot*(46+we*16);return[ae(le,1250+we*190,34,et),ae(le,600,34,et),ae(le,260,Me+4,et),ae(le,0,Me+16,et),kt.c.clone()]}return[ae(le,1900+we*420,700),ae(le,1000,380),kt.c.clone()]}function Oe(Q,le,we,tt){let kt={w:Q,n:le,kind:we,a:tt,list:[]};re.push(kt);for(let ot=0;ot<le;ot++){let je=a[Math.floor(i()*a.length)],Me=new hc(Ne(we,tt,ot,le,je),!1,"centripetal");Me.arcLengthDivisions=400;let et={w:Q,kind:we,t:je,c:Me,L:Me.getLength(),s:0,k:1,roll:0,lead:!ot,p:Me.getPoint(0),v:Je(),hp:Kb[Q],wait:1e9,g:null,dead:!1,passed:!1,diving:!1,cd:0.8};k.push(et),kt.list.push(et)}}{let Q=pe.filter((ot)=>ot==="drone").length,le=0,we=i()<0.5?-1:1,tt=["dive","low","cross"],kt=["ace","cruise","hyper"].flatMap((ot)=>{let je=z[ot]||0;return Array.from({length:Math.ceil(je/2)},(Me,et)=>[ot,Math.min(2,je-et*2)])});while(Q>0||kt.length){if(Q>0){let ot=Math.min(Q,le<1?3:le<3?4:5);if(Q-ot<2)ot=Q;Q-=ot,Oe("drone",ot,tt[le%3],we*(0.12+i()*0.42)),we=-we,le++}if(kt.length&&(le>1||Q<=0)){let[ot,je]=kt.shift();Oe(ot,je,ot==="ace"?"dive":ot,we*(0.1+i()*0.35)),we=-we}}}let de=0,ve=0,Be="",We=0,Xe={drone:"DRONES",ace:"HEAVY DRONES",cruise:"CRUISE MISSILES",hyper:"HYPERSONIC"},Pe={dive:"HIGH",low:"LOW",cross:"CROSSING",cruise:"LOW, FAST",hyper:"FROM ABOVE"},dt=e.hud.getContext("2d"),He={x:0,y:-0.1,fire:!1},Ye=null,Ke=null,Ze=0,gt=0.12,bt=0,Ct=0,Lt=0,ft=0,wt=0,Pt=1,vt=0,Wt=0,B=3,$t=0,st=0,te=0,L=!1,ge=0,be=0,Ce=0,rt=0,R=0,v=100,K=0,fe=`${Y} INCOMING`,ce=n?"Drag to aim, the gun fires while you touch":"Hold click to fire, F for flak. Lead them",Se=2.6,Ee=1,Z=!1,he=[],Re=0,$e=!1,N=[],ie=[],xe=(Q)=>{if(Q.pointerType==="touch"){if(Q.pointerId===Ye)He.x=ut(He.x+(Q.clientX-Ke[0])/t.W*1.9,-1,1),He.y=ut(He.y+(Q.clientY-Ke[1])/t.H*2.1,-1,1),Ke=[Q.clientX,Q.clientY]}else He.x=ut(Q.clientX/t.W*2-1,-1,1),He.y=ut(Q.clientY/t.H*2-1,-1,1)},Ae=(Q)=>{if(Q.pointerType==="touch")Ye=Q.pointerId,Ke=[Q.clientX,Q.clientY],He.fire=!0;else if(Q.button===0)He.fire=!0;else at()},Le=(Q)=>{if(Q.pointerType!=="touch"||Q.pointerId===Ye)He.fire=!1,Ye=null},De=(Q)=>{if(Q.repeat)return;let le=Q.key.toLowerCase();if(le==="f")at();if(le===" ")He.fire=!0,Q.preventDefault()},ze=(Q)=>{if(Q.key===" ")He.fire=!1},_e=(Q)=>Q.preventDefault();addEventListener("pointermove",xe),e.hud.addEventListener("pointerdown",Ae),addEventListener("pointerup",Le),addEventListener("pointercancel",Le),addEventListener("keydown",De),addEventListener("keyup",ze),e.hud.addEventListener("contextmenu",_e);let Qe=Je(),Fe=Je(),W=Je(),Te=Je(),se=(Q)=>{Q.dead=!0;let le=Q.p.distanceTo(ue);if(h(Q.p.clone(),Q.w==="drone"?0.55:Q.w==="hyper"?1.6:1.1),Q.w==="drone"&&Math.random()<0.45)s.remove(Q.g),h(Q.p.clone(),0.8);else O.push({g:Q.g,p:Q.p,v:Q.v.clone().multiplyScalar(0.8),r:Q.roll,s:(Math.random()<0.5?-1:1)*(1+Math.random()*1.6),t:0});if(e.sound(Q.w==="drone"?"drone":"cruise",ut(1.4-le/700,0.3,1),0.85+Math.random()*0.3),le<130)st=Math.max(st,1.1-le/160),rt=Math.max(rt,0.3);if(N.push(Q.w),ge=be>0?ge+1:1,be=1.7,Ce=Math.max(Ce,ge),ge%5===0)e.sound("tick",1,1+Math.min(1.4,ge*0.05)),he.push({s:`x${ge}`,t:0});if(le<60&&!Zt)Ee=0.45};function at(){if(B<1||L||te)return;let Q=k.filter((we)=>we.g&&!we.dead).map((we)=>[we,Fe.copy(we.p).sub(r.position).normalize().dot(Qe)]).sort((we,tt)=>tt[1]-we[1])[0],le=Q&&Q[1]>0.88?Q[0].p.clone().addScaledVector(Q[0].v,0.16):r.position.clone().addScaledVector(Qe,260);B--,e.sound("cruise",1,0.8),st=0.9,vt=2,setTimeout(()=>{if(L)return;h(le,2.2);for(let we=0;we<7;we++)setTimeout(()=>{if(!L)h(le.clone().add(Je((Math.random()-0.5)*90,(Math.random()-0.5)*60,(Math.random()-0.5)*60)),0.7)},we*45);rt=0.5,e.sound("boom",0.9);for(let we of k)if(we.g&&!we.dead&&we.p.distanceTo(le)<120)se(we)},160)}let Dt=(Q,le)=>{if(v=Math.max(0,v-Q),R=1,st=1.6,rt=0.7,K=Math.max(K,0.25),e.sound("hit",1),v<=0&&K<1)K=2.6,v=45,fe="KNOCKED DOWN",ce="Get back on the gun",Se=2.2,e.sound("boom",1)},An=(Q,le,we,tt)=>{Fe.copy(we).normalize(),Q.position.copy(le),Q.up.copy(Te.set(0,1,0).applyAxisAngle(Fe,tt)),Q.lookAt(W.copy(le).sub(Fe))};function ct(Q){K=Math.max(0,K-Q),be-=Q,R=Math.max(0,R-Q*1.4),Re-=Q;let le=-He.x*1.25,we=ut(0.3-He.y*0.62,-0.16,0.92);bt+=((le-Ze)*120-bt*17)*Q,Ct+=((we-gt)*120-Ct*17)*Q,Ze+=bt*Q,gt=ut(gt+Ct*Q,-0.17,0.95),Wt+=((Z?0.022:0)-Wt)*Math.min(1,Q*8);let tt=Zt?0:(Math.random()-0.5)*(Z?0.007:0),kt=gt+Wt;Qe.set(Math.sin(Ze+tt)*Math.cos(kt),Math.sin(kt),Math.cos(Ze+tt)*Math.cos(kt)),vt*=Math.exp(-Q*26),p.rotation.set(-kt,Ze,0),M.position.z=-vt*0.34,r.position.copy(ue).addScaledVector(Qe,-3.6),r.position.y+=1.95-kt*0.35-(K>0.4?2*Math.min(1,K):0);let ot=Zt?0:st*1.3+vt*0.07;r.position.add(Fe.set(Math.random()-0.5,Math.random()-0.5,Math.random()-0.5).multiplyScalar(ot)),r.up.set(Zt?0:bt*0.012+(K>0.4?0.35:0),1,0),r.lookAt(Fe.copy(r.position).addScaledVector(Qe,100)),st=Math.max(0,st-Q*1.9),r.fov+=((Z?63:70)-r.fov)*Math.min(1,Q*9),r.updateProjectionMatrix(),wt-=Q;let je=He.fire&&!te&&ft<=0&&K<=0.4;if(ft>0){if(ft-=Q,Lt=Math.max(0,ft/1.5),Math.random()<0.6)c(ue.clone().addScaledVector(Qe,3.5),Je(0,5,0),1,0.7,2.6,0,0.5)}else if(je){if(Lt+=Q*0.16,Lt>=1)ft=1.5,e.sound("hit",0.8),fe="OVERHEATED",ce="",Se=0.9}else Lt=Math.max(0,Lt-Q*0.6);if(je!==Z){if(Z=je,!je)e.sound("mgtail",0.9)}for(;je&&wt<=0;wt+=0.048){if(Pt=-Pt,vt=1,Pt>0)e.sound("shot",1);E.intensity=Zt?0:70;let f=new Nt(T,C);f.position.copy(ue).addScaledVector(Qe,5.2).add(Fe.set(Math.cos(Ze)*Pt*0.52,0.3,-Math.sin(Ze)*Pt*0.52));let I=r.position.clone().addScaledVector(Qe,380).add(Fe.set((Math.random()-0.5)*5,(Math.random()-0.5)*5,0)).sub(f.position).normalize();if(f.lookAt(Fe.copy(f.position).add(I)),s.add(f),S.push({m:f,v:I.multiplyScalar(jc),t:0}),c(f.position.clone(),I.clone().multiplyScalar(0.01),0.06,0.9+Math.random()*0.8,0.8,2,0.9),Math.random()<0.4)c(f.position.clone(),Je(0,3,0),0.7,0.6,2.4,0,0.22);if(J.length<40){let V=new Nt(X,j);V.position.copy(ue).add(Fe.set(Math.cos(Ze)*Pt*1.1,0.4,-Math.sin(Ze)*Pt*1.1)),s.add(V),J.push({m:V,v:Je(Math.cos(Ze)*Pt*(5+Math.random()*4),4+Math.random()*3,-Math.sin(Ze)*Pt*5),t:0})}if(Math.random()<0.12)e.sound("casing",0.35)}if(wt<0)wt=0;E.intensity*=Math.exp(-Q*38);for(let f of J){if(f.t+=Q,f.v.y-=26*Q,f.m.position.addScaledVector(f.v,Q),f.m.rotation.x+=Q*19,f.m.rotation.z+=Q*13,f.m.position.y<y+1.1)f.v.y=Math.abs(f.v.y)*0.35,f.v.multiplyScalar(0.6),f.m.position.y=y+1.1;if(f.t>1.6)s.remove(f.m)}while(J[0]?.t>1.6)J.shift();for(let f of S){f.t+=Q;let I=f.m.position,V=Fe.copy(I).addScaledVector(f.v,Q);for(let b of k){if(f.show||b.dead||!b.g)continue;W.copy(V).sub(I);let w=ut((b.p.x-I.x)*W.x+(b.p.y-I.y)*W.y+(b.p.z-I.z)*W.z,0,W.lengthSq())/W.lengthSq();if(Math.hypot(I.x+W.x*w-b.p.x,I.y+W.y*w-b.p.y,I.z+W.z*w-b.p.z)<Xb[b.w]){if(f.t=9,c(b.p.clone(),Je(0,4,0),0.16,3,6,2),--b.hp<=0)se(b);break}}if(I.copy(V),f.t<9&&(f.t>1.5||I.y<0)){if(I.y<0)c(I.clone().setY(1),Je(0,16,0),0.7,1.5,5,0,0.5);f.t=9}if(f.t>=9)s.remove(f.m)}for(let f=S.length;f--;)if(S[f].t>=9)S.splice(f,1);let Me=1e9,et=0;for(let f of k)if(f.g&&!f.dead)et++;if(ve+=Q,We-=Q,de<re.length&&(de?et<=1&&ve>1.4||ve>7.5:ve>0.9)){let f=re[de++];ve=0;for(let I of f.list)I.wait=0;Be=`${f.n>1?f.n+" "+Xe[f.w]:Xe[f.w].replace(/S$/,"")}  ${f.kind==="cross"?f.a>0?"LEFT TO RIGHT":"RIGHT TO LEFT":Math.abs(f.a)<0.22?"AHEAD":f.a>0?"LEFT":"RIGHT"}, ${Pe[f.kind]}`,We=3,e.sound("tick",0.8)}for(let f of k){if(f.dead||f.wait>0)continue;if(!f.g){f.g=hi(f.w==="ace"?"drone":f.w),f.g.scale.setScalar({drone:9,ace:13,cruise:5.4,hyper:5.8}[f.w]);let U=new Qs(g);U.scale.setScalar(f.w==="drone"?0.6:1.2),U.position.set(0,0.1,1.5),f.g.add(U),s.add(f.g)}let I=f.kind==="dive"||f.kind==="low";f.k+=((f.diving?1.45:1)-f.k)*Math.min(1,Q*1.6);let V=qb[f.w]*{easy:0.82,normal:1,hard:1.2}[e.level]*f.k;f.s=Math.min(f.L,f.s+V*Q);let b=f.s/f.L;f.c.getPointAt(b,f.p),f.c.getTangentAt(b,Fe),f.c.getTangentAt(Math.min(1,b+34/f.L),W);let w=Fe.z*W.x-Fe.x*W.z;f.v.copy(Fe).multiplyScalar(V),f.roll+=(ut(-w*2.6,-0.85,0.85)-f.roll)*Math.min(1,Q*5),An(f.g,f.p,f.v,f.roll);let P=f.p.distanceTo(ue);if(Me=Math.min(Me,P),Math.random()<Q*(f.w==="drone"?20:50))c(Fe.copy(f.v).setLength(-6).add(f.p).clone(),Je(),f.w==="drone"?0.9:1.2,f.w==="drone"?0.9:1.4,f.w==="drone"?2.6:5,f.w==="hyper"?2:0,f.w==="drone"?0.28:0.5);if(I&&!f.diving&&P<330)f.diving=!0,e.sound("dive",ut(1.2-P/700,0.5,1),0.9+Math.random()*0.3);if(f.lead&&I&&!f.diving&&P<520&&(f.cd-=Q)<=0){f.cd=1.3;for(let U=0;U<3;U++){let q=new Nt(T,A);q.position.copy(f.p);let oe=ue.clone().add(Je((Math.random()-0.5)*14,(Math.random()-0.5)*9,(Math.random()-0.5)*14)).sub(f.p).normalize();q.position.addScaledVector(oe,U*9),q.lookAt(Fe.copy(q.position).add(oe)),s.add(q),F.push({m:q,v:oe.multiplyScalar(330),t:0})}}if(!I&&!f.passed&&f.p.z<ue.z+30){if(f.passed=!0,P<230)st=Math.max(st,0.5),e.sound("pass",1,0.8+Math.random()*0.3)}if(I&&P<11){f.dead=!0,s.remove(f.g),h(f.p.clone(),0.6),ie.push(f.w),Dt(f.w==="ace"?40:24);continue}if(b>=1||f.p.distanceTo(f.t.c)<15)f.dead=!0,s.remove(f.g),ie.push(f.w),h(f.p.clone(),f.w==="drone"?1.1:2),st=Math.max(st,0.9),rt=Math.max(rt,0.25),e.sound("boom",0.9),d.push({p:f.p.clone().setY(6),t:0}),fe=f.t.name.toUpperCase()+" HIT",ce="Behind you",Se=1}for(let f of F){f.t+=Q,f.m.position.addScaledVector(f.v,Q);let I=f.m.position.distanceTo(r.position);if(I<3.4)f.t=9,Dt(5);else if(I<16&&Re<=0)Re=0.1,e.sound("whiz",0.9),st=Math.max(st,0.25);if(f.t<9&&f.m.position.y<y+1&&Math.abs(f.m.position.x-u)<12&&Math.abs(f.m.position.z-_)<10)c(f.m.position.clone(),Je(0,7,0),0.5,0.8,2.6,0,0.7),c(f.m.position.clone(),Je(0,2,0),0.1,1,1,2),f.t=9;if(f.t>2.2)s.remove(f.m)}for(let f=F.length;f--;)if(F[f].t>2.2)F.splice(f,1);for(let f of O){if(f.t+=Q,f.v.y-=40*Q,f.p.addScaledVector(f.v,Q),f.g.position.copy(f.p),f.r+=f.s*Q,An(f.g,f.p,f.v,f.r),Math.random()<Q*34)c(f.p.clone(),Je(0,3,0),1.5,2,7,Math.random()<0.5?2:0,0.7);let I=f.p.z>Ci(f.p.x);if(f.p.y<1||f.t>5)if(s.remove(f.g),f.t=99,I)for(let V=0;V<6;V++)c(f.p.clone().setY(1),Je((Math.random()-0.5)*9,18+Math.random()*14,0),1,2,7,0,0.5);else h(f.p.clone().setY(2),0.6)}for(let f=O.length;f--;)if(O[f].t>=99)O.splice(f,1);if(Me<700&&!te)e.loop("swarm",!0,ut(1.75-Me/700,0.9,1.7)),$e=!0;else if($e)e.loop("swarm",!1),$e=!1;for(let f of t.guns)if((f.cd-=Q)<=0){f.n=(f.n||0)+1,f.cd=f.n%6?0.1:2.5+Math.random()*2;let I=k.find((w)=>w.g&&!w.dead)||null,V=(I?I.p.clone().sub(f.p).normalize():Je(0,0.5,1)).add(Je((Math.random()-0.5)*0.14,Math.random()*0.1,(Math.random()-0.5)*0.14)).normalize(),b=new Nt(T,C);b.position.copy(f.p).addScaledVector(V,8),b.lookAt(Fe.copy(b.position).add(V)),s.add(b),S.push({m:b,v:V.multiplyScalar(420),t:0.2,show:!0}),f.g.rotation.y=Math.atan2(V.x,V.z)}if(t.tick(Q),!te&&k.every((f)=>f.dead))te=2.6,fe=ie.length?`${N.length} OF ${Y} DOWN`:"NOTHING GOT THROUGH",ce=Ce>4?`Best streak x${Ce}`:"",Se=2.8;if(te&&(te-=Q)<=0)ht()}let it='"SofiaC","Arial Narrow",sans-serif';function Ut(Q){let le=dt,{W:we,H:tt,dpr:kt}=t;le.setTransform(kt,0,0,kt,0,0),le.clearRect(0,0,we,tt);let ot=(b,w,P,U,q="#f4f7fb",oe="center",D=it,ne=400)=>{le.font=`${ne} ${U}px ${D}`,le.textAlign=oe,le.fillStyle="#000a",le.fillText(b,w+1.5,P+1.5),le.fillStyle=q,le.fillText(b,w,P)};if(rt>0)le.fillStyle=`rgba(255,226,190,${rt*(Zt?0.12:0.5)})`,le.fillRect(0,0,we,tt),rt-=Q*3.4;if(R>0){let b=le.createRadialGradient(we/2,tt/2,Math.max(we,tt)*0.22,we/2,tt/2,Math.max(we,tt)*0.62);b.addColorStop(0,"rgba(150,8,0,0)"),b.addColorStop(1,`rgba(150,8,0,${R*0.5})`),le.fillStyle=b,le.fillRect(0,0,we,tt)}let je=Fe.copy(r.position).addScaledVector(Qe,380).project(r),Me=(je.x*0.5+0.5)*we,et=(-je.y*0.5+0.5)*tt;for(let b of k){if(b.dead||!b.g)continue;let w=b.p.distanceTo(r.position),P=b.p.clone().project(r),U=(P.x*0.5+0.5)*we,q=(-P.y*0.5+0.5)*tt,oe=P.z<1&&U>0&&U<we&&q>0&&q<tt,D=b.diving||b.w!=="drone"&&w<420;if(oe){if(Math.hypot(U-Me,q-et)<230||D){let ne=b.p.clone().addScaledVector(b.v,w/jc).project(r),H=(ne.x*0.5+0.5)*we,ee=(-ne.y*0.5+0.5)*tt;if(le.strokeStyle=D?"#ff4a3a":"#ffd166",le.lineWidth=D?2.5:1.5,le.globalAlpha=D?1:0.8,le.beginPath(),le.arc(H,ee,D?9:5.5,0,7),le.stroke(),D){let me=ut(5200/w,13,74),ye=me*0.4;le.beginPath();for(let[Ue,qe]of[[-1,-1],[1,-1],[1,1],[-1,1]])le.moveTo(U+Ue*me,q+qe*(me-ye)),le.lineTo(U+Ue*me,q+qe*me),le.lineTo(U+Ue*(me-ye),q+qe*me);le.stroke()}le.globalAlpha=1}}else{let ne=W.copy(b.p).sub(r.position),H=Math.atan2(ne.x,ne.z)-Ze,ee=Math.sin(H)>0?-1:1,me=ee<0?22:we-22,ye=ut(tt*0.5-(b.p.y-ue.y),tt*0.2,tt*0.75);le.fillStyle=D?"#ff4a3a":"#ffd16699",le.beginPath(),le.moveTo(me+ee*12,ye),le.lineTo(me-ee*7,ye-11),le.lineTo(me-ee*7,ye+11),le.fill()}}le.strokeStyle=ft>0?"#ff4a3a":"#fffc",le.lineWidth=1.6;let f=30+vt*4;le.beginPath(),le.arc(Me,et,f,0,7),le.moveTo(Me+f*2.3,et),le.arc(Me,et,f*2.3,0,7);for(let b=0;b<4;b++){let w=b*1.5708;le.moveTo(Me+Math.cos(w)*9,et+Math.sin(w)*9),le.lineTo(Me+Math.cos(w)*f*2.3,et+Math.sin(w)*f*2.3)}if(le.stroke(),le.fillStyle="#ff4a3a",le.beginPath(),le.arc(Me,et,2.6,0,7),le.fill(),Lt>0.02)le.lineWidth=5,le.strokeStyle=Lt>0.72||ft>0?"#ff4a3a":"#ffd166",le.beginPath(),le.arc(Me,et,f*2.3+7,2.2-1.3*Math.min(1,Lt),2.2),le.stroke();let I=tt-(n?150:30),V=k.filter((b)=>!b.dead).length;ot(String(V),22,I,44,"#fff","left","VT323"),ot("LEFT",24,I-38,22,"#ffd166","left","VT323"),ot(`FLAK ${B}`,we-22,I,30,B?"#ffd166":"#8d9aaa","right","VT323"),le.fillStyle="#0008",le.fillRect(we-162,I-38,140,9),le.fillStyle=v<35?"#ff4a3a":"#fff",le.fillRect(we-162,I-38,1.4*v,9),ot(`${N.length} DOWN  ${ie.length} THROUGH`,we/2,n?88:36,26,"#fff","center","VT323");for(let b of he)if(b.t+=Q,b.t<0.8)le.globalAlpha=1-b.t/0.8,ot(b.s,Me+90,et-40-b.t*30,40,"#ffd166","left","Sofia",900),le.globalAlpha=1;while(he[0]?.t>0.8)he.shift();if(We>0&&!te)le.globalAlpha=Math.min(1,We*2),ot(Be,we/2,n?118:70,Math.min(34,we/Be.length*2.2),"#ffd166","center","VT323"),le.globalAlpha=1;if((Se-=Q)>0){let b=Math.min(n?38:78,we/(fe.length*0.42));if(le.globalAlpha=Math.min(1,Se*4),ot(fe,we/2,tt*0.27,b,"#fff","center","Sofia",900),ce)ot(ce,we/2,tt*0.27+30,18,"#ffd166");le.globalAlpha=1}}let Qt=0,nn=performance.now();function un(){L=!0,cancelAnimationFrame(Qt),e.loop("swarm",!1),removeEventListener("pointermove",xe),e.hud.removeEventListener("pointerdown",Ae),removeEventListener("pointerup",Le),removeEventListener("pointercancel",Le),removeEventListener("keydown",De),removeEventListener("keyup",ze),e.hud.removeEventListener("contextmenu",_e),t.end()}function ht(){if(L)return;for(let le of k)if(!le.dead)ie.push(le.w);un();let Q={killed:[],leaked:[]};for(let[le,we]of Object.entries(z)){let tt=k.filter((ot)=>ot.w===le).length,kt=Math.round(ie.filter((ot)=>ot===le).length/tt*we);for(let ot=0;ot<we;ot++)Q[ot<kt?"leaked":"killed"].push(le)}e.done({...Q,best:Ce,shown:[N.length,Y]})}let At=(Q)=>{Qt=requestAnimationFrame(At);let le=Math.min(0.05,(Q-nn)/1000);if(nn=Q,document.hidden||e.paused?.()){Z=!1;return}Ee=Math.min(1,Ee+le*1.6);let we=le*Ee;if($t+=we,ct(we),L)return;t.lens.kick.value=Zt?0:st,t.draw($t),Ut(le)};return Qt=requestAnimationFrame(At),{stop:ht,flare:at,dbg:{foes:k,groups:re,inp:He,mount:p,killed:N,leaked:ie,dir:Qe,cam:r,get hp(){return v},SHELL:jc,info:()=>Ft.info.render}}}var ua={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Yc extends Bn{constructor(){super();this.isOutputPass=!0,this.uniforms=Si.clone(ua.uniforms),this.material=new Zr({name:ua.name,uniforms:this.uniforms,vertexShader:ua.vertexShader,fragmentShader:ua.fragmentShader}),this._fsQuad=new ws(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},yt.getTransfer(this._outputColorSpace)===zt)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Ar)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Rr)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===Cr)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===cs)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===Ir)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===Lr)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Pr)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var Et={us:"#5aa9ff",cu:"#ff5a4f",gold:"#ffd166",ink:"#e9f0f8",dim:"#93a7bf"},Cf='SofiaC, "Arial Narrow", sans-serif',Pf='Sofia, "Arial Narrow", sans-serif',hr=Math.PI/180,If=34,Jc={drone:"drone",ace:"drone",cruise:"cruise",hyper:"hyper",heli:"heli",decoy:"decoy",emp:"emp",buster:"buster",sea:"usv",rod:"buster"},Jb={drone:"plant",cruise:"missile",hyper:"lab",sam:"sam",power:"power",oil:"oil",dock:"dock",jammer:"jammer",bunker:"bunker"},Zb={drone:20,decoy:18,cruise:30,emp:30,buster:32,sea:27,hyper:40,heli:32,ace:30,rod:44},$b=["tower1","town1","tower2","town3","town2"],Zc="varying vec2 u; void main(){ u=uv; gl_Position=vec4(position.xy,0.,1.); }";async function Qb(e,t,n,i){await Ts(),cr(e);let s=innerWidth<820,r=t.getContext("2d"),a=new Gi,o=new rn(If,1,5,9000),l=[...i(-98,35),...i(-64,14)],c=l[2]-l[0],h=l[3]-l[1],d=[...i(-85.3,28.95),...i(-74.7,19.45)],u=[...i(-91.6,31.1),...i(-73.2,19.1)];a.background=new Ie("#04090f");let _=1,x=1,y=1,m={t:0,b:0,l:0,r:0},p=1,M=1,E=0,T=0,C=0,A=1,g=0,S=0,F=null,k=null,O=!1,J=0.1,X=s?2048:4096,j=Math.round(X*h/c),z={};for(let b in n)z[b]=n[b].map((w)=>{let P=[];for(let U=0;U<w.length;U+=2)P.push(...i(w[U],w[U+1]));return P});let pe=(b)=>{let w=document.createElement("canvas");w.width=X,w.height=j;let P=w.getContext("2d");P.fillStyle="#000",P.fillRect(0,0,X,j),P.globalCompositeOperation="lighter",b(P,(q)=>{P.beginPath();for(let oe of q){for(let D=0;D<oe.length;D+=2)P[D?"lineTo":"moveTo"]((oe[D]-l[0])/c*X,(oe[D+1]-l[1])/h*j);P.closePath()}});let U=new bs(w);return U.anisotropy=8,U.generateMipmaps=!0,U.minFilter=si,U},Y=pe((b,w)=>{for(let[P,U]of[["us","#f00"],["cu","#0f0"],["other","#00f"]])w(z[P]),b.fillStyle=U,b.fill()}),ue=pe((b,w)=>{b.lineWidth=X/2600,b.strokeStyle="#f00",w(z.states),b.stroke(),w(z.prov),b.stroke()}),re=new Ai(-1,1,1,-1,0,1),ae=(b,w,P,U=tn)=>{let q=new Yt(w,P,{type:U,depthBuffer:!1,minFilter:on,magFilter:on}),oe=new Gi,D=new Nt(new On(2,2),b);return oe.add(D),Ft.setRenderTarget(q),Ft.render(oe,re),Ft.setRenderTarget(null),b.dispose(),q},Ne=(b,w,P)=>{let U=Math.round(w*h/c),q=(oe,D)=>ae(new Gt({uniforms:{t:{value:oe},d:{value:new Ve(...D)}},vertexShader:Zc,fragmentShader:"varying vec2 u; uniform sampler2D t; uniform vec2 d; void main(){ vec4 s=vec4(0.); float w=0.; for(int i=-10;i<=10;i++){ float f=float(i)/10.; float g=exp(-f*f*3.2); s+=texture2D(t,u+d*f)*g; w+=g; } gl_FragColor=vec4((s/w).rgb,1.); }"}),w,U).texture;return q(q(b,[P/c,0]),[0,P/h])},Oe=(b)=>new Promise((w,P)=>new Qr().load(b,(U)=>{U.colorSpace=Kn,U.anisotropy=8,w(U)},void 0,P)),[de,ve,Be]=await Promise.all([Oe("t/earth.webp"),Oe("t/night.webp"),Oe("t/grass.webp")]);Be.wrapS=Be.wrapT=_i;let We=Ne(Y,s?1024:2048,13),Xe=Ne(We,512,95),Pe=Ne(Y,1024,44),dt=[[-76.85,20.02,70,1],[-75.2,20.2,80,0.55],[-80.1,21.98,34,0.7],[-83.4,22.7,40,0.5],[-84,22.45,26,0.35],[-71,18.9,170,1.15],[-72.3,18.4,90,0.8],[-76.7,18.1,60,0.7],[-83.8,34.9,200,0.8],[-90.5,15.4,200,1.2]].map(([b,w,P,U])=>{let[q,oe]=i(b,w);return new It(q,oe,P,U)}),He="float h2(vec2 p){p=fract(p*vec2(.1031,.1030)+.17);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13);} float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+7.1;a*=.5;}return s;}",Ye=ae(new Gt({uniforms:{near:{value:We},hill:{value:Pe},pk:{value:dt},b:{value:new It(l[0],l[1],c,h)}},vertexShader:Zc,fragmentShader:`varying vec2 u; uniform sampler2D near,hill; uniform vec4 pk[${dt.length}]; uniform vec4 b; ${He} void main(){ vec2 w=vec2(b.x+u.x*b.z,b.y+(1.-u.y)*b.w); float c=dot(texture2D(near,u).rgb,vec3(1.)); float in1=dot(texture2D(hill,u).rgb,vec3(1.)); float m=.1; for(int i=0;i<${dt.length};i++){ float d=length(w-pk[i].xy)/pk[i].z; m+=pk[i].w*exp(-d*d); } float r=1.-abs(fb(w*.035)*2.-1.); float f=fb(w*.09+3.); float e=smoothstep(.46,.78,c); gl_FragColor=vec4(e*(2.2+f*2.6*smoothstep(.4,1.,in1)+m*(r*r*9.+f*8.)),0.,0.,1.); }`}),s?1024:2048,Math.round((s?1024:2048)*h/c)).texture,Ke={t:{value:0},earth:{value:de},nightT:{value:ve},grain:{value:Be},mask:{value:Y},lines:{value:ue},near:{value:We},wide:{value:Xe},hgt:{value:Ye},b:{value:new It(l[0],l[1],c,h)},px:{value:1},sun:{value:Je(-0.5,0.6,-0.6)},sunC:{value:new Ie},amb:{value:new Ie},night:{value:0},dark:{value:0},storm:{value:new It(0,0,0,0)},flash:{value:0},cloud:{value:1},cu:{value:new Ie(Et.cu)},us:{value:new Ie(Et.us)}},Ze="float cloudAt(vec2 w,float t){ vec2 p=w*.0042+vec2(t*.010,t*.003); vec2 q=vec2(fb(p*1.7),fb(p*1.7+5.2)); float d=fb(p*1.3+q*1.5); return smoothstep(.56,.86,d+(fb(p*9.+q*3.)-.5)*.22); }",gt=`vec2 ll(vec2 w){ float lat=atan(sinh((${(Math.log(Math.tan(Math.PI/4+24*hr/2))/hr).toFixed(6)}-w.y/101.7)*${hr.toFixed(9)}))/${hr.toFixed(9)}; return vec2((w.x/101.7-80.+98.)/34.,(lat-14.)/21.); }`,bt=new Nt(new On(c,h,s?260:520,s?180:360).rotateX(-Math.PI/2).translate(l[0]+c/2,0,l[1]+h/2),new Gt({uniforms:Ke,vertexShader:"varying vec2 u; varying vec3 w; uniform sampler2D hgt; void main(){ u=uv; vec3 p=position; p.y=texture2D(hgt,uv).r; w=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",fragmentShader:`varying vec2 u; varying vec3 w; uniform sampler2D mask,lines,near,wide,hgt,earth,nightT,grain; uniform vec4 b,storm; uniform float t,px,night,dark,flash,cloud; uniform vec3 sun,sunC,amb,cu,us; ${He} ${Ze} ${gt}
      float wave(vec2 p){ return n2(p*.16+t*.22)*.6+n2(p*.37-t*.3)*.3+n2(p*.9+t*.5)*.14; }
      void main(){ vec2 g0=ll(w.xz); vec3 sat=texture2D(earth,g0).rgb, nl=texture2D(nightT,g0).rgb; vec3 m=texture2D(mask,u).rgb, a=texture2D(near,u).rgb, g=texture2D(wide,u).rgb; float land=smoothstep(.3,.7,m.r+m.g+m.b), s=a.r+a.g+a.b, v=g.r+g.g+g.b; vec3 V1=normalize(cameraPosition-w); vec3 S=normalize(sun);
        float sh=1.-cloudAt(w.xz+S.xz*40.,t)*.45*cloud; vec3 fac=us*(g.r+a.r*.4)+cu*(g.g+a.g*.4)*(1.-dark*.85);
        // sea
        float far=smoothstep(1.6,.25,px); float A=wave(w.xz),Bx=wave(w.xz+vec2(1.4,0.)),Bz=wave(w.xz+vec2(0.,1.4)); vec3 N=normalize(vec3((A-Bx)*mix(1.1,.35,far),1.,(A-Bz)*mix(1.1,.35,far)));
        vec3 sb=pow(sat,vec3(.82))*1.5; sb=mix(vec3(dot(sb,vec3(.33))),sb,.68)*vec3(.82,1.02,1.); vec3 sea=mix(sb,sb*vec3(.16,.22,.36),night)*(.62+.38*sh); sea+=vec3(.0,.10,.12)*smoothstep(.1,.5,s)*mix(1.,.2,night); sea*=.86+.28*fb(w.xz*.02+t*.01);
        float fr=pow(1.-max(dot(N,V1),0.),4.); sea+=mix(sunC*.22,amb,.4)*fr*.6; vec3 Hh=normalize(S+V1); sea+=sunC*pow(max(dot(N,Hh),0.),90.)*mix(1.5,.35,night)*sh;
        float foam=smoothstep(.72,1.,sin(s*34.-t*1.3+fb(w.xz*.2)*5.))*smoothstep(.03,.2,s)*(1.-smoothstep(.42,.52,s)); sea+=vec3(.5,.7,.75)*foam*.3*mix(1.,.45,night); sea+=fac*fac*(.10+night*.16)*smoothstep(.12,.5,s);
        // land
        float e=b.z/2048.*1.2; vec2 q=vec2(e/b.z,e/b.w); float hc=w.y,hx=texture2D(hgt,u+vec2(q.x,0.)).r,hz=texture2D(hgt,u-vec2(0.,q.y)).r; float fine=smoothstep(.45,1.5,px),sl=mix(.3,.85,fine); vec3 L=normalize(vec3((hc-hx)/e*sl,1.,(hc-hz)/e*sl)); float dn=mix(fb(w.xz*.045),fb(w.xz*.32),fine*.6); L=normalize(L+vec3(n2(w.xz*.7)-.5,0.,n2(w.xz*.7+9.)-.5)*.35*fine);
        float o=clamp(m.b*1.4,0.,1.); vec3 gt=texture2D(grain,w.xz*.045).rgb; float gl=dot(gt,vec3(.33)); vec3 soil=pow(sat,vec3(.78))*2.1; soil=mix(soil,vec3(dot(soil,vec3(.33))),.28)*mix(1.,.45+gl*2.6,.35+fine*.55); soil=mix(soil,vec3(.42,.38,.30)*(.6+gl),smoothstep(9.,20.,hc)*.55); soil=mix(vec3(.55,.48,.34),soil,smoothstep(.5,.6,s));
        vec3 tint=m.r*vec3(.55,.82,1.35)+m.g*vec3(1.6,.72,.56); soil=mix(soil,soil*tint,.85*clamp(m.r+m.g,0.,1.)); soil=mix(soil,vec3(dot(soil,vec3(.33)))*vec3(.7,.78,.85)*.55,o*.7);
        float df=max(dot(L,S),0.); vec3 sl2=mix(sunC,vec3(dot(sunC,vec3(.33))),.72); vec3 lnd=soil*(sl2*df*3.1*sh+amb*2.1+flash*vec3(.5,.6,.8)); float bl=texture2D(lines,u).r; lnd+=(m.r*us+m.g*cu)*bl*.2; float lit=dot(nl,vec3(.33)); lit=smoothstep(.12,.75,lit)*(1.-m.g*dark*step(.04,fract(sin(floor(t*22.)*3.1+w.x*.01)*47.))); lnd+=vec3(1.,.66,.32)*lit*mix(.12,2.1,night)*(1.-o*.6);
        float rim=smoothstep(.5,.56,s)*(1.-smoothstep(.56,.68,s)); lnd+=(m.r*us+m.g*cu*(1.-dark*.8))*rim*.55+vec3(.2,.3,.4)*m.b*rim*.18;
        vec3 c=mix(sea,lnd,land); vec2 sd=w.xz-storm.xy; c*=1.-storm.w*.6*smoothstep(storm.z*1.25,storm.z*.4,length(sd)); c+=flash*.05*vec3(.6,.7,1.);
        vec2 ed=smoothstep(vec2(0.),vec2(.1),u)*smoothstep(vec2(0.),vec2(.1),1.-u); c=mix(vec3(.0025,.006,.012),c,ed.x*ed.y); gl_FragColor=vec4(c,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));bt.frustumCulled=!1,a.add(bt);let Ct=new Nt(new On(c,h).rotateX(-Math.PI/2).translate(l[0]+c/2,34,l[1]+h/2),new Gt({transparent:!0,depthWrite:!1,uniforms:Ke,vertexShader:"varying vec3 w; varying vec2 u; void main(){ u=uv; w=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 w; varying vec2 u; uniform float t,cloud,night,flash; uniform vec3 sunC,amb; uniform vec4 storm; ${He} ${Ze}
      void main(){ float a=cloudAt(w.xz,t); float a2=cloudAt(w.xz+vec2(-16.,-10.),t); vec3 lit=mix(vec3(.80,.83,.87),vec3(.10,.13,.20),night)*(.62+.55*clamp(a-a2+.45,0.,1.))+mix(sunC,vec3(dot(sunC,vec3(.33))),.6)*.16; float al=a*a*.8*cloud; vec2 d=w.xz-storm.xy; float r=length(d)/max(storm.z,1.); if(r<1.5&&storm.w>0.){ float an=atan(d.y,d.x)+3.6*log(r+.05)+t*.9; float arm=.5+.5*sin(an*3.); float f=fb(d*.035+vec2(cos(t*.1),sin(t*.1))); float band=smoothstep(.2,.9,arm*.65+f*.75)*smoothstep(1.35,.55,r)*smoothstep(.05,.17,r); float wall=smoothstep(.36,.18,r)*smoothstep(.06,.13,r); float q=clamp(band+wall,0.,1.)*storm.w; lit=mix(lit,mix(vec3(.75,.82,.9),vec3(.3,.38,.5),night)*(.45+f*.9)+sunC*.2+flash*2.*vec3(.7,.8,1.)*smoothstep(.9,.2,r),step(.01,q)); al=max(al*(1.-smoothstep(1.4,.9,r)),q*.92); }
        vec2 ed=smoothstep(vec2(0.),vec2(.1),u)*smoothstep(vec2(0.),vec2(.1),1.-u); gl_FragColor=vec4(lit,al*ed.x*ed.y);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));Ct.renderOrder=5,Ct.frustumCulled=!1,a.add(Ct);let Lt=(()=>{let w=Math.round(512*h/c),P=new Yt(512,w,{type:Un,depthBuffer:!1}),U=new Gi;U.add(new Nt(new On(2,2),new Gt({uniforms:{t:{value:Ye}},vertexShader:Zc,fragmentShader:"varying vec2 u; uniform sampler2D t; void main(){ gl_FragColor=texture2D(t,u); }"}))),Ft.setRenderTarget(P),Ft.render(U,re);let q=new Float32Array(512*w*4);return Ft.readRenderTargetPixels(P,0,0,512,w,q),Ft.setRenderTarget(null),P.dispose(),(oe,D)=>{let ne=ut(Math.round((oe-l[0])/c*512),0,511),H=ut(Math.round((1-(D-l[1])/h)*w),0,w-1);return q[(H*512+ne)*4]||0}})();{let b=(ne,H,ee)=>{let me=!1;for(let ye=0,Ue=ne.length-2;ye<ne.length;Ue=ye,ye+=2)if(ne[ye+1]>ee!==ne[Ue+1]>ee&&H<(ne[Ue]-ne[ye])*(ee-ne[ye+1])/(ne[Ue+1]-ne[ye+1])+ne[ye])me=!me;return me},w=7,P=()=>(w=w*16807%2147483647)/2147483647,U=[],q=[];for(let[ne,H,ee,me,ye]of[["us",-80.3,25.85,420,46],["us",-80.15,26.6,260,40],["us",-82.45,27.95,300,44],["us",-81.4,28.5,280,44],["us",-81.8,26.5,110,26],["us",-80.7,28.2,90,28],["us",-81.65,30.3,200,36],["us",-90.1,29.98,180,34],["us",-95.4,29.75,420,60],["us",-84.4,33.7,420,60],["us",-88.1,30.7,90,26],["us",-91.1,30.4,120,28],["us",-87.2,30.5,80,24],["us",-84.3,30.4,80,24],["us",-81.4,24.7,26,22],["cu",-82.36,23.05,300,32],["cu",-81.55,23.02,70,18],["cu",-83.7,22.4,60,20],["cu",-79.97,22.4,90,22],["cu",-80.45,22.17,70,16],["cu",-77.92,21.38,90,24],["cu",-76.26,20.88,90,22],["cu",-75.83,20.05,110,20],["cu",-76.6,20.35,60,22],["cu",-78.8,21.9,60,30],["cu",-82.8,21.85,26,14],["cu",-74.5,20.33,22,12]]){let[Ue,qe]=i(H,ee),_t=z[ne].filter((ke)=>ke.length>5);for(let ke=0;ke<me;ke++){let Bt=P()*6.283,mt=P()*P()*ye,fn=Ue+Math.cos(Bt)*mt*1.25,Kt=qe+Math.sin(Bt)*mt*0.8;if(_t.some((pn)=>b(pn,fn,Kt)))U.push(fn,Lt(fn,Kt)+0.8,Kt),q.push(0.35+P()*0.65,ne==="cu"?1:0)}}let oe=new Xt;oe.setAttribute("position",new Ht(U,3)),oe.setAttribute("b",new Ht(q,2)),Ke.dpr={value:1};let D=new Yr(oe,new Gt({transparent:!0,depthWrite:!1,blending:Fn,uniforms:Ke,vertexShader:"attribute vec2 b; varying float v; uniform float t,dark,night,px,dpr; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); float off=b.y*dark*step(.03,fract(sin(b.x*91.+floor(t*22.))*47.)); v=b.x*(.8+.2*sin(t*1.4+position.x))*(1.-off)*mix(.0,.55,night); gl_PointSize=dpr*clamp(2.2+px*2.4,2.,7.); }",fragmentShader:"varying float v; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vec3(1.,.72,.36)*v*smoothstep(.5,.0,d)*1.7,1.); }"}));D.frustumCulled=!1,a.add(D)}let ft=new Ms("#fff",3),wt=new ea("#9fc3ff","#4a3a34",1.3);a.add(ft,wt);let Pt=[[0,"#ffb273",1,"#33476b",0.05,[-0.75,0.42,-0.35]],[0.3,"#ff7f5c",0.75,"#2b3a66",0.35,[-0.9,0.28,-0.2]],[0.45,"#7fa6ff",0.42,"#1b2c55",1,[0.3,0.75,-0.5]],[0.78,"#86aaff",0.42,"#1d2f58",1,[0.5,0.65,-0.4]],[1,"#ffc79a",0.95,"#3d4a6c",0.1,[0.8,0.36,-0.3]]].map((b)=>[b[0],new Ie(b[1]).multiplyScalar(b[2]),new Ie(b[3]),b[4],Je(...b[5])]),vt=(b)=>{let w=0;while(w<Pt.length-2&&b>Pt[w+1][0])w++;let P=Pt[w],U=Pt[w+1],q=ut((b-P[0])/(U[0]-P[0]),0,1);Ke.sunC.value.copy(P[1]).lerp(U[1],q),Ke.amb.value.copy(P[2]).lerp(U[2],q),Ke.night.value=P[3]+(U[3]-P[3])*q,Ke.sun.value.copy(P[4]).lerp(U[4],q).normalize(),ft.color.copy(Ke.sunC.value).lerp(new Ie("#fff"),0.5),ft.position.copy(Ke.sun.value).multiplyScalar(1000),ft.intensity=4,wt.intensity=1.5-Ke.night.value*0.5},Wt=(b)=>{let w=jn[b].box.getSize(Je());return Math.max(w.x,w.z)},B={},$t={},st=(b)=>{let w=new Sn,P=jn[b].me.clone();return P.castShadow=P.receiveShadow=!1,w.add(P),w.userData={n:b,dim:Wt(b),mat:$t[b]||=(()=>{let U=P.material.clone();return U.onBeforeCompile=P.material.onBeforeCompile,U.color.setScalar(0.74),U})()},P.material=w.userData.mat,a.add(w),w},te=(b,w)=>{let P=b.children[0],U=b.userData.n;if(w)B[U]||=(()=>{let q=b.userData.mat.clone();return q.color.setScalar(0.09),q.onBeforeCompile=()=>{},q})(),P.material=B[U];else P.material=b.userData.mat},L=new Map,ge=new Map,be=[],Ce=(b)=>new Gt({transparent:!0,depthWrite:!1,side:bn,blending:Fn,uniforms:{c:{value:new Ie(Et[b])},a:{value:0.2},t:Ke.t,hit:{value:0}},vertexShader:"varying vec3 n,p,w; void main(){ p=position; n=normalize(normalMatrix*normal); vec4 q=modelViewMatrix*vec4(position,1.); w=-q.xyz; gl_Position=projectionMatrix*q; }",fragmentShader:"varying vec3 n,p,w; uniform vec3 c; uniform float a,t,hit; void main(){ float f=pow(1.-abs(dot(normalize(n),normalize(w))),2.6); vec2 g=vec2(atan(p.z,p.x)*9.55,acos(clamp(p.y,-1.,1.))*9.55); vec2 e=abs(fract(g)-.5); float grid=smoothstep(.46,.5,max(e.x,e.y)); float sw=smoothstep(.97,1.,sin(p.y*5.-t*1.6)); float b=smoothstep(.09,.0,p.y); gl_FragColor=vec4(c*(f*.75+grid*.16+sw*.12+b*.55+hit*(.35+grid))*a,1.); }"}),rt=new _s(1,48,16,0,Math.PI*2,0,Math.PI/2),R={},v=90,K=(b,w)=>{let P=jn[b],U=P.me.material.clone();U.onBeforeCompile=()=>{},U.emissive=new Ie(Et[w]),U.emissiveIntensity=b==="hyper"?1.1:0.55,U.color.setScalar(1.5);let q=new Hi(P.me.geometry,U,v);return q.frustumCulled=!1,q.count=0,a.add(q),q};for(let b of["us","cu"])for(let w of["drone","cruise","hyper","heli","decoy","emp","buster","usv"])R[w+b]=K(w,b);let fe=st("crate");fe.visible=!1;let ce=[],Se=[[-87,25,-80.2,24.1],[-79.4,26.8,-75,24.6],[-85.5,21,-78.6,19.6],[-76.5,22.6,-73.6,27],[-90,28.2,-84.6,24.6],[-74,21.6,-79.2,24.2],[-83.6,20.3,-88.5,24.8]].map((b,w)=>({m:st("boat"),a:i(b[0],b[1]),b:i(b[2],b[3]),p:w*0.137,v:0.007+w%3*0.002,trail:[]})),Ee=Array.from({length:s?90:200},()=>{let b=new Qs(new ms({map:lr,transparent:!0,depthWrite:!1,opacity:0}));return b.visible=!1,b.renderOrder=6,a.add(b),{s:b,t:1,d:1,v:Je(),r:1,g:1,hot:0,o:1}}),Z=0,he=new Ie(3.4,1.7,0.5),Re=new Ie(1.5,0.38,0.08),$e=new Ie("#1d1b1c"),N=(b,w,P,U,q,oe,D,ne,H,ee,me=1)=>{let ye=Ee[Z=(Z+1)%Ee.length];ye.s.position.set(b,w,P),ye.v.set(U,q,oe),ye.t=0,ye.d=D,ye.r=ne,ye.g=H,ye.hot=ee,ye.o=me,ye.s.visible=!0,ye.s.material.rotation=Math.random()*6,ye.s.material.blending=ee>1?Fn:ki},ie=new Ji("#ffb070",0,420,1.2);a.add(ie);let xe=(b,w,P,U,q)=>{let oe=1/Math.max(0.5,p/M*0.6);U*=oe*0.55;for(let D=0;D<q;D++){let ne=Math.random()*6.28,H=U*(0.8+Math.random()*1.6);N(b,P+U*0.2,w,Math.cos(ne)*H,Math.random()*H*1.3,Math.sin(ne)*H,0.35+Math.random()*0.45,U*0.7,U*1.5,D%3?2:1)}for(let D=0;D<q*0.5;D++)N(b,P+U*0.3,w,(Math.random()-0.5)*U,U*(0.5+Math.random()),(Math.random()-0.5)*U,1.4+Math.random()*1.6,U*0.6,U*1.7,0,0.7);if(U>8)ie.position.set(b,P+24,w),ie.intensity=Math.min(9000,U*260)},Ae=()=>[m.l+(_-m.l-m.r)/2,m.t+(x-m.t-m.b)/2],Le=(b)=>{let w=_-m.l-m.r,P=x-m.t-m.b;return[Math.min(w/(b[2]-b[0]),P/((b[3]-b[1])*0.87))*0.985,(b[0]+b[2])/2,(b[1]+b[3])/2]},De=()=>{let b=ut(Math.log(p/M)/Math.log(5),0,1.25);if(A=O?0.82:(59-24*b)*hr,C=O?Math.sin(S*0.07)*0.13:0,F?.dive)A=A+(0.42-A)*F.e;let w=x/(2*Math.tan(If/2*hr)*p),[P,U]=Ae();o.aspect=_/x,o.setViewOffset(_,x,_/2-P,x/2-U,_,x),o.near=w*0.05,o.far=w*6+3000;let q=Zt?0:g*0.35/p;o.position.set(E+Math.sin(C)*Math.cos(A)*w+(Math.random()-0.5)*q,Math.sin(A)*w,T+Math.cos(C)*Math.cos(A)*w+(Math.random()-0.5)*q),o.lookAt(E,0,T),o.updateMatrixWorld(),o.updateProjectionMatrix()},ze=Je(),_e=(b,w,P=0)=>(ze.set(b,P,w).project(o),ze.z>1?[-999,-999]:[(ze.x*0.5+0.5)*_,(-ze.y*0.5+0.5)*x]),Qe=new wc,Fe=(b,w)=>{Qe.setFromCamera(new Ve(b/_*2-1,-w/x*2+1),o);let P=-Qe.ray.origin.y/Qe.ray.direction.y;return P>0?[Qe.ray.origin.x+Qe.ray.direction.x*P,Qe.ray.origin.z+Qe.ray.direction.z*P]:[E,T]},W=()=>{E=ut(E,u[0],u[2]),T=ut(T,u[1],u[3])},Te=(b,w)=>{F=null,E-=b/p,T-=w/(p*Math.sin(A)),W(),De()},se=(b,w,P)=>{F=null;let U=Fe(w,P);p=ut(p*b,M*0.9,Math.max(M*6,2)),De();let q=Fe(w,P);E+=U[0]-q[0],T+=U[1]-q[1],W(),De()},at=(b,w,P,U=0.7,q=b!==null)=>{F={t:0,e:0,d:U,a:[p,E,T],b:b===null?Le(_<820?d:u):[P*1.5,b,w],dive:q}};function Dt(b,w){m=b,O=!!w,_=innerWidth,x=innerHeight,y=Math.min(2,devicePixelRatio||1),t.width=_*y,t.height=x*y;let P=Math.min(y,s?1.4:1.5);if(Ft.setPixelRatio(P),Ft.setSize(_,x,!1),Ke.dpr.value=P,k?.dispose(),k=null,!s)k=new ca(Ft,new Yt(_*P,x*P,{type:tn,samples:4})),k.addPass(new ha(a,o)),k.addPass(new Ri(new Ve(_/2,x/2),0.5,0.55,0.8)),k.addPass(new Yc);if(M=Le(u)[0],[p,E,T]=Le(w||_<820?d:u),w)p*=1.06;F=null,An()}function An(){let b=Kc("dusk");return a.environment=Rf(),a.environmentIntensity=0.9,Ft.toneMappingExposure=1.15,b}let ct=(b)=>{let w=ut(b.p,0,1),P=Math.sin(Math.PI*Math.min(1,w))**0.55,U=Math.sin(b.id*2.1+S*2)*1.6;if(b.w==="sea")return 0.6;if(b.w==="rod")return 3+620*(1-w);return b.w==="hyper"?Math.sin(Math.PI*w)*Math.min(190,b.len*0.3)+3:(b.w==="cruise"||b.w==="emp"||b.w==="buster"?26:b.w==="heli"?15:17)*P+U*P+3},it=new Map,Ut=[],Qt=new Map,nn=(b,w,P,U,q,oe=Lt(b,w))=>{if(Ut.push({k:"ring",x:b,y:w,h:oe,r:P,col:U,t:0,d:0.6}),!Zt)xe(b,w,oe,P,Math.min(26,5+q*0.3))},un=(b,w,P,U,q=8)=>Ut.push({k:"text",x:b,y:w,h:q,s:P,col:U,t:0,d:1.5});function ht(b,w){if(b.type==="boom"){let P={drone:13,cruise:24,hyper:52,ace:38,decoy:7,emp:30,buster:44,sea:32,rod:70}[b.w];if(nn(b.x,b.y,b.miss?P*0.5:P,b.miss?"#7fa6cc":"#ff9d47",{drone:9,cruise:30,hyper:70,ace:40,decoy:3,emp:16,buster:60,sea:40,rod:90}[b.w]),!b.miss)g=Math.min(14,g+{drone:0.5,cruise:2,hyper:9,ace:6,decoy:0,emp:2,buster:8,sea:4,rod:11}[b.w])}if(b.type==="kill"){nn(b.x,b.y,b.manual?15:10,Et.gold,b.manual?26:8,it.get(b.id)??14);for(let P of L.values())if(P.dome&&P.b.side===b.side&&Math.hypot(P.b.x-b.x,P.b.y-b.y)<130)P.dome.material.uniforms.hit.value=0.8}if(b.type==="boom"&&b.w==="sea")for(let P=0;P<9;P++)N(b.x+(Math.random()-0.5)*6,1,b.y+(Math.random()-0.5)*6,(Math.random()-0.5)*9,20+Math.random()*22,0,1.1,3/p,11/p,0,0.5);if(b.type==="boom"&&b.jam)un(b.x,b.y,"JAMMED","#bfe6ff",6);if(b.type==="blackout"){for(let P=0;P<3;P++)Ut.push({k:"ring",x:b.base.x,y:b.base.y,h:4,r:34+P*26,col:"#bfe6ff",t:-P*0.14,d:0.9});un(b.base.x,b.base.y,"LIGHTS OUT","#bfe6ff",24),Ke.flash.value=0.5}if(b.type==="smash")un(b.base.x,b.base.y,"BUILDING HIT",Et.gold,34);if(b.type==="upgrade"||b.type==="city"){Ut.push({k:"ring",x:b.base.x,y:b.base.y,h:4,r:b.type==="city"?60:34,col:b.type==="city"?Et.gold:Et[b.side],t:0,d:0.8});let P=L.get(b.base.id);if(P)P.pop=1;if(b.type==="city")un(b.base.x,b.base.y,"CITY LEVEL "+b.base.lv,b.side===w?Et.gold:Et[b.side],26)}if(b.type==="special"&&b.k==="c"&&b.side==="cu"){let[P,U]=i(-82.3,23.02);for(let q=0;q<9;q++)Ut.push({k:"ring",x:P,y:U,h:6,r:720,col:q%2?"#a7e86a":"#e8ffd0",t:-q*0.22,d:2.4});g=12}if(b.type==="special"&&b.k==="c"&&b.side==="us")for(let P=0;P<4;P++)Ut.push({k:"ring",x:b.base.x,y:b.base.y,h:4,r:90,col:Et.gold,t:-P*0.3,d:0.7,inward:!0});if(b.type==="zap")nn(b.x,b.y,7,"#bfe6ff",4,16);if(b.type==="fall")nn(b.base.x,b.base.y,95,"#ff7a3a",90),setTimeout(()=>nn(b.base.x+8,b.base.y-6,60,"#ff7a3a",60),260),un(b.base.x,b.base.y,b.base.name.toUpperCase()+" IS OUT",Et.ink,30),g=18;if(b.type==="crate")un(b.x,b.y,"+$"+b.v,b.side===w?Et.gold:Et[b.side]);if(b.type==="capture")Ut.push({k:"ring",x:b.rig.x,y:b.rig.y,h:0,r:70,col:Et[b.side],t:0,d:1}),un(b.rig.x,b.rig.y,b.side===w?"RIG CAPTURED":"RIG LOST",Et[b.side],30);if(b.type==="raid"||b.type==="burn")nn(b.rig.x,b.rig.y,30,"#ff9d47",40,4);if(b.type==="build"){Ut.push({k:"ring",x:b.base.x,y:b.base.y,h:4,r:30,col:Et[b.side],t:0,d:0.5});let P=L.get(b.base.id);if(P)P.pop=1}if(b.type==="rebuilt"||b.type==="repair")Ut.push({k:"ring",x:b.base.x,y:b.base.y,h:4,r:36,col:"#7dffb0",t:0,d:0.7});if(b.type==="special"&&b.k==="a")for(let P=0;P<(b.side==="us"?3:6);P++){let U=st("boat");U.position.set(b.x+(P%3-1)*17+Math.random()*5,0,b.y+(P>2?14:0)+Math.random()*6),U.rotation.y=b.side==="us"?0.9:Math.PI*0.02,U.userData.t=13,U.userData.big=b.side==="us"?1.7:1,ce.push(U)}}let At=new pt,Q=new qt;function le(b,w,P){let U=ut((p/M)**0.55,0.9,2.6)*(s?0.68:1),q=1/p;for(let D of b.bases){let ne=L.get(D.id),H=D.build.map((ye)=>ye.kind).join()+(D.hp<=0)+(D.out>0);if(!ne)ne={b:D,hq:st(D.hq?"hq":$b[D.id%5]),kids:[],key:"",y:Lt(D.x,D.y),pop:0},L.set(D.id,ne);if(ne.b=D,ne.key!==H){for(let Ue of ne.kids)a.remove(Ue);if(ne.kids=D.hp>0?D.build.map((Ue)=>st(Ue.kind==="cash"?"cash_"+D.side:Jb[Ue.kind])):[],te(ne.hq,D.hp<=0||D.out>0),D.out>0)for(let Ue of ne.kids)te(Ue,!0);ne.key=H;let ye=D.build.some((Ue)=>Ue.kind==="sam");if(ye&&!ne.dome)ne.dome=new Nt(rt,Ce(D.side)),ne.dome.position.set(D.x,0,D.y),ne.dome.renderOrder=4,ne.dome.scale.setScalar(0.01),a.add(ne.dome);else if(!ye&&ne.dome)a.remove(ne.dome),ne.dome.material.dispose(),ne.dome=null}ne.pop=Math.max(0,ne.pop-P*2.5);let ee=(D.hq?50:30)*U*q,me=ee*(D.hq?1:0.5+D.lv*0.07)/ne.hq.userData.dim;if(ne.hq.scale.set(me,me*(D.hp>0?1+Math.sin(ne.pop*9)*0.12*ne.pop:0.5),me),ne.hq.position.set(D.x,ne.y,D.y),ne.kids.forEach((ye,Ue)=>{let qe=ne.kids.length,_t=qe>5?Ue/qe*Math.PI*2+Math.PI*1.08:Math.PI*(qe===1?0.28:0.08+0.84*Ue/(qe-1))+Math.PI,ke=ee*(D.hq?0.86:0.82),Bt=(19+D.build[Ue].lv*2.5)*U*q/ye.userData.dim*(Ue===qe-1?1+ne.pop*0.8:1),mt=D.x+Math.cos(_t)*ke,fn=D.y+Math.sin(_t)*ke*0.82;ye.scale.setScalar(Bt),ye.position.set(mt,Math.max(0.2,ne.y*0.7),fn)}),ne.dome){let ye=b.samRange(D.side),Ue=b.sides[D.side].jam>0,qe=ne.dome.material.uniforms,_t=w.sel===D.id||w.hover===D.id;ne.dome.scale.lerp(ze.set(ye,ye*0.5,ye),1-Math.exp(-P*4)),qe.a.value+=((Ue?Math.random()<0.12?0.4:0.03:_t?0.95:0.34)-qe.a.value)*Math.min(1,P*8),qe.hit.value*=Math.exp(-P*4)}if(!Zt&&(D.hp<=0||D.hp<D.max*0.4)&&Math.random()<P*(D.hp<=0?7:5))N(D.x+(Math.random()-0.5)*ee*0.4,ne.y+ee*0.1,D.y+(Math.random()-0.5)*ee*0.3,4*q,34*q,0,2.2,7*U*q,26*U*q,Math.random()<0.4?1:0,0.6)}for(let D of b.rigs){let ne=ge.get(D.id);if(!ne)ge.set(D.id,ne=st("rig"));ne.scale.setScalar(38*U*q/ne.userData.dim),ne.position.set(D.x,Math.sin(S+D.id)*0.3,D.y),ne.rotation.y=0.5}for(let D of Object.values(R))D.count=0;for(let D of b.shots){if(D.wait>0)continue;let ne=ct(D),H=Jc[D.w]+D.side,ee=R[H];if(!ee||ee.count>=v)continue;let me=Math.min(1,D.p+0.012),ye=1-me,Ue=ye*ye*D.x0+2*ye*me*D.cx+me*me*D.x1,qe=ye*ye*D.y0+2*ye*me*D.cy+me*me*D.y1,_t=ct({...D,p:me});if(Q.position.set(D.x,ne,D.y),Q.lookAt(D.x*2-Ue,ne*2-_t,D.y*2-qe),D.w==="heli")Q.rotateX(0.12);if(Q.scale.setScalar(Zb[D.w]*U*q/Wt(Jc[D.w])),Q.updateMatrix(),ee.setMatrixAt(ee.count++,At.multiplyMatrices(Q.matrix,jn[Jc[D.w]].me.matrix)),it.set(D.id,ne),!Zt&&["cruise","hyper","emp","buster","rod"].includes(D.w)&&Math.random()<P*(s?8:20))N(D.x,ne,D.y,0,0,0,D.w==="hyper"?1.1:0.7,4*q,9*q,D.w==="hyper"||D.w==="rod"?2:0,0.35)}for(let D of Object.values(R))D.instanceMatrix.needsUpdate=!0;if(it.size>900)it.clear();if(fe.visible=!!b.crate,b.crate)fe.scale.setScalar(26*U*q/fe.userData.dim),fe.position.set(b.crate.x,Math.sin(S*2.4)*1.5*q,b.crate.y),fe.rotation.set(Math.sin(S*1.7)*0.14,S*0.5,Math.cos(S*1.3)*0.1);for(let D of ce){D.userData.t-=P;let ne=30*U*q*D.userData.big/D.userData.dim*ut(D.userData.t,0,1);D.scale.setScalar(ne),D.position.y=Math.sin(S*2+D.position.x)*0.5,D.translateZ(-P*1.6)}while(ce[0]?.userData.t<=0)a.remove(ce.shift());for(let D of Se){if(D.p+=P*D.v,D.p>1)D.p=0,D.trail.length=0;let ne=D.a[0]+(D.b[0]-D.a[0])*D.p+Math.sin(D.p*9)*12,H=D.a[1]+(D.b[1]-D.a[1])*D.p,ee=D.trail.at(-1);if(!ee||Math.hypot(ee[0]-ne,ee[1]-H)>2.4*q*2){if(D.trail.push([ne,H]),D.trail.length>16)D.trail.shift()}D.m.scale.setScalar(13*U*q/D.m.userData.dim),D.m.position.set(ne,0,H),D.m.rotation.y=Math.atan2(-(D.b[0]-D.a[0]),-(D.b[1]-D.a[1]))}let oe=Ke.storm.value;if(b.storm){if(oe.x=b.storm.x,oe.y=b.storm.y,oe.z=b.storm.r,oe.w+=(1-oe.w)*Math.min(1,P*1.5),!Zt&&Math.random()<P*0.9)Ke.flash.value=1}else oe.w*=Math.exp(-P*2);Ke.flash.value*=Math.exp(-P*6),Ke.dark.value+=((b.sides.cu.dark>0?1:0)-Ke.dark.value)*Math.min(1,P*6);for(let D of Ee){if(D.t>=D.d){if(D.s.visible)D.s.visible=!1;continue}D.t+=P;let ne=D.t/D.d;D.s.position.addScaledVector(D.v,P),D.v.multiplyScalar(1-1.6*P),D.s.scale.setScalar(D.r+D.g*Math.sqrt(ne));let H=D.s.material.color;D.hot>1?H.copy(he).lerp(Re,ne):D.hot?H.copy(Re).lerp($e,Math.min(1,ne*1.6)):H.copy($e),D.s.material.opacity=D.o*(1-ne)*(D.hot>1?0.5:0.62)}ie.intensity*=Math.exp(-P*5)}let we=(b,w,P,U,q)=>{r.font=`400 ${q}px ${Cf}`,r.textAlign="center",r.lineWidth=4,r.strokeStyle="#040b14d0",r.lineJoin="round",r.strokeText(b,w,P),r.fillStyle=U,r.fillText(b,w,P),r.lineWidth=1},tt=(b,w,P,U=0,q=6.2832)=>{r.beginPath(),r.ellipse(b,w,P,P*Math.sin(A),0,U,q)},kt=(b,w,P)=>{r.beginPath();for(let U=0;U<10;U++){let q=U*0.6283-1.5708,oe=U%2?P*0.42:P;r[U?"lineTo":"moveTo"](b+Math.cos(q)*oe,w+Math.sin(q)*oe)}r.closePath(),r.fill()};function ot(b,w,P){r.setTransform(y,0,0,y,0,0),r.clearRect(0,0,_,x);let U=_<820,q=ut((p/M)**0.55,0.9,2.6)*(s?0.68:1);if(!w.menu){let H=(me,ye,Ue,qe)=>{let[_t,ke]=_e(...i(ye,Ue));r.font=`400 ${qe}px ${Cf}`,r.textAlign="center",r.letterSpacing="5px",r.fillStyle="#a9cdea66",r.fillText(me,_t,ke),r.letterSpacing="0px"},ee=U?12:16;H("GULF OF MEXICO",-88.3,25.6,ee),H("ATLANTIC OCEAN",-76,27.6,ee),H("CARIBBEAN SEA",-80.4,19.7,ee),H("BAHAMAS",-77.4,25.5,ee-2)}for(let H of Se)for(let ee=1;ee<H.trail.length;ee++){let[me,ye]=_e(...H.trail[ee-1]),[Ue,qe]=_e(...H.trail[ee]),_t=ee/H.trail.length;r.strokeStyle=`rgba(220,240,250,${_t*0.4})`,r.lineWidth=1+(1-_t)*5,r.beginPath(),r.moveTo(me,ye),r.lineTo(Ue,qe),r.stroke()}let oe=new Set;r.lineCap="round";for(let H of b.shots){if(H.wait>0)continue;oe.add(H.id);let ee=Qt.get(H.id);if(!ee)Qt.set(H.id,ee=[]);ee.push([H.x,H.y,ct(H)]);let me={drone:14,cruise:34,hyper:70,heli:8,ace:34,decoy:8,emp:34,buster:34,sea:60,rod:40}[H.w];if(ee.length>me)ee.splice(0,ee.length-me);let ye=Math.max(1,Math.floor(ee.length/9)),Ue=H.w==="ace"||H.w==="rod"?Et.gold:H.w==="emp"?"#bfe6ff":H.w==="sea"?"#dff2fb":Et[H.side],qe={drone:1.6,cruise:2.6,hyper:4.5,heli:1,ace:2.6,decoy:0.8,emp:2.6,buster:3.4,sea:4,rod:9}[H.w],[_t,ke]=_e(ee[0][0],ee[0][1],ee[0][2]);for(let pn=ye;pn<ee.length;pn+=ye){let[zn,Yn]=_e(ee[pn][0],ee[pn][1],ee[pn][2]),Rt=pn/ee.length;r.globalAlpha=Rt*0.75,r.strokeStyle=(H.w==="hyper"||H.w==="rod")&&Rt>0.6?"#fff":Ue,r.lineWidth=qe*(0.3+Rt),r.beginPath(),r.moveTo(_t,ke),r.lineTo(zn,Yn),r.stroke(),_t=zn,ke=Yn}let[Bt,mt]=_e(H.x,H.y,ct(H)),[fn,Kt]=_e(H.x,H.y);if(H.w==="sea")r.globalAlpha=0.9,r.strokeStyle=Et[H.side],r.lineWidth=2,tt(Bt,mt,11),r.stroke();else if(p>M*1.4)r.globalAlpha=0.25,r.lineWidth=1,r.strokeStyle=Ue,r.beginPath(),r.moveTo(Bt,mt),r.lineTo(fn,Kt),r.stroke(),tt(fn,Kt,4),r.stroke();if(r.globalAlpha=1,H.w==="ace"){let pn=S*1.6%1;r.strokeStyle=Et.gold,r.lineWidth=2,r.beginPath(),r.arc(Bt,mt,17,0,7),r.stroke(),r.globalAlpha=1-pn,r.beginPath(),r.arc(Bt,mt,17+pn*18,0,7),r.stroke(),r.globalAlpha=1}}for(let H of Qt.keys())if(!oe.has(H))Qt.delete(H);r.strokeStyle=r.fillStyle=Et.gold,r.lineWidth=2;for(let H of b.defs){let ee=Math.min(it.get(H.shot)??14,3+H.life*60),[me,ye]=_e(H.x,H.y,ee),[Ue,qe]=_e(H.x-Math.cos(H.a||0)*15,H.y-Math.sin(H.a||0)*15,Math.max(0,ee-5));r.globalAlpha=0.55,r.beginPath(),r.moveTo(Ue,qe),r.lineTo(me,ye),r.stroke(),r.globalAlpha=1,r.beginPath(),r.arc(me,ye,H.manual?3.4:2,0,7),r.fill()}if(r.lineWidth=1,w.menu)return f(P),I();let D=b.bases.find((H)=>H.id===w.hover);if(D&&D.side!==w.side&&D.hp>0){let[H,ee]=_e(D.x,D.y,Lt(D.x,D.y));if(w.arm==="fpv"){r.strokeStyle=Et.gold,r.lineWidth=3;for(let me=0;me<4;me++)tt(H,ee,48*q+Math.sin(S*7)*4,me*1.571+S,me*1.571+S+0.8),r.stroke()}else if(w.arm==="super"){r.strokeStyle="#ff4a3a",r.lineWidth=3;let me=52*q;tt(H,ee,me),r.stroke(),tt(H,ee,me*(0.4+0.6*(1-S%1))),r.stroke(),r.beginPath(),r.moveTo(H,ee-260),r.lineTo(H,ee-12),r.stroke(),we("ROD TARGET",H,ee-268,"#ff8a7d",18)}else{let me=b.bases.find((ye)=>ye.id===w.sel&&ye.side===w.side&&ye.hp>0)||b.live(w.side).sort((ye,Ue)=>Math.hypot(ye.x-D.x,ye.y-D.y)-Math.hypot(Ue.x-D.x,Ue.y-D.y))[0];if(me){let ye=Math.hypot(me.x-D.x,me.y-D.y);r.beginPath();for(let Ue=0;Ue<=24;Ue++){let qe=Ue/24,[_t,ke]=_e(me.x+(D.x-me.x)*qe,me.y+(D.y-me.y)*qe,Math.sin(qe*Math.PI)*Math.min(150,ye*0.25)+3);r[Ue?"lineTo":"moveTo"](_t,ke)}r.strokeStyle=Et.gold,r.lineWidth=2.5,r.setLineDash([9,8]),r.lineDashOffset=-S*50,r.stroke(),r.setLineDash([])}}r.lineWidth=1}for(let H of b.rigs){let[ee,me]=_e(H.x,H.y),ye=25*q,Ue=H.side?Et[H.side]:"#c3d1e0",qe=w.hover===H.id;if(tt(ee,me,ye),r.strokeStyle=qe?Et.gold:Ue,r.lineWidth=qe||H.side?2.5:1,r.stroke(),H.side){let _t=S*0.5%1;if(tt(ee,me,ye*(1+_t*0.5)),r.globalAlpha=1-_t,r.stroke(),r.globalAlpha=1,H.hp<H.max)r.strokeStyle="#fff",tt(ee,me,ye,-1.57,-1.57+6.283*H.hp/H.max),r.stroke()}if(r.lineWidth=1,we(H.name,ee,me+ye*Math.sin(A)+16,Ue,U?13:15),b.oil>0&&H.side)we("x3",ee+ye,me-ye,Et.gold,18)}for(let H of b.bases){let ee=Lt(H.x,H.y),[me,ye]=_e(H.x,H.y,ee),Ue=H.hp<=0,qe=(H.hq?33:21)*q,_t=Et[H.side],ke=b.t-H.hit<0.22;if(r.lineWidth=H.hq?5:4,r.strokeStyle=ke?"#fff":"#040b14b0",tt(me,ye,qe),r.stroke(),!Ue)r.strokeStyle=ke?"#fff":H.hp<H.max*0.35?Et.gold:_t,tt(me,ye,qe,-1.5708,-1.5708+6.2832*H.hp/H.max),r.stroke();if(w.sel===H.id||w.hover===H.id)r.lineWidth=2,r.strokeStyle=w.sel===H.id?Et.ink:Et.gold,tt(me,ye,qe+8),r.stroke();r.lineWidth=1;let Bt=ye+qe*Math.sin(A)+(U?14:17);if(we(H.name,me,Bt,Ue?"#7b8ca2":H.hq?_t:Et.ink,U?13:H.hq?19:16),H.hq&&!Ue){r.fillStyle=_t;let mt=r.measureText(H.name).width;kt(me-mt/2-12,Bt-6,7)}if(!Ue&&H.lv>1){r.fillStyle=Et.gold;for(let mt=1;mt<H.lv;mt++)r.fillRect(me-(H.lv-1)*5+(mt-1)*10,Bt+5,8,3)}if(!Ue&&H.out>0)we(U?"OFF":`NO POWER ${Math.ceil(H.out)}`,me,ye-qe-8,"#bfe6ff",U?13:16)}if(b.crate){let H=b.crate,[ee,me]=_e(H.x,H.y,3);r.strokeStyle=Et.gold,r.lineWidth=2.5,r.beginPath(),r.arc(ee,me,25,-1.57,-1.57+6.283*(1-(b.t-H.t)/14)),r.stroke(),r.lineWidth=1,we("$"+H.v,ee,me+42,Et.gold,16)}if(b.storm){let[H,ee]=_e(b.storm.x,b.storm.y+b.storm.r*0.85,30);we("Hurricane "+b.storm.name,H,ee+8,"#dcebfa",U?14:18)}let ne={};for(let H of b.shots){if(H.side===w.side||H.wait>0)continue;let[ee,me]=_e(H.x,H.y,ct(H));if(ee>0&&ee<_&&me>60&&me<x-90)continue;let ye=ut(ee,24,_-24),Ue=ut(me,90,x-150),qe=Math.round(ye/60)+"_"+Math.round(Ue/60);(ne[qe]||={px:ye,py:Ue,a:Math.atan2(me-Ue,ee-ye),n:0}).n++}for(let H of Object.values(ne))r.save(),r.translate(H.px,H.py),r.rotate(H.a),r.fillStyle=Et[w.side==="us"?"cu":"us"],r.beginPath(),r.moveTo(13,0),r.lineTo(-7,9),r.lineTo(-7,-9),r.fill(),r.restore(),we(H.n,H.px-Math.cos(H.a)*20,H.py-Math.sin(H.a)*20+5,Et.ink,16);et(P),f(P)}let je=[],Me=[];function et(b){for(let w of Me){w.t+=b;for(let P=0;P<3;P++){let U=w.t*0.8-P*0.28;if(U<=0||U>=1)continue;let[q,oe]=_e(w.x,w.y);r.globalAlpha=1-U,r.strokeStyle="#fff",r.lineWidth=2,tt(q,oe,12+U*90),r.stroke(),r.globalAlpha=1}}Me=Me.filter((w)=>w.t<2.2);for(let w of je){let[P,U]=_e(w.x,w.y);if(w.hit=null,P<-40||P>_+40||U<30||U>x-120)continue;let q=`${w.name.toUpperCase()} ${w.n}`;r.font="20px VT323";let oe=r.measureText(q).width+26,D=w.name==="Cuba"?-44:48,ne=22,H=ut(P+18,6,_-oe-6),ee=ut(U-D,70,x-170);r.strokeStyle="#fffb",r.lineWidth=1,r.beginPath(),r.moveTo(P,U),r.lineTo(H,ee+(D>0?ne:0)),r.stroke(),r.fillStyle="#0b1016e8",r.fillRect(H,ee,oe,ne),r.strokeRect(H+0.5,ee+0.5,oe,ne),r.fillStyle=w.fresh&&Math.sin(S*6)>0?"#ff4a3a":"#ff4a3a66",r.fillRect(H+7,ee+8,7,7),r.fillStyle="#fff",r.textAlign="left",r.fillText(q,H+19,ee+17),w.hit=[H,ee,oe,ne]}}function f(b){for(let P of Ut){P.t+=b;let U=P.t/P.d;if(U>=1||P.t<0)continue;let[q,oe]=_e(P.x,P.y,P.h||0);if(r.globalAlpha=1-U,P.k==="ring")r.strokeStyle=P.col,r.lineWidth=3*(1-U)+0.5,tt(q,oe,Math.max(8,P.r*Math.max(p,M*1.4))*(P.inward?1.3-U:0.25+1.1*Math.sqrt(U))),r.stroke(),r.lineWidth=1;else we(P.s,q,oe-22-U*34,P.col,20+6*Math.max(0,1-U*5))}r.globalAlpha=1;let w=0;for(let P of Ut)if(P.t<P.d)Ut[w++]=P;Ut.length=w}function I(){let b=Math.min(_*0.94,1180);r.font=`900 100px ${Pf}`;let P=Math.min(100*b/r.measureText("CUBA COMMAND").width,(x-m.b)*0.46);r.font=`900 ${P}px ${Pf}`,r.textAlign="left";let U=r.measureText("CUBA COMMAND").width,q=r.measureText("CUBA ").width,oe=(_-U)/2,D=m.t+P*0.82;r.shadowColor="#02070dcc",r.shadowBlur=30*y,r.fillStyle="#ff5a4f",r.fillText("CUBA",oe,D),r.fillStyle="#f2f6fb",r.fillText("COMMAND",oe+q,D),r.shadowBlur=0}function V(b,w,P){if(S+=P,g=Math.max(0,g-P*24),O=w.menu,J+=((w.menu?0.16+0.1*Math.sin(S*0.05):ut(b.t/540,0,1))-J)*Math.min(1,P*1.5),vt(J),F){F.t+=P/F.d;let U=Math.min(1,F.t),q=U*U*(3-2*U),{a:oe,b:D}=F;F.e=q,p=oe[0]*(D[0]/oe[0])**q;let ne=D[0]===oe[0]?q:(1/oe[0]-1/p)/(1/oe[0]-1/D[0]);if(E=oe[1]+(D[1]-oe[1])*ne,T=oe[2]+(D[2]-oe[2])*ne,De(),U>=1&&!F.dive)F=null}else De();Ke.t.value=S,Ke.px.value=p,Ke.cloud.value=ut(1.35-p/M*0.42,0,1),le(b,w,P),k?k.render():Ft.render(a,o),ot(b,w,P)}return{setPins(b){je=b},ping(b,w,P){if(Me.push({x:b,y:w,t:0}),P)at(b,w,Math.max(M*1.15,Math.min(p,M*1.6))/1.5,0.8,!1)},pinAt:(b,w)=>je.find((P)=>P.hit&&b>=P.hit[0]&&b<=P.hit[0]+P.hit[2]&&w>=P.hit[1]&&w<=P.hit[1]+P.hit[3]),size:Dt,wake:An,pan:Te,zoom:se,goto:at,draw:V,event:ht,float:(b,w,P,U)=>un(b,w,P,U,16),boom:nn,C:Et,at:_e,alt:ct,world:!0,get k(){return p},get kFit(){return M},hourAt:(b)=>{let w=Ke.storm.value;return w.w>0.5&&Math.hypot(w.x-b.x,w.y-b.y)<w.z*2.6?"storm":Ke.night.value>0.55?"night":"dusk"},info:()=>Ft.info.render,reset(){Ut.length=0,Qt.clear(),F=null;for(let b of L.values()){a.remove(b.hq);for(let w of b.kids)a.remove(w);if(b.dome)a.remove(b.dome)}L.clear();for(let b of ge.values())a.remove(b);ge.clear();for(let b of Ee)b.t=b.d;while(ce.length)a.remove(ce.pop())}}}export{Qb as createWorld,Vb as fly,Yb as gun,Ts as preload};

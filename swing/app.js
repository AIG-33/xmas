(()=>{var Pd=0,xh=1,Id=2;var Iu=1,Nc=2,si=3,Ti=0,zt=1,Xt=2,Wn=0,Is=1,Tn=2,vh=3,yh=4,Ld=5,$i=100,Dd=101,Ud=102,Nd=103,Fd=104,Od=200,Bd=201,zd=202,kd=203,ul=204,dl=205,Vd=206,Hd=207,Gd=208,Wd=209,Xd=210,qd=211,Yd=212,Zd=213,$d=214,fl=0,pl=1,ml=2,Ns=3,gl=4,_l=5,xl=6,vl=7,Lu=0,jd=1,Jd=2,wi=0,Fc=1,Oc=2,Bc=3,Dr=4,Kd=5,zc=6,kc=7;var Du=300,Fs=301,Os=302,yl=303,Ml=304,lo=306,Sl=1e3,Ki=1001,bl=1002,gn=1003,Qd=1004;var jr=1005;var Hn=1006,Io=1007;var Qi=1008;var li=1009,Uu=1010,Nu=1011,Sr=1012,Vc=1013,es=1014,Gn=1015,yn=1016,Hc=1017,Gc=1018,Bs=1020,Fu=35902,Ou=1021,Bu=1022,Ln=1023,zu=1024,ku=1025,Ls=1026,zs=1027,Wc=1028,Xc=1029,Vu=1030,qc=1031;var Yc=1033,wa=33776,Ta=33777,Aa=33778,Ea=33779,wl=35840,Tl=35841,Al=35842,El=35843,Cl=36196,Rl=37492,Pl=37496,Il=37808,Ll=37809,Dl=37810,Ul=37811,Nl=37812,Fl=37813,Ol=37814,Bl=37815,zl=37816,kl=37817,Vl=37818,Hl=37819,Gl=37820,Wl=37821,Ca=36492,Xl=36494,ql=36495,Hu=36283,Yl=36284,Zl=36285,$l=36286;var Ra=2300,jl=2301,Lo=2302,Mh=2400,Sh=2401,bh=2402;var ef=3200,tf=3201;var Gu=0,nf=1,bi="",cn="srgb",Ys="srgb-linear",co="linear",mt="srgb";var ps=7680;var wh=519,sf=512,rf=513,af=514,Wu=515,of=516,lf=517,cf=518,hf=519,Th=35044;var Ah="300 es",ai=2e3,Pa=2001,Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eh=1234567,_r=Math.PI/180,ks=180/Math.PI;function Zs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function Zc(i,e){return(i%e+e)%e}function uf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function df(i,e,t){return i!==e?(t-i)/(e-i):0}function xr(i,e,t){return(1-t)*i+t*e}function ff(i,e,t,n){return xr(i,e,1-Math.exp(-t*n))}function pf(i,e=1){return e-Math.abs(Zc(i,e*2)-e)}function mf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function gf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _f(i,e){return i+Math.floor(Math.random()*(e-i+1))}function xf(i,e){return i+Math.random()*(e-i)}function vf(i){return i*(.5-Math.random())}function yf(i){i!==void 0&&(Eh=i);let e=Eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mf(i){return i*_r}function Sf(i){return i*ks}function bf(i){return(i&i-1)===0&&i!==0}function wf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Tf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Af(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),x=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Rs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Xu={DEG2RAD:_r,RAD2DEG:ks,generateUUID:Zs,clamp:Nt,euclideanModulo:Zc,mapLinear:uf,inverseLerp:df,lerp:xr,damp:ff,pingpong:pf,smoothstep:mf,smootherstep:gf,randInt:_f,randFloat:xf,randFloatSpread:vf,seededRandom:yf,degToRad:Mf,radToDeg:Sf,isPowerOfTwo:bf,ceilPowerOfTwo:wf,floorPowerOfTwo:Tf,setQuaternionFromProperEuler:Af,normalize:sn,denormalize:Rs},ce=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],x=n[8],v=s[0],m=s[3],f=s[6],w=s[1],M=s[4],y=s[7],D=s[2],R=s[5],b=s[8];return r[0]=a*v+o*w+l*D,r[3]=a*m+o*M+l*R,r[6]=a*f+o*y+l*b,r[1]=c*v+h*w+u*D,r[4]=c*m+h*M+u*R,r[7]=c*f+h*y+u*b,r[2]=d*v+p*w+x*D,r[5]=d*m+p*M+x*R,r[8]=d*f+p*y+x*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,x=t*u+n*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Do.makeScale(e,t)),this}rotate(e){return this.premultiply(Do.makeRotation(-e)),this}translate(e,t){return this.premultiply(Do.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Do=new Ze;function qu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ef(){let i=Ia("canvas");return i.style.display="block",i}var Ch={};function mr(i){i in Ch||(Ch[i]=!0,console.warn(i))}function Cf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Rf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var it={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(i.r=oi(i.r),i.g=oi(i.g),i.b=oi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bi?co:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Rh=[.64,.33,.3,.6,.15,.06],Ph=[.2126,.7152,.0722],Ih=[.3127,.329],Lh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[Ys]:{primaries:Rh,whitePoint:Ih,transfer:co,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:Ph,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:Rh,whitePoint:Ih,transfer:mt,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:Ph,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}});var ms,Jl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ms===void 0&&(ms=Ia("canvas")),ms.width=e.width,ms.height=e.height;let n=ms.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(oi(t[n]/255)*255):t[n]=oi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},If=0,La=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Zs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Lf=0,hn=class i extends Ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=Hn,a=Qi,o=Ln,l=li,c=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Zs(),this.name="",this.source=new La(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Sl:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Sl:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Du;hn.DEFAULT_ANISOTROPY=1;var _t=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],x=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(p+1)/2,D=(f+1)/2,R=(h+d)/4,b=(u+v)/4,E=(x+m)/4;return M>y&&M>D?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=R/n,r=b/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=R/s,r=E/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=b/r,s=E/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-x)*(m-x)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kl=class extends Ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new La(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qt=class extends Kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Da=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var An=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],x=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==x){let m=1-o,f=l*d+c*p+h*x+u*v,w=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let D=Math.sqrt(M),R=Math.atan2(D,f*w);m=Math.sin(m*R)/D,o=Math.sin(o*R)/D}let y=o*w;if(l=l*m+d*y,c=c*m+p*y,h=h*m+x*y,u=u*m+v*y,m===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+h*u+l*p-c*d,e[t+1]=l*x+h*d+c*u-o*p,e[t+2]=c*x+h*p+o*d-l*u,e[t+3]=h*x-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"YZX":this._x=d*h*u+c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u-d*p*x;break;case"XZY":this._x=d*h*u-c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return No.copy(this).projectOnVector(e),this.sub(No)}reflect(e){return this.sub(No.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},No=new I,Uh=new An,ci=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(e.matrixWorld),this.union(Jr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(or),Kr.subVectors(this.max,or),gs.subVectors(e.a,or),_s.subVectors(e.b,or),xs.subVectors(e.c,or),_i.subVectors(_s,gs),xi.subVectors(xs,_s),Hi.subVectors(gs,xs);let t=[0,-_i.z,_i.y,0,-xi.z,xi.y,0,-Hi.z,Hi.y,_i.z,0,-_i.x,xi.z,0,-xi.x,Hi.z,0,-Hi.x,-_i.y,_i.x,0,-xi.y,xi.x,0,-Hi.y,Hi.x,0];return!Fo(t,gs,_s,xs,Kr)||(t=[1,0,0,0,1,0,0,0,1],!Fo(t,gs,_s,xs,Kr))?!1:(Qr.crossVectors(_i,xi),t=[Qr.x,Qr.y,Qr.z],Fo(t,gs,_s,xs,Kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Qn=[new I,new I,new I,new I,new I,new I,new I,new I],Rn=new I,Jr=new ci,gs=new I,_s=new I,xs=new I,_i=new I,xi=new I,Hi=new I,or=new I,Kr=new I,Qr=new I,Gi=new I;function Fo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),l=e.dot(Gi),c=t.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Df=new ci,lr=new I,Oo=new I,hi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Df.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lr.subVectors(e,this.center);let t=lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lr.copy(e.center).add(Oo)),this.expandByPoint(lr.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ei=new I,Bo=new I,ea=new I,vi=new I,zo=new I,ta=new I,ko=new I,br=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Bo.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),vi.copy(this.origin).sub(Bo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ea),o=vi.dot(this.direction),l=-vi.dot(ea),c=vi.lengthSq(),h=Math.abs(1-a*a),u,d,p,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bo).addScaledVector(ea,d),p}intersectSphere(e,t){ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){zo.subVectors(t,e),ta.subVectors(n,e),ko.crossVectors(zo,ta);let a=this.direction.dot(ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vi.subVectors(this.origin,e);let l=o*this.direction.dot(ta.crossVectors(vi,ta));if(l<0)return null;let c=o*this.direction.dot(zo.cross(vi));if(c<0||l+c>a)return null;let h=-o*vi.dot(ko);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},at=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,x,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,x,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,x,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),a=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,x=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+x*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=x+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,x=c*h,v=c*u;t[0]=d+v*o,t[4]=x*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-x,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,x=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,x=o*h,v=o*u;t[0]=l*h,t[4]=x*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,x=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=x*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+x,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,x=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-x,t[2]=x*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uf,e,Nf)}lookAt(e,t,n){let s=this.elements;return pn.subVectors(e,t),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),yi.crossVectors(n,pn),yi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),yi.crossVectors(n,pn)),yi.normalize(),na.crossVectors(pn,yi),s[0]=yi.x,s[4]=na.x,s[8]=pn.x,s[1]=yi.y,s[5]=na.y,s[9]=pn.y,s[2]=yi.z,s[6]=na.z,s[10]=pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],x=n[2],v=n[6],m=n[10],f=n[14],w=n[3],M=n[7],y=n[11],D=n[15],R=s[0],b=s[4],E=s[8],_=s[12],g=s[1],A=s[5],P=s[9],L=s[13],z=s[2],Z=s[6],G=s[10],q=s[14],k=s[3],ae=s[7],se=s[11],j=s[15];return r[0]=a*R+o*g+l*z+c*k,r[4]=a*b+o*A+l*Z+c*ae,r[8]=a*E+o*P+l*G+c*se,r[12]=a*_+o*L+l*q+c*j,r[1]=h*R+u*g+d*z+p*k,r[5]=h*b+u*A+d*Z+p*ae,r[9]=h*E+u*P+d*G+p*se,r[13]=h*_+u*L+d*q+p*j,r[2]=x*R+v*g+m*z+f*k,r[6]=x*b+v*A+m*Z+f*ae,r[10]=x*E+v*P+m*G+f*se,r[14]=x*_+v*L+m*q+f*j,r[3]=w*R+M*g+y*z+D*k,r[7]=w*b+M*A+y*Z+D*ae,r[11]=w*E+M*P+y*G+D*se,r[15]=w*_+M*L+y*q+D*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],x=e[3],v=e[7],m=e[11],f=e[15];return x*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+v*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],x=e[12],v=e[13],m=e[14],f=e[15],w=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,M=x*d*c-h*m*c-x*l*p+a*m*p+h*l*f-a*d*f,y=h*v*c-x*u*c+x*o*p-a*v*p-h*o*f+a*u*f,D=x*u*l-h*v*l-x*o*d+a*v*d+h*o*m-a*u*m,R=t*w+n*M+s*y+r*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let b=1/R;return e[0]=w*b,e[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*b,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*f+n*l*f)*b,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*b,e[4]=M*b,e[5]=(h*m*r-x*d*r+x*s*p-t*m*p-h*s*f+t*d*f)*b,e[6]=(x*l*r-a*m*r-x*s*c+t*m*c+a*s*f-t*l*f)*b,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*b,e[8]=y*b,e[9]=(x*u*r-h*v*r-x*n*p+t*v*p+h*n*f-t*u*f)*b,e[10]=(a*v*r-x*o*r+x*n*c-t*v*c-a*n*f+t*o*f)*b,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*b,e[12]=D*b,e[13]=(h*v*s-x*u*s+x*n*d-t*v*d-h*n*m+t*u*m)*b,e[14]=(x*o*s-a*v*s-x*n*l+t*v*l+a*n*m-t*o*m)*b,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*b,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,x=r*u,v=a*h,m=a*u,f=o*u,w=l*c,M=l*h,y=l*u,D=n.x,R=n.y,b=n.z;return s[0]=(1-(v+f))*D,s[1]=(p+y)*D,s[2]=(x-M)*D,s[3]=0,s[4]=(p-y)*R,s[5]=(1-(d+f))*R,s[6]=(m+w)*R,s[7]=0,s[8]=(x+M)*b,s[9]=(m-w)*b,s[10]=(1-(d+v))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),a=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let c=1/r,h=1/a,u=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=u,Pn.elements[9]*=u,Pn.elements[10]*=u,t.setFromRotationMatrix(Pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=ai){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,x;if(o===ai)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Pa)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ai){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h,x,v;if(o===ai)x=(a+r)*u,v=-2*u;else if(o===Pa)x=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vs=new I,Pn=new at,Uf=new I(0,0,0),Nf=new I(1,1,1),yi=new I,na=new I,pn=new I,Nh=new at,Fh=new An,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ff=0,Oh=new I,ys=new An,ti=new at,ia=new I,cr=new I,Of=new I,Bf=new An,Bh=new I(1,0,0),zh=new I(0,1,0),kh=new I(0,0,1),Vh={type:"added"},zf={type:"removed"},Ms={type:"childadded",child:null},Vo={type:"childremoved",child:null},Yt=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new En,n=new An,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Ze}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.multiply(ys),this}rotateOnWorldAxis(e,t){return ys.setFromAxisAngle(e,t),this.quaternion.premultiply(ys),this}rotateX(e){return this.rotateOnAxis(Bh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(kh,e)}translateOnAxis(e,t){return Oh.copy(e).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ia.copy(e):ia.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(cr,ia,this.up):ti.lookAt(ia,cr,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ti),this.quaternion.premultiply(ys.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vh),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zf),Vo.child=e,this.dispatchEvent(Vo),Vo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vh),Ms.child=e,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,e,Of),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Bf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Yt.DEFAULT_UP=new I(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new I,ni=new I,Ho=new I,ii=new I,Ss=new I,bs=new I,Hh=new I,Go=new I,Wo=new I,Xo=new I,qo=new _t,Yo=new _t,Zo=new _t,ji=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),ni.subVectors(n,t),Ho.subVectors(e,t);let a=In.dot(In),o=In.dot(ni),l=In.dot(Ho),c=ni.dot(ni),h=ni.dot(Ho),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return qo.setScalar(0),Yo.setScalar(0),Zo.setScalar(0),qo.fromBufferAttribute(e,t),Yo.fromBufferAttribute(e,n),Zo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(qo,r.x),a.addScaledVector(Yo,r.y),a.addScaledVector(Zo,r.z),a}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),ni.subVectors(e,t),In.cross(ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),In.cross(ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),bs.subVectors(r,n),Go.subVectors(e,n);let l=Ss.dot(Go),c=bs.dot(Go);if(l<=0&&c<=0)return t.copy(n);Wo.subVectors(e,s);let h=Ss.dot(Wo),u=bs.dot(Wo);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Ss,a);Xo.subVectors(e,r);let p=Ss.dot(Xo),x=bs.dot(Xo);if(x>=0&&p<=x)return t.copy(r);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(n).addScaledVector(bs,o);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Hh.subVectors(r,s),o=(u-h)/(u-h+(p-x)),t.copy(s).addScaledVector(Hh,o);let f=1/(m+v+d);return a=v*f,o=d*f,t.copy(n).addScaledVector(Ss,a).addScaledVector(bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},sa={h:0,s:0,l:0};function $o(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=it.workingColorSpace){if(e=Zc(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=$o(a,r,e+1/3),this.g=$o(a,r,e),this.b=$o(a,r,e-1/3)}return it.toWorkingColorSpace(this,s),this}setStyle(e,t=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oi(e.r),this.g=oi(e.g),this.b=oi(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return it.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Nt(Kt.r*255,0,255))*65536+Math.round(Nt(Kt.g*255,0,255))*256+Math.round(Nt(Kt.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(Kt.copy(this),t);let n=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=cn){it.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,s=Kt.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Mi),this.setHSL(Mi.h+e,Mi.s+t,Mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Mi),e.getHSL(sa);let n=xr(Mi.h,sa.h,t),s=xr(Mi.s,sa.s,t),r=xr(Mi.l,sa.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new Pe;Pe.NAMES=Yu;var kf=0,ui=class extends Ai{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Zs(),this.name="",this.blending=Is,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=dl,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ps,this.stencilZFail=ps,this.stencilZPass=ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ul&&(n.blendSrc=this.blendSrc),this.blendDst!==dl&&(n.blendDst=this.blendDst),this.blendEquation!==$i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_n=class extends ui{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Lt=new I,ra=new ce,Ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Th,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Rs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=sn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Rs(t,this.array)),t}setX(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Rs(t,this.array)),t}setY(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Rs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Rs(t,this.array)),t}setW(e,t){return this.normalized&&(t=sn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=sn(t,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Th&&(e.usage=this.usage),e}};var Na=class extends Ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Fa=class extends Ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends Ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vf=0,wn=new at,jo=new Yt,ws=new I,mn=new ci,hr=new ci,Bt=new I,St=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qu(e)?Fa:Na)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return jo.lookAt(e),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ws).negate(),this.translate(ws.x,ws.y,ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xe(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Bt.addVectors(mn.min,hr.min),mn.expandByPoint(Bt),Bt.addVectors(mn.max,hr.max),mn.expandByPoint(Bt)):(mn.expandByPoint(hr.min),mn.expandByPoint(hr.max))}mn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bt.fromBufferAttribute(o,c),l&&(ws.fromBufferAttribute(e,c),Bt.add(ws)),s=Math.max(s,n.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ut(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new I,l[E]=new I;let c=new I,h=new I,u=new I,d=new ce,p=new ce,x=new ce,v=new I,m=new I;function f(E,_,g){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,_),u.fromBufferAttribute(n,g),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,_),x.fromBufferAttribute(r,g),h.sub(c),u.sub(c),p.sub(d),x.sub(d);let A=1/(p.x*x.y-x.x*p.y);isFinite(A)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(A),o[E].add(v),o[_].add(v),o[g].add(v),l[E].add(m),l[_].add(m),l[g].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let E=0,_=w.length;E<_;++E){let g=w[E],A=g.start,P=g.count;for(let L=A,z=A+P;L<z;L+=3)f(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let M=new I,y=new I,D=new I,R=new I;function b(E){D.fromBufferAttribute(s,E),R.copy(D);let _=o[E];M.copy(_),M.sub(D.multiplyScalar(D.dot(_))).normalize(),y.crossVectors(R,_);let A=y.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,A)}for(let E=0,_=w.length;E<_;++E){let g=w[E],A=g.start,P=g.count;for(let L=A,z=A+P;L<z;L+=3)b(e.getX(L+0)),b(e.getX(L+1)),b(e.getX(L+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[x++]=c[p++]}return new Ut(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gh=new at,Wi=new br,aa=new hi,Wh=new I,oa=new I,la=new I,ca=new I,Jo=new I,ha=new I,Xh=new I,ua=new I,Ve=class extends Yt{constructor(e=new St,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Jo.fromBufferAttribute(u,e),a?ha.addScaledVector(Jo,h):ha.addScaledVector(Jo.sub(t),h))}t.add(ha)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(r),Wi.copy(e.ray).recast(e.near),!(aa.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(aa,Wh)===null||Wi.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Gh.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],f=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,D=M;y<D;y+=3){let R=o.getX(y),b=o.getX(y+1),E=o.getX(y+2);s=da(this,f,e,n,c,h,u,R,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let w=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);s=da(this,a,e,n,c,h,u,w,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],f=a[m.materialIndex],w=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,D=M;y<D;y+=3){let R=y,b=y+1,E=y+2;s=da(this,f,e,n,c,h,u,R,b,E),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=x,f=v;m<f;m+=3){let w=m,M=m+1,y=m+2;s=da(this,a,e,n,c,h,u,w,M,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Hf(i,e,t,n,s,r,a,o){let l;if(e.side===zt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;ua.copy(o),ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ua);return c<t.near||c>t.far?null:{distance:c,point:ua.clone(),object:i}}function da(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,oa),i.getVertexPosition(l,la),i.getVertexPosition(c,ca);let h=Hf(i,e,t,n,oa,la,ca,Xh);if(h){let u=new I;ji.getBarycoord(Xh,oa,la,ca,u),s&&(h.uv=ji.getInterpolatedAttribute(s,o,l,c,u,new ce)),r&&(h.uv1=ji.getInterpolatedAttribute(r,o,l,c,u,new ce)),a&&(h.normal=ji.getInterpolatedAttribute(a,o,l,c,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};ji.getNormal(oa,la,ca,d.normal),h.face=d,h.barycoord=u}return h}var xn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(h,3)),this.setAttribute("uv",new Xe(u,2));function x(v,m,f,w,M,y,D,R,b,E,_){let g=y/b,A=D/E,P=y/2,L=D/2,z=R/2,Z=b+1,G=E+1,q=0,k=0,ae=new I;for(let se=0;se<G;se++){let j=se*A-L;for(let ve=0;ve<Z;ve++){let Le=ve*g-P;ae[v]=Le*w,ae[m]=j*M,ae[f]=z,c.push(ae.x,ae.y,ae.z),ae[v]=0,ae[m]=0,ae[f]=R>0?1:-1,h.push(ae.x,ae.y,ae.z),u.push(ve/b),u.push(1-se/E),q+=1}}for(let se=0;se<E;se++)for(let j=0;j<b;j++){let ve=d+j+Z*se,Le=d+j+Z*(se+1),$=d+(j+1)+Z*(se+1),ne=d+(j+1)+Z*se;l.push(ve,Le,ne),l.push(Le,$,ne),k+=6}o.addGroup(p,k,_),p+=k,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function Gf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Zu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var Ri={clone:Vs,merge:rn},Wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vt=class extends ui{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wf,this.fragmentShader=Xf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=Gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Oa=class extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new I,qh=new ce,Yh=new ce,Wt=class extends Oa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ks*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Si.x,Si.y).multiplyScalar(-e/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-e/Si.z)}getViewSize(e,t){return this.getViewBounds(e,qh,Yh),t.subVectors(Yh,qh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_r*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ts=-90,As=1,ec=class extends Yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Ts,As,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Ts,As,e,t);r.layers=this.layers,this.add(r);let a=new Wt(Ts,As,e,t);a.layers=this.layers,this.add(a);let o=new Wt(Ts,As,e,t);o.layers=this.layers,this.add(o);let l=new Wt(Ts,As,e,t);l.layers=this.layers,this.add(l);let c=new Wt(Ts,As,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ba=class extends hn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Fs,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tc=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ba(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),r=new vt({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:Wn});r.uniforms.tEquirect.value=t;let a=new Ve(s,r),o=t.minFilter;return t.minFilter===Qi&&(t.minFilter=Hn),new ec(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ko=new I,qf=new I,Yf=new Ze,ri=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ko.subVectors(n,t).cross(qf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ko),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Yf.getNormalMatrix(e),s=this.coplanarPoint(Ko).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new hi,fa=new I,wr=class{constructor(e=new ri,t=new ri,n=new ri,s=new ri,r=new ri,a=new ri){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ai){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],v=s[10],m=s[11],f=s[12],w=s[13],M=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-p,y-f).normalize(),n[1].setComponents(l+r,d+c,m+p,y+f).normalize(),n[2].setComponents(l+a,d+h,m+x,y+w).normalize(),n[3].setComponents(l-a,d-h,m-x,y-w).normalize(),n[4].setComponents(l-o,d-u,m-v,y-M).normalize(),t===ai)n[5].setComponents(l+o,d+u,m+v,y+M).normalize();else if(t===Pa)n[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(e){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fa.x=s.normal.x>0?e.max.x:e.min.x,fa.y=s.normal.y>0?e.max.y:e.min.y,fa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $u(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Zf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],v=u[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ei=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],x=[],v=[],m=[];for(let f=0;f<h;f++){let w=f*d-a;for(let M=0;M<c;M++){let y=M*u-r;x.push(y,-w,0),v.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let M=w+c*f,y=w+c*(f+1),D=w+1+c*(f+1),R=w+1+c*f;p.push(M,y,R),p.push(y,D,R)}this.setIndex(p),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jf=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,np=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ip=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,cp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,vp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,yp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Vp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Hp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Yp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$p=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sm=`#if defined( USE_POINTS_UV )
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
#endif`,rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,am=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`#ifdef USE_MORPHTARGETS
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
#endif`,um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,fm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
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
#endif`,xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Dm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nm=`#ifdef USE_SKINNING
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
#endif`,Fm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,Bm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hm=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$m=`uniform sampler2D t2D;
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
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`#include <common>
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
}`,tg=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ng=`#define DISTANCE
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
}`,ig=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`uniform float scale;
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
}`,og=`uniform vec3 diffuse;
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
}`,lg=`#include <common>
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
}`,cg=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,ug=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,dg=`#define MATCAP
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
}`,fg=`#define MATCAP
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
}`,pg=`#define NORMAL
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
}`,mg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,gg=`#define PHONG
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
}`,_g=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xg=`#define STANDARD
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
}`,vg=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,yg=`#define TOON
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
}`,Mg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sg=`uniform float size;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Tg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Ag=`uniform float rotation;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:$f,alphahash_pars_fragment:jf,alphamap_fragment:Jf,alphamap_pars_fragment:Kf,alphatest_fragment:Qf,alphatest_pars_fragment:ep,aomap_fragment:tp,aomap_pars_fragment:np,batching_pars_vertex:ip,batching_vertex:sp,begin_vertex:rp,beginnormal_vertex:ap,bsdfs:op,iridescence_fragment:lp,bumpmap_pars_fragment:cp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:dp,clipping_planes_vertex:fp,color_fragment:pp,color_pars_fragment:mp,color_pars_vertex:gp,color_vertex:_p,common:xp,cube_uv_reflection_fragment:vp,defaultnormal_vertex:yp,displacementmap_pars_vertex:Mp,displacementmap_vertex:Sp,emissivemap_fragment:bp,emissivemap_pars_fragment:wp,colorspace_fragment:Tp,colorspace_pars_fragment:Ap,envmap_fragment:Ep,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Rp,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:Vp,envmap_vertex:Ip,fog_vertex:Lp,fog_pars_vertex:Dp,fog_fragment:Up,fog_pars_fragment:Np,gradientmap_pars_fragment:Fp,lightmap_pars_fragment:Op,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:zp,lights_pars_begin:kp,lights_toon_fragment:Hp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Wp,lights_phong_pars_fragment:Xp,lights_physical_fragment:qp,lights_physical_pars_fragment:Yp,lights_fragment_begin:Zp,lights_fragment_maps:$p,lights_fragment_end:jp,logdepthbuf_fragment:Jp,logdepthbuf_pars_fragment:Kp,logdepthbuf_pars_vertex:Qp,logdepthbuf_vertex:em,map_fragment:tm,map_pars_fragment:nm,map_particle_fragment:im,map_particle_pars_fragment:sm,metalnessmap_fragment:rm,metalnessmap_pars_fragment:am,morphinstance_vertex:om,morphcolor_vertex:lm,morphnormal_vertex:cm,morphtarget_pars_vertex:hm,morphtarget_vertex:um,normal_fragment_begin:dm,normal_fragment_maps:fm,normal_pars_fragment:pm,normal_pars_vertex:mm,normal_vertex:gm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:vm,clearcoat_pars_fragment:ym,iridescence_pars_fragment:Mm,opaque_fragment:Sm,packing:bm,premultiplied_alpha_fragment:wm,project_vertex:Tm,dithering_fragment:Am,dithering_pars_fragment:Em,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Pm,shadowmap_pars_vertex:Im,shadowmap_vertex:Lm,shadowmask_pars_fragment:Dm,skinbase_vertex:Um,skinning_pars_vertex:Nm,skinning_vertex:Fm,skinnormal_vertex:Om,specularmap_fragment:Bm,specularmap_pars_fragment:zm,tonemapping_fragment:km,tonemapping_pars_fragment:Vm,transmission_fragment:Hm,transmission_pars_fragment:Gm,uv_pars_fragment:Wm,uv_pars_vertex:Xm,uv_vertex:qm,worldpos_vertex:Ym,background_vert:Zm,background_frag:$m,backgroundCube_vert:jm,backgroundCube_frag:Jm,cube_vert:Km,cube_frag:Qm,depth_vert:eg,depth_frag:tg,distanceRGBA_vert:ng,distanceRGBA_frag:ig,equirect_vert:sg,equirect_frag:rg,linedashed_vert:ag,linedashed_frag:og,meshbasic_vert:lg,meshbasic_frag:cg,meshlambert_vert:hg,meshlambert_frag:ug,meshmatcap_vert:dg,meshmatcap_frag:fg,meshnormal_vert:pg,meshnormal_frag:mg,meshphong_vert:gg,meshphong_frag:_g,meshphysical_vert:xg,meshphysical_frag:vg,meshtoon_vert:yg,meshtoon_frag:Mg,points_vert:Sg,points_frag:bg,shadow_vert:wg,shadow_frag:Tg,sprite_vert:Ag,sprite_frag:Eg},pe={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Vn={basic:{uniforms:rn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:rn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:rn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:rn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:rn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new Pe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:rn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:rn([pe.points,pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:rn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:rn([pe.common,pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:rn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:rn([pe.sprite,pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:rn([pe.common,pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:rn([pe.lights,pe.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Vn.physical={uniforms:rn([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var pa={r:0,b:0,g:0},qi=new En,Cg=new at;function Rg(i,e,t,n,s,r,a){let o=new Pe(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function x(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function v(w){let M=!1,y=x(w);y===null?f(o,l):y&&y.isColor&&(f(y,1),M=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,M){let y=x(M);y&&(y.isCubeTexture||y.mapping===lo)?(h===void 0&&(h=new Ve(new xn(1,1,1),new vt({name:"BackgroundCubeMaterial",uniforms:Vs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,R,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(M.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(qi)),h.material.toneMapped=it.getTransfer(y.colorSpace)!==mt,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ve(new Ei(2,2),new vt({name:"BackgroundMaterial",uniforms:Vs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=it.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,M){w.getRGB(pa,Zu(i)),n.buffers.color.setClear(pa.r,pa.g,pa.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(o,l)},render:v,addToRenderList:m}}function Pg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(g,A,P,L,z){let Z=!1,G=u(L,P,A);r!==G&&(r=G,c(r.object)),Z=p(g,L,P,z),Z&&x(g,L,P,z),z!==null&&e.update(z,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,y(g,A,P,L),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return i.createVertexArray()}function c(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function u(g,A,P){let L=P.wireframe===!0,z=n[g.id];z===void 0&&(z={},n[g.id]=z);let Z=z[A.id];Z===void 0&&(Z={},z[A.id]=Z);let G=Z[L];return G===void 0&&(G=d(l()),Z[L]=G),G}function d(g){let A=[],P=[],L=[];for(let z=0;z<t;z++)A[z]=0,P[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:L,object:g,attributes:{},index:null}}function p(g,A,P,L){let z=r.attributes,Z=A.attributes,G=0,q=P.getAttributes();for(let k in q)if(q[k].location>=0){let se=z[k],j=Z[k];if(j===void 0&&(k==="instanceMatrix"&&g.instanceMatrix&&(j=g.instanceMatrix),k==="instanceColor"&&g.instanceColor&&(j=g.instanceColor)),se===void 0||se.attribute!==j||j&&se.data!==j.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function x(g,A,P,L){let z={},Z=A.attributes,G=0,q=P.getAttributes();for(let k in q)if(q[k].location>=0){let se=Z[k];se===void 0&&(k==="instanceMatrix"&&g.instanceMatrix&&(se=g.instanceMatrix),k==="instanceColor"&&g.instanceColor&&(se=g.instanceColor));let j={};j.attribute=se,se&&se.data&&(j.data=se.data),z[k]=j,G++}r.attributes=z,r.attributesNum=G,r.index=L}function v(){let g=r.newAttributes;for(let A=0,P=g.length;A<P;A++)g[A]=0}function m(g){f(g,0)}function f(g,A){let P=r.newAttributes,L=r.enabledAttributes,z=r.attributeDivisors;P[g]=1,L[g]===0&&(i.enableVertexAttribArray(g),L[g]=1),z[g]!==A&&(i.vertexAttribDivisor(g,A),z[g]=A)}function w(){let g=r.newAttributes,A=r.enabledAttributes;for(let P=0,L=A.length;P<L;P++)A[P]!==g[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function M(g,A,P,L,z,Z,G){G===!0?i.vertexAttribIPointer(g,A,P,z,Z):i.vertexAttribPointer(g,A,P,L,z,Z)}function y(g,A,P,L){v();let z=L.attributes,Z=P.getAttributes(),G=A.defaultAttributeValues;for(let q in Z){let k=Z[q];if(k.location>=0){let ae=z[q];if(ae===void 0&&(q==="instanceMatrix"&&g.instanceMatrix&&(ae=g.instanceMatrix),q==="instanceColor"&&g.instanceColor&&(ae=g.instanceColor)),ae!==void 0){let se=ae.normalized,j=ae.itemSize,ve=e.get(ae);if(ve===void 0)continue;let Le=ve.buffer,$=ve.type,ne=ve.bytesPerElement,Ce=$===i.INT||$===i.UNSIGNED_INT||ae.gpuType===Vc;if(ae.isInterleavedBufferAttribute){let de=ae.data,Fe=de.stride,Ge=ae.offset;if(de.isInstancedInterleavedBuffer){for(let Je=0;Je<k.locationSize;Je++)f(k.location+Je,de.meshPerAttribute);g.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Je=0;Je<k.locationSize;Je++)m(k.location+Je);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let Je=0;Je<k.locationSize;Je++)M(k.location+Je,j/k.locationSize,$,se,Fe*ne,(Ge+j/k.locationSize*Je)*ne,Ce)}else{if(ae.isInstancedBufferAttribute){for(let de=0;de<k.locationSize;de++)f(k.location+de,ae.meshPerAttribute);g.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let de=0;de<k.locationSize;de++)m(k.location+de);i.bindBuffer(i.ARRAY_BUFFER,Le);for(let de=0;de<k.locationSize;de++)M(k.location+de,j/k.locationSize,$,se,j*ne,j/k.locationSize*de*ne,Ce)}}else if(G!==void 0){let se=G[q];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(k.location,se);break;case 3:i.vertexAttrib3fv(k.location,se);break;case 4:i.vertexAttrib4fv(k.location,se);break;default:i.vertexAttrib1fv(k.location,se)}}}}w()}function D(){E();for(let g in n){let A=n[g];for(let P in A){let L=A[P];for(let z in L)h(L[z].object),delete L[z];delete A[P]}delete n[g]}}function R(g){if(n[g.id]===void 0)return;let A=n[g.id];for(let P in A){let L=A[P];for(let z in L)h(L[z].object),delete L[z];delete A[P]}delete n[g.id]}function b(g){for(let A in n){let P=n[A];if(P[g.id]===void 0)continue;let L=P[g.id];for(let z in L)h(L[z].object),delete L[z];delete P[g.id]}}function E(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:_,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Ig(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)a(c[x],h[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*d[v];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Lg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Ln&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let E=b===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==li&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==Gn&&!E)}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:D,maxSamples:R}}function Dg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ri,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,M=w*4,y=f.clippingState||null;l.value=y,y=h(x,d,M,p);for(let D=0;D!==M;++D)y[D]=t[D];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let f=p+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,y=p;M!==v;++M,y+=4)a.copy(u[M]).applyMatrix4(w,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Ug(i){let e=new WeakMap;function t(a,o){return o===yl?a.mapping=Fs:o===Ml&&(a.mapping=Os),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===yl||o===Ml)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new tc(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Tr=class extends Oa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ps=4,Zh=[.125,.215,.35,.446,.526,.582],Ji=20,Qo=new Tr,$h=new Pe,el=null,tl=0,nl=0,il=!1,Zi=(1+Math.sqrt(5))/2,Es=1/Zi,jh=[new I(-Zi,Es,0),new I(Zi,Es,0),new I(-Es,0,Zi),new I(Es,0,Zi),new I(0,Zi,-Es),new I(0,Zi,Es),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Hs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(el,tl,nl),this._renderer.xr.enabled=il,e.scissorTest=!1,ma(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),el=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),nl=this._renderer.getActiveMipmapLevel(),il=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:yn,format:Ln,colorSpace:Ys,depthBuffer:!1},s=Jh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ng(r)),this._blurMaterial=Fg(r,e,t)}return s}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,Qo)}_sceneToCubeUV(e,t,n,s){let o=new Wt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor($h),h.toneMapping=wi,h.autoClear=!1;let p=new _n({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),x=new Ve(new xn,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy($h),v=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):w===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let M=this._cubeSize;ma(s,w*M,f>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(x,o),h.render(e,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Fs||e.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ma(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Qo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jh[(s-r-1)%jh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ve(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ji-1),v=r/x,m=isFinite(r)?1+Math.floor(h*v):Ji;m>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ji}`);let f=[],w=0;for(let b=0;b<Ji;++b){let E=b/v,_=Math.exp(-E*E/2);f.push(_),b===0?w+=_:b<m&&(w+=2*_)}for(let b=0;b<f.length;b++)f[b]=f[b]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-n;let y=this._sizeLods[s],D=3*y*(s>M-Ps?s-M+Ps:0),R=4*(this._cubeSize-y);ma(t,D,R,3*y,2*y),l.setRenderTarget(t),l.render(u,Qo)}};function Ng(i){let e=[],t=[],n=[],s=i,r=i-Ps+1+Zh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ps?l=Zh[a-i+Ps-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,v=3,m=2,f=1,w=new Float32Array(v*x*p),M=new Float32Array(m*x*p),y=new Float32Array(f*x*p);for(let R=0;R<p;R++){let b=R%3*2/3-1,E=R>2?0:-1,_=[b,E,0,b+2/3,E,0,b+2/3,E+1,0,b,E,0,b+2/3,E+1,0,b,E+1,0];w.set(_,v*x*R),M.set(d,m*x*R);let g=[R,R,R,R,R,R];y.set(g,f*x*R)}let D=new St;D.setAttribute("position",new Ut(w,v)),D.setAttribute("uv",new Ut(M,m)),D.setAttribute("faceIndex",new Ut(y,f)),e.push(D),s>Ps&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jh(i,e,t){let n=new qt(i,e,t);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ma(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Fg(i,e,t){let n=new Float32Array(Ji),s=new I(0,1,0);return new vt({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Kh(){return new vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Qh(){return new vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function $c(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Og(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===yl||l===Ml,h=l===Fs||l===Os;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Hs(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Hs(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Bg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zg(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);for(let x in d.morphAttributes){let v=d.morphAttributes[x];for(let m=0,f=v.length;m<f;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)e.update(d[x],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let v=p[x];for(let m=0,f=v.length;m<f;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let M=0,y=w.length;M<y;M+=3){let D=w[M+0],R=w[M+1],b=w[M+2];d.push(D,R,R,b,b,D)}}else if(x!==void 0){let w=x.array;v=x.version;for(let M=0,y=w.length/3-1;M<y;M+=3){let D=M+0,R=M+1,b=M+2;d.push(D,R,R,b,b,D)}}else return;let m=new(qu(d)?Fa:Na)(d,1);m.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function kg(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,d*a,x),t.update(p,n,x))}function h(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,x);let m=0;for(let f=0;f<x;f++)m+=p[f];t.update(m,n,1)}function u(d,p,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,x);let f=0;for(let w=0;w<x;w++)f+=p[w]*v[w];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hg(i,e,t){let n=new WeakMap,s=new _t;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let _=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;p===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,D=1;y>e.maxTextureSize&&(D=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let R=new Float32Array(y*D*4*u),b=new Da(R,y,D,u);b.type=Gn,b.needsUpdate=!0;let E=M*4;for(let g=0;g<u;g++){let A=m[g],P=f[g],L=w[g],z=y*D*4*g;for(let Z=0;Z<A.count;Z++){let G=Z*E;p===!0&&(s.fromBufferAttribute(A,Z),R[z+G+0]=s.x,R[z+G+1]=s.y,R[z+G+2]=s.z,R[z+G+3]=0),x===!0&&(s.fromBufferAttribute(P,Z),R[z+G+4]=s.x,R[z+G+5]=s.y,R[z+G+6]=s.z,R[z+G+7]=0),v===!0&&(s.fromBufferAttribute(L,Z),R[z+G+8]=s.x,R[z+G+9]=s.y,R[z+G+10]=s.z,R[z+G+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new ce(y,D)},n.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Gg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var za=class extends hn{constructor(e,t,n,s,r,a,o,l,c,h=Ls){if(h!==Ls&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ls&&(n=es),n===void 0&&h===zs&&(n=Bs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:gn,this.minFilter=l!==void 0?l:gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ju=new hn,eu=new za(1,1),Ju=new Da,Ku=new Ql,Qu=new Ba,tu=[],nu=[],iu=new Float32Array(16),su=new Float32Array(9),ru=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=tu[s];if(r===void 0&&(r=new Float32Array(s),tu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ho(i,e){let t=nu[e];t===void 0&&(t=new Int32Array(e),nu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function Zg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;ru.set(n),i.uniformMatrix2fv(this.addr,!1,ru),Ot(t,n)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;su.set(n),i.uniformMatrix3fv(this.addr,!1,su),Ot(t,n)}}function jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;iu.set(n),i.uniformMatrix4fv(this.addr,!1,iu),Ot(t,n)}}function Jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function t0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function i0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function s0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function r0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(eu.compareFunction=Wu,r=eu):r=ju,t.setTexture2D(e||r,s)}function a0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ku,s)}function o0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Qu,s)}function l0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ju,s)}function c0(i){switch(i){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return Yg;case 35674:return Zg;case 35675:return $g;case 35676:return jg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return Qg;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}function h0(i,e){i.uniform1fv(this.addr,e)}function u0(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function d0(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function f0(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function p0(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m0(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g0(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _0(i,e){i.uniform1iv(this.addr,e)}function x0(i,e){i.uniform2iv(this.addr,e)}function v0(i,e){i.uniform3iv(this.addr,e)}function y0(i,e){i.uniform4iv(this.addr,e)}function M0(i,e){i.uniform1uiv(this.addr,e)}function S0(i,e){i.uniform2uiv(this.addr,e)}function b0(i,e){i.uniform3uiv(this.addr,e)}function w0(i,e){i.uniform4uiv(this.addr,e)}function T0(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||ju,r[a])}function A0(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ku,r[a])}function E0(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Qu,r[a])}function C0(i,e,t){let n=this.cache,s=e.length,r=ho(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ju,r[a])}function R0(i){switch(i){case 5126:return h0;case 35664:return u0;case 35665:return d0;case 35666:return f0;case 35674:return p0;case 35675:return m0;case 35676:return g0;case 5124:case 35670:return _0;case 35667:case 35671:return x0;case 35668:case 35672:return v0;case 35669:case 35673:return y0;case 5125:return M0;case 36294:return S0;case 36295:return b0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return A0;case 35680:case 36300:case 36308:case 36293:return E0;case 36289:case 36303:case 36311:case 36292:return C0}}var nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c0(t.type)}},ic=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R0(t.type)}},sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},sl=/(\w+)(\])?(\[|\.)?/g;function au(i,e){i.seq.push(e),i.map[e.id]=e}function P0(i,e,t){let n=i.name,s=n.length;for(sl.lastIndex=0;;){let r=sl.exec(n),a=sl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){au(t,c===void 0?new nc(o,i,e):new ic(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new sc(o),au(t,u)),t=u}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);P0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ou(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var I0=37297,L0=0;function D0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var lu=new Ze;function U0(i){it._getMatrix(lu,it.workingColorSpace,i);let e=`mat3( ${lu.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+D0(i.getShaderSource(e),a)}else return s}function N0(i,e){let t=U0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function F0(i,e){let t;switch(e){case Fc:t="Linear";break;case Oc:t="Reinhard";break;case Bc:t="Cineon";break;case Dr:t="ACESFilmic";break;case zc:t="AgX";break;case kc:t="Neutral";break;case Kd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ga=new I;function O0(){it.getLuminanceCoefficients(ga);let i=ga.x.toFixed(4),e=ga.y.toFixed(4),t=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function z0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function gr(i){return i!==""}function hu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V0=/^[ \t]*#include +<([\w\d./]+)>/gm;function rc(i){return i.replace(V0,G0)}var H0=new Map;function G0(i,e){let t=$e[e];if(t===void 0){let n=H0.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rc(t)}var W0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(i){return i.replace(W0,X0)}function X0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function q0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===si&&(e="SHADOWMAP_TYPE_VSM"),e}function Y0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Fs:case Os:e="ENVMAP_TYPE_CUBE";break;case lo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Z0(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Os&&(e="ENVMAP_MODE_REFRACTION"),e}function $0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lu:e="ENVMAP_BLENDING_MULTIPLY";break;case jd:e="ENVMAP_BLENDING_MIX";break;case Jd:e="ENVMAP_BLENDING_ADD";break}return e}function j0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function J0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=q0(t),c=Y0(t),h=Z0(t),u=$0(t),d=j0(t),p=B0(t),x=z0(r),v=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(gr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(gr).join(`
`),f.length>0&&(f+=`
`)):(m=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),f=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==wi?"#define TONE_MAPPING":"",t.toneMapping!==wi?$e.tonemapping_pars_fragment:"",t.toneMapping!==wi?F0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,N0("linearToOutputTexel",t.outputColorSpace),O0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),a=rc(a),a=hu(a,t),a=uu(a,t),o=rc(o),o=hu(o,t),o=uu(o,t),a=du(a),o=du(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=w+m+a,y=w+f+o,D=ou(s,s.VERTEX_SHADER,M),R=ou(s,s.FRAGMENT_SHADER,y);s.attachShader(v,D),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function b(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(v).trim(),L=s.getShaderInfoLog(D).trim(),z=s.getShaderInfoLog(R).trim(),Z=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,R);else{let q=cu(s,D,"vertex"),k=cu(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+q+`
`+k)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||z==="")&&(G=!1);G&&(A.diagnostics={runnable:Z,programLog:P,vertexShader:{log:L,prefix:m},fragmentShader:{log:z,prefix:f}})}s.deleteShader(D),s.deleteShader(R),E=new Us(s,v),_=k0(s,v)}let E;this.getUniforms=function(){return E===void 0&&b(this),E};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let g=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(v,I0)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=R,this}var K0=0,ac=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oc(e),t.set(e,n)),n}},oc=class{constructor(e){this.id=K0++,this.code=e,this.usedTimes=0}};function Q0(i,e,t,n,s,r,a){let o=new Ua,l=new ac,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function m(_,g,A,P,L){let z=P.fog,Z=L.geometry,G=_.isMeshStandardMaterial?P.environment:null,q=(_.isMeshStandardMaterial?t:e).get(_.envMap||G),k=q&&q.mapping===lo?q.image.height:null,ae=x[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let se=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,j=se!==void 0?se.length:0,ve=0;Z.morphAttributes.position!==void 0&&(ve=1),Z.morphAttributes.normal!==void 0&&(ve=2),Z.morphAttributes.color!==void 0&&(ve=3);let Le,$,ne,Ce;if(ae){let et=Vn[ae];Le=et.vertexShader,$=et.fragmentShader}else Le=_.vertexShader,$=_.fragmentShader,l.update(_),ne=l.getVertexShaderID(_),Ce=l.getFragmentShaderID(_);let de=i.getRenderTarget(),Fe=i.state.buffers.depth.getReversed(),Ge=L.isInstancedMesh===!0,Je=L.isBatchedMesh===!0,dt=!!_.map,Ke=!!_.matcap,bt=!!q,B=!!_.aoMap,At=!!_.lightMap,Qe=!!_.bumpMap,qe=!!_.normalMap,De=!!_.displacementMap,ot=!!_.emissiveMap,Ue=!!_.metalnessMap,C=!!_.roughnessMap,S=_.anisotropy>0,V=_.clearcoat>0,K=_.dispersion>0,ee=_.iridescence>0,J=_.sheen>0,Ie=_.transmission>0,fe=S&&!!_.anisotropyMap,Me=V&&!!_.clearcoatMap,tt=V&&!!_.clearcoatNormalMap,re=V&&!!_.clearcoatRoughnessMap,_e=ee&&!!_.iridescenceMap,Ne=ee&&!!_.iridescenceThicknessMap,Be=J&&!!_.sheenColorMap,ye=J&&!!_.sheenRoughnessMap,Ye=!!_.specularMap,He=!!_.specularColorMap,lt=!!_.specularIntensityMap,U=Ie&&!!_.transmissionMap,he=Ie&&!!_.thicknessMap,Y=!!_.gradientMap,Q=!!_.alphaMap,ue=_.alphaTest>0,me=!!_.alphaHash,We=!!_.extensions,Mt=wi;_.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let Et={shaderID:ae,shaderType:_.type,shaderName:_.name,vertexShader:Le,fragmentShader:$,defines:_.defines,customVertexShaderID:ne,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Je,batchingColor:Je&&L._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&L.instanceColor!==null,instancingMorph:Ge&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ys,alphaToCoverage:!!_.alphaToCoverage,map:dt,matcap:Ke,envMap:bt,envMapMode:bt&&q.mapping,envMapCubeUVHeight:k,aoMap:B,lightMap:At,bumpMap:Qe,normalMap:qe,displacementMap:d&&De,emissiveMap:ot,normalMapObjectSpace:qe&&_.normalMapType===nf,normalMapTangentSpace:qe&&_.normalMapType===Gu,metalnessMap:Ue,roughnessMap:C,anisotropy:S,anisotropyMap:fe,clearcoat:V,clearcoatMap:Me,clearcoatNormalMap:tt,clearcoatRoughnessMap:re,dispersion:K,iridescence:ee,iridescenceMap:_e,iridescenceThicknessMap:Ne,sheen:J,sheenColorMap:Be,sheenRoughnessMap:ye,specularMap:Ye,specularColorMap:He,specularIntensityMap:lt,transmission:Ie,transmissionMap:U,thicknessMap:he,gradientMap:Y,opaque:_.transparent===!1&&_.blending===Is&&_.alphaToCoverage===!1,alphaMap:Q,alphaTest:ue,alphaHash:me,combine:_.combine,mapUv:dt&&v(_.map.channel),aoMapUv:B&&v(_.aoMap.channel),lightMapUv:At&&v(_.lightMap.channel),bumpMapUv:Qe&&v(_.bumpMap.channel),normalMapUv:qe&&v(_.normalMap.channel),displacementMapUv:De&&v(_.displacementMap.channel),emissiveMapUv:ot&&v(_.emissiveMap.channel),metalnessMapUv:Ue&&v(_.metalnessMap.channel),roughnessMapUv:C&&v(_.roughnessMap.channel),anisotropyMapUv:fe&&v(_.anisotropyMap.channel),clearcoatMapUv:Me&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:tt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:ye&&v(_.sheenRoughnessMap.channel),specularMapUv:Ye&&v(_.specularMap.channel),specularColorMapUv:He&&v(_.specularColorMap.channel),specularIntensityMapUv:lt&&v(_.specularIntensityMap.channel),transmissionMapUv:U&&v(_.transmissionMap.channel),thicknessMapUv:he&&v(_.thicknessMap.channel),alphaMapUv:Q&&v(_.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(qe||S),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!Z.attributes.uv&&(dt||Q),fog:!!z,useFog:_.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Fe,skinning:L.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ve,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:dt&&_.map.isVideoTexture===!0&&it.getTransfer(_.map.colorSpace)===mt,decodeVideoTextureEmissive:ot&&_.emissiveMap.isVideoTexture===!0&&it.getTransfer(_.emissiveMap.colorSpace)===mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xt,flipSided:_.side===zt,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=c.has(1),Et.vertexUv2s=c.has(2),Et.vertexUv3s=c.has(3),c.clear(),Et}function f(_){let g=[];if(_.shaderID?g.push(_.shaderID):(g.push(_.customVertexShaderID),g.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)g.push(A),g.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(w(g,_),M(g,_),g.push(i.outputColorSpace)),g.push(_.customProgramCacheKey),g.join()}function w(_,g){_.push(g.precision),_.push(g.outputColorSpace),_.push(g.envMapMode),_.push(g.envMapCubeUVHeight),_.push(g.mapUv),_.push(g.alphaMapUv),_.push(g.lightMapUv),_.push(g.aoMapUv),_.push(g.bumpMapUv),_.push(g.normalMapUv),_.push(g.displacementMapUv),_.push(g.emissiveMapUv),_.push(g.metalnessMapUv),_.push(g.roughnessMapUv),_.push(g.anisotropyMapUv),_.push(g.clearcoatMapUv),_.push(g.clearcoatNormalMapUv),_.push(g.clearcoatRoughnessMapUv),_.push(g.iridescenceMapUv),_.push(g.iridescenceThicknessMapUv),_.push(g.sheenColorMapUv),_.push(g.sheenRoughnessMapUv),_.push(g.specularMapUv),_.push(g.specularColorMapUv),_.push(g.specularIntensityMapUv),_.push(g.transmissionMapUv),_.push(g.thicknessMapUv),_.push(g.combine),_.push(g.fogExp2),_.push(g.sizeAttenuation),_.push(g.morphTargetsCount),_.push(g.morphAttributeCount),_.push(g.numDirLights),_.push(g.numPointLights),_.push(g.numSpotLights),_.push(g.numSpotLightMaps),_.push(g.numHemiLights),_.push(g.numRectAreaLights),_.push(g.numDirLightShadows),_.push(g.numPointLightShadows),_.push(g.numSpotLightShadows),_.push(g.numSpotLightShadowsWithMaps),_.push(g.numLightProbes),_.push(g.shadowMapType),_.push(g.toneMapping),_.push(g.numClippingPlanes),_.push(g.numClipIntersection),_.push(g.depthPacking)}function M(_,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let g=x[_.type],A;if(g){let P=Vn[g];A=Ri.clone(P.uniforms)}else A=_.uniforms;return A}function D(_,g){let A;for(let P=0,L=h.length;P<L;P++){let z=h[P];if(z.cacheKey===g){A=z,++A.usedTimes;break}}return A===void 0&&(A=new J0(i,g,_,r),h.push(A)),A}function R(_){if(--_.usedTimes===0){let g=h.indexOf(_);h[g]=h[h.length-1],h.pop(),_.destroy()}}function b(_){l.remove(_)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:D,releaseProgram:R,releaseShaderCache:b,programs:h,dispose:E}}function e_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function t_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function pu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,x,v,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function o(u,d,p,x,v,m){let f=a(u,d,p,x,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,x,v,m){let f=a(u,d,p,x,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||t_),n.length>1&&n.sort(d||pu),s.length>1&&s.sort(d||pu)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function n_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new mu,i.set(n,[a])):s>=r.length?(a=new mu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function i_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Pe};break;case"SpotLight":t={position:new I,direction:new I,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function s_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var r_=0;function a_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function o_(i){let e=new i_,t=s_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);let s=new I,r=new at,a=new at;function o(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let p=0,x=0,v=0,m=0,f=0,w=0,M=0,y=0,D=0,R=0,b=0;c.sort(a_);for(let _=0,g=c.length;_<g;_++){let A=c[_],P=A.color,L=A.intensity,z=A.distance,Z=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*L,u+=P.g*L,d+=P.b*L;else if(A.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(A.sh.coefficients[G],L);b++}else if(A.isDirectionalLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let q=A.shadow,k=t.get(A);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.directionalShadow[p]=k,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=A.shadow.matrix,w++}n.directional[p]=G,p++}else if(A.isSpotLight){let G=e.get(A);G.position.setFromMatrixPosition(A.matrixWorld),G.color.copy(P).multiplyScalar(L),G.distance=z,G.coneCos=Math.cos(A.angle),G.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),G.decay=A.decay,n.spot[v]=G;let q=A.shadow;if(A.map&&(n.spotLightMap[D]=A.map,D++,q.updateMatrices(A),A.castShadow&&R++),n.spotLightMatrix[v]=q.matrix,A.castShadow){let k=t.get(A);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=Z,y++}v++}else if(A.isRectAreaLight){let G=e.get(A);G.color.copy(P).multiplyScalar(L),G.halfWidth.set(A.width*.5,0,0),G.halfHeight.set(0,A.height*.5,0),n.rectArea[m]=G,m++}else if(A.isPointLight){let G=e.get(A);if(G.color.copy(A.color).multiplyScalar(A.intensity),G.distance=A.distance,G.decay=A.decay,A.castShadow){let q=A.shadow,k=t.get(A);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,n.pointShadow[x]=k,n.pointShadowMap[x]=Z,n.pointShadowMatrix[x]=A.shadow.matrix,M++}n.point[x]=G,x++}else if(A.isHemisphereLight){let G=e.get(A);G.skyColor.copy(A.color).multiplyScalar(L),G.groundColor.copy(A.groundColor).multiplyScalar(L),n.hemi[f]=G,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==p||E.pointLength!==x||E.spotLength!==v||E.rectAreaLength!==m||E.hemiLength!==f||E.numDirectionalShadows!==w||E.numPointShadows!==M||E.numSpotShadows!==y||E.numSpotMaps!==D||E.numLightProbes!==b)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=b,E.directionalLength=p,E.pointLength=x,E.spotLength=v,E.rectAreaLength=m,E.hemiLength=f,E.numDirectionalShadows=w,E.numPointShadows=M,E.numSpotShadows=y,E.numSpotMaps=D,E.numLightProbes=b,n.version=r_++)}function l(c,h){let u=0,d=0,p=0,x=0,v=0,m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let M=c[f];if(M.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(M.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function gu(i){let e=new o_(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function l_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new gu(i),e.set(s,[o])):r>=a.length?(o=new gu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var lc=class extends ui{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cc=class extends ui{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},c_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function u_(i,e,t){let n=new wr,s=new ce,r=new ce,a=new _t,o=new lc({depthPacking:tf}),l=new cc,c={},h=t.maxTextureSize,u={[Ti]:zt,[zt]:Ti,[Xt]:Xt},d=new vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:c_,fragmentShader:h_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new St;x.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ve(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let f=this.type;this.render=function(R,b,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;let _=i.getRenderTarget(),g=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(Wn),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let L=f!==si&&this.type===si,z=f===si&&this.type!==si;for(let Z=0,G=R.length;Z<G;Z++){let q=R[Z],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let ae=k.getFrameExtents();if(s.multiply(ae),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,k.mapSize.y=r.y)),k.map===null||L===!0||z===!0){let j=this.type!==si?{minFilter:gn,magFilter:gn}:{};k.map!==null&&k.map.dispose(),k.map=new qt(s.x,s.y,j),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let se=k.getViewportCount();for(let j=0;j<se;j++){let ve=k.getViewport(j);a.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),P.viewport(a),k.updateMatrices(q,j),n=k.getFrustum(),y(b,E,k.camera,q,this.type)}k.isPointLightShadow!==!0&&this.type===si&&w(k,E),k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(_,g,A)};function w(R,b){let E=e.update(v);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new qt(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(b,null,E,d,v,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(b,null,E,p,v,null)}function M(R,b,E,_){let g=null,A=E.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)g=A;else if(g=E.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let P=g.uuid,L=b.uuid,z=c[P];z===void 0&&(z={},c[P]=z);let Z=z[L];Z===void 0&&(Z=g.clone(),z[L]=Z,b.addEventListener("dispose",D)),g=Z}if(g.visible=b.visible,g.wireframe=b.wireframe,_===si?g.side=b.shadowSide!==null?b.shadowSide:b.side:g.side=b.shadowSide!==null?b.shadowSide:u[b.side],g.alphaMap=b.alphaMap,g.alphaTest=b.alphaTest,g.map=b.map,g.clipShadows=b.clipShadows,g.clippingPlanes=b.clippingPlanes,g.clipIntersection=b.clipIntersection,g.displacementMap=b.displacementMap,g.displacementScale=b.displacementScale,g.displacementBias=b.displacementBias,g.wireframeLinewidth=b.wireframeLinewidth,g.linewidth=b.linewidth,E.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let P=i.properties.get(g);P.light=E}return g}function y(R,b,E,_,g){if(R.visible===!1)return;if(R.layers.test(b.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&g===si)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,R.matrixWorld);let L=e.update(R),z=R.material;if(Array.isArray(z)){let Z=L.groups;for(let G=0,q=Z.length;G<q;G++){let k=Z[G],ae=z[k.materialIndex];if(ae&&ae.visible){let se=M(R,ae,_,g);R.onBeforeShadow(i,R,b,E,L,se,k),i.renderBufferDirect(E,null,L,se,R,k),R.onAfterShadow(i,R,b,E,L,se,k)}}}else if(z.visible){let Z=M(R,z,_,g);R.onBeforeShadow(i,R,b,E,L,Z,null),i.renderBufferDirect(E,null,L,Z,R,null),R.onAfterShadow(i,R,b,E,L,Z,null)}}let P=R.children;for(let L=0,z=P.length;L<z;L++)y(P[L],b,E,_,g)}function D(R){R.target.removeEventListener("dispose",D);for(let E in c){let _=c[E],g=R.target.uuid;g in _&&(_[g].dispose(),delete _[g])}}}var d_={[fl]:pl,[ml]:xl,[gl]:vl,[Ns]:_l,[pl]:fl,[xl]:ml,[vl]:gl,[_l]:Ns};function f_(i,e){function t(){let U=!1,he=new _t,Y=null,Q=new _t(0,0,0,0);return{setMask:function(ue){Y!==ue&&!U&&(i.colorMask(ue,ue,ue,ue),Y=ue)},setLocked:function(ue){U=ue},setClear:function(ue,me,We,Mt,Et){Et===!0&&(ue*=Mt,me*=Mt,We*=Mt),he.set(ue,me,We,Mt),Q.equals(he)===!1&&(i.clearColor(ue,me,We,Mt),Q.copy(he))},reset:function(){U=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let U=!1,he=!1,Y=null,Q=null,ue=null;return{setReversed:function(me){if(he!==me){let We=e.get("EXT_clip_control");he?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);let Mt=ue;ue=null,this.setClear(Mt)}he=me},getReversed:function(){return he},setTest:function(me){me?de(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(me){Y!==me&&!U&&(i.depthMask(me),Y=me)},setFunc:function(me){if(he&&(me=d_[me]),Q!==me){switch(me){case fl:i.depthFunc(i.NEVER);break;case pl:i.depthFunc(i.ALWAYS);break;case ml:i.depthFunc(i.LESS);break;case Ns:i.depthFunc(i.LEQUAL);break;case gl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case xl:i.depthFunc(i.GREATER);break;case vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=me}},setLocked:function(me){U=me},setClear:function(me){ue!==me&&(he&&(me=1-me),i.clearDepth(me),ue=me)},reset:function(){U=!1,Y=null,Q=null,ue=null,he=!1}}}function s(){let U=!1,he=null,Y=null,Q=null,ue=null,me=null,We=null,Mt=null,Et=null;return{setTest:function(et){U||(et?de(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(et){he!==et&&!U&&(i.stencilMask(et),he=et)},setFunc:function(et,on,bn){(Y!==et||Q!==on||ue!==bn)&&(i.stencilFunc(et,on,bn),Y=et,Q=on,ue=bn)},setOp:function(et,on,bn){(me!==et||We!==on||Mt!==bn)&&(i.stencilOp(et,on,bn),me=et,We=on,Mt=bn)},setLocked:function(et){U=et},setClear:function(et){Et!==et&&(i.clearStencil(et),Et=et)},reset:function(){U=!1,he=null,Y=null,Q=null,ue=null,me=null,We=null,Mt=null,Et=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],x=null,v=!1,m=null,f=null,w=null,M=null,y=null,D=null,R=null,b=new Pe(0,0,0),E=0,_=!1,g=null,A=null,P=null,L=null,z=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,q=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(k)[1]),G=q>=1):k.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),G=q>=2);let ae=null,se={},j=i.getParameter(i.SCISSOR_BOX),ve=i.getParameter(i.VIEWPORT),Le=new _t().fromArray(j),$=new _t().fromArray(ve);function ne(U,he,Y,Q){let ue=new Uint8Array(4),me=i.createTexture();i.bindTexture(U,me),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let We=0;We<Y;We++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(he+We,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return me}let Ce={};Ce[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Ns),Qe(!1),qe(xh),de(i.CULL_FACE),B(Wn);function de(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Fe(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Ge(U,he){return u[U]!==he?(i.bindFramebuffer(U,he),u[U]=he,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=he),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Je(U,he){let Y=p,Q=!1;if(U){Y=d.get(he),Y===void 0&&(Y=[],d.set(he,Y));let ue=U.textures;if(Y.length!==ue.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let me=0,We=ue.length;me<We;me++)Y[me]=i.COLOR_ATTACHMENT0+me;Y.length=ue.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function dt(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let Ke={[$i]:i.FUNC_ADD,[Dd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};Ke[Nd]=i.MIN,Ke[Fd]=i.MAX;let bt={[Od]:i.ZERO,[Bd]:i.ONE,[zd]:i.SRC_COLOR,[ul]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Gd]:i.DST_COLOR,[Vd]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[dl]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Hd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Yd]:i.ONE_MINUS_CONSTANT_COLOR,[Zd]:i.CONSTANT_ALPHA,[$d]:i.ONE_MINUS_CONSTANT_ALPHA};function B(U,he,Y,Q,ue,me,We,Mt,Et,et){if(U===Wn){v===!0&&(Fe(i.BLEND),v=!1);return}if(v===!1&&(de(i.BLEND),v=!0),U!==Ld){if(U!==m||et!==_){if((f!==$i||y!==$i)&&(i.blendEquation(i.FUNC_ADD),f=$i,y=$i),et)switch(U){case Is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFunc(i.ONE,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,M=null,D=null,R=null,b.set(0,0,0),E=0,m=U,_=et}return}ue=ue||he,me=me||Y,We=We||Q,(he!==f||ue!==y)&&(i.blendEquationSeparate(Ke[he],Ke[ue]),f=he,y=ue),(Y!==w||Q!==M||me!==D||We!==R)&&(i.blendFuncSeparate(bt[Y],bt[Q],bt[me],bt[We]),w=Y,M=Q,D=me,R=We),(Mt.equals(b)===!1||Et!==E)&&(i.blendColor(Mt.r,Mt.g,Mt.b,Et),b.copy(Mt),E=Et),m=U,_=!1}function At(U,he){U.side===Xt?Fe(i.CULL_FACE):de(i.CULL_FACE);let Y=U.side===zt;he&&(Y=!Y),Qe(Y),U.blending===Is&&U.transparent===!1?B(Wn):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Q=U.stencilWrite;o.setTest(Q),Q&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ot(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qe(U){g!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),g=U)}function qe(U){U!==Pd?(de(i.CULL_FACE),U!==A&&(U===xh?i.cullFace(i.BACK):U===Id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),A=U}function De(U){U!==P&&(G&&i.lineWidth(U),P=U)}function ot(U,he,Y){U?(de(i.POLYGON_OFFSET_FILL),(L!==he||z!==Y)&&(i.polygonOffset(he,Y),L=he,z=Y)):Fe(i.POLYGON_OFFSET_FILL)}function Ue(U){U?de(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function C(U){U===void 0&&(U=i.TEXTURE0+Z-1),ae!==U&&(i.activeTexture(U),ae=U)}function S(U,he,Y){Y===void 0&&(ae===null?Y=i.TEXTURE0+Z-1:Y=ae);let Q=se[Y];Q===void 0&&(Q={type:void 0,texture:void 0},se[Y]=Q),(Q.type!==U||Q.texture!==he)&&(ae!==Y&&(i.activeTexture(Y),ae=Y),i.bindTexture(U,he||Ce[U]),Q.type=U,Q.texture=he)}function V(){let U=se[ae];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ee(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ie(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function tt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _e(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(U){Le.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Le.copy(U))}function ye(U){$.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Ye(U,he){let Y=c.get(he);Y===void 0&&(Y=new WeakMap,c.set(he,Y));let Q=Y.get(U);Q===void 0&&(Q=i.getUniformBlockIndex(he,U.name),Y.set(U,Q))}function He(U,he){let Q=c.get(he).get(U);l.get(he)!==Q&&(i.uniformBlockBinding(he,Q,U.__bindingPointIndex),l.set(he,Q))}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ae=null,se={},u={},d=new WeakMap,p=[],x=null,v=!1,m=null,f=null,w=null,M=null,y=null,D=null,R=null,b=new Pe(0,0,0),E=0,_=!1,g=null,A=null,P=null,L=null,z=null,Le.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Fe,bindFramebuffer:Ge,drawBuffers:Je,useProgram:dt,setBlending:B,setMaterial:At,setFlipSided:Qe,setCullFace:qe,setLineWidth:De,setPolygonOffset:ot,setScissorTest:Ue,activeTexture:C,bindTexture:S,unbindTexture:V,compressedTexImage2D:K,compressedTexImage3D:ee,texImage2D:_e,texImage3D:Ne,updateUBOMapping:Ye,uniformBlockBinding:He,texStorage2D:tt,texStorage3D:re,texSubImage2D:J,texSubImage3D:Ie,compressedTexSubImage2D:fe,compressedTexSubImage3D:Me,scissor:Be,viewport:ye,reset:lt}}function _u(i,e,t,n){let s=p_(n);switch(t){case Ou:return i*e;case zu:return i*e;case ku:return i*e*2;case Wc:return i*e/s.components*s.byteLength;case Xc:return i*e/s.components*s.byteLength;case Vu:return i*e*2/s.components*s.byteLength;case qc:return i*e*2/s.components*s.byteLength;case Bu:return i*e*3/s.components*s.byteLength;case Ln:return i*e*4/s.components*s.byteLength;case Yc:return i*e*4/s.components*s.byteLength;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case El:return Math.max(i,16)*Math.max(e,8)/4;case wl:case Al:return Math.max(i,8)*Math.max(e,8)/2;case Cl:case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ca:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hu:case Yl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function p_(i){switch(i){case li:case Uu:return{byteLength:1,components:1};case Sr:case Nu:case yn:return{byteLength:2,components:1};case Hc:case Gc:return{byteLength:2,components:4};case es:case Vc:case Gn:return{byteLength:4,components:1};case Fu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function m_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return p?new OffscreenCanvas(C,S):Ia("canvas")}function v(C,S,V){let K=1,ee=Ue(C);if((ee.width>V||ee.height>V)&&(K=V/Math.max(ee.width,ee.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let J=Math.floor(K*ee.width),Ie=Math.floor(K*ee.height);u===void 0&&(u=x(J,Ie));let fe=S?x(J,Ie):u;return fe.width=J,fe.height=Ie,fe.getContext("2d").drawImage(C,0,0,J,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+J+"x"+Ie+")."),fe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function m(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(C,S,V,K,ee=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let J=S;if(S===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),S===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),S===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),S===i.RGBA){let Ie=ee?co:it.getTransfer(K);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Ie===mt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(C,S){let V;return C?S===null||S===es||S===Bs?V=i.DEPTH24_STENCIL8:S===Gn?V=i.DEPTH32F_STENCIL8:S===Sr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===es||S===Bs?V=i.DEPTH_COMPONENT24:S===Gn?V=i.DEPTH_COMPONENT32F:S===Sr&&(V=i.DEPTH_COMPONENT16),V}function D(C,S){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==gn&&C.minFilter!==Hn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function R(C){let S=C.target;S.removeEventListener("dispose",R),E(S),S.isVideoTexture&&h.delete(S)}function b(C){let S=C.target;S.removeEventListener("dispose",b),g(S)}function E(C){let S=n.get(C);if(S.__webglInit===void 0)return;let V=C.source,K=d.get(V);if(K){let ee=K[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&_(C),Object.keys(K).length===0&&d.delete(V)}n.remove(C)}function _(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let V=C.source,K=d.get(V);delete K[S.__cacheKey],a.memory.textures--}function g(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let ee=0;ee<S.__webglFramebuffer[K].length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[K][ee]);else i.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)i.deleteFramebuffer(S.__webglFramebuffer[K]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let V=C.textures;for(let K=0,ee=V.length;K<ee;K++){let J=n.get(V[K]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(V[K])}n.remove(C)}let A=0;function P(){A=0}function L(){let C=A;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),A+=1,C}function z(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Z(C,S){let V=n.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){let K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,C,S);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function G(C,S){let V=n.get(C);if(C.version>0&&V.__version!==C.version){$(V,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function q(C,S){let V=n.get(C);if(C.version>0&&V.__version!==C.version){$(V,C,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function k(C,S){let V=n.get(C);if(C.version>0&&V.__version!==C.version){ne(V,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let ae={[Sl]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[bl]:i.MIRRORED_REPEAT},se={[gn]:i.NEAREST,[Qd]:i.NEAREST_MIPMAP_NEAREST,[jr]:i.NEAREST_MIPMAP_LINEAR,[Hn]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},j={[sf]:i.NEVER,[hf]:i.ALWAYS,[rf]:i.LESS,[Wu]:i.LEQUAL,[af]:i.EQUAL,[cf]:i.GEQUAL,[of]:i.GREATER,[lf]:i.NOTEQUAL};function ve(C,S){if(S.type===Gn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Hn||S.magFilter===Io||S.magFilter===jr||S.magFilter===Qi||S.minFilter===Hn||S.minFilter===Io||S.minFilter===jr||S.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ae[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ae[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ae[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,se[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,se[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,j[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===gn||S.minFilter!==jr&&S.minFilter!==Qi||S.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Le(C,S){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",R));let K=S.source,ee=d.get(K);ee===void 0&&(ee={},d.set(K,ee));let J=z(S);if(J!==C.__cacheKey){ee[J]===void 0&&(ee[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[J].usedTimes++;let Ie=ee[C.__cacheKey];Ie!==void 0&&(ee[C.__cacheKey].usedTimes--,Ie.usedTimes===0&&_(S)),C.__cacheKey=J,C.__webglTexture=ee[J].texture}return V}function $(C,S,V){let K=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=i.TEXTURE_3D);let ee=Le(C,S),J=S.source;t.bindTexture(K,C.__webglTexture,i.TEXTURE0+V);let Ie=n.get(J);if(J.version!==Ie.__version||ee===!0){t.activeTexture(i.TEXTURE0+V);let fe=it.getPrimaries(it.workingColorSpace),Me=S.colorSpace===bi?null:it.getPrimaries(S.colorSpace),tt=S.colorSpace===bi||fe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let re=v(S.image,!1,s.maxTextureSize);re=ot(S,re);let _e=r.convert(S.format,S.colorSpace),Ne=r.convert(S.type),Be=M(S.internalFormat,_e,Ne,S.colorSpace,S.isVideoTexture);ve(K,S);let ye,Ye=S.mipmaps,He=S.isVideoTexture!==!0,lt=Ie.__version===void 0||ee===!0,U=J.dataReady,he=D(S,re);if(S.isDepthTexture)Be=y(S.format===zs,S.type),lt&&(He?t.texStorage2D(i.TEXTURE_2D,1,Be,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,Be,re.width,re.height,0,_e,Ne,null));else if(S.isDataTexture)if(Ye.length>0){He&&lt&&t.texStorage2D(i.TEXTURE_2D,he,Be,Ye[0].width,Ye[0].height);for(let Y=0,Q=Ye.length;Y<Q;Y++)ye=Ye[Y],He?U&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ye.width,ye.height,_e,Ne,ye.data):t.texImage2D(i.TEXTURE_2D,Y,Be,ye.width,ye.height,0,_e,Ne,ye.data);S.generateMipmaps=!1}else He?(lt&&t.texStorage2D(i.TEXTURE_2D,he,Be,re.width,re.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re.width,re.height,_e,Ne,re.data)):t.texImage2D(i.TEXTURE_2D,0,Be,re.width,re.height,0,_e,Ne,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){He&&lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Be,Ye[0].width,Ye[0].height,re.depth);for(let Y=0,Q=Ye.length;Y<Q;Y++)if(ye=Ye[Y],S.format!==Ln)if(_e!==null)if(He){if(U)if(S.layerUpdates.size>0){let ue=_u(ye.width,ye.height,S.format,S.type);for(let me of S.layerUpdates){let We=ye.data.subarray(me*ue/ye.data.BYTES_PER_ELEMENT,(me+1)*ue/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,me,ye.width,ye.height,1,_e,We)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ye.width,ye.height,re.depth,_e,ye.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Be,ye.width,ye.height,re.depth,0,ye.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else He?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,ye.width,ye.height,re.depth,_e,Ne,ye.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,Be,ye.width,ye.height,re.depth,0,_e,Ne,ye.data)}else{He&&lt&&t.texStorage2D(i.TEXTURE_2D,he,Be,Ye[0].width,Ye[0].height);for(let Y=0,Q=Ye.length;Y<Q;Y++)ye=Ye[Y],S.format!==Ln?_e!==null?He?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,ye.width,ye.height,_e,ye.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,Be,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):He?U&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,ye.width,ye.height,_e,Ne,ye.data):t.texImage2D(i.TEXTURE_2D,Y,Be,ye.width,ye.height,0,_e,Ne,ye.data)}else if(S.isDataArrayTexture)if(He){if(lt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,Be,re.width,re.height,re.depth),U)if(S.layerUpdates.size>0){let Y=_u(re.width,re.height,S.format,S.type);for(let Q of S.layerUpdates){let ue=re.data.subarray(Q*Y/re.data.BYTES_PER_ELEMENT,(Q+1)*Y/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,_e,Ne,ue)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,Ne,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,re.width,re.height,re.depth,0,_e,Ne,re.data);else if(S.isData3DTexture)He?(lt&&t.texStorage3D(i.TEXTURE_3D,he,Be,re.width,re.height,re.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,Ne,re.data)):t.texImage3D(i.TEXTURE_3D,0,Be,re.width,re.height,re.depth,0,_e,Ne,re.data);else if(S.isFramebufferTexture){if(lt)if(He)t.texStorage2D(i.TEXTURE_2D,he,Be,re.width,re.height);else{let Y=re.width,Q=re.height;for(let ue=0;ue<he;ue++)t.texImage2D(i.TEXTURE_2D,ue,Be,Y,Q,0,_e,Ne,null),Y>>=1,Q>>=1}}else if(Ye.length>0){if(He&&lt){let Y=Ue(Ye[0]);t.texStorage2D(i.TEXTURE_2D,he,Be,Y.width,Y.height)}for(let Y=0,Q=Ye.length;Y<Q;Y++)ye=Ye[Y],He?U&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,_e,Ne,ye):t.texImage2D(i.TEXTURE_2D,Y,Be,_e,Ne,ye);S.generateMipmaps=!1}else if(He){if(lt){let Y=Ue(re);t.texStorage2D(i.TEXTURE_2D,he,Be,Y.width,Y.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Ne,re)}else t.texImage2D(i.TEXTURE_2D,0,Be,_e,Ne,re);m(S)&&f(K),Ie.__version=J.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function ne(C,S,V){if(S.image.length!==6)return;let K=Le(C,S),ee=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let J=n.get(ee);if(ee.version!==J.__version||K===!0){t.activeTexture(i.TEXTURE0+V);let Ie=it.getPrimaries(it.workingColorSpace),fe=S.colorSpace===bi?null:it.getPrimaries(S.colorSpace),Me=S.colorSpace===bi||Ie===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let tt=S.isCompressedTexture||S.image[0].isCompressedTexture,re=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let Q=0;Q<6;Q++)!tt&&!re?_e[Q]=v(S.image[Q],!0,s.maxCubemapSize):_e[Q]=re?S.image[Q].image:S.image[Q],_e[Q]=ot(S,_e[Q]);let Ne=_e[0],Be=r.convert(S.format,S.colorSpace),ye=r.convert(S.type),Ye=M(S.internalFormat,Be,ye,S.colorSpace),He=S.isVideoTexture!==!0,lt=J.__version===void 0||K===!0,U=ee.dataReady,he=D(S,Ne);ve(i.TEXTURE_CUBE_MAP,S);let Y;if(tt){He&&lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ye,Ne.width,Ne.height);for(let Q=0;Q<6;Q++){Y=_e[Q].mipmaps;for(let ue=0;ue<Y.length;ue++){let me=Y[ue];S.format!==Ln?Be!==null?He?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue,0,0,me.width,me.height,Be,me.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue,Ye,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue,0,0,me.width,me.height,Be,ye,me.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue,Ye,me.width,me.height,0,Be,ye,me.data)}}}else{if(Y=S.mipmaps,He&&lt){Y.length>0&&he++;let Q=Ue(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,Ye,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){He?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_e[Q].width,_e[Q].height,Be,ye,_e[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,_e[Q].width,_e[Q].height,0,Be,ye,_e[Q].data);for(let ue=0;ue<Y.length;ue++){let We=Y[ue].image[Q].image;He?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue+1,0,0,We.width,We.height,Be,ye,We.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue+1,Ye,We.width,We.height,0,Be,ye,We.data)}}else{He?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Be,ye,_e[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Ye,Be,ye,_e[Q]);for(let ue=0;ue<Y.length;ue++){let me=Y[ue];He?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue+1,0,0,Be,ye,me.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ue+1,Ye,Be,ye,me.image[Q])}}}m(S)&&f(i.TEXTURE_CUBE_MAP),J.__version=ee.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function Ce(C,S,V,K,ee,J){let Ie=r.convert(V.format,V.colorSpace),fe=r.convert(V.type),Me=M(V.internalFormat,Ie,fe,V.colorSpace),tt=n.get(S),re=n.get(V);if(re.__renderTarget=S,!tt.__hasExternalTextures){let _e=Math.max(1,S.width>>J),Ne=Math.max(1,S.height>>J);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,J,Me,_e,Ne,S.depth,0,Ie,fe,null):t.texImage2D(ee,J,Me,_e,Ne,0,Ie,fe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),qe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,ee,re.__webglTexture,0,Qe(S)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,ee,re.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(C,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let K=S.depthTexture,ee=K&&K.isDepthTexture?K.type:null,J=y(S.stencilBuffer,ee),Ie=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=Qe(S);qe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe,J,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,C)}else{let K=S.textures;for(let ee=0;ee<K.length;ee++){let J=K[ee],Ie=r.convert(J.format,J.colorSpace),fe=r.convert(J.type),Me=M(J.internalFormat,Ie,fe,J.colorSpace),tt=Qe(S);V&&qe(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,Me,S.width,S.height):qe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,Me,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Me,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Fe(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);let ee=K.__webglTexture,J=Qe(S);if(S.depthTexture.format===Ls)qe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ee,0);else if(S.depthTexture.format===zs)qe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Ge(C){let S=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let K=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",ee)};K.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=K}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Fe(S.__webglFramebuffer,C)}else if(V){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=i.createRenderbuffer(),de(S.__webglDepthbuffer[K],C,!1);else{let ee=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),de(S.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(C,S,V){let K=n.get(C);S!==void 0&&Ce(K.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ge(C)}function dt(C){let S=C.texture,V=n.get(C),K=n.get(S);C.addEventListener("dispose",b);let ee=C.textures,J=C.isWebGLCubeRenderTarget===!0,Ie=ee.length>1;if(Ie||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=S.version,a.memory.textures++),J){V.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[fe]=[];for(let Me=0;Me<S.mipmaps.length;Me++)V.__webglFramebuffer[fe][Me]=i.createFramebuffer()}else V.__webglFramebuffer[fe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let fe=0;fe<S.mipmaps.length;fe++)V.__webglFramebuffer[fe]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let fe=0,Me=ee.length;fe<Me;fe++){let tt=n.get(ee[fe]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&qe(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let fe=0;fe<ee.length;fe++){let Me=ee[fe];V.__webglColorRenderbuffer[fe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[fe]);let tt=r.convert(Me.format,Me.colorSpace),re=r.convert(Me.type),_e=M(Me.internalFormat,tt,re,Me.colorSpace,C.isXRRenderTarget===!0),Ne=Qe(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,_e,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,V.__webglColorRenderbuffer[fe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),de(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),ve(i.TEXTURE_CUBE_MAP,S);for(let fe=0;fe<6;fe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)Ce(V.__webglFramebuffer[fe][Me],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Me);else Ce(V.__webglFramebuffer[fe],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(S)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let fe=0,Me=ee.length;fe<Me;fe++){let tt=ee[fe],re=n.get(tt);t.bindTexture(i.TEXTURE_2D,re.__webglTexture),ve(i.TEXTURE_2D,tt),Ce(V.__webglFramebuffer,C,tt,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,0),m(tt)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let fe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(fe,K.__webglTexture),ve(fe,S),S.mipmaps&&S.mipmaps.length>0)for(let Me=0;Me<S.mipmaps.length;Me++)Ce(V.__webglFramebuffer[Me],C,S,i.COLOR_ATTACHMENT0,fe,Me);else Ce(V.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,fe,0);m(S)&&f(fe),t.unbindTexture()}C.depthBuffer&&Ge(C)}function Ke(C){let S=C.textures;for(let V=0,K=S.length;V<K;V++){let ee=S[V];if(m(ee)){let J=w(C),Ie=n.get(ee).__webglTexture;t.bindTexture(J,Ie),f(J),t.unbindTexture()}}}let bt=[],B=[];function At(C){if(C.samples>0){if(qe(C)===!1){let S=C.textures,V=C.width,K=C.height,ee=i.COLOR_BUFFER_BIT,J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(C),fe=S.length>1;if(fe)for(let Me=0;Me<S.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Me=0;Me<S.length;Me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),fe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);let tt=n.get(S[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,V,K,0,0,V,K,ee,i.NEAREST),l===!0&&(bt.length=0,B.length=0,bt.push(i.COLOR_ATTACHMENT0+Me),C.depthBuffer&&C.resolveDepthBuffer===!1&&(bt.push(J),B.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),fe)for(let Me=0;Me<S.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);let tt=n.get(S[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Qe(C){return Math.min(s.maxSamples,C.samples)}function qe(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(C){let S=a.render.frame;h.get(C)!==S&&(h.set(C,S),C.update())}function ot(C,S){let V=C.colorSpace,K=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Ys&&V!==bi&&(it.getTransfer(V)===mt?(K!==Ln||ee!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function Ue(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=Je,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ge,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=qe}function g_(i,e){function t(n,s=bi){let r,a=it.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uu)return i.BYTE;if(n===Nu)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===Ou)return i.ALPHA;if(n===Bu)return i.RGB;if(n===Ln)return i.RGBA;if(n===zu)return i.LUMINANCE;if(n===ku)return i.LUMINANCE_ALPHA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===Wc)return i.RED;if(n===Xc)return i.RED_INTEGER;if(n===Vu)return i.RG;if(n===qc)return i.RG_INTEGER;if(n===Yc)return i.RGBA_INTEGER;if(n===wa||n===Ta||n===Aa||n===Ea)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wl||n===Tl||n===Al||n===El)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===El)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Rl||n===Pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Rl)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===Vl||n===Hl||n===Gl||n===Wl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Nl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Gl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ca||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ca)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hu||n===Yl||n===Zl||n===$l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ca)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hc=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Dt=class extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},__={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(__)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v_=`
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

}`,uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new hn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vt({vertexShader:x_,fragmentShader:v_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dc=class extends Ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,x=null,v=new uc,m=t.getContextAttributes(),f=null,w=null,M=[],y=[],D=new ce,R=null,b=new Wt;b.viewport=new _t;let E=new Wt;E.viewport=new _t;let _=[b,E],g=new hc,A=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ne=M[$];return ne===void 0&&(ne=new vr,M[$]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function($){let ne=M[$];return ne===void 0&&(ne=new vr,M[$]=ne),ne.getGripSpace()},this.getHand=function($){let ne=M[$];return ne===void 0&&(ne=new vr,M[$]=ne),ne.getHandSpace()};function L($){let ne=y.indexOf($.inputSource);if(ne===-1)return;let Ce=M[ne];Ce!==void 0&&(Ce.update($.inputSource,$.frame,c||a),Ce.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<M.length;$++){let ne=y[$];ne!==null&&(y[$]=null,M[$].disconnect(ne))}A=null,P=null,v.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new qt(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:li,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,Ce=null,de=null;m.depth&&(de=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?zs:Ls,Ce=m.stencil?Bs:es);let Fe={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new qt(d.textureWidth,d.textureHeight,{format:Ln,type:li,depthTexture:new za(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z($){for(let ne=0;ne<$.removed.length;ne++){let Ce=$.removed[ne],de=y.indexOf(Ce);de>=0&&(y[de]=null,M[de].disconnect(Ce))}for(let ne=0;ne<$.added.length;ne++){let Ce=$.added[ne],de=y.indexOf(Ce);if(de===-1){for(let Ge=0;Ge<M.length;Ge++)if(Ge>=y.length){y.push(Ce),de=Ge;break}else if(y[Ge]===null){y[Ge]=Ce,de=Ge;break}if(de===-1)break}let Fe=M[de];Fe&&Fe.connect(Ce)}}let G=new I,q=new I;function k($,ne,Ce){G.setFromMatrixPosition(ne.matrixWorld),q.setFromMatrixPosition(Ce.matrixWorld);let de=G.distanceTo(q),Fe=ne.projectionMatrix.elements,Ge=Ce.projectionMatrix.elements,Je=Fe[14]/(Fe[10]-1),dt=Fe[14]/(Fe[10]+1),Ke=(Fe[9]+1)/Fe[5],bt=(Fe[9]-1)/Fe[5],B=(Fe[8]-1)/Fe[0],At=(Ge[8]+1)/Ge[0],Qe=Je*B,qe=Je*At,De=de/(-B+At),ot=De*-B;if(ne.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ot),$.translateZ(De),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Fe[10]===-1)$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Ue=Je+De,C=dt+De,S=Qe-ot,V=qe+(de-ot),K=Ke*dt/C*Ue,ee=bt*dt/C*Ue;$.projectionMatrix.makePerspective(S,V,K,ee,Ue,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ae($,ne){ne===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ne.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ne=$.near,Ce=$.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(Ce=v.depthFar)),g.near=E.near=b.near=ne,g.far=E.far=b.far=Ce,(A!==g.near||P!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),A=g.near,P=g.far),b.layers.mask=$.layers.mask|2,E.layers.mask=$.layers.mask|4,g.layers.mask=b.layers.mask|E.layers.mask;let de=$.parent,Fe=g.cameras;ae(g,de);for(let Ge=0;Ge<Fe.length;Ge++)ae(Fe[Ge],de);Fe.length===2?k(g,b,E):g.projectionMatrix.copy(b.projectionMatrix),se($,g,de)};function se($,ne,Ce){Ce===null?$.matrix.copy(ne.matrixWorld):($.matrix.copy(Ce.matrixWorld),$.matrix.invert(),$.matrix.multiply(ne.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ne.projectionMatrix),$.projectionMatrixInverse.copy(ne.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ks*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(g)};let j=null;function ve($,ne){if(h=ne.getViewerPose(c||a),x=ne,h!==null){let Ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let de=!1;Ce.length!==g.cameras.length&&(g.cameras.length=0,de=!0);for(let Ge=0;Ge<Ce.length;Ge++){let Je=Ce[Ge],dt=null;if(p!==null)dt=p.getViewport(Je);else{let bt=u.getViewSubImage(d,Je);dt=bt.viewport,Ge===0&&(e.setRenderTargetTextures(w,bt.colorTexture,d.ignoreDepthValues?void 0:bt.depthStencilTexture),e.setRenderTarget(w))}let Ke=_[Ge];Ke===void 0&&(Ke=new Wt,Ke.layers.enable(Ge),Ke.viewport=new _t,_[Ge]=Ke),Ke.matrix.fromArray(Je.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Je.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(dt.x,dt.y,dt.width,dt.height),Ge===0&&(g.matrix.copy(Ke.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),de===!0&&g.cameras.push(Ke)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")){let Ge=u.getDepthInformation(Ce[0]);Ge&&Ge.isValid&&Ge.texture&&v.init(e,Ge,s.renderState)}}for(let Ce=0;Ce<M.length;Ce++){let de=y[Ce],Fe=M[Ce];de!==null&&Fe!==void 0&&Fe.update(de,ne,c||a)}j&&j($,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),x=null}let Le=new $u;Le.setAnimationLoop(ve),this.setAnimationLoop=function($){j=$},this.dispose=function(){}}},Yi=new En,y_=new at;function M_(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Zu(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,M,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),x(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===zt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===zt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),M=w.envMap,y=w.envMapRotation;M&&(m.envMap.value=M,Yi.copy(y),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(y_.makeRotationFromEuler(Yi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=M*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S_(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let y=M.program;n.uniformBlockBinding(w,y)}function c(w,M){let y=s[w.id];y===void 0&&(x(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",m));let D=M.program;n.updateUBOMapping(w,D);let R=e.render.frame;r[w.id]!==R&&(d(w),r[w.id]=R)}function h(w){let M=u();w.__bindingPointIndex=M;let y=i.createBuffer(),D=w.__size,R=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let M=s[w.id],y=w.uniforms,D=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let R=0,b=y.length;R<b;R++){let E=Array.isArray(y[R])?y[R]:[y[R]];for(let _=0,g=E.length;_<g;_++){let A=E[_];if(p(A,R,_,D)===!0){let P=A.__offset,L=Array.isArray(A.value)?A.value:[A.value],z=0;for(let Z=0;Z<L.length;Z++){let G=L[Z],q=v(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,P+z,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,z),z+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,M,y,D){let R=w.value,b=M+"_"+y;if(D[b]===void 0)return typeof R=="number"||typeof R=="boolean"?D[b]=R:D[b]=R.clone(),!0;{let E=D[b];if(typeof R=="number"||typeof R=="boolean"){if(E!==R)return D[b]=R,!0}else if(E.equals(R)===!1)return E.copy(R),!0}return!1}function x(w){let M=w.uniforms,y=0,D=16;for(let b=0,E=M.length;b<E;b++){let _=Array.isArray(M[b])?M[b]:[M[b]];for(let g=0,A=_.length;g<A;g++){let P=_[g],L=Array.isArray(P.value)?P.value:[P.value];for(let z=0,Z=L.length;z<Z;z++){let G=L[z],q=v(G),k=y%D,ae=k%q.boundary,se=k+ae;y+=ae,se!==0&&D-se<q.storage&&(y+=D-se),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=y,y+=q.storage}}}let R=y%D;return R>0&&(y+=D-R),w.__size=y,w.__cache={},this}function v(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let y=a.indexOf(M.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var ka=class{constructor(e={}){let{canvas:t=Ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,w=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this.toneMapping=wi,this.toneMappingExposure=1;let y=this,D=!1,R=0,b=0,E=null,_=-1,g=null,A=new _t,P=new _t,L=null,z=new Pe(0),Z=0,G=t.width,q=t.height,k=1,ae=null,se=null,j=new _t(0,0,G,q),ve=new _t(0,0,G,q),Le=!1,$=new wr,ne=!1,Ce=!1,de=new at,Fe=new at,Ge=new I,Je=new _t,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function bt(){return E===null?k:1}let B=n;function At(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",me,!1),B===null){let O="webgl2";if(B=At(O,T),B===null)throw At(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Qe,qe,De,ot,Ue,C,S,V,K,ee,J,Ie,fe,Me,tt,re,_e,Ne,Be,ye,Ye,He,lt,U;function he(){Qe=new Bg(B),Qe.init(),He=new g_(B,Qe),qe=new Lg(B,Qe,e,He),De=new f_(B,Qe),qe.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),ot=new Vg(B),Ue=new e_,C=new m_(B,Qe,De,Ue,qe,He,ot),S=new Ug(y),V=new Og(y),K=new Zf(B),lt=new Pg(B,K),ee=new zg(B,K,ot,lt),J=new Gg(B,ee,K,ot),Be=new Hg(B,qe,C),re=new Dg(Ue),Ie=new Q0(y,S,V,Qe,qe,lt,re),fe=new M_(y,Ue),Me=new n_,tt=new l_(Qe),Ne=new Rg(y,S,V,De,J,p,l),_e=new u_(y,J,qe),U=new S_(B,ot,qe,De),ye=new Ig(B,Qe,ot),Ye=new kg(B,Qe,ot),ot.programs=Ie.programs,y.capabilities=qe,y.extensions=Qe,y.properties=Ue,y.renderLists=Me,y.shadowMap=_e,y.state=De,y.info=ot}he();let Y=new dc(y,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=Qe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Qe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(T){T!==void 0&&(k=T,this.setSize(G,q,!1))},this.getSize=function(T){return T.set(G,q)},this.setSize=function(T,O,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=T,q=O,t.width=Math.floor(T*k),t.height=Math.floor(O*k),W===!0&&(t.style.width=T+"px",t.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(G*k,q*k).floor()},this.setDrawingBufferSize=function(T,O,W){G=T,q=O,k=W,t.width=Math.floor(T*W),t.height=Math.floor(O*W),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(A)},this.getViewport=function(T){return T.copy(j)},this.setViewport=function(T,O,W,X){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,O,W,X),De.viewport(A.copy(j).multiplyScalar(k).round())},this.getScissor=function(T){return T.copy(ve)},this.setScissor=function(T,O,W,X){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,O,W,X),De.scissor(P.copy(ve).multiplyScalar(k).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(T){De.setScissorTest(Le=T)},this.setOpaqueSort=function(T){ae=T},this.setTransparentSort=function(T){se=T},this.getClearColor=function(T){return T.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(T=!0,O=!0,W=!0){let X=0;if(T){let F=!1;if(E!==null){let oe=E.texture.format;F=oe===Yc||oe===qc||oe===Xc}if(F){let oe=E.texture.type,ge=oe===li||oe===es||oe===Sr||oe===Bs||oe===Hc||oe===Gc,Re=Ne.getClearColor(),be=Ne.getClearAlpha(),Oe=Re.r,ze=Re.g,Se=Re.b;ge?(x[0]=Oe,x[1]=ze,x[2]=Se,x[3]=be,B.clearBufferuiv(B.COLOR,0,x)):(v[0]=Oe,v[1]=ze,v[2]=Se,v[3]=be,B.clearBufferiv(B.COLOR,0,v))}else X|=B.COLOR_BUFFER_BIT}O&&(X|=B.DEPTH_BUFFER_BIT),W&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Me.dispose(),tt.dispose(),Ue.dispose(),S.dispose(),V.dispose(),J.dispose(),lt.dispose(),U.dispose(),Ie.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Bi),Y.removeEventListener("sessionend",ls),$n.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let T=ot.autoReset,O=_e.enabled,W=_e.autoUpdate,X=_e.needsUpdate,F=_e.type;he(),ot.autoReset=T,_e.enabled=O,_e.autoUpdate=W,_e.needsUpdate=X,_e.type=F}function me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function We(T){let O=T.target;O.removeEventListener("dispose",We),Mt(O)}function Mt(T){Et(T),Ue.remove(T)}function Et(T){let O=Ue.get(T).programs;O!==void 0&&(O.forEach(function(W){Ie.releaseProgram(W)}),T.isShaderMaterial&&Ie.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,W,X,F,oe){O===null&&(O=dt);let ge=F.isMesh&&F.matrixWorld.determinant()<0,Re=rr(T,O,W,X,F);De.setMaterial(X,ge);let be=W.index,Oe=1;if(X.wireframe===!0){if(be=ee.getWireframeAttribute(W),be===void 0)return;Oe=2}let ze=W.drawRange,Se=W.attributes.position,we=ze.start*Oe,rt=(ze.start+ze.count)*Oe;oe!==null&&(we=Math.max(we,oe.start*Oe),rt=Math.min(rt,(oe.start+oe.count)*Oe)),be!==null?(we=Math.max(we,0),rt=Math.min(rt,be.count)):Se!=null&&(we=Math.max(we,0),rt=Math.min(rt,Se.count));let pt=rt-we;if(pt<0||pt===1/0)return;lt.setup(F,X,Re,W,be);let It,nt=ye;if(be!==null&&(It=K.get(be),nt=Ye,nt.setIndex(It)),F.isMesh)X.wireframe===!0?(De.setLineWidth(X.wireframeLinewidth*bt()),nt.setMode(B.LINES)):nt.setMode(B.TRIANGLES);else if(F.isLine){let Ae=X.linewidth;Ae===void 0&&(Ae=1),De.setLineWidth(Ae*bt()),F.isLineSegments?nt.setMode(B.LINES):F.isLineLoop?nt.setMode(B.LINE_LOOP):nt.setMode(B.LINE_STRIP)}else F.isPoints?nt.setMode(B.POINTS):F.isSprite&&nt.setMode(B.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)nt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Qe.get("WEBGL_multi_draw"))nt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ae=F._multiDrawStarts,ln=F._multiDrawCounts,ct=F._multiDrawCount,Zt=be?K.get(be).bytesPerElement:1,jn=Ue.get(X).currentProgram.getUniforms();for(let $t=0;$t<ct;$t++)jn.setValue(B,"_gl_DrawID",$t),nt.render(Ae[$t]/Zt,ln[$t])}else if(F.isInstancedMesh)nt.renderInstances(we,pt,F.count);else if(W.isInstancedBufferGeometry){let Ae=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ln=Math.min(W.instanceCount,Ae);nt.renderInstances(we,pt,ln)}else nt.render(we,pt)};function et(T,O,W){T.transparent===!0&&T.side===Xt&&T.forceSinglePass===!1?(T.side=zt,T.needsUpdate=!0,Pt(T,O,W),T.side=Ti,T.needsUpdate=!0,Pt(T,O,W),T.side=Xt):Pt(T,O,W)}this.compile=function(T,O,W=null){W===null&&(W=T),f=tt.get(W),f.init(O),M.push(f),W.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),T!==W&&T.traverseVisible(function(F){F.isLight&&F.layers.test(O.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();let X=new Set;return T.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let oe=F.material;if(oe)if(Array.isArray(oe))for(let ge=0;ge<oe.length;ge++){let Re=oe[ge];et(Re,W,F),X.add(Re)}else et(oe,W,F),X.add(oe)}),M.pop(),f=null,X},this.compileAsync=function(T,O,W=null){let X=this.compile(T,O,W);return new Promise(F=>{function oe(){if(X.forEach(function(ge){Ue.get(ge).currentProgram.isReady()&&X.delete(ge)}),X.size===0){F(T);return}setTimeout(oe,10)}Qe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let on=null;function bn(T){on&&on(T)}function Bi(){$n.stop()}function ls(){$n.start()}let $n=new $u;$n.setAnimationLoop(bn),typeof self<"u"&&$n.setContext(self),this.setAnimationLoop=function(T){on=T,Y.setAnimationLoop(T),T===null?$n.stop():$n.start()},Y.addEventListener("sessionstart",Bi),Y.addEventListener("sessionend",ls),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,O,E),f=tt.get(T,M.length),f.init(O),M.push(f),Fe.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(Fe),Ce=this.localClippingEnabled,ne=re.init(this.clippingPlanes,Ce),m=Me.get(T,w.length),m.init(),w.push(m),Y.enabled===!0&&Y.isPresenting===!0){let oe=y.xr.getDepthSensingMesh();oe!==null&&Gt(oe,O,-1/0,y.sortObjects)}Gt(T,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ae,se),Ke=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Ke&&Ne.addToRenderList(m,T),this.info.render.frame++,ne===!0&&re.beginShadows();let W=f.state.shadowsArray;_e.render(W,T,O),ne===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,F=m.transmissive;if(f.setupLights(),O.isArrayCamera){let oe=O.cameras;if(F.length>0)for(let ge=0,Re=oe.length;ge<Re;ge++){let be=oe[ge];ir(X,F,T,be)}Ke&&Ne.render(T);for(let ge=0,Re=oe.length;ge<Re;ge++){let be=oe[ge];nr(m,T,be,be.viewport)}}else F.length>0&&ir(X,F,T,O),Ke&&Ne.render(T),nr(m,T,O);E!==null&&(C.updateMultisampleRenderTarget(E),C.updateRenderTargetMipmap(E)),T.isScene===!0&&T.onAfterRender(y,T,O),lt.resetDefaultState(),_=-1,g=null,M.pop(),M.length>0?(f=M[M.length-1],ne===!0&&re.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Gt(T,O,W,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)f.pushLight(T),T.castShadow&&f.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||$.intersectsSprite(T)){X&&Je.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Fe);let ge=J.update(T),Re=T.material;Re.visible&&m.push(T,ge,Re,W,Je.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||$.intersectsObject(T))){let ge=J.update(T),Re=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Je.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Je.copy(ge.boundingSphere.center)),Je.applyMatrix4(T.matrixWorld).applyMatrix4(Fe)),Array.isArray(Re)){let be=ge.groups;for(let Oe=0,ze=be.length;Oe<ze;Oe++){let Se=be[Oe],we=Re[Se.materialIndex];we&&we.visible&&m.push(T,ge,we,W,Je.z,Se)}}else Re.visible&&m.push(T,ge,Re,W,Je.z,null)}}let oe=T.children;for(let ge=0,Re=oe.length;ge<Re;ge++)Gt(oe[ge],O,W,X)}function nr(T,O,W,X){let F=T.opaque,oe=T.transmissive,ge=T.transparent;f.setupLightsView(W),ne===!0&&re.setGlobalState(y.clippingPlanes,W),X&&De.viewport(A.copy(X)),F.length>0&&cs(F,O,W),oe.length>0&&cs(oe,O,W),ge.length>0&&cs(ge,O,W),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function ir(T,O,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new qt(1,1,{generateMipmaps:!0,type:Qe.has("EXT_color_buffer_half_float")||Qe.has("EXT_color_buffer_float")?yn:li,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let oe=f.state.transmissionRenderTarget[X.id],ge=X.viewport||A;oe.setSize(ge.z,ge.w);let Re=y.getRenderTarget();y.setRenderTarget(oe),y.getClearColor(z),Z=y.getClearAlpha(),Z<1&&y.setClearColor(16777215,.5),y.clear(),Ke&&Ne.render(W);let be=y.toneMapping;y.toneMapping=wi;let Oe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),ne===!0&&re.setGlobalState(y.clippingPlanes,X),cs(T,W,X),C.updateMultisampleRenderTarget(oe),C.updateRenderTargetMipmap(oe),Qe.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Se=0,we=O.length;Se<we;Se++){let rt=O[Se],pt=rt.object,It=rt.geometry,nt=rt.material,Ae=rt.group;if(nt.side===Xt&&pt.layers.test(X.layers)){let ln=nt.side;nt.side=zt,nt.needsUpdate=!0,$r(pt,W,X,It,nt,Ae),nt.side=ln,nt.needsUpdate=!0,ze=!0}}ze===!0&&(C.updateMultisampleRenderTarget(oe),C.updateRenderTargetMipmap(oe))}y.setRenderTarget(Re),y.setClearColor(z,Z),Oe!==void 0&&(X.viewport=Oe),y.toneMapping=be}function cs(T,O,W){let X=O.isScene===!0?O.overrideMaterial:null;for(let F=0,oe=T.length;F<oe;F++){let ge=T[F],Re=ge.object,be=ge.geometry,Oe=X===null?ge.material:X,ze=ge.group;Re.layers.test(W.layers)&&$r(Re,O,W,be,Oe,ze)}}function $r(T,O,W,X,F,oe){T.onBeforeRender(y,O,W,X,F,oe),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),F.onBeforeRender(y,O,W,X,T,oe),F.transparent===!0&&F.side===Xt&&F.forceSinglePass===!1?(F.side=zt,F.needsUpdate=!0,y.renderBufferDirect(W,O,X,F,T,oe),F.side=Ti,F.needsUpdate=!0,y.renderBufferDirect(W,O,X,F,T,oe),F.side=Xt):y.renderBufferDirect(W,O,X,F,T,oe),T.onAfterRender(y,O,W,X,F,oe)}function Pt(T,O,W){O.isScene!==!0&&(O=dt);let X=Ue.get(T),F=f.state.lights,oe=f.state.shadowsArray,ge=F.state.version,Re=Ie.getParameters(T,F.state,oe,O,W),be=Ie.getProgramCacheKey(Re),Oe=X.programs;X.environment=T.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(T.isMeshStandardMaterial?V:S).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",We),Oe=new Map,X.programs=Oe);let ze=Oe.get(be);if(ze!==void 0){if(X.currentProgram===ze&&X.lightsStateVersion===ge)return zn(T,Re),ze}else Re.uniforms=Ie.getUniforms(T),T.onBeforeCompile(Re,y),ze=Ie.acquireProgram(Re,be),Oe.set(be,ze),X.uniforms=Re.uniforms;let Se=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Se.clippingPlanes=re.uniform),zn(T,Re),X.needsLights=ar(T),X.lightsStateVersion=ge,X.needsLights&&(Se.ambientLightColor.value=F.state.ambient,Se.lightProbe.value=F.state.probe,Se.directionalLights.value=F.state.directional,Se.directionalLightShadows.value=F.state.directionalShadow,Se.spotLights.value=F.state.spot,Se.spotLightShadows.value=F.state.spotShadow,Se.rectAreaLights.value=F.state.rectArea,Se.ltc_1.value=F.state.rectAreaLTC1,Se.ltc_2.value=F.state.rectAreaLTC2,Se.pointLights.value=F.state.point,Se.pointLightShadows.value=F.state.pointShadow,Se.hemisphereLights.value=F.state.hemi,Se.directionalShadowMap.value=F.state.directionalShadowMap,Se.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Se.spotShadowMap.value=F.state.spotShadowMap,Se.spotLightMatrix.value=F.state.spotLightMatrix,Se.spotLightMap.value=F.state.spotLightMap,Se.pointShadowMap.value=F.state.pointShadowMap,Se.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=ze,X.uniformsList=null,ze}function sr(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Us.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function zn(T,O){let W=Ue.get(T);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function rr(T,O,W,X,F){O.isScene!==!0&&(O=dt),C.resetTextureUnits();let oe=O.fog,ge=X.isMeshStandardMaterial?O.environment:null,Re=E===null?y.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ys,be=(X.isMeshStandardMaterial?V:S).get(X.envMap||ge),Oe=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ze=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Se=!!W.morphAttributes.position,we=!!W.morphAttributes.normal,rt=!!W.morphAttributes.color,pt=wi;X.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(pt=y.toneMapping);let It=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,nt=It!==void 0?It.length:0,Ae=Ue.get(X),ln=f.state.lights;if(ne===!0&&(Ce===!0||T!==g)){let H=T===g&&X.id===_;re.setState(X,T,H)}let ct=!1;X.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==ln.state.version||Ae.outputColorSpace!==Re||F.isBatchedMesh&&Ae.batching===!1||!F.isBatchedMesh&&Ae.batching===!0||F.isBatchedMesh&&Ae.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ae.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ae.instancing===!1||!F.isInstancedMesh&&Ae.instancing===!0||F.isSkinnedMesh&&Ae.skinning===!1||!F.isSkinnedMesh&&Ae.skinning===!0||F.isInstancedMesh&&Ae.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ae.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ae.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ae.instancingMorph===!1&&F.morphTexture!==null||Ae.envMap!==be||X.fog===!0&&Ae.fog!==oe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==re.numPlanes||Ae.numIntersection!==re.numIntersection)||Ae.vertexAlphas!==Oe||Ae.vertexTangents!==ze||Ae.morphTargets!==Se||Ae.morphNormals!==we||Ae.morphColors!==rt||Ae.toneMapping!==pt||Ae.morphTargetsCount!==nt)&&(ct=!0):(ct=!0,Ae.__version=X.version);let Zt=Ae.currentProgram;ct===!0&&(Zt=Pt(X,O,F));let jn=!1,$t=!1,zi=!1,gt=Zt.getUniforms(),nn=Ae.uniforms;if(De.useProgram(Zt.program)&&(jn=!0,$t=!0,zi=!0),X.id!==_&&(_=X.id,$t=!0),jn||g!==T){De.buffers.depth.getReversed()?(de.copy(T.projectionMatrix),Rf(de),Pf(de),gt.setValue(B,"projectionMatrix",de)):gt.setValue(B,"projectionMatrix",T.projectionMatrix),gt.setValue(B,"viewMatrix",T.matrixWorldInverse);let te=gt.map.cameraPosition;te!==void 0&&te.setValue(B,Ge.setFromMatrixPosition(T.matrixWorld)),qe.logarithmicDepthBuffer&&gt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&gt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),g!==T&&(g=T,$t=!0,zi=!0)}if(F.isSkinnedMesh){gt.setOptional(B,F,"bindMatrix"),gt.setOptional(B,F,"bindMatrixInverse");let H=F.skeleton;H&&(H.boneTexture===null&&H.computeBoneTexture(),gt.setValue(B,"boneTexture",H.boneTexture,C))}F.isBatchedMesh&&(gt.setOptional(B,F,"batchingTexture"),gt.setValue(B,"batchingTexture",F._matricesTexture,C),gt.setOptional(B,F,"batchingIdTexture"),gt.setValue(B,"batchingIdTexture",F._indirectTexture,C),gt.setOptional(B,F,"batchingColorTexture"),F._colorsTexture!==null&&gt.setValue(B,"batchingColorTexture",F._colorsTexture,C));let N=W.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0)&&Be.update(F,W,Zt),($t||Ae.receiveShadow!==F.receiveShadow)&&(Ae.receiveShadow=F.receiveShadow,gt.setValue(B,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(nn.envMap.value=be,nn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(nn.envMapIntensity.value=O.environmentIntensity),$t&&(gt.setValue(B,"toneMappingExposure",y.toneMappingExposure),Ae.needsLights&&hs(nn,zi),oe&&X.fog===!0&&fe.refreshFogUniforms(nn,oe),fe.refreshMaterialUniforms(nn,X,k,q,f.state.transmissionRenderTarget[T.id]),Us.upload(B,sr(Ae),nn,C)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Us.upload(B,sr(Ae),nn,C),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&gt.setValue(B,"center",F.center),gt.setValue(B,"modelViewMatrix",F.modelViewMatrix),gt.setValue(B,"normalMatrix",F.normalMatrix),gt.setValue(B,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let H=X.uniformsGroups;for(let te=0,ie=H.length;te<ie;te++){let Ee=H[te];U.update(Ee,Zt),U.bind(Ee,Zt)}}return Zt}function hs(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function ar(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,O,W){Ue.get(T.texture).__webglTexture=O,Ue.get(T.depthTexture).__webglTexture=W;let X=Ue.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let W=Ue.get(T);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,W=0){E=T,R=O,b=W;let X=!0,F=null,oe=!1,ge=!1;if(T){let be=Ue.get(T);if(be.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(B.FRAMEBUFFER,null),X=!1;else if(be.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(be.__hasExternalTextures)C.rebindTextures(T,Ue.get(T.texture).__webglTexture,Ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Se=T.depthTexture;if(be.__boundDepthTexture!==Se){if(Se!==null&&Ue.has(Se)&&(T.width!==Se.image.width||T.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ge=!0);let ze=Ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ze[O])?F=ze[O][W]:F=ze[O],oe=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?F=Ue.get(T).__webglMultisampledFramebuffer:Array.isArray(ze)?F=ze[W]:F=ze,A.copy(T.viewport),P.copy(T.scissor),L=T.scissorTest}else A.copy(j).multiplyScalar(k).floor(),P.copy(ve).multiplyScalar(k).floor(),L=Le;if(De.bindFramebuffer(B.FRAMEBUFFER,F)&&X&&De.drawBuffers(T,F),De.viewport(A),De.scissor(P),De.setScissorTest(L),oe){let be=Ue.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,W)}else if(ge){let be=Ue.get(T.texture),Oe=O||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.__webglTexture,W||0,Oe)}_=-1},this.readRenderTargetPixels=function(T,O,W,X,F,oe,ge){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(Re=Re[ge]),Re){De.bindFramebuffer(B.FRAMEBUFFER,Re);try{let be=T.texture,Oe=be.format,ze=be.type;if(!qe.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&W>=0&&W<=T.height-F&&B.readPixels(O,W,X,F,He.convert(Oe),He.convert(ze),oe)}finally{let be=E!==null?Ue.get(E).__webglFramebuffer:null;De.bindFramebuffer(B.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(T,O,W,X,F,oe,ge){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(Re=Re[ge]),Re){let be=T.texture,Oe=be.format,ze=be.type;if(!qe.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-X&&W>=0&&W<=T.height-F){De.bindFramebuffer(B.FRAMEBUFFER,Re);let Se=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.bufferData(B.PIXEL_PACK_BUFFER,oe.byteLength,B.STREAM_READ),B.readPixels(O,W,X,F,He.convert(Oe),He.convert(ze),0);let we=E!==null?Ue.get(E).__webglFramebuffer:null;De.bindFramebuffer(B.FRAMEBUFFER,we);let rt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Cf(B,rt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Se),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,oe),B.deleteBuffer(Se),B.deleteSync(rt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,W=0){T.isTexture!==!0&&(mr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);let X=Math.pow(2,-W),F=Math.floor(T.image.width*X),oe=Math.floor(T.image.height*X),ge=O!==null?O.x:0,Re=O!==null?O.y:0;C.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,ge,Re,F,oe),De.unbindTexture()},this.copyTextureToTexture=function(T,O,W=null,X=null,F=0){T.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],O=arguments[2],F=arguments[3]||0,W=null);let oe,ge,Re,be,Oe,ze,Se,we,rt,pt=T.isCompressedTexture?T.mipmaps[F]:T.image;W!==null?(oe=W.max.x-W.min.x,ge=W.max.y-W.min.y,Re=W.isBox3?W.max.z-W.min.z:1,be=W.min.x,Oe=W.min.y,ze=W.isBox3?W.min.z:0):(oe=pt.width,ge=pt.height,Re=pt.depth||1,be=0,Oe=0,ze=0),X!==null?(Se=X.x,we=X.y,rt=X.z):(Se=0,we=0,rt=0);let It=He.convert(O.format),nt=He.convert(O.type),Ae;O.isData3DTexture?(C.setTexture3D(O,0),Ae=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),Ae=B.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),Ae=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let ln=B.getParameter(B.UNPACK_ROW_LENGTH),ct=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Zt=B.getParameter(B.UNPACK_SKIP_PIXELS),jn=B.getParameter(B.UNPACK_SKIP_ROWS),$t=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,pt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,be),B.pixelStorei(B.UNPACK_SKIP_ROWS,Oe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ze);let zi=T.isDataArrayTexture||T.isData3DTexture,gt=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let nn=Ue.get(T),N=Ue.get(O),H=Ue.get(nn.__renderTarget),te=Ue.get(N.__renderTarget);De.bindFramebuffer(B.READ_FRAMEBUFFER,H.__webglFramebuffer),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let ie=0;ie<Re;ie++)zi&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(T).__webglTexture,F,ze+ie),T.isDepthTexture?(gt&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(O).__webglTexture,F,rt+ie),B.blitFramebuffer(be,Oe,oe,ge,Se,we,oe,ge,B.DEPTH_BUFFER_BIT,B.NEAREST)):gt?B.copyTexSubImage3D(Ae,F,Se,we,rt+ie,be,Oe,oe,ge):B.copyTexSubImage2D(Ae,F,Se,we,rt+ie,be,Oe,oe,ge);De.bindFramebuffer(B.READ_FRAMEBUFFER,null),De.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else gt?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ae,F,Se,we,rt,oe,ge,Re,It,nt,pt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ae,F,Se,we,rt,oe,ge,Re,It,pt.data):B.texSubImage3D(Ae,F,Se,we,rt,oe,ge,Re,It,nt,pt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,F,Se,we,oe,ge,It,nt,pt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,F,Se,we,pt.width,pt.height,It,pt.data):B.texSubImage2D(B.TEXTURE_2D,F,Se,we,oe,ge,It,nt,pt);B.pixelStorei(B.UNPACK_ROW_LENGTH,ln),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Zt),B.pixelStorei(B.UNPACK_SKIP_ROWS,jn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,$t),F===0&&O.generateMipmaps&&B.generateMipmap(Ae),De.unbindTexture()},this.copyTextureToTexture3D=function(T,O,W=null,X=null,F=0){return T.isTexture!==!0&&(mr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],O=arguments[3],F=arguments[4]||0),mr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,W,X,F)},this.initRenderTarget=function(T){Ue.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),De.unbindTexture()},this.resetState=function(){R=0,b=0,E=null,De.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}},Va=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gs=class extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var fc=class extends hn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=gn,h=gn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ha=class extends Ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cs=new at,xu=new at,_a=[],vu=new ci,b_=new at,ur=new Ve,dr=new hi,ts=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ha(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,b_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ci),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),vu.copy(e.boundingBox).applyMatrix4(Cs),this.boundingBox.union(vu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cs),dr.copy(e.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(dr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(n),e.ray.intersectsSphere(dr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),xu.multiplyMatrices(n,Cs),ur.matrixWorld=xu,ur.raycast(e,_a);for(let a=0,o=_a.length;a<o;a++){let l=_a[a];l.instanceId=r,l.object=this,t.push(l)}_a.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fc(new Float32Array(s*this.count),s,this.count,Wc,Gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Ar=class extends ui{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ga=new I,Wa=new I,yu=new at,fr=new br,xa=new hi,rl=new I,Mu=new I,pc=class extends Yt{constructor(e=new St,t=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ga.fromBufferAttribute(t,s-1),Wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ga.distanceTo(Wa);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;yu.copy(s).invert(),fr.copy(e.ray).applyMatrix4(yu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let v=p,m=x-1;v<m;v+=c){let f=h.getX(v),w=h.getX(v+1),M=va(this,e,fr,l,f,w);M&&t.push(M)}if(this.isLineLoop){let v=h.getX(x-1),m=h.getX(p),f=va(this,e,fr,l,v,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),x=Math.min(d.count,a.start+a.count);for(let v=p,m=x-1;v<m;v+=c){let f=va(this,e,fr,l,v,v+1);f&&t.push(f)}if(this.isLineLoop){let v=va(this,e,fr,l,x-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function va(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(Ga.fromBufferAttribute(a,s),Wa.fromBufferAttribute(a,r),t.distanceSqToSegment(Ga,Wa,rl,Mu)>n)return;rl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(rl);if(!(l<e.near||l>e.far))return{distance:l,point:Mu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Su=new I,bu=new I,Xa=class extends pc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Su.fromBufferAttribute(t,s),bu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Su.distanceTo(bu);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Er=class extends ui{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wu=new at,mc=new br,ya=new hi,Ma=new I,Ws=class extends Yt{constructor(e=new St,t=new Er){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ya.copy(n.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;wu.copy(s).invert(),mc.copy(e.ray).applyMatrix4(wu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=d,v=p;x<v;x++){let m=c.getX(x);Ma.fromBufferAttribute(u,m),Tu(Ma,m,l,s,e,t,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let x=d,v=p;x<v;x++)Ma.fromBufferAttribute(u,x),Tu(Ma,x,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(i,e,t,n,s,r,a){let o=mc.distanceSqToPoint(i);if(o<t){let l=new I;mc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qa=class extends hn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,s=[],r=[],a=[],o=new I,l=new at;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Nt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Nt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cr=class extends Cn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gc=class extends Cr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Sa=new I,al=new jc,ol=new jc,ll=new jc,Rr=class extends Cn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Sa.subVectors(s[0],s[1]).add(s[0]),c=Sa);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),al.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,x,v,m),ol.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,x,v,m),ll.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,x,v,m)}else this.curveType==="catmullrom"&&(al.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ol.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ll.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(al.calc(l),ol.calc(l),ll.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Au(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function w_(i,e){let t=1-i;return t*t*e}function T_(i,e){return 2*(1-i)*i*e}function A_(i,e){return i*i*e}function yr(i,e,t,n){return w_(i,e)+T_(i,t)+A_(i,n)}function E_(i,e){let t=1-i;return t*t*t*e}function C_(i,e){let t=1-i;return 3*t*t*i*e}function R_(i,e){return 3*(1-i)*i*i*e}function P_(i,e){return i*i*i*e}function Mr(i,e,t,n,s){return E_(i,e)+C_(i,t)+R_(i,n)+P_(i,s)}var Ya=class extends Cn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(e,s.x,r.x,a.x,o.x),Mr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_c=class extends Cn{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Mr(e,s.x,r.x,a.x,o.x),Mr(e,s.y,r.y,a.y,o.y),Mr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends Cn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xc=class extends Cn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Cn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yr(e,s.x,r.x,a.x),yr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Cn{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(yr(e,s.x,r.x,a.x),yr(e,s.y,r.y,a.y),yr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends Cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Au(o,l.x,c.x,h.x,u.x),Au(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},vc=Object.freeze({__proto__:null,ArcCurve:gc,CatmullRomCurve3:Rr,CubicBezierCurve:Ya,CubicBezierCurve3:_c,EllipseCurve:Cr,LineCurve:Za,LineCurve3:xc,QuadraticBezierCurve:$a,QuadraticBezierCurve3:ja,SplineCurve:Ja}),yc=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new vc[s.type]().fromJSON(s))}return this}},Mc=class extends yc{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Za(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new $a(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ya(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ja(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Cr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ns=class i extends St{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Nt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new I,d=new ce,p=new I,x=new I,v=new I,m=0,f=0;for(let w=0;w<=e.length-1;w++)switch(w){case 0:m=e[w+1].x-e[w].x,f=e[w+1].y-e[w].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[w+1].x-e[w].x,f=e[w+1].y-e[w].y,p.x=f*1,p.y=-m,p.z=f*0,x.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(x)}for(let w=0;w<=t;w++){let M=n+w*h*s,y=Math.sin(M),D=Math.cos(M);for(let R=0;R<=e.length-1;R++){u.x=e[R].x*y,u.y=e[R].y,u.z=e[R].x*D,a.push(u.x,u.y,u.z),d.x=w/t,d.y=R/(e.length-1),o.push(d.x,d.y);let b=l[3*R+0]*y,E=l[3*R+1],_=l[3*R+0]*D;c.push(b,E,_)}}for(let w=0;w<t;w++)for(let M=0;M<e.length-1;M++){let y=M+w*e.length,D=y,R=y+e.length,b=y+e.length+1,E=y+1;r.push(D,R,E),r.push(b,E,R)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("uv",new Xe(o,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Pr=class i extends ns{constructor(e=1,t=1,n=4,s=8){let r=new Mc;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ka=class i extends St{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(o,3)),this.setAttribute("uv",new Xe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Xn=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],x=0,v=[],m=n/2,f=0;w(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(p,2));function w(){let y=new I,D=new I,R=0,b=(t-e)/n;for(let E=0;E<=r;E++){let _=[],g=E/r,A=g*(t-e)+e;for(let P=0;P<=s;P++){let L=P/s,z=L*l+o,Z=Math.sin(z),G=Math.cos(z);D.x=A*Z,D.y=-g*n+m,D.z=A*G,u.push(D.x,D.y,D.z),y.set(Z,b,G).normalize(),d.push(y.x,y.y,y.z),p.push(L,1-g),_.push(x++)}v.push(_)}for(let E=0;E<s;E++)for(let _=0;_<r;_++){let g=v[_][E],A=v[_+1][E],P=v[_+1][E+1],L=v[_][E+1];(e>0||_!==0)&&(h.push(g,A,L),R+=3),(t>0||_!==r-1)&&(h.push(A,P,L),R+=3)}c.addGroup(f,R,0),f+=R}function M(y){let D=x,R=new ce,b=new I,E=0,_=y===!0?e:t,g=y===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,m*g,0),d.push(0,g,0),p.push(.5,.5),x++;let A=x;for(let P=0;P<=s;P++){let z=P/s*l+o,Z=Math.cos(z),G=Math.sin(z);b.x=_*G,b.y=m*g,b.z=_*Z,u.push(b.x,b.y,b.z),d.push(0,g,0),R.x=Z*.5+.5,R.y=G*.5*g+.5,p.push(R.x,R.y),x++}for(let P=0;P<s;P++){let L=D+P,z=A+P;y===!0?h.push(z,z+1,L):h.push(z+1,z,L),E+=3}c.addGroup(f,E,y===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Qa=class i extends Xn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sc=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(r.slice(),3)),this.setAttribute("uv",new Xe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let M=new I,y=new I,D=new I;for(let R=0;R<t.length;R+=3)p(t[R+0],M),p(t[R+1],y),p(t[R+2],D),l(M,y,D,w)}function l(w,M,y,D){let R=D+1,b=[];for(let E=0;E<=R;E++){b[E]=[];let _=w.clone().lerp(y,E/R),g=M.clone().lerp(y,E/R),A=R-E;for(let P=0;P<=A;P++)P===0&&E===R?b[E][P]=_:b[E][P]=_.clone().lerp(g,P/A)}for(let E=0;E<R;E++)for(let _=0;_<2*(R-E)-1;_++){let g=Math.floor(_/2);_%2===0?(d(b[E][g+1]),d(b[E+1][g]),d(b[E][g])):(d(b[E][g+1]),d(b[E+1][g+1]),d(b[E+1][g]))}}function c(w){let M=new I;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(w),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let w=new I;for(let M=0;M<r.length;M+=3){w.x=r[M+0],w.y=r[M+1],w.z=r[M+2];let y=m(w)/2/Math.PI+.5,D=f(w)/Math.PI+.5;a.push(y,1-D)}x(),u()}function u(){for(let w=0;w<a.length;w+=6){let M=a[w+0],y=a[w+2],D=a[w+4],R=Math.max(M,y,D),b=Math.min(M,y,D);R>.9&&b<.1&&(M<.2&&(a[w+0]+=1),y<.2&&(a[w+2]+=1),D<.2&&(a[w+4]+=1))}}function d(w){r.push(w.x,w.y,w.z)}function p(w,M){let y=w*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function x(){let w=new I,M=new I,y=new I,D=new I,R=new ce,b=new ce,E=new ce;for(let _=0,g=0;_<r.length;_+=9,g+=6){w.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),R.set(a[g+0],a[g+1]),b.set(a[g+2],a[g+3]),E.set(a[g+4],a[g+5]),D.copy(w).add(M).add(y).divideScalar(3);let A=m(D);v(R,g+0,w,A),v(b,g+2,M,A),v(E,g+4,y,A)}}function v(w,M,y,D){D<0&&w.x===1&&(a[M]=w.x-1),y.x===0&&y.z===0&&(a[M]=D/2/Math.PI+.5)}function m(w){return Math.atan2(w.z,-w.x)}function f(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var eo=class i extends Sc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var to=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new I,x=new ce;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,h.push(x.x,x.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let f=0;f<n;f++){let w=f+m,M=w,y=w+n+1,D=w+n+2,R=w+1;o.push(M,y,R),o.push(y,D,R)}}this.setIndex(o),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var un=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,p=[],x=[],v=[],m=[];for(let f=0;f<=n;f++){let w=[],M=f/n,y=0;f===0&&a===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let D=0;D<=t;D++){let R=D/t;u.x=-e*Math.cos(s+R*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+R*r)*Math.sin(a+M*o),x.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(R+y,1-M),w.push(c++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<t;w++){let M=h[f][w+1],y=h[f][w],D=h[f+1][w],R=h[f+1][w+1];(f!==0||a>0)&&p.push(M,y,R),(f!==n-1||l<Math.PI)&&p.push(y,D,R)}this.setIndex(p),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ci=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,u=new I,d=new I;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let v=x/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(x/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let v=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,f=(s+1)*(p-1)+x,w=(s+1)*p+x;a.push(v,m,w),a.push(m,f,w)}this.setIndex(a),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var no=class i extends St{constructor(e=new ja(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ce,h=new I,u=[],d=[],p=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(p,2));function v(){for(let M=0;M<t;M++)m(M);m(r===!1?t:0),w(),f()}function m(M){h=e.getPointAt(M/t,h);let y=a.normals[M],D=a.binormals[M];for(let R=0;R<=s;R++){let b=R/s*Math.PI*2,E=Math.sin(b),_=-Math.cos(b);l.x=_*y.x+E*D.x,l.y=_*y.y+E*D.y,l.z=_*y.z+E*D.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let D=(s+1)*(M-1)+(y-1),R=(s+1)*M+(y-1),b=(s+1)*M+y,E=(s+1)*(M-1)+y;x.push(D,R,E),x.push(R,b,E)}}function w(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new vc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var io=class extends vt{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},vn=class extends ui{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gu,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ir=class extends vn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function ba(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function I_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},bc=class extends Xs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mh,endingEnd:Mh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sh:r=e,o=2*t-n;break;case bh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sh:a=e,l=2*n-t;break;case bh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),v=x*x,m=v*x,f=-d*m+2*d*v-d*x,w=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,M=(-1-p)*m+(1.5+p)*v+.5*x,y=p*m-p*v;for(let D=0;D!==o;++D)r[D]=f*a[h+D]+w*a[c+D]+M*a[l+D]+y*a[u+D];return r}},wc=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Tc=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ba(t,this.TimeBufferType),this.values=ba(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ba(e.times,Array),values:ba(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ra:t=this.InterpolantFactoryMethodDiscrete;break;case jl:t=this.InterpolantFactoryMethodLinear;break;case Lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&I_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Lo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let x=0;x!==n;++x){let v=t[u+x];if(v!==t[d+x]||v!==t[p+x]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=jl;var is=class extends Dn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Ra;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends Dn{};Ac.prototype.ValueTypeName="color";var Ec=class extends Dn{};Ec.prototype.ValueTypeName="number";var Cc=class extends Xs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},so=class extends Dn{InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Dn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ra;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends Dn{};Rc.prototype.ValueTypeName="vector";var Pc=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},L_=new Pc,Ic=class{constructor(e){this.manager=e!==void 0?e:L_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ic.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=class extends Yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ro=class extends Lr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},cl=new at,Eu=new I,Cu=new I,ao=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wr,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Eu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eu),Cu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cu),t.updateMatrixWorld(),cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(cl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lc=class extends ao{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=ks*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},qs=class extends Lr{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Lc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Ru=new at,pr=new I,hl=new I,Dc=class extends ao{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ce(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),pr.setFromMatrixPosition(e.matrixWorld),n.position.copy(pr),hl.copy(n.position),hl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(hl),n.updateMatrixWorld(),s.makeTranslation(-pr.x,-pr.y,-pr.z),Ru.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ru)}},rs=class extends Lr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Dc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}};var oo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Pu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Pu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Pu(){return performance.now()}var Jc="\\[\\]\\.:\\/",D_=new RegExp("["+Jc+"]","g"),Kc="[^"+Jc+"]",U_="[^"+Jc.replace("\\.","")+"]",N_=/((?:WC+[\/:])*)/.source.replace("WC",Kc),F_=/(WCOD+)?/.source.replace("WCOD",U_),O_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kc),B_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kc),z_=new RegExp("^"+N_+F_+O_+B_+"$"),k_=["material","materials","bones","map"],Uc=class{constructor(e,t,n){let s=n||wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(D_,"")}static parseTrackName(e){let t=z_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);k_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wt.Composite=Uc;wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};wt.prototype.GetterByBindingType=[wt.prototype._getValue_direct,wt.prototype._getValue_array,wt.prototype._getValue_arrayElement,wt.prototype._getValue_toArray];wt.prototype.SetterByBindingTypeAndVersioning=[[wt.prototype._setValue_direct,wt.prototype._setValue_direct_setNeedsUpdate,wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_array,wt.prototype._setValue_array_setNeedsUpdate,wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_arrayElement,wt.prototype._setValue_arrayElement_setNeedsUpdate,wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wt.prototype._setValue_fromArray,wt.prototype._setValue_fromArray_setNeedsUpdate,wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ux=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var uo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Mn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},H_=new Tr(-1,1,1,-1,0,1),Qc=class extends St{constructor(){super(),this.setAttribute("position",new Xe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Xe([0,2,0,0,2,0],2))}},G_=new Qc,Pi=class{constructor(e){this._mesh=new Ve(G_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,H_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var as=class extends Mn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ri.clone(e.uniforms),this.material=new vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Pi(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ur=class extends Mn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},fo=class extends Mn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var po=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ce);this._width=n.width,this._height=n.height,t=new qt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:yn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new as(uo),this.copyPass.material.blending=Wn,this.clock=new oo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ur!==void 0&&(a instanceof Ur?n=!0:a instanceof fo&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var mo=class extends Mn{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Pe}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var ed={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Pe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var js=class i extends Mn{constructor(e,t,n,s){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ce(e.x,e.y):new ce(256,256),this.clearColor=new Pe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qt(r,a,{type:yn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new qt(r,a,{type:yn});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new qt(r,a,{type:yn});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=ed;this.highPassUniforms=Ri.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ce(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=uo;this.copyUniforms=Ri.clone(h.uniforms),this.blendMaterial=new vt({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Tn,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Pe,this.oldClearAlpha=1,this.basic=new _n,this.fsQuad=new Pi(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new vt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ce(.5,.5)},direction:{value:new ce(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new vt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};js.BlurDirectionX=new ce(1,0);js.BlurDirectionY=new ce(0,1);var td={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var go=class extends Mn{constructor(){super();let e=td;this.uniforms=Ri.clone(e.uniforms),this.material=new io({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Pi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Oc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Dr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===zc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===kc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var _o=class extends Gs{constructor(){super();let e=new xn;e.deleteAttribute("uv");let t=new vn({side:zt}),n=new vn,s=new rs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ve(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ve(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new Ve(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new Ve(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ve(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Ve(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ve(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Ve(e,Js(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new Ve(e,Js(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let x=new Ve(e,Js(17));x.position.set(14.904,12.198,-1.832),x.scale.set(.15,4.265,6.331),this.add(x);let v=new Ve(e,Js(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new Ve(e,Js(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new Ve(e,Js(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Js(i){let e=new _n;return e.color.setScalar(i),e}var Un=Math.random,je=(i,e,t)=>new I(i,e,t),Nr=14217784,nd=7,kt=()=>(nd=nd*16807%2147483647)/2147483647;function id(i,e){let t=new ka({canvas:i,antialias:!1,powerPreference:"high-performance"});t.toneMapping=Dr,t.toneMappingExposure=.95,t.shadowMap.enabled=!0,t.shadowMap.type=Nc;let n=new Gs,s=new Wt(38,1,.1,200);n.fog=new Va(662579,.026);let r=new Hs(t);n.environment=r.fromScene(new _o,.04).texture,n.environmentIntensity=.1;let a=Math.min(devicePixelRatio||1,1.8),o=new po(t,new qt(4,4,{type:yn,samples:2}));o.addPass(new mo(n,s)),o.addPass(new as({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D tDiffuse;void main(){gl_FragColor=vec4(min(max(texture2D(tDiffuse,u).rgb,vec3(0.)),vec3(40.)),1.);}"}));let l=new js(new ce(256,256),.32,.55,1);o.addPass(l);let c=new as({uniforms:{tDiffuse:{value:null},t:{value:0},hit:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform float t,hit;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
 void main(){vec2 c=u-.5;float r=dot(c,c);vec2 o=c*(r*.012+hit*.03);vec3 k=vec3(texture2D(tDiffuse,u-o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u+o).b);
 k*=1.-r*.9;k+=(h(u*917.+fract(t))-.5)*.004*(.3+dot(k,vec3(.33)));k+=hit*.25;gl_FragColor=vec4(k,1.);}`});o.addPass(c),o.addPass(new go);let h=new Ve(new un(90,32,20),new vt({side:zt,depthWrite:!1,fog:!1,uniforms:{t:{value:0},fl:{value:new Pe(0)}},vertexShader:"varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform float t;uniform vec3 fl;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1+3.)*.3+n(p*4.3)*.15;}
void main(){float y=max(d.y,0.);vec3 c=mix(vec3(.022,.07,.13),vec3(.004,.010,.030),smoothstep(0.,.6,y));
vec2 q=vec2(atan(d.x,-d.z)*2.2,y);float a=0.;for(int i=0;i<3;i++){float f=float(i);float b=.13+f*.09+.09*fb(vec2(q.x*1.1+f*4.+t*.03,t*.04));float ray=.45+.55*n(vec2(q.x*15.+fb(q*3.)*4.+t*.2,f*9.));a+=ray*smoothstep(b-.015,b+.02,y)*exp(-(y-b)*9.)*(.55-.12*f);}
c+=mix(vec3(.02,.55,.36),vec3(.14,.16,.62),smoothstep(.2,.65,y))*a*.8;
vec2 s=vec2(atan(d.x,-d.z)*60.,d.y*80.);float st=step(.988,h(floor(s)))*(1.-smoothstep(0.,.42,length(fract(s)-.5)));c+=st*(.5+.5*sin(t*2.+h(floor(s))*60.))*smoothstep(.05,.3,y)*.9;
gl_FragColor=vec4(c+fl*(.25+.5*(1.-y)),1.);}`}));n.add(h),n.add(new ro(6262736,727600,.28));let u=new qs(16773340,92,30,.5,.6,1.7);u.position.set(3.6,7,6.5),u.target.position.set(0,.9,0),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),u.shadow.bias=-6e-4,u.shadow.radius=5,n.add(u,u.target);let d=new qs(5234943,230,30,.6,.7,1.7);d.position.set(-5,5,-5),d.target.position.set(0,1.1,0);let p=new qs(16756848,130,30,.6,.7,1.7);p.position.set(5,4,-5),p.target.position.set(0,1.1,0),n.add(d,d.target,p,p.target);let x=new rs(16777215,0,60,1.4);x.position.set(0,9,-8),n.add(x);let v=(N,H,te)=>{let ie=document.createElement("canvas");ie.width=N,ie.height=H,te(ie.getContext("2d"),N,H);let Ee=new qa(ie);return Ee.colorSpace=cn,Ee.anisotropy=4,Ee},m=v(1024,1024,(N,H)=>{N.fillStyle="#12508c",N.fillRect(0,0,H,H),N.strokeStyle="#f6fbff",N.lineWidth=9,N.strokeRect(182,120,660,900),N.beginPath(),N.moveTo(262,120),N.lineTo(262,1020),N.moveTo(762,120),N.lineTo(762,1020),N.moveTo(262,570),N.lineTo(762,570),N.moveTo(512,120),N.lineTo(512,570),N.stroke();for(let te=0;te<900;te++){let ie=kt()*H,Ee=kt()*H,xe=Math.min(1,Math.hypot(ie-512,Ee-560)/560),Te=(8+kt()*60)*(.35+xe),ke=N.createRadialGradient(ie,Ee,0,ie,Ee,Te);ke.addColorStop(0,`rgba(235,244,255,${.12+xe*.5})`),ke.addColorStop(1,"rgba(235,244,255,0)"),N.fillStyle=ke,N.fillRect(ie-Te,Ee-Te,2*Te,2*Te)}}),f=new Ve(new Ei(15,15),new vn({map:m,roughness:.38,metalness:.05,envMapIntensity:1.4}));f.rotation.x=-Math.PI/2,f.position.z=1.7,f.receiveShadow=!0,n.add(f);let w=new Ei(70,70,90,90);{let N=w.attributes.position;for(let H=0;H<N.count;H++){let te=N.getX(H),ie=N.getY(H),Ee=Math.max(0,Math.max(Math.abs(te)-6.2,Math.abs(ie+1.7)-6.4));N.setZ(H,-.03+Math.min(.75,Ee*.13)*(1+.4*Math.sin(te*.8+ie*.5))+(Ee>0?Math.sin(te*2.1)*Math.cos(ie*1.7)*.07:-.05))}w.computeVertexNormals()}let M=new vn({color:12176880,roughness:.9}),y=new Ve(w,M);y.rotation.x=-Math.PI/2,y.receiveShadow=!0,n.add(y);let D=-2.6,R=v(1024,96,(N,H,te)=>{N.clearRect(0,0,H,te),N.strokeStyle="#e8f1ff",N.lineWidth=1.6;for(let ie=0;ie<H;ie+=12)N.beginPath(),N.moveTo(ie,0),N.lineTo(ie,te),N.stroke();for(let ie=0;ie<te;ie+=12)N.beginPath(),N.moveTo(0,ie),N.lineTo(H,ie),N.stroke()}),b=new Ve(new Ei(11,1),new vn({map:R,transparent:!0,opacity:.6,side:Xt,depthWrite:!1}));b.position.set(0,.5,D),n.add(b);let E=new Ve(new Pr(.05,11,4,8),M);E.rotation.z=Math.PI/2,E.position.set(0,1.02,D),n.add(E);let _=[16761963,16731486,5234943,14217784],g=new ts(new un(.032,10,8),new _n,64);{let N=new at;for(let H=0;H<64;H++){let te=-5.4+H*10.8/63;N.setPosition(te,.93-.13*Math.abs(Math.sin(te*2.2)),D+.07),g.setMatrixAt(H,N),g.setColorAt(H,new Pe(_[H%4]))}}n.add(g);{let N=new Qa(1,1,9,1),H=new vn({color:932403,roughness:1}),te=new ts(N,H,104),ie=new ts(N,M,104),Ee=[],xe=new at,Te=new An,ke=0;for(let jt=0;jt<26;jt++){let fn=-1.25+2.5*jt/25,ki=13+kt()*9,us=Math.sin(fn)*ki*1.25,mi=-Math.cos(fn)*ki+1,gi=1.7+kt()*1.9;for(let Jn=0;Jn<4;Jn++){let Kn=gi*(.42-.085*Jn),ds=gi*.5,fs=.5+gi*(.2+.27*Jn);xe.compose(je(us,fs,mi),Te,je(Kn,ds,Kn)),te.setMatrixAt(ke,xe),xe.compose(je(us,fs+ds*.13,mi),Te,je(Kn*.78,ds*.78,Kn*.78)),ie.setMatrixAt(ke++,xe);for(let kn=0;kn<5;kn++){let Tt=kt()*6.28;Ee.push(us+Math.cos(Tt)*Kn*.95,fs-ds*.42,mi+Math.sin(Tt)*Kn*.95)}}}n.add(te,ie);let xt=new St;xt.setAttribute("position",new Xe(Ee,3));let Ct=[];for(let jt=0;jt<Ee.length/3;jt++){let fn=new Pe(_[jt%4]);Ct.push(fn.r,fn.g,fn.b)}xt.setAttribute("color",new Xe(Ct,3)),n.add(new Ws(xt,new Er({size:.13,vertexColors:!0,transparent:!0,blending:Tn,depthWrite:!1})))}let A=[];for(let N of[-1,1]){let H=new Dt;H.position.set(N*6.6,0,-7);let te=new Ve(new Xn(.07,.11,7.4,8),new vn({color:3359836,metalness:.7,roughness:.4}));te.position.y=3.7,H.add(te);let ie=new Dt;ie.position.y=7.3;for(let Ct=0;Ct<8;Ct++){let jt=new Ve(new Ka(.17,20),new _n({color:new Pe(2.6,2.9,3.3)}));jt.position.set((Ct%4-1.5)*.42,Ct>3?.21:-.21,.06),ie.add(jt)}let Ee=new Ve(new xn(1.8,.95,.1),te.material);ie.add(Ee),ie.lookAt(new I(-N*6.6,-6.5,10)),H.add(ie);let xe=11,Te=new Xn(.5,3.1,xe,40,1,!0);Te.translate(0,-xe/2,0);let ke=new vt({transparent:!0,depthWrite:!1,blending:Tn,side:Xt,uniforms:{t:{value:0}},vertexShader:"varying vec3 n,p;varying float y;void main(){y=-position.y/11.;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec3 n,p;varying float y;uniform float t;void main(){float e=pow(abs(dot(n,p)),2.2);float a=e*pow(max(1.-y,0.),1.7)*.17;gl_FragColor=vec4(vec3(.62,.82,1.)*a,1.);}"}),xt=new Ve(Te,ke);xt.position.y=7.3,xt.quaternion.setFromUnitVectors(je(0,-1,0),je(-N*5.6,-7.3,7).normalize()),H.add(xt),A.push(xt),n.add(H)}let P=new Dt;n.add(P);let L=(N,H)=>new Ir({color:N,roughness:.75,...H}),z=L(11538468,{roughness:.62,sheen:1,sheenColor:new Pe(16734826),sheenRoughness:.45}),Z=L(15773324,{roughness:.55}),G=L(657936,{roughness:.12,clearcoat:1}),q=L(2757906,{roughness:.35,clearcoat:.5}),k=L(16764764,{metalness:1,roughness:.22}),ae=L(1195386,{roughness:.8,sheen:1,sheenColor:new Pe(7320319)}),se=(N,H,te,ie,Ee,xe=P,Te)=>{let ke=new Ve(N,H);return ke.position.set(te,ie,Ee),Te&&ke.scale.set(...Te),ke.castShadow=!0,ke.receiveShadow=!0,xe.add(ke),ke},j=(N,H)=>{let te=new ts(new eo(1,2),L(15857148,{roughness:1,emissive:new Pe(2372687),emissiveIntensity:.5}),N.length),ie=new at,Ee=new En,xe=new An;return N.forEach((Te,ke)=>{xe.setFromEuler(Ee.set(Te[4]||kt()*6,Te[5]||0,Te[6]||kt()*6)),ie.compose(je(Te[0],Te[1],Te[2]),xe,Array.isArray(Te[3])?je(...Te[3]):je(Te[3],Te[3],Te[3])),te.setMatrixAt(ke,ie)}),te.castShadow=!0,te.receiveShadow=!0,H.add(te),te},ve=(N,H,te,ie,Ee,xe=0,Te=1)=>{let ke=[];for(let xt=0;xt<Ee;xt++)for(let Ct=0;Ct<ie;Ct++){let jt=(Ct+xt*.5)/ie*6.283+kt()*.08,fn=te*(.8+kt()*.45);ke.push([Math.cos(jt)*N,H+(xt-(Ee-1)/2)*te*1.05+(kt()-.5)*te*.4,Math.sin(jt)*N*Te+xe,fn])}return ke};se(new ns([[0,.06],[.7,.06],[.69,.2],[.62,.55],[.55,.85],[.49,1.1],[.38,1.33],[.2,1.45],[0,1.47]].map(N=>new ce(...N)),56),z,0,0,0,P,[1,1,.88]);let Le=[...ve(.69,.15,.085,34,2,0,.88)];for(let N=.24;N<1.2;N+=.062)for(let H of[-.05,.05]){let te=N<.55?.69-(N-.2)*.2:.62-(N-.55)*.24;Le.push([H+(kt()-.5)*.02,N,te*.88+.012,.062+kt()*.018])}se(new Xn(.585,.615,.12,56,1,!0),q,0,.72,0,P,[1,1,.9]);let $=se(new Ci(.085,.022,10,4),k,0,.72,.575);$.rotation.z=Math.PI/4;for(let N of[-1,1])se(new un(.17,24,16),q,N*.24,.07,.42,P,[1,.62,1.5]);let ne=new Dt;ne.position.set(0,1.62,.05),P.add(ne),se(new un(.31,40,30),Z,0,0,0,ne,[1,1.02,.95]);let Ce=se(new un(.068,24,18),L(15753546,{roughness:.4}),0,-.015,.315,ne,[1.12,1,1]);for(let N of[-1,1])se(new un(.036,20,16),G,N*.108,.062,.272,ne),se(new un(.0095,8,8),new _n({color:16777215}),N*.108+.013,.077,.305,ne),se(new un(.075,20,14),L(15892328,{roughness:.6}),N*.185,-.035,.225,ne,[1,.75,.5]);let de=[];for(let N=0;N<11;N++){let H=N/10,te=-.1-H*.66,ie=.315*Math.sqrt(1-Math.pow(H,1.9))+.02,Ee=Math.max(3,Math.round(15*(1-H*.62)));for(let xe=0;xe<Ee;xe++){let Te=(xe/(Ee-1)-.5)*(2.75-H*.9),ke=Math.sin(Te)*ie,xt=Math.cos(Te)*(.27-.03*H)+.055+(1-H)*0;N<1&&Math.abs(ke)<.11||de.push([ke,te+(kt()-.5)*.03+Math.abs(Te)*.045*(1-H),xt*(N<2?.95:1),[.046+kt()*.012,.1+kt()*.035,.046],.001-.2*H,.001,ke*.9])}}for(let N of[-1,1]){for(let H=0;H<9;H++){let te=H/8;de.push([N*(.025+te*.19),-.085-.075*te*te+.012*Math.sin(te*3),.315-.075*te,[.062*(1-te*.55),.036*(1.1-te*.4),.04],.001,N*te*.5,-N*(.25+te*.5)])}for(let H=0;H<5;H++){let te=H/4;de.push([N*(.062+te*.098),.142+.024*Math.sin(te*3.1),.282-.035*te,[.034,.017,.022],.001,.001,N*(.3-te*.8)])}for(let H=0;H<6;H++)de.push([N*(.292+kt()*.015),.12-H*.05,.075+kt()*.05,.052])}j(de,ne),se(new Ci(.042,.014,8,16,Math.PI),L(9180192),0,-.155,.305,ne).rotation.z=Math.PI,se(new ns([[.325,0],[.33,.1],[.29,.24],[.2,.38],[.09,.48],[0,.5]].map(N=>new ce(...N)),40),z,0,.21,-.01,ne),j(ve(.325,.235,.05,32,2,-.01,.96),ne);let Fe=()=>new vn({color:Nr,roughness:.9,emissive:Nr,emissiveIntensity:.35}),Ge=new un(1,28,20),Je=new no(new Rr(Array.from({length:40},(N,H)=>{let te=H/40*6.283;return je(Math.cos(te)+.35*Math.cos(3*te),.95*Math.sin(2*te),Math.sin(te)-.35*Math.sin(3*te)).normalize()}),!0),80,.035,5,!0),dt=(N,H,te,ie,Ee)=>{let xe=new Dt;return xe.add(new Ve(Ge,Fe()),new Ve(Je,M)),xe.children[0].castShadow=!0,xe.scale.setScalar(N),xe.position.set(te,ie,Ee),H.add(xe),xe};dt(.085,ne,0,.76,-.01);let Ke=(N,H,te,ie)=>{let Ee=je().subVectors(te,H),xe=se(new Pr(ie,Ee.length(),8,18),z,0,0,0,N);return xe.position.copy(H).addScaledVector(Ee,.5),xe.quaternion.setFromUnitVectors(je(0,1,0),Ee.normalize()),xe},bt=(N,H,te,ie,Ee)=>{let xe=new Dt;xe.position.copy(H),xe.quaternion.setFromUnitVectors(je(0,1,0),Ee.clone().normalize()),N.add(xe),j(ve(te,0,ie,13,2),xe)};function B(){let N=new Dt,H=new Ir({color:Nr,roughness:.25,clearcoat:1,emissive:Nr,emissiveIntensity:.55}),te=se(new Ci(.2,.018,12,56),H,0,.62,0,N,[.82,1.08,1]);se(new Xn(.021,.024,.3,14),q,0,.05,0,N);for(let xe of[-1,1]){let Te=se(new Xn(.012,.014,.26,8),H,xe*.045,.31,0,N);Te.rotation.z=-xe*.36}let ie=[];for(let xe=-6;xe<=6;xe++){let Te=xe*.0235,ke=Math.sqrt(Math.max(0,1-(Te/.164)**2))*.216;ie.push(Te,.62-ke,0,Te,.62+ke,0)}for(let xe=-7;xe<=7;xe++){let Te=xe*.0275,ke=Math.sqrt(Math.max(0,1-(Te/.216)**2))*.164;ie.push(-ke,.62+Te,0,ke,.62+Te,0)}let Ee=new Xa(new St().setAttribute("position",new Xe(ie,3)),new Ar({color:15988991,transparent:!0,opacity:.75}));return N.add(Ee),N}let At=new Dt;At.position.set(.4,1.2,.02),P.add(At),Ke(At,je(0,0,0),je(.27,-.06,.12),.135),Ke(At,je(.27,-.06,.12),je(.38,.24,.22),.115),bt(At,je(.395,.29,.23),.105,.048,je(.1,.3,.08)),se(new un(.1,24,18),ae,.41,.4,.245,At,[1,1.1,1]);let Qe=B();Qe.position.set(.41,.42,.25),Qe.rotation.set(.1,-.35,-.16),At.add(Qe);let qe=new Dt;qe.position.set(-.4,1.2,.02),P.add(qe),Ke(qe,je(0,0,0),je(-.24,-.3,.08),.135),Ke(qe,je(-.24,-.3,.08),je(-.17,-.45,.3),.115),bt(qe,je(-.155,-.47,.35),.105,.048,je(.05,-.1,.3)),se(new un(.1,24,18),ae,-.145,-.485,.44,qe);let De=dt(.075,qe,-.14,-.35,.47);j(Le,P);let ot=new Dt;ot.position.set(-1.02,0,-.25),n.add(ot),se(new ns([[0,0],[.3,.02],[.4,.2],[.38,.45],[.25,.66],[.2,.7],[.27,.82]].map(N=>new ce(...N)),32),L(1785720,{sheen:1,sheenColor:new Pe(7252223),side:Xt}),0,0,0,ot);let Ue=se(new Ci(.215,.025,8,30),k,0,.69,0,ot);Ue.rotation.x=Math.PI/2,[[0,.84,0],[.12,.8,.1],[-.13,.8,.06],[.02,.8,.15],[.05,.8,-.13],[-.02,.93,.05]].forEach(N=>dt(.085,ot,...N)),dt(.085,n,-.62,.085,.55),dt(.085,n,.95,.085,.7);let C=e?900:3600,S=new St,V=new Float32Array(C*4);for(let N=0;N<C*4;N++)V[N]=Un();S.setAttribute("position",new Ut(new Float32Array(C*3),3)),S.setAttribute("a",new Ut(V,4));let K=new Ws(S,new vt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},w:{value:new ce},px:{value:1},fl:{value:new Pe(0)}},vertexShader:"attribute vec4 a;uniform float t,px;uniform vec2 w;varying float o;void main(){vec3 p=vec3((a.x-.5)*16.,0.,(a.z-.5)*18.+1.);float s=.35+a.w*.6;p.y=mod(a.y*9.-t*s,9.)-.05;p.x+=sin(t*.6+a.w*40.)*.35+w.x*(1.+a.w)+sin(p.y*.8+a.x*20.)*.2;p.z+=cos(t*.5+a.x*30.)*.3+w.y;p.x=mod(p.x+8.,16.)-8.;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;float d=-q.z;gl_PointSize=min(px*(.018+.03*a.w*a.w)/d,px*.03);o=smoothstep(.4,1.6,d)*(1.-smoothstep(6.,17.,d))*(.45+.55*a.w)*(d<2.2?.45:1.);}",fragmentShader:"varying float o;uniform vec3 fl;void main(){float r=length(gl_PointCoord-.5);float k=(1.-smoothstep(.12,.5,r));gl_FragColor=vec4(vec3(.86,.93,1.)+fl,k*o);}"}));K.frustumCulled=!1,n.add(K);let ee=10,J=150,Ie=6,fe=new St,Me=[],tt=[];for(let N=0;N<ee;N++)for(let H=0;H<J;H++){let te=1-2*(H+.5)/J,ie=H*2.39996,Ee=Math.sqrt(1-te*te),xe=.82+Un()*.3;for(let Te=0;Te<Ie;Te++)Me.push(Math.cos(ie)*Ee*xe,te*xe,Math.sin(ie)*Ee*xe),tt.push(N,Te/Ie,Un())}fe.setAttribute("position",new Xe(Me,3)),fe.setAttribute("i",new Xe(tt,3));let re={o:Array.from({length:ee},()=>je(0,-50,0)),c:Array.from({length:ee},()=>new Pe(0)),s:new Float32Array(ee).fill(-99)},_e=new Ws(fe,new vt({transparent:!0,depthWrite:!1,blending:Tn,uniforms:{t:{value:0},px:{value:1},o:{value:re.o},c:{value:re.c},s:{value:re.s}},vertexShader:`attribute vec3 i;uniform float t,px;uniform vec3 o[${ee}];uniform vec3 c[${ee}];uniform float s[${ee}];varying vec4 k;void main(){int b=int(i.x+.5);float g=t-s[b]-i.y*.26;vec3 p=o[b];float L=2.5;if(g<0.||g>L){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;k=vec4(0.);return;}
float e=(1.-exp(-2.1*g))/2.1;p+=position*5.2*e;p.y-=.62*g*g;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;float f=1.-g/L;gl_PointSize=px*(.12*(1.-i.y*.7))*(.5+f)/-q.z;float tw=g>1.2?step(.35,fract(sin(i.z*90.+floor(t*18.))*43.)):1.;k=vec4(mix(c[b],vec3(1.,.95,.8),exp(-g*5.)*.8)*(1.-i.y)*2.4,f*tw);}`,fragmentShader:"varying vec4 k;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(k.rgb*(1.-smoothstep(0.,.5,r))*k.a,1.);}"}));_e.frustumCulled=!1,n.add(_e);let Ne=[[1,.75,.25],[1,.18,.3],[.2,.9,1],[.8,1,.2],[.75,.35,1],[1,1,1]],Be=0,ye=e?1e9:2.2,Ye=0,He=new Pe;function lt(N=(Un()-.5)*13,H=4.6+Un()*2.4,te=-11-Un()*4){let ie=Be++%ee,Ee=Ne[Math.floor(Un()*Ne.length)];re.o[ie].set(N,H,te),re.c[ie].setRGB(...Ee),re.s[ie]=we,Ye=1,He.setRGB(...Ee),x.color.copy(He),x.position.set(N,H,te),nn.onBurst?.()}let U=0,he=new Dt;he.visible=!1,he.scale.setScalar(.78),he.position.set(0,.15,.2),n.add(he);let Y=B();Y.scale.setScalar(1.35),he.add(Y);let Q=400,ue=new St,me=new Float32Array(Q*6),We=new Float32Array(Q*4),Mt=[];for(let N=0;N<Q-1;N++){let H=N*2;Mt.push(H,H+1,H+2,H+1,H+3,H+2)}ue.setAttribute("position",new Ut(me,3)),ue.setAttribute("a",new Ut(We,2)),ue.setIndex(Mt);let Et=new Ve(ue,new vt({transparent:!0,depthWrite:!1,side:Xt,blending:Tn,uniforms:{h:{value:0}},vertexShader:"attribute vec2 a;varying vec2 b;void main(){b=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 b;uniform float h;void main(){float g=clamp(1.-(h-b.x)*.55,0.,1.);float e=pow(max(b.y,0.),2.5);vec3 c=mix(vec3(.05,.45,1.),vec3(.85,1.,.2),e);float line=.75+.25*sin(b.x*70.);gl_FragColor=vec4(c*(e*1.7+.09)*g*line,1.);}"}));Et.frustumCulled=!1,he.add(Et);let et=new St,on=new Float32Array(Q*6),bn=new Float32Array(Q*4);et.setAttribute("position",new Ut(on,3)),et.setAttribute("a",new Ut(bn,2)),et.setIndex(Mt);let Bi=new Ve(et,new vt({transparent:!0,depthWrite:!1,side:Xt,blending:Tn,uniforms:{h:{value:0}},vertexShader:"attribute vec2 a;varying vec2 b;void main(){b=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 b;void main(){float e=pow(max(b.y,0.),6.);float d=step(.35,fract(b.x*16.));gl_FragColor=vec4(vec3(1.,.28,.5)*(e*1.6*d+.05),1.);}"}));Bi.frustumCulled=!1,Bi.visible=!1,he.add(Bi);let ls=dt(.075,he,0,0,0),$n=[0,1,2].map(()=>{let N=new Ve(new to(.92,1,64),new _n({color:13628778,transparent:!0,opacity:0,side:Xt,blending:Tn,depthWrite:!1}));return he.add(N),N}),Gt=null,nr=N=>{let H=je(0,1.15,0),te=je(...N[0].p),ie=[],Ee=0;for(let xe of N){let Te=je(...xe.p);te.lerp(Te,Math.min(1,xe.dt*9));let ke=H.clone().addScaledVector(te,.55);ke.x*=1.05,Ee+=xe.dt,ie.push({t:Ee,g:ke,d:Te,tip:ke.clone().addScaledVector(Te,1.12),n:je(...xe.n)})}return ie},ir=(N,H,te)=>te.forEach((ie,Ee)=>{let xe=ie.g.clone().addScaledVector(ie.d,.42);N.set([xe.x,xe.y,xe.z,ie.tip.x,ie.tip.y,ie.tip.z],Ee*6),H.set([ie.t,0,ie.t,1],Ee*4)});function cs(N,H,te,ie){let Ee=nr(N);if(Bi.visible=!!ie,ie){let Ct=nr(ie.path).slice(0,Q);ir(on,bn,Ct),et.attributes.position.needsUpdate=et.attributes.a.needsUpdate=!0,et.setDrawRange(0,(Ct.length-1)*6)}let xe=Ee[H].t,Te=Math.max(0,Ee.findIndex(Ct=>Ct.t>xe-1.1)),ke=Ee.findIndex(Ct=>Ct.t>xe+.5),xt=Ee.slice(Te,ke<0?void 0:ke).slice(0,Q);Gt={cut:xt,kt:xe,t0:we,a:xt[0].t,b:xt[xt.length-1].t,hit:!1,done:te},ue.setDrawRange(0,0),Et.material.uniforms.h.value=0,ir(me,We,xt),ue.attributes.position.needsUpdate=ue.attributes.a.needsUpdate=!0,he.visible=!0,P.visible=ot.visible=!1}function $r(){if(!Gt)return;let{cut:N,kt:H,a:te,b:ie}=Gt,Ee=we-Gt.t0-.35,xe,Te=Tt=>Tt<=0?0:Tt,ke=te,xt=Te(Ee),Ct=.85,jt=.16,fn=.14,ki=Math.max(0,H-fn-te)/Ct,us=2*fn/jt;xt<ki?ke=te+xt*Ct:xt<ki+us?ke=H-fn+(xt-ki)*jt:ke=H+fn+(xt-ki-us)*.8,ke=Math.min(ke,ie);let mi=N.findIndex(Tt=>Tt.t>=ke);mi<0&&(mi=N.length-1);let gi=N[mi];ue.setDrawRange(0,Math.max(0,mi-1)*6),Et.material.uniforms.h.value=ke,Y.position.copy(gi.g);let Jn=gi.d,Kn=gi.n.clone().addScaledVector(Jn,-gi.n.dot(Jn)).normalize(),ds=je().crossVectors(Jn,Kn);Y.quaternion.setFromRotationMatrix(new at().makeBasis(ds,Jn,Kn));let fs=N.reduce((Tt,Vi)=>Math.abs(Vi.t-H)<Math.abs(Tt.t-H)?Vi:Tt),kn=fs.g.clone().addScaledVector(fs.d,.84);if(ke<H){let Tt=(H-ke)*7;ls.position.set(kn.x+Tt*.05,kn.y+Math.min(Tt*.12,.9),kn.z-Math.min(Tt,9))}else{Gt.hit||(Gt.hit=!0,Gt.ht=we,rt=1,nn.onHit?.());let Tt=we-Gt.ht;ls.position.set(kn.x*(1-Tt*.4),kn.y+Tt*1.1-Tt*Tt*.9,kn.z-Tt*9),$n.forEach((Vi,Rd)=>{let Po=Math.max(0,Tt-Rd*.09);Vi.position.copy(kn),Vi.lookAt(s.position),Vi.scale.setScalar(.05+Po*2.6),Vi.material.opacity=Po>0?Math.max(0,.9-Po*1.3):0})}if(ls.rotation.x-=.3,Gt.hit&&we-Gt.ht>1.7){let Tt=Gt.done;Gt=null,Tt?.()}}let Pt=new Dt;Pt.visible=!1,n.add(Pt);let sr=L(1396904,{roughness:.28,clearcoat:1,metalness:.25});se(new xn(.8,.62,.8),sr,0,.31,0,Pt);for(let N of[0,1]){let H=se(new xn(.13,.63,.815),k,0,.312,0,Pt);H.rotation.y=N*Math.PI/2}let zn=new Dt;zn.position.y=.62,Pt.add(zn),se(new xn(.9,.15,.9),sr,0,.075,0,zn);for(let N of[0,1]){let H=se(new xn(.14,.16,.915),k,0,.077,0,zn);H.rotation.y=N*Math.PI/2}for(let N of[-1,1]){let H=se(new Ci(.13,.034,10,28),k,N*.13,.25,0,zn,[1.15,.8,1]);H.rotation.z=N*.5}let rr=new rs(Nr,0,5,1.5);rr.position.y=.8,Pt.add(rr);let hs=dt(.17,Pt,0,.4,0);hs.children[0].material.emissiveIntensity=.5;let ar=new Ve(new Xn(1.1,.32,3.4,40,1,!0),new vt({transparent:!0,depthWrite:!1,side:Xt,blending:Tn,uniforms:{k:{value:0}},vertexShader:"varying float y;varying vec3 n,p;void main(){y=uv.y;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);p=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:"varying float y;varying vec3 n,p;uniform float k;void main(){gl_FragColor=vec4(vec3(.8,1.,.3)*pow(abs(dot(n,p)),1.6)*pow(max(1.-y,0.),1.6)*.07*k,1.);}"}));ar.position.y=2.25,Pt.add(ar);let T=0,O={start:[0,1.35,7,.06,1.42,0,.2],ready:[.6,1.5,5,.2,1.62,.1,.2],replay:[1.7,1.9,5.6,0,1.05,-.4,.2],shot:[.35,1.45,4.6,.06,1.72,0,.24],cmp:[1.5,1.8,6.2,0,1.1,-.3,.27],quiz:[-.5,1.4,6.2,.06,1.62,0,.27],result:[0,1.7,7.2,.06,1.4,.3,.3]},W="start",X=je(0,7,13),F=je(0,5,0),oe=.2,ge=0,Re=0,be=0,Oe=0,ze=1,Se=1,we=0,rt=0,pt=0,It=0,nt=0,Ae=0,ln=!1,ct=0;function Zt(){ze=i.clientWidth||innerWidth,Se=i.clientHeight||innerHeight,t.setPixelRatio(a),o.setPixelRatio(a),t.setSize(ze,Se,!1),o.setSize(ze,Se),l.setSize(ze*a/2,Se*a/2),K.material.uniforms.px.value=_e.material.uniforms.px.value=Se*a,_e.material.uniforms.px.value=Se*a}function jn(N=ze,H=Se,te=oe){s.aspect=N/H,s.fov=N/H<.62?38+(.62-N/H)*42:38,s.setViewOffset(N,H,0,H*te*.9,N,H),s.updateProjectionMatrix()}function $t(N){we+=N;let H=1-Math.exp(-N*1.9);be+=(ge-be)*.06,Oe+=(Re-Oe)*.06;let te=O[W];X.lerp(je(te[0]+be*.7+(e?0:Math.sin(we*.22)*.12),te[1]+Oe*.25+(e?0:Math.sin(we*.31)*.04),te[2]),H),F.lerp(je(te[3],te[4],te[5]),H),oe+=(te[6]-oe)*H,s.position.copy(X),!e&&rt>.05&&s.position.add(je(Un()-.5,Un()-.5,0).multiplyScalar(rt*.09)),s.lookAt(F),jn(),rt*=Math.exp(-N*5),Ye*=Math.exp(-N*4),c.uniforms.hit.value=e?0:rt*.5,c.uniforms.t.value=we%10,h.material.uniforms.t.value=we,h.material.uniforms.fl.value.copy(He).multiplyScalar(Ye*.13),x.intensity=Ye*110,K.material.uniforms.t.value=we,K.material.uniforms.w.value.set(be*1.6+Math.sin(we*.1)*.5,0),K.material.uniforms.fl.value.copy(He).multiplyScalar(Ye*.3),_e.material.uniforms.t.value=we,!e&&we>ye&&(lt(),ye=we+(U>0?.28+Un()*.35:2.6+Un()*3.5),U>0&&--U==0&&(ye=we+2));for(let ie=0;ie<64;ie++)g.setColorAt(ie,zi.set(_[ie%4]).multiplyScalar(.5+1.5*Math.max(0,Math.sin(we*2.4+ie%4*1.57))));if(g.instanceColor.needsUpdate=!0,P.position.y=Math.abs(Math.sin(we*7))*.1*nt,P.rotation.y=Math.sin(we*.6)*.05-be*.12,ne.rotation.y=be*.35+Math.sin(we*.8)*.06,ne.rotation.x=-Oe*.15+Math.sin(Ae*18)*.16*Math.min(1,Ae),ne.rotation.z=Math.sin(we*.9)*.03,At.rotation.z=Math.sin(we*1.5)*.06+nt*(.3+Math.sin(we*9)*.2),At.rotation.x=Math.sin(we*1.1)*.04,De.position.y=-.35+Math.max(0,Math.sin(we*2.6))*.28,De.rotation.x+=N*4,Ae=Math.max(0,Ae-N),nt+=((W=="result"?1:0)-nt)*.04,$r(),Pt.visible){T+=N;let ie=Math.min(1,T/.65),Ee=5*(1-ie*ie),xe=T>.65?Math.abs(Math.sin((T-.65)*9))*.22*Math.exp(-(T-.65)*4):0;Pt.position.y=Ee+xe;let Te=Xu.smoothstep(T,1.25,1.9);zn.position.set(Te*.62,.62+Math.sin(Te*Math.PI*.62)*.85-Te*.62,Te*.25),zn.rotation.z=-Te*2.05,hs.position.y=.4+Te*.95+Math.sin(we*2)*.04*Te,hs.rotation.y+=N*1.5,hs.rotation.x+=N,rr.intensity=Te*.3,ar.material.uniforms.k.value=Te}}let zi=new Pe;function gt(N){if(requestAnimationFrame(gt),document.hidden){pt=N;return}let H=pt?(N-pt)/1e3:.016;pt=N;let te=Math.min(.05,H);$t(te),!(ln==2||ln&&++ct%4)&&(o.render(),!ln&&we>2&&(It=H>.029?It+1:Math.max(0,It-.5),It>25&&a>.8&&(a=Math.max(.8,a*.8),It=0,Zt())))}let nn={start(){Zt(),addEventListener("resize",Zt),requestAnimationFrame(gt)},set(N){W=N,N!="replay"&&N!="cmp"&&(he.visible=!1,Gt=null,P.visible=ot.visible=!0),N!="result"&&(Pt.visible=!1)},tilt(N,H){ge=Math.max(-1,Math.min(1,N)),Re=Math.max(-1,Math.min(1,H))},replay:cs,low(N){ln=N},nod(){Ae=1},punch(){rt=1,Ae=1,e||(lt(-2.6,5,-11),lt(2.8,5.6,-12))},gift(){Pt.visible=!0,Pt.position.set(0,5,1.35),Pt.rotation.y=.5,Pt.scale.setScalar(.82),T=0,setTimeout(()=>{rt=.6,U=e?0:14,ye=we},1250)},burst:lt,shot(N,H){let te=a;nn.busy=!0,X.set(0,1.4,7.2),F.set(.05,1.75,0),s.position.copy(X),s.lookAt(F),t.setPixelRatio(1),o.setPixelRatio(1),t.setSize(N,H,!1),o.setSize(N,H),K.material.uniforms.px.value=_e.material.uniforms.px.value=H,jn(N,H,.14),re.s.fill(-99),[[-3.4,6.2,-12],[3.7,6.9,-13],[.2,8.4,-15]].forEach((Ee,xe)=>{lt(...Ee),re.s[(Be-1)%ee]=we-.55-xe*.15}),Ye=.3,_e.material.uniforms.t.value=we,o.render();let ie=document.createElement("canvas");return ie.width=N,ie.height=H,ie.getContext("2d").drawImage(i,0,0,N,H),a=te,Zt(),ie},jump(N){for(let H=0;H<N*30;H++)$t(1/30);o.render()}};return nn}var xo={forehand:[[[1,-.6,.1],[.5,.9,0],.6],[[.9,.4,0],[-.4,.9,0],.2],[[-.6,.3,.75],[-.6,.2,-.6],.35]],backhand:[[[-.9,-.5,.1],[.5,-.9,0],.6],[[-.9,.4,0],[-.4,-.9,0],.18],[[.6,.4,.7],[.5,-.8,0],.35]],slice:[[[-.6,-.4,.8],[.3,-.9,.1],.55],[[-.8,.5,0],[-.5,-.8,.3],.2],[[.2,.9,-.4],[.7,-.3,.5],.35]],serve:[[[.3,-.3,.9],[0,.9,.3],.6],[[0,-.4,-.9],[0,.9,-.4],.35],[[0,.2,.98],[0,.98,-.2],.18],[[-.2,.6,-.75],[0,-.75,-.6],.3]],smash:[[[.1,-.8,.6],[0,.6,.8],.5],[[0,.3,.95],[0,.95,-.3],.18],[[0,.9,-.4],[0,-.4,-.9],.25]],volley:[[[.6,-.2,.8],[.2,.95,0],.4],[[.45,.5,.75],[-.3,.75,-.5],.2],[[.3,.7,.65],[-.4,.7,-.6],.25]],drop:[[[.8,-.3,.6],[.3,.9,.1],.5],[[.7,.5,.15],[-.4,.8,.3],.35],[[.4,.85,-.25],[-.8,.5,.2],.35]],lob:[[[.7,-.2,-.7],[.2,.95,0],.6],[[.6,.5,-.2],[-.1,.7,.7],.25],[[.4,.6,.7],[-.1,.7,-.7],.35]]};function eh(i,e,t){let n=c=>je(c[0]*e,c[1],c[2]),s=(c,h)=>{let u=n(c).normalize(),d=n(h);return d.addScaledVector(u,-d.dot(u)).normalize(),new An().setFromRotationMatrix(new at().makeBasis(je().crossVectors(u,d),u,d))},r=s([0,0,1],[0,-1,0]),a=[],o=0,l=t?[...xo[i].slice(0,-1),[t,xo[i].at(-1)[1],xo[i].at(-1)[2]]]:xo[i];return l.forEach(([c,h,u],d)=>{let p=s(c,h),x=Math.round(u*60);for(let v=1;v<=x;v++){let m=v/x,f=d==0?(1-Math.cos(Math.PI*m))/2:d==l.length-1?Math.sin(Math.PI*m/2):m*(.6+.4*m),w=r.clone().slerp(p,f),M=je(0,1,0).applyQuaternion(w),y=je(0,0,1).applyQuaternion(w);a.push({p:[M.x,M.z,-M.y],n:[y.x,y.z,-y.y],dt:1/60})}d==l.length-2&&(o=a.length-1),r=p}),{path:a,k:o}}var st={dot:(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],cross:(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]],mul:(i,e)=>i.map(t=>t*e),sub:(i,e)=>i.map((t,n)=>t-e[n]),add:(i,e)=>i.map((t,n)=>t+e[n]),len:i=>Math.hypot(...i),norm:i=>{let e=Math.hypot(...i)||1;return i.map(t=>t/e)}},dn=i=>Math.max(0,Math.min(1,i)),Fr=Math.PI/180;function th(i,e,t){let n=st.len(e),s=n*t;if(s<1e-9)return i;let r=st.mul(e,1/n),a=Math.cos(s),o=Math.sin(s);return st.add(st.add(st.mul(i,a),st.mul(st.cross(r,i),o)),st.mul(r,st.dot(r,i)*(1-a)))}function W_(i){let e=[n=>n,n=>[n[1],n[2],n[0]]],t=[0,0];for(let n=1;n<i.length;n++){let s=i[n].dt;if(!i[n].up||!i[n-1].up)continue;let r=st.mul(st.sub(i[n].up,i[n-1].up),1/s);e.forEach((a,o)=>{let l=st.mul(st.cross(st.mul(a(i[n].w),Fr),i[n].up),-1);t[o]+=Math.min(st.len(st.sub(r,l)),20)})}return t[1]<t[0]*.85?e[1]:e[0]}function sd(i,e,t){let n=W_(i),s=st.norm(e),r=st.norm(st.sub([0,0,-1],st.mul(s,-s[2]))),a=st.cross(r,s),o=[],l=0;for(let j of i){let ve=st.mul(n(j.w),Fr),Le=st.mul(ve,-1);s=th(s,Le,j.dt),r=th(r,Le,j.dt),a=th(a,Le,j.dt),l+=j.dt;let $=st.cross(ve,[0,1,0]),ne=st.len($)/Fr,Ce=st.norm($);o.push({t:l,dt:j.dt,sp:ne,yaw:st.dot(ve,s)/Fr,pitch:-st.dot(ve,a)/Fr,el:s[1],vf:st.dot(Ce,r),vu:st.dot(Ce,s),face:Ce[2],p:[a[1],s[1],-r[1]],n:[a[2],s[2],-r[2]]})}let c=o.map(j=>({p:j.p,n:j.n,dt:j.dt}));o.forEach((j,ve)=>{let Le=o.slice(Math.max(0,ve-1),ve+2);j.s=Le.reduce(($,ne)=>$+ne.sp,0)/Le.length});let h=0,u=-1;o.forEach((j,ve)=>{let Le=j.s*(1+.4*j.vf);Le>u&&(u=Le,h=ve)});for(let j=h+1,ve=1/0,Le=h;j<o.length;j++){ve=Math.min(ve,o[j].s);let $=o[j].s*(1+.4*o[j].vf);if(ve<o[Le].s*.6&&$>.72*u&&o[j].s>=(o[j+1]?.s||0)&&o[j].vf>-.2){h=j;break}}let d=o[h]?.s||0,p=h,x=h;for(;p>0&&o[p-1].s>d*.22;)p--;for(;x<o.length-1&&o[x+1].s>d*.22;)x++;let v=o.slice(p,x+1),m=j=>v.reduce((ve,Le)=>ve+j(Le)*Le.dt,0),f=o.findIndex(j=>j.s>70),w=f<0?0:o[h].t-o[f].t,M={pk:d,yaw:m(j=>j.yaw),pitch:m(j=>j.pitch),sweep:m(j=>j.s),rise:v.length?v[v.length-1].el-v[0].el:0,vu:v.length?m(j=>j.vu*j.s)/(m(j=>j.s)||1):0,face:m(j=>j.face*j.s)/(m(j=>j.s)||1),top:Math.max(...v.map(j=>j.el),-1),low:Math.min(...o.slice(0,h+1).map(j=>j.el),1),prepT:w,prepS:o.slice(0,p).reduce((j,ve)=>j+ve.s*ve.dt,0)};if(d<130||M.sweep<22)return{id:"sigh",conf:1,F:M,P:{},path:c,k:h};let y=Math.abs(M.yaw),D=dn((M.pitch-40)/45)*dn((M.pitch/(y+1)-.55)/.6)*dn((M.top-.35)/.35)*dn((d-230)/170)*dn((M.face+.2)/.3),R=dn(.5+(M.prepT-.75)/.7*.6+(M.prepS-150)/220*.5+(M.low<-.3?.3:-.15)),b=1-D,E=dn((115-M.sweep)/45),_=dn((430-d)/170),g=dn((-M.vu-.12)/.3),A=dn((M.vu-.5)/.25),P=v[v.length-1].el,L=b*E*(1-A)*dn((P+.05)/.4),z=b*A*(1-E*.6)*dn((750-d)/250),Z=b*_*g*(1-.3*E)*dn((.5-P)/.35),G=b*(1-Math.max(L,z,Z)),q=dn(.5+.5*(.65*Math.max(-1,Math.min(1,t*M.yaw/35))+.55*Math.max(-1,Math.min(1,M.face*1.6)))),k={serve:D*R,smash:D*(1-R),volley:L,lob:z,drop:Z,slice:G*g,forehand:G*(1-g)*q,backhand:G*(1-g)*(1-q)},ae=Object.values(k).reduce((j,ve)=>j+ve,0)||1,se=Object.entries(k).map(([j,ve])=>[j,ve/ae]).sort((j,ve)=>ve[1]-j[1]);return{id:se[0][0],conf:se[0][1],second:se[1][0],F:M,path:c,k:h,P:Object.fromEntries(se)}}var nh={title:["\u0421\u0430\u043D\u0442\u0430 \u043F\u0440\u043E\u0442\u0438 \u0442\u0432\u043E\u0433\u043E \u0443\u0434\u0430\u0440\u0443","Miko\u0142aj kontra twoje uderzenie"],h:["\u042F\u043A\u0438\u0439 \u0443\u0434\u0430\u0440 \u0437\u0430\u0433\u0430\u0434\u0430\u0454\u0448 \u043D\u0430 \u041D\u043E\u0432\u0438\u0439 \u0440\u0456\u043A?","Jakie uderzenie zamawiasz na Nowy Rok?"],sub:["\u041D\u0435 \u043A\u0430\u0436\u0438 \u0432\u0433\u043E\u043B\u043E\u0441. \u0417\u043C\u0430\u0445\u043D\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u043C, \u044F\u043A \u0440\u0430\u043A\u0435\u0442\u043A\u043E\u044E, \u0456 \u0421\u0430\u043D\u0442\u0430 \u0432\u0433\u0430\u0434\u0430\u0454.","Nie m\xF3w na g\u0142os. Machnij telefonem jak rakiet\u0105, a Miko\u0142aj zgadnie."],right:["\u041F\u0440\u0430\u0432\u0448\u0430","Prawor\u0119czny"],left:["\u041B\u0456\u0432\u0448\u0430","Lewor\u0119czny"],go:["\u0412\u0438\u0439\u0442\u0438 \u043D\u0430 \u043A\u043E\u0440\u0442","Wejd\u017A na kort"],safe:["\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043F\u043E\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0434\u043E\u0441\u0442\u0443\u043F \u0434\u043E \u0440\u0443\u0445\u0443. \u0422\u0440\u0438\u043C\u0430\u0439 \u043C\u0456\u0446\u043D\u043E: \u0435\u043A\u0440\u0430\u043D\u0438 \u0421\u0430\u043D\u0442\u0430 \u043D\u0435 \u043B\u0430\u0433\u043E\u0434\u0438\u0442\u044C.","Telefon poprosi o dost\u0119p do ruchu. Trzymaj mocno: Miko\u0142aj nie naprawia ekran\xF3w."],rup:["\u041F\u0456\u0434\u043D\u0456\u043C\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E, \u0435\u043A\u0440\u0430\u043D\u043E\u043C \u0434\u043E \u0441\u0435\u0431\u0435.","Ustaw telefon pionowo, ekranem do siebie."],hit:["\u0411\u0438\u0439!","Uderzaj!"],manual:["\u0412\u0438\u0431\u0440\u0430\u0442\u0438 \u0443\u0434\u0430\u0440 \u0431\u0435\u0437 \u0437\u043C\u0430\u0445\u0443","Wybierz uderzenie bez zamachu"],replay:["\u0421\u0430\u043D\u0442\u0430 \u0434\u0438\u0432\u0438\u0442\u044C\u0441\u044F \u043F\u043E\u0432\u0442\u043E\u0440","Miko\u0142aj ogl\u0105da powt\xF3rk\u0119"],speed:["\u0448\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C \u043E\u0431\u0435\u0440\u0442\u0430\u043D\u043D\u044F","pr\u0119dko\u015B\u0107 obrotu"],demo:["\u0437\u0440\u0430\u0437\u043A\u043E\u0432\u0438\u0439 \u0443\u0434\u0430\u0440","wzorcowe uderzenie"],wrong:["\u0421\u0430\u043D\u0442\u043E, \u0446\u0435 \u0431\u0443\u0432 \u0456\u043D\u0448\u0438\u0439 \u0443\u0434\u0430\u0440","Miko\u0142aju, to by\u0142o inne uderzenie"],ph:["\u0417\u0456\u0437\u043D\u0430\u0432\u0430\u0439\u0441\u044F \u0441\u0430\u043C","Przyznaj si\u0119"],pp:["\u042F\u043A\u0438\u0439 \u0443\u0434\u0430\u0440 \u0432\u0456\u0434\u0434\u0430\u0442\u0438 \u0421\u0430\u043D\u0442\u0456 \u043D\u0430 \u0434\u043E\u043E\u043F\u0440\u0430\u0446\u044E\u0432\u0430\u043D\u043D\u044F?","Nad jakim uderzeniem ma popracowa\u0107 Miko\u0142aj?"],nos:["\u0422\u0443\u0442 \u0434\u0430\u0442\u0447\u0438\u043A\u0438 \u0440\u0443\u0445\u0443 \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0456. \u0412\u0456\u0434\u043A\u0440\u0438\u0439 \u0441\u0442\u043E\u0440\u0456\u043D\u043A\u0443 \u0432 Safari \u0430\u0431\u043E Chrome \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0456 \u0447\u0438 \u043F\u0440\u043E\u0441\u0442\u043E \u0432\u0438\u0431\u0435\u0440\u0438 \u0443\u0434\u0430\u0440.","Tu nie ma czujnik\xF3w ruchu. Otw\xF3rz stron\u0119 w Safari lub Chrome na telefonie albo po prostu wybierz uderzenie."],den:["\u0414\u043E\u0441\u0442\u0443\u043F \u0434\u043E \u0440\u0443\u0445\u0443 \u0432\u0456\u0434\u0445\u0438\u043B\u0435\u043D\u043E. \u0417\u0430\u043A\u0440\u0438\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0443, \u0432\u0456\u0434\u043A\u0440\u0438\u0439 \u0437\u043D\u043E\u0432\u0443 \u0439 \u043D\u0430\u0442\u0438\u0441\u043D\u0438 \xAB\u0414\u043E\u0437\u0432\u043E\u043B\u0438\u0442\u0438\xBB \u0430\u0431\u043E \u043F\u0440\u043E\u0441\u0442\u043E \u0432\u0438\u0431\u0435\u0440\u0438 \u0443\u0434\u0430\u0440.","Odm\xF3wiono dost\u0119pu do ruchu. Zamknij kart\u0119, otw\xF3rz ponownie i kliknij Zezw\xF3l albo po prostu wybierz uderzenie."],sigh:["\u0426\u0435 \u0431\u0443\u0432 \u043D\u0435 \u0443\u0434\u0430\u0440, \u0430 \u0432\u0430\u0436\u043A\u0435 \u0437\u0456\u0442\u0445\u0430\u043D\u043D\u044F. \u0429\u0435 \u0440\u0430\u0437, \u0456 \u0437 \u043F\u043E\u0447\u0443\u0442\u0442\u044F\u043C!","To nie by\u0142o uderzenie, tylko westchnienie. Jeszcze raz, z uczuciem!"],qs:["\u041D\u0430 \u0447\u0438\u0439 \u0443\u0434\u0430\u0440 \u043C\u0430\u0454 \u0431\u0443\u0442\u0438 \u0441\u0445\u043E\u0436\u0438\u0439 \u0442\u0432\u0456\u0439?","Czyje uderzenie wybierasz?"],model:["\u0417\u0440\u0430\u0437\u043E\u043A","Wz\xF3r"],share:["\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \u0434\u0440\u0443\u0433\u0443","Wy\u015Blij znajomemu"],pic:["\u0417\u0440\u043E\u0431\u0438\u0442\u0438 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443","Zr\xF3b obrazek"],again:["\u0429\u0435 \u0443\u0434\u0430\u0440","Jeszcze raz"],face:["\u0414\u043E\u0434\u0430\u0442\u0438 \u043C\u043E\u0454 \u0444\u043E\u0442\u043E","Dodaj moje zdj\u0119cie"],send:["\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443","Wy\u015Blij obrazek"],hold:["\u0429\u043E\u0431 \u0437\u0431\u0435\u0440\u0435\u0433\u0442\u0438, \u043D\u0430\u0442\u0438\u0441\u043D\u0438 \u0439 \u0443\u0442\u0440\u0438\u043C\u0443\u0439 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443. \u0424\u043E\u0442\u043E \u043D\u0435 \u0437\u0430\u043B\u0438\u0448\u0430\u0454 \u0442\u0435\u043B\u0435\u0444\u043E\u043D.","Aby zapisa\u0107, przytrzymaj obrazek. Zdj\u0119cie nie opuszcza telefonu."],close:["\u0417\u0430\u043A\u0440\u0438\u0442\u0438","Zamknij"],copied:["\u0421\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E, \u043D\u0430\u0434\u0441\u0438\u043B\u0430\u0439 \u0434\u0440\u0443\u0433\u0443","Skopiowano, wy\u015Blij znajomemu"],rh:["\u0421\u0442\u0430\u043D\u044C \u0443 \u0441\u0442\u0456\u0439\u043A\u0443!","Przyjmij pozycj\u0119!"],zero:["\u0421\u0442\u0456\u0439\u043A\u0430 \u0441\u043B\u0443\u0433\u0443\u0454 \u043D\u0443\u043B\u0435\u043C: \u0432\u0456\u0434 \u043D\u0435\u0457 \u043F\u043E\u0447\u043D\u0435\u0442\u044C\u0441\u044F \u0437\u0430\u043C\u0456\u0440 \u0443\u0434\u0430\u0440\u0443.","Ta pozycja to punkt zero: od niej zacznie si\u0119 pomiar."],zok:["\u041D\u0443\u043B\u044C \u0437\u0430\u0444\u0456\u043A\u0441\u043E\u0432\u0430\u043D\u043E. \u0412\u0435\u0441\u044C \u0443\u0434\u0430\u0440: \u0437\u0430\u043C\u0430\u0445, \u043C\u2019\u044F\u0447, \u043F\u0440\u043E\u0432\u043E\u0434\u043A\u0430!","Zero ustawione. Ca\u0142e uderzenie: zamach, pi\u0142ka, wyko\u0144czenie!"],c1:["\u041D\u043E\u0433\u0438 \u0448\u0438\u0440\u0448\u0435, \u043A\u043E\u043B\u0456\u043D\u0430 \u043C\u2019\u044F\u043A\u0448\u0435, \u043E\u0431\u043B\u0438\u0447\u0447\u044F\u043C \u0434\u043E \u0441\u0456\u0442\u043A\u0438","Nogi szerzej, kolana mi\u0119kko, twarz\u0105 do siatki"],c2:["\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043F\u0435\u0440\u0435\u0434 \u0441\u043E\u0431\u043E\u044E, \u044F\u043A \u0440\u0430\u043A\u0435\u0442\u043A\u0430: \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E, \u0435\u043A\u0440\u0430\u043D\u043E\u043C \u0434\u043E \u0441\u0435\u0431\u0435","Telefon przed sob\u0105 jak rakieta: pionowo, ekranem do siebie"],c3:["\u0417\u0430\u0432\u043C\u0440\u0438 \u043D\u0430 \u0440\u0430\u0445\u0443\u043D\u043E\u043A 3\u20132\u20131","Zastygnij na odliczanie 3\u20132\u20131"],its:["\u0421\u0430\u043D\u0442\u0430 \u0431\u0430\u0447\u0438\u0442\u044C:","Miko\u0142aj widzi:"],yes:["\u0422\u0430\u043A, \u0446\u0435 \u043C\u0456\u0439 \u0443\u0434\u0430\u0440","Tak, to moje uderzenie"],sure2:["\u0416\u043E\u0434\u043D\u0438\u0445 \u0441\u0443\u043C\u043D\u0456\u0432\u0456\u0432","Bez dw\xF3ch zda\u0144"],unsure2:["\u041E\u043B\u0435\u043D\u0456 \u043D\u0430\u043F\u043E\u043B\u044F\u0433\u0430\u044E\u0442\u044C: {y}","Renifery obstawiaj\u0105: {y}"],conf2:["\u0417\u0456\u0437\u043D\u0430\u043D\u043D\u044F \u043F\u0440\u0438\u0439\u043D\u044F\u0442\u043E","Przyznanie si\u0119 przyj\u0119te"],like:["\u0441\u0445\u043E\u0436\u0456\u0441\u0442\u044C","podobie\u0144stwo"],m_path:["\u0422\u0440\u0430\u0454\u043A\u0442\u043E\u0440\u0456\u044F","Tor ruchu"],m_angle:["\u041A\u0443\u0442 \u0431\u0456\u043B\u044F \u043C\u2019\u044F\u0447\u0430","K\u0105t przy pi\u0142ce"],m_pace:["\u0428\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C \u0440\u0430\u043A\u0435\u0442\u043A\u0438","Pr\u0119dko\u015B\u0107 rakiety"],m_finish:["\u041F\u0440\u043E\u0432\u043E\u0434\u043A\u0430","Wyko\u0144czenie"],m_tempo:["\u0420\u0438\u0442\u043C \u0437\u0430\u043C\u0430\u0445\u0443","Rytm zamachu"],you:["\u0442\u0438","ty"],ideal:["\u0435\u0442\u0430\u043B\u043E\u043D","wz\xF3r"],meas:["\u0412 \u0435\u0442\u0430\u043B\u043E\u043D\u0456 \u0454 \u043E\u043F\u0443\u0431\u043B\u0456\u043A\u043E\u0432\u0430\u043D\u0438\u0439 \u0437\u0430\u043C\u0456\u0440: {x}. \u0420\u0435\u0448\u0442\u0443 \u043F\u0440\u0438\u043A\u0438\u043D\u0443\u043B\u0438 \u0437\u0430 \u0441\u0442\u0438\u043B\u0435\u043C: \u0446\u0435 \u0433\u0440\u0430, \u0430 \u043D\u0435 \u0442\u0440\u0435\u043D\u0435\u0440.","We wzorze jest opublikowany pomiar: {x}. Reszta to szacunek: to gra, nie trener."],est:["\u0415\u0442\u0430\u043B\u043E\u043D \u043F\u0440\u0438\u043A\u0438\u043D\u0443\u0442\u043E \u0437\u0430 \u0441\u0442\u0438\u043B\u0435\u043C \u0433\u0440\u0430\u0432\u0446\u044F: \u0446\u0435 \u0433\u0440\u0430, \u0430 \u043D\u0435 \u0442\u0440\u0435\u043D\u0435\u0440.","Wz\xF3r oszacowany wed\u0142ug stylu gracza: to gra, nie trener."]},rd={serve:["\u043F\u043E\u0434\u0430\u0447\u0430","serwis"],smash:["\u0441\u043C\u0435\u0448","smecz"],forehand:["\u0444\u043E\u0440\u0445\u0435\u043D\u0434","forhend"],backhand:["\u0431\u0435\u043A\u0445\u0435\u043D\u0434","bekhend"],slice:["\u0441\u043B\u0430\u0439\u0441","slajs"],volley:["\u0443\u0434\u0430\u0440 \u0437 \u043B\u044C\u043E\u0442\u0443","wolej"],drop:["\u0443\u043A\u043E\u0440\u043E\u0447\u0435\u043D\u0438\u0439","skr\xF3t"],lob:["\u0441\u0432\u0456\u0447\u043A\u0430","lob"]},ht=(...i)=>i,ad={serve:[ht("\u041F\u0456\u0442 \u0421\u0430\u043C\u043F\u0440\u0430\u0441","\u0414\u0440\u0443\u0433\u0430 \u043F\u043E\u0434\u0430\u0447\u0430, \u044F\u043A \u0443 \u0456\u043D\u0448\u0438\u0445 \u043F\u0435\u0440\u0448\u0430","Drugi serwis jak u innych pierwszy"),ht("\u0421\u0435\u0440\u0435\u043D\u0430 \u0412\u0456\u043B\u044C\u044F\u043C\u0441","\u0415\u0439\u0441\u0438 \u0441\u0430\u043C\u0435 \u0442\u043E\u0434\u0456, \u043A\u043E\u043B\u0438 \u0442\u0440\u0435\u0431\u0430","Asy dok\u0142adnie wtedy, gdy trzeba"),ht("\u0414\u0436\u043E\u043D \u0406\u0437\u043D\u0435\u0440","\u041F\u0440\u0438\u043B\u0456\u0442\u0430\u0454 \u0437 \u0442\u0440\u0435\u0442\u044C\u043E\u0433\u043E \u043F\u043E\u0432\u0435\u0440\u0445\u0443","Leci z trzeciego pi\u0119tra"),ht("\u041E\u043B\u0435\u043D\u0430 \u0420\u0438\u0431\u0430\u043A\u0456\u043D\u0430","\u041C\u0456\u0446\u044C \u0456 \u0436\u043E\u0434\u043D\u043E\u0457 \u0435\u043C\u043E\u0446\u0456\u0457","Moc i kamienna twarz")],smash:[ht("\u041F\u0456\u0442 \u0421\u0430\u043C\u043F\u0440\u0430\u0441","\u0422\u043E\u0439 \u0441\u0430\u043C\u0438\u0439 \u0441\u043C\u0435\u0448 \u0443 \u0441\u0442\u0440\u0438\u0431\u043A\u0443","S\u0142ynny smecz z wyskoku"),ht("\u041C\u0430\u0440\u0442\u0456\u043D\u0430 \u041D\u0430\u0432\u0440\u0430\u0442\u0456\u043B\u043E\u0432\u0430","\u0411\u0456\u043B\u044F \u0441\u0456\u0442\u043A\u0438 \u043D\u0456\u0447\u043E\u0433\u043E \u043D\u0435 \u043F\u0440\u043E\u043F\u0443\u0441\u0442\u0438\u0442\u044C","Przy siatce nic nie przejdzie"),ht("\u0420\u0430\u0444\u0430\u0435\u043B\u044C \u041D\u0430\u0434\u0430\u043B\u044C","\u0414\u043E\u0431\u2019\u0454 \u043D\u0430\u0432\u0456\u0442\u044C \u043F\u0456\u0441\u043B\u044F \u0432\u0456\u0434\u0441\u043A\u043E\u043A\u0443","Dobije nawet po ko\u017Ale"),ht("\u0421\u0435\u0440\u0435\u043D\u0430 \u0412\u0456\u043B\u044C\u044F\u043C\u0441","\u0421\u0432\u0456\u0447\u043A\u0438 \u0457\u0439 \u043D\u0430 \u0441\u0432\u0456\u0439 \u0440\u0438\u0437\u0438\u043A","Loby na w\u0142asne ryzyko")],forehand:[ht("\u0420\u043E\u0434\u0436\u0435\u0440 \u0424\u0435\u0434\u0435\u0440\u0435\u0440","\u0417\u0434\u0430\u0454\u0442\u044C\u0441\u044F, \u0449\u043E \u043B\u0435\u0433\u043A\u043E. \u041D\u0456","Wygl\u0105da lekko. Nie jest"),ht("\u0428\u0442\u0435\u0444\u0444\u0456 \u0413\u0440\u0430\u0444","\u041F\u0440\u0456\u0437\u0432\u0438\u0441\u044C\u043A\u043E \xAB\u0424\u0440\u043E\u0439\u043B\u044F\u0439\u043D \u0424\u043E\u0440\u0445\u0435\u043D\u0434\xBB","Przydomek \u201EFr\xE4ulein Forehand\u201D"),ht("\u0420\u0430\u0444\u0430\u0435\u043B\u044C \u041D\u0430\u0434\u0430\u043B\u044C","\u041C\u2019\u044F\u0447 \u0434\u0435\u0440\u0435\u0442\u044C\u0441\u044F \u043D\u0430 \u043F\u0430\u0440\u043A\u0430\u043D","Pi\u0142ka wspina si\u0119 na p\u0142ot"),ht("\u0406\u0433\u0430 \u0428\u0432\u044C\u043E\u043D\u0442\u0435\u043A","\u041D\u0430 \u0491\u0440\u0443\u043D\u0442\u0456 \u0437\u043D\u043E\u0441\u0438\u0442\u044C \u0443\u0441\u0435","Na m\u0105czce zmiata wszystko")],backhand:[ht("\u041D\u043E\u0432\u0430\u043A \u0414\u0436\u043E\u043A\u043E\u0432\u0438\u0447","\u0423\u0437\u0434\u043E\u0432\u0436 \u043B\u0456\u043D\u0456\u0457 \u043F\u0440\u043E\u0441\u0442\u043E \u0437\u0456 \u0448\u043F\u0430\u0433\u0430\u0442\u0443","Po linii prosto ze szpagatu"),ht("\u0416\u0443\u0441\u0442\u0456\u043D \u0415\u043D\u0435\u043D","\u041E\u0434\u043D\u0430 \u0440\u0443\u043A\u0430, \u0447\u0438\u0441\u0442\u0435 \u043C\u0438\u0441\u0442\u0435\u0446\u0442\u0432\u043E","Jedna r\u0119ka, czysta sztuka"),ht("\u0421\u0442\u0435\u043D \u0412\u0430\u0432\u0440\u0438\u043D\u043A\u0430","\u041E\u0434\u043D\u0430 \u0440\u0443\u043A\u0430, \u0447\u0438\u0441\u0442\u0430 \u0433\u0430\u0440\u043C\u0430\u0442\u0430","Jedna r\u0119ka, czysta armata"),ht("\u0412\u0456\u043A\u0442\u043E\u0440\u0456\u044F \u0410\u0437\u0430\u0440\u0435\u043D\u043A\u043E","\u0420\u0430\u043D\u043E, \u0433\u043B\u0438\u0431\u043E\u043A\u043E \u0439 \u0431\u0435\u0437 \u0436\u0430\u043B\u044E","Wcze\u015Bnie, g\u0142\u0119boko, bez lito\u015Bci")],slice:[ht("\u0420\u043E\u0434\u0436\u0435\u0440 \u0424\u0435\u0434\u0435\u0440\u0435\u0440","\u041D\u0438\u0437\u044C\u043A\u043E, \u043A\u043E\u0440\u043E\u0442\u043A\u043E \u0439 \u0434\u0443\u0436\u0435 \u043F\u0440\u0438\u043A\u0440\u043E","Nisko, kr\xF3tko i bardzo z\u0142o\u015Bliwie"),ht("\u0428\u0442\u0435\u0444\u0444\u0456 \u0413\u0440\u0430\u0444","\u041A\u043E\u0432\u0437\u0430\u0454, \u044F\u043A \u043F\u043E \u043B\u044C\u043E\u0434\u0443","\u015Alizga si\u0119 jak po lodzie"),ht("\u041A\u0435\u043D \u0420\u043E\u0443\u0437\u0432\u043E\u043B\u043B","\u041A\u043E\u043B\u0435\u043A\u0446\u0456\u0439\u043D\u0430 \u043A\u043B\u0430\u0441\u0438\u043A\u0430","Kolekcjonerska klasyka"),ht("\u0415\u0448\u043B\u0456 \u0411\u0430\u0440\u0442\u0456","\u041B\u0430\u043C\u0430\u0454 \u0440\u0438\u0442\u043C \u0456 \u0442\u0435\u0440\u043F\u0435\u0446\u044C","Psuje rytm i cierpliwo\u015B\u0107")],volley:[ht("\u0421\u0442\u0435\u0444\u0430\u043D \u0415\u0434\u0431\u0435\u0440\u0433","\u041F\u043E\u0434\u0430\u0447\u0430, \u0440\u0438\u0432\u043E\u043A, \u043E\u0447\u043A\u043E","Serwis, bieg, punkt"),ht("\u041C\u0430\u0440\u0442\u0456\u043D\u0430 \u041D\u0430\u0432\u0440\u0430\u0442\u0456\u043B\u043E\u0432\u0430","\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0430 \u0441\u0456\u0442\u043A\u0438","Kr\xF3lowa siatki"),ht("\u041F\u0430\u0442\u0440\u0456\u043A \u0420\u0430\u0444\u0442\u0435\u0440","\u0412\u0438\u0445\u043E\u0434\u0438\u0442\u044C \u0434\u043E \u0441\u0456\u0442\u043A\u0438. \u0417\u0430\u0432\u0436\u0434\u0438","Idzie do siatki. Zawsze"),ht("\u042F\u043D\u0430 \u041D\u043E\u0432\u043E\u0442\u043D\u0430","\u041C\u2019\u044F\u043A\u0456 \u0440\u0443\u043A\u0438, \u0441\u043C\u0456\u043B\u0438\u0432\u0456 \u043D\u043E\u0433\u0438","Mi\u0119kkie r\u0119ce, odwa\u017Cne nogi")],drop:[ht("\u041A\u0430\u0440\u043B\u043E\u0441 \u0410\u043B\u044C\u043A\u0430\u0440\u0430\u0441","\u0417\u0430\u043C\u0430\u0445 \u0432\u0435\u043B\u0438\u0447\u0435\u0437\u043D\u0438\u0439, \u043C\u2019\u044F\u0447 \u043A\u0440\u0438\u0445\u0456\u0442\u043D\u0438\u0439","Wielki zamach, malutka pi\u0142ka"),ht("\u041E\u043D\u0441 \u0416\u0430\u0431\u0435\u0440","\u0417\u0432\u0456\u0434\u043A\u0438 \u0437\u0430\u0432\u0433\u043E\u0434\u043D\u043E \u0439 \u0434\u043B\u044F \u0432\u0435\u0441\u0435\u043B\u043E\u0449\u0456\u0432","Sk\u0105dkolwiek i dla zabawy"),ht("\u041E\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440 \u0411\u0443\u0431\u043B\u0438\u043A","\u0410 \u0447\u043E\u043C\u0443 \u0431 \u0456 \u043D\u0456","A czemu nie"),ht("\u041C\u0430\u0440\u043A\u0435\u0442\u0430 \u0412\u043E\u043D\u0434\u0440\u043E\u0443\u0448\u043E\u0432\u0430","\u041B\u0456\u0432\u0448\u0430 \u0437 \u0445\u0438\u0442\u0440\u043E\u044E \u043A\u0438\u0441\u0442\u044E","Lewor\u0119czna ze sprytnym nadgarstkiem")],lob:[ht("\u0415\u043D\u0434\u0456 \u041C\u0430\u0440\u0440\u0435\u0439","\u0422\u043E\u0447\u043D\u043E \u043D\u0430\u0434 \u0447\u0443\u0436\u0438\u043C \u0441\u0430\u043C\u043E\u043B\u044E\u0431\u0441\u0442\u0432\u043E\u043C","Dok\u0142adnie nad ego rywala"),ht("\u0410\u0433\u043D\u0435\u0448\u043A\u0430 \u0420\u0430\u0434\u0432\u0430\u043D\u0441\u044C\u043A\u0430","\u041F\u0435\u0440\u0435\u043C\u0430\u0433\u0430\u0454, \u043D\u0435 \u043F\u0456\u0434\u0432\u0438\u0449\u0443\u044E\u0447\u0438 \u0433\u043E\u043B\u043E\u0441\u0443","Wygrywa bez podnoszenia g\u0142osu"),ht("\u041B\u043B\u0435\u0439\u0442\u043E\u043D \u0413\u2019\u044E\u0457\u0442\u0442","\u0421\u043F\u0435\u0440\u0448\u0443 \u0441\u0432\u0456\u0447\u043A\u0430, \u043F\u043E\u0442\u0456\u043C \xAB\u043A\u0430\u043C\u043E\u043D!\xBB","Najpierw lob, potem \u201EC\u2019mon!\u201D"),ht("\u041C\u0430\u0440\u0442\u0456\u043D\u0430 \u0425\u0456\u043D\u0433\u0456\u0441","\u0428\u0430\u0445\u0438, \u0442\u0456\u043B\u044C\u043A\u0438 \u0456\u0437 \u0441\u0456\u0442\u043A\u043E\u044E","Szachy, tylko z siatk\u0105")]},od={"Iga Swiatek":"Iga \u015Awi\u0105tek","Agnieszka Radwanska":"Agnieszka Radwa\u0144ska"},ld=[["\u0421\u0443\u0434\u0434\u0456 \u043F\u0440\u043E\u0441\u044F\u0442\u044C \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u0438 \u043F\u0430\u0441\u043F\u043E\u0440\u0442.","S\u0119dziowie prosz\u0105 o paszport."],["\u0417 \u043E\u0441\u0442\u0430\u043D\u043D\u044C\u043E\u0433\u043E \u0440\u044F\u0434\u0443 \u0432\u0430\u0441 \u043D\u0435 \u0432\u0456\u0434\u0440\u0456\u0437\u043D\u0438\u0442\u0438.","Z ostatniego rz\u0119du nie do odr\xF3\u017Cnienia."],["\u0412\u0438\u0434 \u0441\u043F\u043E\u0440\u0442\u0443 \u0437\u0431\u0456\u0433\u0441\u044F. \u0423\u0436\u0435 \u043D\u0435\u043F\u043E\u0433\u0430\u043D\u043E.","Dyscyplina si\u0119 zgadza. To ju\u017C co\u015B."],["\u0421\u043C\u0456\u043B\u0438\u0432\u0430 \u0430\u0432\u0442\u043E\u0440\u0441\u044C\u043A\u0430 \u0432\u0435\u0440\u0441\u0456\u044F.","Odwa\u017Cna wersja autorska."],["\u0421\u0430\u043D\u0442\u0430 \u0443\u0442\u043E\u0447\u043D\u044E\u0454: \u0446\u0435 \u0442\u043E\u0447\u043D\u043E \u0431\u0443\u043B\u0430 \u0440\u0430\u043A\u0435\u0442\u043A\u0430, \u0430 \u043D\u0435 \u043C\u0443\u0445\u043E\u0431\u0456\u0439\u043A\u0430?","Miko\u0142aj pyta: to na pewno by\u0142a rakieta, a nie packa na muchy?"]],cd={wrong:["Wrong shot? Swing again","\u041D\u0435 \u0442\u043E\u0442 \u0443\u0434\u0430\u0440? \u041F\u043E\u043F\u0440\u043E\u0431\u043E\u0432\u0430\u0442\u044C \u0437\u0430\u043D\u043E\u0432\u043E","\xBFNo era ese? Repetir","Falsch erkannt? Noch mal","\u041D\u0435 \u0442\u043E\u0439 \u0443\u0434\u0430\u0440? \u0421\u043F\u0440\u043E\u0431\u0443\u0432\u0430\u0442\u0438 \u0449\u0435 \u0440\u0430\u0437","Nie to uderzenie? Spr\xF3buj ponownie"],manual:["Choose the shot manually","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0443\u0434\u0430\u0440 \u0432\u0440\u0443\u0447\u043D\u0443\u044E","Elegir el golpe a mano","Schlag von Hand w\xE4hlen","\u0412\u0438\u0431\u0440\u0430\u0442\u0438 \u0443\u0434\u0430\u0440 \u0432\u0440\u0443\u0447\u043D\u0443","Wybierz uderzenie r\u0119cznie"],sheet:["Send the link","\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443","Enviar el enlace","Link senden","\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F","Wy\u015Blij link"],sheetp:["Send the picture","\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443","Enviar la imagen","Bild senden","\u041D\u0430\u0434\u0456\u0441\u043B\u0430\u0442\u0438 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443","Wy\u015Blij obrazek"],how:["This browser has no share menu. Copy or save the picture, then attach it in the app you like.","\u0412 \u044D\u0442\u043E\u043C \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0435 \u043D\u0435\u0442 \u043E\u043A\u043D\u0430 \xAB\u041F\u043E\u0434\u0435\u043B\u0438\u0442\u044C\u0441\u044F\xBB. \u0421\u043A\u043E\u043F\u0438\u0440\u0443\u0439 \u0438\u043B\u0438 \u0441\u043E\u0445\u0440\u0430\u043D\u0438 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u0438 \u0432\u0441\u0442\u0430\u0432\u044C \u0435\u0451 \u0432 \u043D\u0443\u0436\u043D\u043E\u0435 \u043F\u0440\u0438\u043B\u043E\u0436\u0435\u043D\u0438\u0435.","Este navegador no tiene men\xFA para compartir. Copia o guarda la imagen y adj\xFAntala donde quieras.","Dieser Browser hat kein Teilen-Men\xFC. Kopiere oder speichere das Bild und f\xFCge es in deiner App ein.","\u0423 \u0446\u044C\u043E\u043C\u0443 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0456 \u043D\u0435\u043C\u0430\u0454 \u0432\u0456\u043A\u043D\u0430 \xAB\u041F\u043E\u0434\u0456\u043B\u0438\u0442\u0438\u0441\u044F\xBB. \u0421\u043A\u043E\u043F\u0456\u044E\u0439 \u0430\u0431\u043E \u0437\u0431\u0435\u0440\u0435\u0436\u0438 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443 \u0439 \u0432\u0441\u0442\u0430\u0432 \u0457\u0457 \u0432 \u043F\u043E\u0442\u0440\u0456\u0431\u043D\u0438\u0439 \u0437\u0430\u0441\u0442\u043E\u0441\u0443\u043D\u043E\u043A.","Ta przegl\u0105darka nie ma okna udost\u0119pniania. Skopiuj lub zapisz obrazek i wklej go w wybranej aplikacji."],clink:["Copy link","\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u0441\u0441\u044B\u043B\u043A\u0443","Copiar enlace","Link kopieren","\u0421\u043A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438 \u043F\u043E\u0441\u0438\u043B\u0430\u043D\u043D\u044F","Kopiuj link"],cimg:["Copy picture","\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443","Copiar imagen","Bild kopieren","\u0421\u043A\u043E\u043F\u0456\u044E\u0432\u0430\u0442\u0438 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443","Kopiuj obrazek"],dl:["Save picture","\u0421\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443","Guardar imagen","Bild speichern","\u0417\u0431\u0435\u0440\u0435\u0433\u0442\u0438 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443","Zapisz obrazek"],done:["Copied","\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E","Copiado","Kopiert","\u0421\u043A\u043E\u043F\u0456\u0439\u043E\u0432\u0430\u043D\u043E","Skopiowano"],fail:["Didn\u2019t work here","\u0417\u0434\u0435\u0441\u044C \u043D\u0435 \u043F\u043E\u043B\u0443\u0447\u0438\u043B\u043E\u0441\u044C","Aqu\xED no se puede","Geht hier nicht","\u0422\u0443\u0442 \u043D\u0435 \u0432\u0438\u0439\u0448\u043B\u043E","Tu si\u0119 nie uda\u0142o"],hit:["Swing!","\u0411\u0435\u0439!","\xA1Dale!","Los!","\u0411\u0438\u0439!","Graj!"],qs:["Whose shot should yours match?","\u041D\u0430 \u0447\u0435\u0439 \u0443\u0434\u0430\u0440 \u0434\u043E\u043B\u0436\u0435\u043D \u0431\u044B\u0442\u044C \u043F\u043E\u0445\u043E\u0436 \u0442\u0432\u043E\u0439?","\xBFA qui\xE9n quieres parecerte?","Wem soll dein Schlag \xE4hneln?","\u041D\u0430 \u0447\u0438\u0439 \u0443\u0434\u0430\u0440 \u043C\u0430\u0454 \u0431\u0443\u0442\u0438 \u0441\u0445\u043E\u0436\u0438\u0439 \u0442\u0432\u0456\u0439?","Czyje uderzenie wybierasz?"],next:["Open my present","\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043E\u0434\u0430\u0440\u043E\u043A","Abrir mi regalo","Geschenk \xF6ffnen","\u0412\u0456\u0434\u043A\u0440\u0438\u0442\u0438 \u043F\u043E\u0434\u0430\u0440\u0443\u043D\u043E\u043A","Otw\xF3rz prezent"],gift:["Santa\u2019s present","\u041F\u043E\u0434\u0430\u0440\u043E\u043A \u043E\u0442 \u0414\u0435\u0434\u0430 \u041C\u043E\u0440\u043E\u0437\u0430","Regalo de Pap\xE1 Noel","Geschenk vom Weihnachtsmann","\u041F\u043E\u0434\u0430\u0440\u0443\u043D\u043E\u043A \u0432\u0456\u0434 \u0421\u0430\u043D\u0442\u0438","Prezent od Miko\u0142aja"],ours:["our tip, not a quote","\u044D\u0442\u043E \u043D\u0430\u0448 \u0441\u043E\u0432\u0435\u0442, \u0430 \u043D\u0435 \u0446\u0438\u0442\u0430\u0442\u0430","consejo nuestro, no es una cita","unser Tipp, kein Zitat","\u0446\u0435 \u043D\u0430\u0448\u0430 \u043F\u043E\u0440\u0430\u0434\u0430, \u0430 \u043D\u0435 \u0446\u0438\u0442\u0430\u0442\u0430","to nasza rada, nie cytat"],quote:["In their own words","\u0421\u043B\u043E\u0432\u0430 \u0438\u0433\u0440\u043E\u043A\u0430","En sus palabras","Im Originalton","\u0421\u043B\u043E\u0432\u0430 \u0433\u0440\u0430\u0432\u0446\u044F","S\u0142owa gracza"],qtr:["","\u041F\u0435\u0440\u0435\u0432\u043E\u0434 \u0441 \u0430\u043D\u0433\u043B\u0438\u0439\u0441\u043A\u043E\u0433\u043E","Traducci\xF3n del ingl\xE9s","\xDCbersetzt aus dem Englischen","\u041F\u0435\u0440\u0435\u043A\u043B\u0430\u0434 \u0437 \u0430\u043D\u0433\u043B\u0456\u0439\u0441\u044C\u043A\u043E\u0457","T\u0142umaczenie z angielskiego"],lesson:["A lesson from this shot","\u0427\u0435\u043C\u0443 \u0443\u0447\u0438\u0442 \u044D\u0442\u043E\u0442 \u0443\u0434\u0430\u0440","Lecci\xF3n de este golpe","Was dieser Schlag lehrt","\u0427\u043E\u0433\u043E \u0432\u0447\u0438\u0442\u044C \u0446\u0435\u0439 \u0443\u0434\u0430\u0440","Lekcja z tego uderzenia"],tips:["Work on this in 2027","\u041D\u0430\u0434 \u0447\u0435\u043C \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u0432 2027","Para trabajar en 2027","Daran arbeitest du 2027","\u041D\u0430\u0434 \u0447\u0438\u043C \u043F\u0440\u0430\u0446\u044E\u0432\u0430\u0442\u0438 \u0443 2027","Nad tym pracuj w 2027"],ny:["Happy New Year!","\u0421 \u041D\u043E\u0432\u044B\u043C \u0433\u043E\u0434\u043E\u043C!","\xA1Feliz A\xF1o Nuevo!","Frohes neues Jahr!","\u0417 \u041D\u043E\u0432\u0438\u043C \u0440\u043E\u043A\u043E\u043C!","Szcz\u0119\u015Bliwego Nowego Roku!"],msg:["My {s}: {n}% match with {p}. What about yours?","\u041C\u043E\u0439 \u0443\u0434\u0430\u0440: {s}. \u0421\u0445\u043E\u0434\u0441\u0442\u0432\u043E: {p}, {n}%. \u0410 \u0443 \u0442\u0435\u0431\u044F \u0441\u043A\u043E\u043B\u044C\u043A\u043E?","Mi golpe: {s}. Parecido con {p}: {n}%. \xBFY el tuyo?","Mein Schlag: {s}. \xC4hnlichkeit mit {p}: {n}%. Und deiner?","\u041C\u0456\u0439 \u0443\u0434\u0430\u0440: {s}. \u0421\u0445\u043E\u0436\u0456\u0441\u0442\u044C: {p}, {n}%. \u0410 \u0432 \u0442\u0435\u0431\u0435 \u0441\u043A\u0456\u043B\u044C\u043A\u0438?","Moje uderzenie: {s}. Podobie\u0144stwo: {p}, {n}%. A twoje?"],msg0:["Santa thinks I should hit my {s} like {p}. And you?","\u0414\u0435\u0434 \u041C\u043E\u0440\u043E\u0437 \u0441\u043E\u0432\u0435\u0442\u0443\u0435\u0442: {s}, \u043E\u0431\u0440\u0430\u0437\u0435\u0446 {p}. \u0410 \u0442\u0435\u0431\u0435 \u0447\u0442\u043E \u0434\u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F?","Pap\xE1 Noel me aconseja: {s} como {p}. \xBFY a ti?","Der Weihnachtsmann r\xE4t mir: {s} wie {p}. Und dir?","\u0421\u0430\u043D\u0442\u0430 \u0440\u0430\u0434\u0438\u0442\u044C: {s}, \u0437\u0440\u0430\u0437\u043E\u043A {p}. \u0410 \u0449\u043E \u0434\u0456\u0441\u0442\u0430\u043D\u0435\u0442\u044C\u0441\u044F \u0442\u043E\u0431\u0456?","Miko\u0142aj radzi mi: {s}, wz\xF3r {p}. A tobie?"],from:["A friend challenges you: {x}. Your turn to swing.","\u0414\u0440\u0443\u0433 \u0431\u0440\u043E\u0441\u0438\u043B \u0442\u0435\u0431\u0435 \u0432\u044B\u0437\u043E\u0432: {x}. \u0422\u0435\u043F\u0435\u0440\u044C \u0442\u0432\u043E\u0439 \u0443\u0434\u0430\u0440.","Un amigo te reta: {x}. Te toca.","Ein Freund fordert dich heraus: {x}. Du bist dran.","\u0414\u0440\u0443\u0433 \u043A\u0438\u0434\u0430\u0454 \u0442\u043E\u0431\u0456 \u0432\u0438\u043A\u043B\u0438\u043A: {x}. \u0422\u0435\u043F\u0435\u0440 \u0442\u0432\u0456\u0439 \u0443\u0434\u0430\u0440.","Znajomy rzuca ci wyzwanie: {x}. Teraz ty."]},vo={"Pete Sampras":["It\u2019s one-on-one out there, man. There ain\u2019t no hiding.","\u041D\u0430 \u043A\u043E\u0440\u0442\u0435 \u043E\u0434\u0438\u043D \u043D\u0430 \u043E\u0434\u0438\u043D. \u0421\u043F\u0440\u044F\u0442\u0430\u0442\u044C\u0441\u044F \u043D\u0435\u0433\u0434\u0435.","Ah\xED fuera es uno contra uno. No hay donde esconderse.","Da drau\xDFen geht es eins gegen eins. Verstecken geht nicht.","\u041D\u0430 \u043A\u043E\u0440\u0442\u0456 \u043E\u0434\u0438\u043D \u043D\u0430 \u043E\u0434\u0438\u043D. \u0421\u0445\u043E\u0432\u0430\u0442\u0438\u0441\u044F \u043D\u0456\u0434\u0435.","Tam jest jeden na jednego. Nie ma gdzie si\u0119 schowa\u0107."],"Serena Williams":["A champion is defined\u2026 by how they can recover when they fall.","\u0427\u0435\u043C\u043F\u0438\u043E\u043D\u0430 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u0442\u043E, \u043A\u0430\u043A \u043E\u043D \u043F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u0430\u0434\u0435\u043D\u0438\u044F.","A un campe\xF3n lo define c\xF3mo se recupera cuando cae.","Einen Champion macht aus, wie er nach einem Sturz zur\xFCckkommt.","\u0427\u0435\u043C\u043F\u0456\u043E\u043D\u0430 \u0432\u0438\u0437\u043D\u0430\u0447\u0430\u0454 \u0442\u0435, \u044F\u043A \u0432\u0456\u043D \u043F\u0456\u0434\u0432\u043E\u0434\u0438\u0442\u044C\u0441\u044F \u043F\u0456\u0441\u043B\u044F \u043F\u0430\u0434\u0456\u043D\u043D\u044F.","Mistrza okre\u015Bla to, jak podnosi si\u0119 po upadku."],"Martina Navratilova":["The mark of great sportsmen is\u2026 how good they are at their worst.","\u0412\u0435\u043B\u0438\u043A\u0438\u0445 \u0441\u043F\u043E\u0440\u0442\u0441\u043C\u0435\u043D\u043E\u0432 \u0432\u0438\u0434\u043D\u043E \u043F\u043E \u0442\u043E\u043C\u0443, \u043A\u0430\u043A \u043E\u043D\u0438 \u0438\u0433\u0440\u0430\u044E\u0442 \u0432 \u0445\u0443\u0434\u0448\u0438\u0439 \u0434\u0435\u043D\u044C.","A los grandes se les reconoce por c\xF3mo juegan en su peor d\xEDa.","Gro\xDFe Sportler erkennt man daran, wie gut sie am schlechtesten Tag sind.","\u0412\u0435\u043B\u0438\u043A\u0438\u0445 \u0432\u0438\u0434\u043D\u043E \u0437 \u0442\u043E\u0433\u043E, \u044F\u043A \u0432\u043E\u043D\u0438 \u0433\u0440\u0430\u044E\u0442\u044C \u0443 \u043D\u0430\u0439\u0433\u0456\u0440\u0448\u0438\u0439 \u0434\u0435\u043D\u044C.","Wielkich poznaje si\u0119 po tym, jak graj\u0105 w najgorszy dzie\u0144."],"Rafael Nadal":["I think doubts are good. Doubts let you work the proper way.","\u0414\u0443\u043C\u0430\u044E, \u0441\u043E\u043C\u043D\u0435\u043D\u0438\u044F \u043F\u043E\u043B\u0435\u0437\u043D\u044B. \u041E\u043D\u0438 \u0437\u0430\u0441\u0442\u0430\u0432\u043B\u044F\u044E\u0442 \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E.","Creo que las dudas son buenas. Te hacen trabajar como es debido.","Ich glaube, Zweifel sind gut. Durch sie arbeitet man richtig.","\u0414\u0443\u043C\u0430\u044E, \u0441\u0443\u043C\u043D\u0456\u0432\u0438 \u043A\u043E\u0440\u0438\u0441\u043D\u0456. \u0412\u043E\u043D\u0438 \u0437\u043C\u0443\u0448\u0443\u044E\u0442\u044C \u043F\u0440\u0430\u0446\u044E\u0432\u0430\u0442\u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E.","My\u015Bl\u0119, \u017Ce w\u0105tpliwo\u015Bci s\u0105 dobre. Dzi\u0119ki nim pracujesz jak nale\u017Cy."],"Roger Federer":["I had to work very hard to make it look easy.","\u041C\u043D\u0435 \u043F\u0440\u0438\u0448\u043B\u043E\u0441\u044C \u043E\u0447\u0435\u043D\u044C \u043C\u043D\u043E\u0433\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C, \u0447\u0442\u043E\u0431\u044B \u0432\u0441\u0451 \u0432\u044B\u0433\u043B\u044F\u0434\u0435\u043B\u043E \u043B\u0435\u0433\u043A\u043E.","Tuve que trabajar much\xEDsimo para que pareciera f\xE1cil.","Ich musste sehr hart arbeiten, damit es leicht aussieht.","\u041C\u0435\u043D\u0456 \u0434\u043E\u0432\u0435\u043B\u043E\u0441\u044F \u0434\u0443\u0436\u0435 \u0431\u0430\u0433\u0430\u0442\u043E \u043F\u0440\u0430\u0446\u044E\u0432\u0430\u0442\u0438, \u0449\u043E\u0431 \u0443\u0441\u0435 \u0437\u0434\u0430\u0432\u0430\u043B\u043E\u0441\u044F \u043B\u0435\u0433\u043A\u0438\u043C.","Musia\u0142em bardzo ci\u0119\u017Cko pracowa\u0107, \u017Ceby wygl\u0105da\u0142o to na \u0142atwe."],"Steffi Graf":["[Losing] makes you realize how difficult it is to win.","\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u044F \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442, \u043A\u0430\u043A \u0442\u0440\u0443\u0434\u043D\u043E \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0442\u044C.","Perder te hace ver lo dif\xEDcil que es ganar.","Niederlagen zeigen dir, wie schwer das Gewinnen ist.","\u041F\u043E\u0440\u0430\u0437\u043A\u0438 \u043F\u043E\u043A\u0430\u0437\u0443\u044E\u0442\u044C, \u044F\u043A \u0432\u0430\u0436\u043A\u043E \u043F\u0435\u0440\u0435\u043C\u0430\u0433\u0430\u0442\u0438.","Pora\u017Cki pokazuj\u0105, jak trudno jest wygra\u0107."],"Iga Swiatek":["It\u2019s going to come back if you\u2019re going to work hard.","\u0412\u0441\u0451 \u0432\u0435\u0440\u043D\u0451\u0442\u0441\u044F, \u0435\u0441\u043B\u0438 \u043C\u043D\u043E\u0433\u043E \u0440\u0430\u0431\u043E\u0442\u0430\u0442\u044C.","Todo vuelve si trabajas duro.","Es kommt zur\xFCck, wenn man hart arbeitet.","\u0423\u0441\u0435 \u043F\u043E\u0432\u0435\u0440\u043D\u0435\u0442\u044C\u0441\u044F, \u044F\u043A\u0449\u043E \u0431\u0430\u0433\u0430\u0442\u043E \u043F\u0440\u0430\u0446\u044E\u0432\u0430\u0442\u0438.","To wr\xF3ci, je\u015Bli b\u0119dziesz ci\u0119\u017Cko pracowa\u0107."],"Novak Djokovic":["It\u2019s not a gift. It\u2019s something that comes with work.","\u042D\u0442\u043E \u043D\u0435 \u0434\u0430\u0440. \u042D\u0442\u043E \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u0441 \u0440\u0430\u0431\u043E\u0442\u043E\u0439.","No es un don. Es algo que llega con el trabajo.","Das ist keine Gabe. Das kommt durch Arbeit.","\u0426\u0435 \u043D\u0435 \u0434\u0430\u0440. \u0426\u0435 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442\u044C \u0456\u0437 \u043F\u0440\u0430\u0446\u0435\u044E.","To nie dar. To przychodzi z prac\u0105."],"Justine Henin":["I\u2019m not afraid of anyone, but sometimes I\u2019m afraid of myself.","\u042F \u043D\u0438\u043A\u043E\u0433\u043E \u043D\u0435 \u0431\u043E\u044E\u0441\u044C, \u043D\u043E \u0438\u043D\u043E\u0433\u0434\u0430 \u0431\u043E\u044E\u0441\u044C \u0441\u0430\u043C\u0443 \u0441\u0435\u0431\u044F.","No temo a nadie, pero a veces me temo a m\xED misma.","Ich habe vor niemandem Angst, nur manchmal vor mir selbst.","\u042F \u043D\u0456\u043A\u043E\u0433\u043E \u043D\u0435 \u0431\u043E\u044E\u0441\u044F, \u0430\u043B\u0435 \u0456\u043D\u043E\u0434\u0456 \u0431\u043E\u044E\u0441\u044F \u0441\u0430\u043C\u0430 \u0441\u0435\u0431\u0435.","Nie boj\u0119 si\u0119 nikogo, ale czasem boj\u0119 si\u0119 samej siebie."],"Stan Wawrinka":["We need to keep fighting in order to improve.","\u0427\u0442\u043E\u0431\u044B \u0440\u0430\u0441\u0442\u0438, \u043D\u0443\u0436\u043D\u043E \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0430\u0442\u044C \u0431\u043E\u0440\u043E\u0442\u044C\u0441\u044F.","Hay que seguir luchando para mejorar.","Wir m\xFCssen weiterk\xE4mpfen, um besser zu werden.","\u0429\u043E\u0431 \u0437\u0440\u043E\u0441\u0442\u0430\u0442\u0438, \u0442\u0440\u0435\u0431\u0430 \u0431\u043E\u0440\u043E\u0442\u0438\u0441\u044F \u0434\u0430\u043B\u0456.","Trzeba dalej walczy\u0107, \u017Ceby by\u0107 lepszym."],"Ken Rosewall":["All is lost if the mind is not controlling every move.","\u0412\u0441\u0451 \u043F\u0440\u043E\u043F\u0430\u043B\u043E, \u0435\u0441\u043B\u0438 \u0433\u043E\u043B\u043E\u0432\u0430 \u043D\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u0442 \u043A\u0430\u0436\u0434\u044B\u043C \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0435\u043C.","Todo est\xE1 perdido si la mente no controla cada movimiento.","Alles ist verloren, wenn der Kopf nicht jede Bewegung steuert.","\u0423\u0441\u0435 \u0432\u0442\u0440\u0430\u0447\u0435\u043D\u043E, \u044F\u043A\u0449\u043E \u0433\u043E\u043B\u043E\u0432\u0430 \u043D\u0435 \u043A\u0435\u0440\u0443\u0454 \u043A\u043E\u0436\u043D\u0438\u043C \u0440\u0443\u0445\u043E\u043C.","Wszystko stracone, je\u015Bli g\u0142owa nie kontroluje ka\u017Cdego ruchu."],"Ash Barty":["There\u2019s no right way, there\u2019s no wrong way, there\u2019s just my way.","\u041D\u0435\u0442 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u043F\u0443\u0442\u0438 \u0438 \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0433\u043E. \u0415\u0441\u0442\u044C \u043C\u043E\u0439.","No hay camino correcto ni incorrecto, solo el m\xEDo.","Es gibt keinen richtigen und keinen falschen Weg, nur meinen.","\u041D\u0435\u043C\u0430\u0454 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0433\u043E \u0448\u043B\u044F\u0445\u0443 \u0439 \u043D\u0435\u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u043E\u0433\u043E. \u0404 \u043C\u0456\u0439.","Nie ma dobrej ani z\u0142ej drogi. Jest moja droga."],"Stefan Edberg":["If you serve well, your volleys are going to be so much easier.","\u0415\u0441\u043B\u0438 \u0445\u043E\u0440\u043E\u0448\u043E \u043F\u043E\u0434\u0430\u0451\u0448\u044C, \u0438\u0433\u0440\u0430\u0442\u044C \u0441 \u043B\u0451\u0442\u0430 \u043D\u0430\u043C\u043D\u043E\u0433\u043E \u043B\u0435\u0433\u0447\u0435.","Si sacas bien, las voleas ser\xE1n mucho m\xE1s f\xE1ciles.","Wenn du gut aufschl\xE4gst, werden die Volleys viel leichter.","\u042F\u043A\u0449\u043E \u0434\u043E\u0431\u0440\u0435 \u043F\u043E\u0434\u0430\u0454\u0448, \u0433\u0440\u0430\u0442\u0438 \u0437 \u043B\u044C\u043E\u0442\u0443 \u043D\u0430\u0431\u0430\u0433\u0430\u0442\u043E \u043B\u0435\u0433\u0448\u0435.","Je\u015Bli dobrze serwujesz, woleje s\u0105 du\u017Co \u0142atwiejsze."],"Carlos Alcaraz":["You have to find the right balance.","\u041D\u0443\u0436\u043D\u043E \u043D\u0430\u0439\u0442\u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u044B\u0439 \u0431\u0430\u043B\u0430\u043D\u0441.","Hay que encontrar el equilibrio justo.","Man muss die richtige Balance finden.","\u0422\u0440\u0435\u0431\u0430 \u0437\u043D\u0430\u0439\u0442\u0438 \u043F\u0440\u0430\u0432\u0438\u043B\u044C\u043D\u0438\u0439 \u0431\u0430\u043B\u0430\u043D\u0441.","Trzeba znale\u017A\u0107 w\u0142a\u015Bciw\u0105 r\xF3wnowag\u0119."],"Lleyton Hewitt":["I was taking it one match at a time.","\u042F \u0434\u0443\u043C\u0430\u043B \u0442\u043E\u043B\u044C\u043A\u043E \u043E\u0431 \u043E\u0434\u043D\u043E\u043C \u043C\u0430\u0442\u0447\u0435 \u0437\u0430 \u0440\u0430\u0437.","Iba partido a partido.","Ich habe von Match zu Match gedacht.","\u042F \u0434\u0443\u043C\u0430\u0432 \u043B\u0438\u0448\u0435 \u043F\u0440\u043E \u043E\u0434\u0438\u043D \u043C\u0430\u0442\u0447 \u0437\u0430 \u0440\u0430\u0437.","My\u015Bla\u0142em tylko o jednym meczu naraz."],"Martina Hingis":["I had to beat them with my mind.","\u041C\u043D\u0435 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u043B\u043E\u0441\u044C \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0442\u044C \u0438\u0445 \u0433\u043E\u043B\u043E\u0432\u043E\u0439.","Ten\xEDa que ganarles con la cabeza.","Ich musste sie mit dem Kopf schlagen.","\u041C\u0435\u043D\u0456 \u0434\u043E\u0432\u043E\u0434\u0438\u043B\u043E\u0441\u044F \u043F\u0435\u0440\u0435\u043C\u0430\u0433\u0430\u0442\u0438 \u0457\u0445 \u0433\u043E\u043B\u043E\u0432\u043E\u044E.","Musia\u0142am wygrywa\u0107 z nimi g\u0142ow\u0105."]},yo={"John Isner":["Use all your height: hit the serve at the highest point you can reach.","\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0432\u0435\u0441\u044C \u0440\u043E\u0441\u0442: \u0431\u0435\u0439 \u043F\u043E\u0434\u0430\u0447\u0443 \u0432 \u0441\u0430\u043C\u043E\u0439 \u0432\u044B\u0441\u043E\u043A\u043E\u0439 \u0442\u043E\u0447\u043A\u0435.","Usa toda tu altura: saca en el punto m\xE1s alto.","Nutze deine ganze Gr\xF6\xDFe: Triff den Aufschlag am h\xF6chsten Punkt.","\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u043E\u0432\u0443\u0439 \u0443\u0432\u0435\u0441\u044C \u0437\u0440\u0456\u0441\u0442: \u0431\u0438\u0439 \u043F\u043E\u0434\u0430\u0447\u0443 \u0432 \u043D\u0430\u0439\u0432\u0438\u0449\u0456\u0439 \u0442\u043E\u0447\u0446\u0456.","Wykorzystaj ca\u0142y wzrost: serwuj w najwy\u017Cszym punkcie."],"Elena Rybakina":["Same calm rhythm on every serve, whatever the score.","\u041E\u0434\u0438\u043D \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u044B\u0439 \u0440\u0438\u0442\u043C \u043D\u0430 \u043A\u0430\u0436\u0434\u043E\u0439 \u043F\u043E\u0434\u0430\u0447\u0435, \u043A\u0430\u043A\u043E\u0439 \u0431\u044B \u043D\u0438 \u0431\u044B\u043B \u0441\u0447\u0451\u0442.","El mismo ritmo tranquilo en cada saque, sea cual sea el marcador.","Bei jedem Aufschlag derselbe ruhige Rhythmus, egal wie es steht.","\u041E\u0434\u0438\u043D \u0441\u043F\u043E\u043A\u0456\u0439\u043D\u0438\u0439 \u0440\u0438\u0442\u043C \u043D\u0430 \u043A\u043E\u0436\u043D\u0456\u0439 \u043F\u043E\u0434\u0430\u0447\u0456, \u0445\u043E\u0447 \u0431\u0438 \u044F\u043A\u0438\u0439 \u0440\u0430\u0445\u0443\u043D\u043E\u043A.","Ten sam spokojny rytm przy ka\u017Cdym serwisie, bez wzgl\u0119du na wynik."],"Victoria Azarenka":["Take the ball early and stay close to the baseline.","\u0412\u0441\u0442\u0440\u0435\u0447\u0430\u0439 \u043C\u044F\u0447 \u0440\u0430\u043D\u044C\u0448\u0435 \u0438 \u043D\u0435 \u043E\u0442\u0445\u043E\u0434\u0438 \u043E\u0442 \u0437\u0430\u0434\u043D\u0435\u0439 \u043B\u0438\u043D\u0438\u0438.","Toma la bola pronto y no te alejes de la l\xEDnea de fondo.","Nimm den Ball fr\xFCh und bleib nah an der Grundlinie.","\u0417\u0443\u0441\u0442\u0440\u0456\u0447\u0430\u0439 \u043C\u2019\u044F\u0447 \u0440\u0430\u043D\u0456\u0448\u0435 \u0439 \u043D\u0435 \u0432\u0456\u0434\u0445\u043E\u0434\u044C \u0432\u0456\u0434 \u0437\u0430\u0434\u043D\u044C\u043E\u0457 \u043B\u0456\u043D\u0456\u0457.","Uderzaj wcze\u015Bnie i trzymaj si\u0119 blisko linii ko\u0144cowej."],"Patrick Rafter":["Come in behind your shot and split-step before the volley.","\u0412\u044B\u0445\u043E\u0434\u0438 \u043A \u0441\u0435\u0442\u043A\u0435 \u0437\u0430 \u0441\u0432\u043E\u0438\u043C \u0443\u0434\u0430\u0440\u043E\u043C \u0438 \u0434\u0435\u043B\u0430\u0439 \u0440\u0430\u0437\u043D\u043E\u0436\u043A\u0443 \u043F\u0435\u0440\u0435\u0434 \u043C\u044F\u0447\u043E\u043C.","Sube tras tu golpe y haz el split-step antes de volear.","R\xFCcke hinter deinem Schlag auf und mach vor dem Volley den Split-Step.","\u0412\u0438\u0445\u043E\u0434\u044C \u0434\u043E \u0441\u0456\u0442\u043A\u0438 \u0437\u0430 \u0441\u0432\u043E\u0457\u043C \u0443\u0434\u0430\u0440\u043E\u043C \u0456 \u0440\u043E\u0431\u0438 \u0440\u043E\u0437\u043D\u0456\u0436\u043A\u0443 \u043F\u0435\u0440\u0435\u0434 \u043C\u2019\u044F\u0447\u0435\u043C.","Id\u017A do siatki za swoim uderzeniem i zr\xF3b split-step przed wolejem."],"Jana Novotna":["Soft grip, short swing: let the ball come to the strings.","\u041C\u044F\u0433\u043A\u0430\u044F \u0445\u0432\u0430\u0442\u043A\u0430, \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043C\u0430\u0445: \u043F\u0443\u0441\u0442\u044C \u043C\u044F\u0447 \u0441\u0430\u043C \u043F\u0440\u0438\u0434\u0451\u0442 \u043D\u0430 \u0441\u0442\u0440\u0443\u043D\u044B.","Empu\xF1adura suave, gesto corto: deja que la bola llegue a las cuerdas.","Lockerer Griff, kurzer Schwung: Lass den Ball auf die Saiten kommen.","\u041C\u2019\u044F\u043A\u0438\u0439 \u0445\u0432\u0430\u0442, \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043C\u0430\u0445: \u0445\u0430\u0439 \u043C\u2019\u044F\u0447 \u0441\u0430\u043C \u043F\u0440\u0438\u0439\u0434\u0435 \u043D\u0430 \u0441\u0442\u0440\u0443\u043D\u0438.","Lu\u017Any chwyt, kr\xF3tki ruch: niech pi\u0142ka sama przyjdzie na struny."],"Ons Jabeur":["Disguise it: prepare as if for a full swing.","\u041F\u0440\u044F\u0447\u044C \u0443\u0434\u0430\u0440: \u0433\u043E\u0442\u043E\u0432\u044C\u0441\u044F \u0442\u0430\u043A, \u0431\u0443\u0434\u0442\u043E \u0431\u044C\u0451\u0448\u044C \u0441\u043E \u0432\u0441\u0435\u0439 \u0441\u0438\u043B\u044B.","Disimula: prep\xE1rate como para un golpe completo.","Tarne ihn: Hol aus wie f\xFCr einen vollen Schlag.","\u041C\u0430\u0441\u043A\u0443\u0439 \u0443\u0434\u0430\u0440: \u0433\u043E\u0442\u0443\u0439\u0441\u044F \u0442\u0430\u043A, \u043D\u0456\u0431\u0438 \u0431\u2019\u0454\u0448 \u0449\u043E\u0441\u0438\u043B\u0438.","Maskuj: przygotuj si\u0119 jak do pe\u0142nego uderzenia."],"Alexander Bublik":["Surprise is a weapon. Use it before they get used to it.","\u0421\u044E\u0440\u043F\u0440\u0438\u0437 \u0442\u043E\u0436\u0435 \u043E\u0440\u0443\u0436\u0438\u0435. \u041F\u0440\u0438\u043C\u0435\u043D\u044F\u0439, \u043F\u043E\u043A\u0430 \u043A \u043D\u0435\u043C\u0443 \u043D\u0435 \u043F\u0440\u0438\u0432\u044B\u043A\u043B\u0438.","La sorpresa es un arma. \xDAsala antes de que se acostumbren.","\xDCberraschung ist eine Waffe. Nutze sie, bevor man sich daran gew\xF6hnt.","\u0421\u044E\u0440\u043F\u0440\u0438\u0437 \u0442\u0435\u0436 \u0437\u0431\u0440\u043E\u044F. \u0417\u0430\u0441\u0442\u043E\u0441\u043E\u0432\u0443\u0439, \u0434\u043E\u043A\u0438 \u0434\u043E \u043D\u044C\u043E\u0433\u043E \u043D\u0435 \u0437\u0432\u0438\u043A\u043B\u0438.","Zaskoczenie to bro\u0144. U\u017Cyj jej, zanim si\u0119 przyzwyczaj\u0105."],"Marketa Vondrousova":["Let the wrist stay loose and open the racquet face late.","\u0414\u0435\u0440\u0436\u0438 \u043A\u0438\u0441\u0442\u044C \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E\u0439 \u0438 \u0440\u0430\u0441\u043A\u0440\u044B\u0432\u0430\u0439 \u0440\u0430\u043A\u0435\u0442\u043A\u0443 \u0432 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043C\u043E\u043C\u0435\u043D\u0442.","Mu\xF1eca suelta y abre la cara de la raqueta al final.","Handgelenk locker lassen und die Schl\xE4gerfl\xE4che sp\xE4t \xF6ffnen.","\u0422\u0440\u0438\u043C\u0430\u0439 \u043A\u0438\u0441\u0442\u044C \u0432\u0456\u043B\u044C\u043D\u043E\u044E \u0439 \u0440\u043E\u0437\u043A\u0440\u0438\u0432\u0430\u0439 \u0440\u0430\u043A\u0435\u0442\u043A\u0443 \u0432 \u043E\u0441\u0442\u0430\u043D\u043D\u044E \u043C\u0438\u0442\u044C.","Trzymaj nadgarstek lu\u017Ano i otw\xF3rz rakiet\u0119 w ostatniej chwili."],"Andy Murray":["Lob when they are leaning forward, not when you are desperate.","\u0421\u0432\u0435\u0447\u0430 \u0445\u043E\u0440\u043E\u0448\u0430, \u043A\u043E\u0433\u0434\u0430 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A \u0443\u0436\u0435 \u043B\u0435\u0442\u0438\u0442 \u0432\u043F\u0435\u0440\u0451\u0434, \u0430 \u043D\u0435 \u043A\u043E\u0433\u0434\u0430 \u0442\u044B \u0432 \u043E\u0442\u0447\u0430\u044F\u043D\u0438\u0438.","Haz el globo cuando el rival se lanza hacia delante, no por desesperaci\xF3n.","Spiel den Lob, wenn der Gegner nach vorn dr\xE4ngt, nicht aus Verzweiflung.","\u0421\u0432\u0456\u0447\u043A\u0430 \u0434\u043E\u0431\u0440\u0430, \u043A\u043E\u043B\u0438 \u0441\u0443\u043F\u0435\u0440\u043D\u0438\u043A \u0443\u0436\u0435 \u043B\u0435\u0442\u0438\u0442\u044C \u0443\u043F\u0435\u0440\u0435\u0434, \u0430 \u043D\u0435 \u043A\u043E\u043B\u0438 \u0442\u0438 \u0443 \u0432\u0456\u0434\u0447\u0430\u0457.","Lobuj, gdy rywal p\u0119dzi do przodu, a nie z rozpaczy."],"Agnieszka Radwanska":["Use their pace: a short swing and a soft touch are enough.","\u0418\u0441\u043F\u043E\u043B\u044C\u0437\u0443\u0439 \u0447\u0443\u0436\u0443\u044E \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C: \u0445\u0432\u0430\u0442\u0438\u0442 \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0433\u043E \u043C\u0430\u0445\u0430 \u0438 \u043C\u044F\u0433\u043A\u043E\u0433\u043E \u043A\u0430\u0441\u0430\u043D\u0438\u044F.","Aprovecha su velocidad: basta un gesto corto y suave.","Nutze ihr Tempo: Ein kurzer Schwung und Gef\xFChl reichen.","\u0412\u0438\u043A\u043E\u0440\u0438\u0441\u0442\u043E\u0432\u0443\u0439 \u0447\u0443\u0436\u0443 \u0448\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C: \u0434\u043E\u0441\u0438\u0442\u044C \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0433\u043E \u043C\u0430\u0445\u0443 \u0439 \u043C\u2019\u044F\u043A\u043E\u0433\u043E \u0434\u043E\u0442\u0438\u043A\u0443.","Wykorzystaj ich tempo: wystarczy kr\xF3tki ruch i mi\u0119kki dotyk."]},Or={path:["Swing path: film a slow swing and repeat it ten times without a ball.","\u0422\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044F: \u0441\u043D\u0438\u043C\u0438 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0439 \u043C\u0430\u0445 \u043D\u0430 \u0432\u0438\u0434\u0435\u043E \u0438 \u043F\u043E\u0432\u0442\u043E\u0440\u0438 \u0434\u0435\u0441\u044F\u0442\u044C \u0440\u0430\u0437 \u0431\u0435\u0437 \u043C\u044F\u0447\u0430.","Trayectoria: graba un gesto lento y rep\xEDtelo diez veces sin bola.","Schwungbahn: Film einen langsamen Schwung und wiederhole ihn zehnmal ohne Ball.","\u0422\u0440\u0430\u0454\u043A\u0442\u043E\u0440\u0456\u044F: \u0437\u043D\u0456\u043C\u0438 \u043F\u043E\u0432\u0456\u043B\u044C\u043D\u0438\u0439 \u043C\u0430\u0445 \u043D\u0430 \u0432\u0456\u0434\u0435\u043E \u0439 \u043F\u043E\u0432\u0442\u043E\u0440\u0438 \u0434\u0435\u0441\u044F\u0442\u044C \u0440\u0430\u0437\u0456\u0432 \u0431\u0435\u0437 \u043C\u2019\u044F\u0447\u0430.","Tor ruchu: nagraj powolny ruch i powt\xF3rz go dziesi\u0119\u0107 razy bez pi\u0142ki."],angle_up:["Angle: start the racquet lower and brush up the back of the ball.","\u0423\u0433\u043E\u043B: \u043D\u0430\u0447\u0438\u043D\u0430\u0439 \u043D\u0438\u0436\u0435 \u043C\u044F\u0447\u0430 \u0438 \u0432\u0435\u0434\u0438 \u0440\u0430\u043A\u0435\u0442\u043A\u0443 \u0432\u0432\u0435\u0440\u0445.","\xC1ngulo: empieza m\xE1s abajo y cepilla la bola hacia arriba.","Winkel: Beginne tiefer und zieh den Schl\xE4ger am Ball nach oben.","\u041A\u0443\u0442: \u043F\u043E\u0447\u0438\u043D\u0430\u0439 \u043D\u0438\u0436\u0447\u0435 \u043C\u2019\u044F\u0447\u0430 \u0439 \u0432\u0435\u0434\u0438 \u0440\u0430\u043A\u0435\u0442\u043A\u0443 \u0432\u0433\u043E\u0440\u0443.","K\u0105t: zacznij ni\u017Cej i prowad\u017A rakiet\u0119 w g\xF3r\u0119 po pi\u0142ce."],angle_down:["Angle: start higher and swing down through the ball.","\u0423\u0433\u043E\u043B: \u043D\u0430\u0447\u0438\u043D\u0430\u0439 \u0432\u044B\u0448\u0435 \u0438 \u0432\u0435\u0434\u0438 \u0440\u0430\u043A\u0435\u0442\u043A\u0443 \u0432\u043D\u0438\u0437 \u0447\u0435\u0440\u0435\u0437 \u043C\u044F\u0447.","\xC1ngulo: empieza m\xE1s arriba y baja a trav\xE9s de la bola.","Winkel: Beginne h\xF6her und schwing abw\xE4rts durch den Ball.","\u041A\u0443\u0442: \u043F\u043E\u0447\u0438\u043D\u0430\u0439 \u0432\u0438\u0449\u0435 \u0439 \u0432\u0435\u0434\u0438 \u0440\u0430\u043A\u0435\u0442\u043A\u0443 \u0432\u043D\u0438\u0437 \u043A\u0440\u0456\u0437\u044C \u043C\u2019\u044F\u0447.","K\u0105t: zacznij wy\u017Cej i prowad\u017A rakiet\u0119 w d\xF3\u0142 przez pi\u0142k\u0119."],angle_flat:["Angle: too steep. Send the racquet more forward, towards the net.","\u0423\u0433\u043E\u043B: \u0441\u043B\u0438\u0448\u043A\u043E\u043C \u043A\u0440\u0443\u0442\u043E. \u0412\u0435\u0434\u0438 \u0440\u0430\u043A\u0435\u0442\u043A\u0443 \u0431\u043E\u043B\u044C\u0448\u0435 \u0432\u043F\u0435\u0440\u0451\u0434, \u043A \u0441\u0435\u0442\u043A\u0435.","\xC1ngulo: demasiado vertical. Lleva la raqueta m\xE1s hacia delante, hacia la red.","Winkel: zu steil. F\xFChr den Schl\xE4ger mehr nach vorn, Richtung Netz.","\u041A\u0443\u0442: \u043D\u0430\u0434\u0442\u043E \u043A\u0440\u0443\u0442\u043E. \u0412\u0435\u0434\u0438 \u0440\u0430\u043A\u0435\u0442\u043A\u0443 \u0431\u0456\u043B\u044C\u0448\u0435 \u0432\u043F\u0435\u0440\u0435\u0434, \u0434\u043E \u0441\u0456\u0442\u043A\u0438.","K\u0105t: zbyt stromo. Prowad\u017A rakiet\u0119 bardziej do przodu, w stron\u0119 siatki."],pace_up:["Speed: relax the grip, then accelerate just before the ball.","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C: \u0440\u0430\u0441\u0441\u043B\u0430\u0431\u044C \u0445\u0432\u0430\u0442 \u0438 \u0443\u0441\u043A\u043E\u0440\u044F\u0439\u0441\u044F \u043F\u0440\u044F\u043C\u043E \u043F\u0435\u0440\u0435\u0434 \u043C\u044F\u0447\u043E\u043C.","Velocidad: relaja la mano y acelera justo antes de la bola.","Tempo: Griff lockern und erst kurz vor dem Ball beschleunigen.","\u0428\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C: \u0440\u043E\u0437\u0441\u043B\u0430\u0431 \u0445\u0432\u0430\u0442 \u0456 \u043F\u0440\u0438\u0441\u043A\u043E\u0440\u044E\u0439\u0441\u044F \u043F\u0440\u043E\u0441\u0442\u043E \u043F\u0435\u0440\u0435\u0434 \u043C\u2019\u044F\u0447\u0435\u043C.","Pr\u0119dko\u015B\u0107: rozlu\u017Anij chwyt i przyspiesz tu\u017C przed pi\u0142k\u0105."],pace_down:["Speed: take twenty percent off. Control comes first.","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C: \u0443\u0431\u0430\u0432\u044C \u043F\u0440\u043E\u0446\u0435\u043D\u0442\u043E\u0432 \u0434\u0432\u0430\u0434\u0446\u0430\u0442\u044C. \u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C.","Velocidad: quita un veinte por ciento. Primero, el control.","Tempo: Nimm zwanzig Prozent raus. Erst kommt die Kontrolle.","\u0428\u0432\u0438\u0434\u043A\u0456\u0441\u0442\u044C: \u0437\u043C\u0435\u043D\u0448 \u0432\u0456\u0434\u0441\u043E\u0442\u043A\u0456\u0432 \u043D\u0430 \u0434\u0432\u0430\u0434\u0446\u044F\u0442\u044C. \u0421\u043F\u0435\u0440\u0448\u0443 \u043A\u043E\u043D\u0442\u0440\u043E\u043B\u044C.","Pr\u0119dko\u015B\u0107: odejmij dwadzie\u015Bcia procent. Najpierw kontrola."],finish:["Follow-through: don\u2019t stop at the ball, finish the swing.","\u041F\u0440\u043E\u0432\u043E\u0434\u043A\u0430: \u043D\u0435 \u043E\u0441\u0442\u0430\u043D\u0430\u0432\u043B\u0438\u0432\u0430\u0439\u0441\u044F \u043D\u0430 \u043C\u044F\u0447\u0435, \u0434\u043E\u0432\u0435\u0434\u0438 \u043C\u0430\u0445 \u0434\u043E \u043A\u043E\u043D\u0446\u0430.","Terminaci\xF3n: no te pares en la bola, acaba el gesto.","Ausschwung: Nicht am Ball stoppen, den Schwung zu Ende f\xFChren.","\u041F\u0440\u043E\u0432\u043E\u0434\u043A\u0430: \u043D\u0435 \u0437\u0443\u043F\u0438\u043D\u044F\u0439\u0441\u044F \u043D\u0430 \u043C\u2019\u044F\u0447\u0456, \u0434\u043E\u0432\u0435\u0434\u0438 \u043C\u0430\u0445 \u0434\u043E \u043A\u0456\u043D\u0446\u044F.","Wyko\u0144czenie: nie zatrzymuj si\u0119 na pi\u0142ce, doko\u0144cz ruch."],tempo:["Timing: prepare earlier, so that you never have to rush.","\u0420\u0438\u0442\u043C: \u0433\u043E\u0442\u043E\u0432\u044C \u0437\u0430\u043C\u0430\u0445 \u0440\u0430\u043D\u044C\u0448\u0435, \u0447\u0442\u043E\u0431\u044B \u043D\u0435 \u0441\u043F\u0435\u0448\u0438\u0442\u044C.","Ritmo: prep\xE1rate antes para no ir con prisa.","Timing: Fr\xFCher ausholen, dann musst du nie hetzen.","\u0420\u0438\u0442\u043C: \u0433\u043E\u0442\u0443\u0439 \u0437\u0430\u043C\u0430\u0445 \u0440\u0430\u043D\u0456\u0448\u0435, \u0449\u043E\u0431 \u043D\u0435 \u043F\u043E\u0441\u043F\u0456\u0448\u0430\u0442\u0438.","Rytm: przygotuj si\u0119 wcze\u015Bniej, \u017Ceby si\u0119 nie spieszy\u0107."]};var Fn=["en","ru","es","de","uk","pl"],Nn={title:["Santa vs. your swing","\u0414\u0435\u0434 \u041C\u043E\u0440\u043E\u0437 \u043F\u0440\u043E\u0442\u0438\u0432 \u0442\u0432\u043E\u0435\u0433\u043E \u0443\u0434\u0430\u0440\u0430","Pap\xE1 Noel contra tu golpe","Weihnachtsmann gegen deinen Schlag"],h:["Which shot do you want for New Year?","\u041A\u0430\u043A\u043E\u0439 \u0443\u0434\u0430\u0440 \u0437\u0430\u0433\u0430\u0434\u0430\u0435\u0448\u044C \u043D\u0430 \u041D\u043E\u0432\u044B\u0439 \u0433\u043E\u0434?","\xBFQu\xE9 golpe pides para A\xF1o Nuevo?","Welchen Schlag w\xFCnschst du dir zum neuen Jahr?"],sub:["Don\u2019t say it. Swing your phone like a racquet and Santa will guess.","\u041D\u0435 \u0433\u043E\u0432\u043E\u0440\u0438 \u0432\u0441\u043B\u0443\u0445. \u0412\u0437\u043C\u0430\u0445\u043D\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u043E\u043C, \u043A\u0430\u043A \u0440\u0430\u043A\u0435\u0442\u043A\u043E\u0439, \u0438 \u0414\u0435\u0434 \u041C\u043E\u0440\u043E\u0437 \u0443\u0433\u0430\u0434\u0430\u0435\u0442.","No lo digas. Mueve el m\xF3vil como una raqueta y Pap\xE1 Noel lo adivinar\xE1.","Nicht verraten. Schwing dein Handy wie einen Schl\xE4ger, der Weihnachtsmann err\xE4t ihn."],from:["Your friend just got a present: {x}. Your turn to swing.","\u0422\u0432\u043E\u0435\u043C\u0443 \u0434\u0440\u0443\u0433\u0443 \u0443\u0436\u0435 \u0434\u043E\u0441\u0442\u0430\u043B\u0441\u044F \u043F\u043E\u0434\u0430\u0440\u043E\u043A: {x}. \u0422\u0435\u043F\u0435\u0440\u044C \u0442\u0432\u043E\u0439 \u0443\u0434\u0430\u0440.","Tu amigo ya tiene regalo: {x}. Ahora te toca a ti.","Dein Freund hat schon ein Geschenk: {x}. Jetzt bist du dran."],right:["Right-handed","\u041F\u0440\u0430\u0432\u0448\u0430","Diestro","Rechtsh\xE4nder"],left:["Left-handed","\u041B\u0435\u0432\u0448\u0430","Zurdo","Linksh\xE4nder"],go:["Walk on court","\u0412\u044B\u0439\u0442\u0438 \u043D\u0430 \u043A\u043E\u0440\u0442","Salir a la pista","Auf den Platz"],safe:["Your phone will ask for motion access. Hold on tight: Santa doesn\u2019t do screen repairs.","\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u0441\u043F\u0440\u043E\u0441\u0438\u0442 \u0434\u043E\u0441\u0442\u0443\u043F \u043A \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044E. \u0414\u0435\u0440\u0436\u0438 \u043A\u0440\u0435\u043F\u043A\u043E: \u044D\u043A\u0440\u0430\u043D\u044B \u0414\u0435\u0434 \u041C\u043E\u0440\u043E\u0437 \u043D\u0435 \u0447\u0438\u043D\u0438\u0442.","El m\xF3vil pedir\xE1 acceso al movimiento. Ag\xE1rralo fuerte: Pap\xE1 Noel no repara pantallas.","Das Handy fragt nach Bewegungszugriff. Gut festhalten: Displays repariert der Weihnachtsmann nicht."],rh:["Ready position","\u041F\u0440\u0438\u043C\u0438 \u0441\u0442\u043E\u0439\u043A\u0443","En posici\xF3n","Grundstellung"],rp:["Hold the phone like a racquet handle: top up, screen facing you. Freeze for a second.","\u0414\u0435\u0440\u0436\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u043A\u0430\u043A \u0440\u0443\u0447\u043A\u0443 \u0440\u0430\u043A\u0435\u0442\u043A\u0438: \u0432\u0435\u0440\u0445\u043E\u043C \u0432\u0432\u0435\u0440\u0445, \u044D\u043A\u0440\u0430\u043D\u043E\u043C \u043A \u0441\u0435\u0431\u0435. \u0417\u0430\u043C\u0440\u0438 \u043D\u0430 \u0441\u0435\u043A\u0443\u043D\u0434\u0443.","Coge el m\xF3vil como el mango de la raqueta: hacia arriba y con la pantalla hacia ti. Quieto un segundo.","Halte das Handy wie einen Schl\xE4gergriff: oben ist oben, Display zu dir. Kurz stillhalten."],rup:["Point the phone up, screen facing you.","\u041F\u043E\u0434\u043D\u0438\u043C\u0438 \u0442\u0435\u043B\u0435\u0444\u043E\u043D \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E, \u044D\u043A\u0440\u0430\u043D\u043E\u043C \u043A \u0441\u0435\u0431\u0435.","Pon el m\xF3vil vertical, con la pantalla hacia ti.","Halte das Handy senkrecht, Display zu dir."],hit:["Swing!","\u0411\u0435\u0439!","\xA1Dale!","Schlag!"],hp:["The whole shot: backswing, contact, follow-through.","\u0412\u0435\u0441\u044C \u0443\u0434\u0430\u0440 \u0446\u0435\u043B\u0438\u043A\u043E\u043C: \u0437\u0430\u043C\u0430\u0445, \u043C\u044F\u0447, \u043F\u0440\u043E\u0432\u043E\u0434\u043A\u0430.","El golpe entero: preparaci\xF3n, impacto y final.","Der ganze Schlag: Ausholen, Treffpunkt, Ausschwung."],manual:["Pick a shot without swinging","\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0443\u0434\u0430\u0440 \u0431\u0435\u0437 \u0432\u0437\u043C\u0430\u0445\u0430","Elegir golpe sin moverme","Schlag ohne Schwung w\xE4hlen"],replay:["Santa checks the replay","\u0414\u0435\u0434 \u041C\u043E\u0440\u043E\u0437 \u0441\u043C\u043E\u0442\u0440\u0438\u0442 \u043F\u043E\u0432\u0442\u043E\u0440","Pap\xE1 Noel revisa la repetici\xF3n","Der Weihnachtsmann pr\xFCft die Wiederholung"],speed:["racquet rotation","\u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u0440\u0430\u0449\u0435\u043D\u0438\u044F","velocidad de giro","Drehgeschwindigkeit"],demo:["a textbook example","\u043E\u0431\u0440\u0430\u0437\u0446\u043E\u0432\u044B\u0439 \u0443\u0434\u0430\u0440","un ejemplo de manual","ein Lehrbuchbeispiel"],sure:["No doubt about it: {x}!","\u0421\u043E\u043C\u043D\u0435\u043D\u0438\u0439 \u043D\u0435\u0442: {x}!","Sin duda: \xA1{x}!","Kein Zweifel: {x}!"],unsure:["I say {x}. The reindeer insist on {y}.","\u042F \u0441\u0447\u0438\u0442\u0430\u044E: {x}. \u041E\u043B\u0435\u043D\u0438 \u043D\u0430\u0441\u0442\u0430\u0438\u0432\u0430\u044E\u0442: {y}.","Yo digo: {x}. Los renos insisten: {y}.","Ich sage: {x}. Die Rentiere bestehen auf: {y}."],confess:["Confession accepted: {x}.","\u041F\u0440\u0438\u0437\u043D\u0430\u043D\u0438\u0435 \u043F\u0440\u0438\u043D\u044F\u0442\u043E: {x}.","Confesi\xF3n aceptada: {x}.","Gest\xE4ndnis angenommen: {x}."],wrong:["Santa, that was a different shot","\u0414\u0435\u0434, \u044D\u0442\u043E \u0431\u044B\u043B \u0434\u0440\u0443\u0433\u043E\u0439 \u0443\u0434\u0430\u0440","Pap\xE1 Noel, era otro golpe","Weihnachtsmann, das war ein anderer Schlag"],ph:["Come clean","\u041F\u0440\u0438\u0437\u043D\u0430\u0432\u0430\u0439\u0441\u044F \u0441\u0430\u043C","Confiesa","Gib\u2019s zu"],pp:["Which shot should Santa work on?","\u041A\u0430\u043A\u043E\u0439 \u0443\u0434\u0430\u0440 \u043E\u0442\u0434\u0430\u0442\u044C \u0414\u0435\u0434\u0443 \u041C\u043E\u0440\u043E\u0437\u0443 \u043D\u0430 \u0434\u043E\u0440\u0430\u0431\u043E\u0442\u043A\u0443?","\xBFQu\xE9 golpe le dejamos a Pap\xE1 Noel?","An welchem Schlag soll der Weihnachtsmann arbeiten?"],nos:["Motion sensors aren\u2019t available here. Open the page in Safari or Chrome on a phone, or just pick your shot.","\u0417\u0434\u0435\u0441\u044C \u0434\u0430\u0442\u0447\u0438\u043A\u0438 \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044F \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B. \u041E\u0442\u043A\u0440\u043E\u0439 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u0432 Safari \u0438\u043B\u0438 Chrome \u043D\u0430 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0435 \u0438\u043B\u0438 \u043F\u0440\u043E\u0441\u0442\u043E \u0432\u044B\u0431\u0435\u0440\u0438 \u0443\u0434\u0430\u0440.","Aqu\xED no hay sensores de movimiento. Abre la p\xE1gina en Safari o Chrome en el m\xF3vil, o elige tu golpe.","Hier gibt es keine Bewegungssensoren. \xD6ffne die Seite am Handy in Safari oder Chrome oder w\xE4hle deinen Schlag."],den:["Motion access was denied. Close the tab, reopen it and tap Allow, or just pick your shot.","\u0414\u043E\u0441\u0442\u0443\u043F \u043A \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u044E \u043E\u0442\u043A\u043B\u043E\u043D\u0451\u043D. \u0417\u0430\u043A\u0440\u043E\u0439 \u0432\u043A\u043B\u0430\u0434\u043A\u0443, \u043E\u0442\u043A\u0440\u043E\u0439 \u0441\u043D\u043E\u0432\u0430 \u0438 \u043D\u0430\u0436\u043C\u0438 \xAB\u0420\u0430\u0437\u0440\u0435\u0448\u0438\u0442\u044C\xBB \u0438\u043B\u0438 \u043F\u0440\u043E\u0441\u0442\u043E \u0432\u044B\u0431\u0435\u0440\u0438 \u0443\u0434\u0430\u0440.","Acceso denegado. Cierra la pesta\xF1a, vuelve a abrirla y pulsa Permitir, o elige tu golpe.","Zugriff abgelehnt. Tab schlie\xDFen, neu \xF6ffnen und Erlauben tippen oder einfach den Schlag w\xE4hlen."],sigh:["That wasn\u2019t a shot, that was a sigh. One more time, with feeling!","\u042D\u0442\u043E \u0431\u044B\u043B \u043D\u0435 \u0443\u0434\u0430\u0440, \u0430 \u0442\u044F\u0436\u0451\u043B\u044B\u0439 \u0432\u0437\u0434\u043E\u0445. \u0415\u0449\u0451 \u0440\u0430\u0437, \u0438 \u0441 \u0447\u0443\u0432\u0441\u0442\u0432\u043E\u043C!","Eso no fue un golpe, fue un suspiro. \xA1Otra vez y con ganas!","Das war kein Schlag, das war ein Seufzer. Noch mal, mit Gef\xFChl!"],qs:["Whose version do you want?","\u0412 \u0447\u044C\u0451\u043C \u0438\u0441\u043F\u043E\u043B\u043D\u0435\u043D\u0438\u0438 \u0437\u0430\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u0442\u044C?","\xBFEn versi\xF3n de qui\xE9n?","In wessen Ausf\xFChrung?"],order:["Your New Year present","\u0422\u0432\u043E\u0439 \u043D\u043E\u0432\u043E\u0433\u043E\u0434\u043D\u0438\u0439 \u043F\u043E\u0434\u0430\u0440\u043E\u043A","Tu regalo de A\xF1o Nuevo","Dein Neujahrsgeschenk"],model:["Modelled on","\u041E\u0431\u0440\u0430\u0437\u0435\u0446","Modelo","Vorbild"],bonus:["Plus","\u0418 \u0432 \u043F\u0440\u0438\u0434\u0430\u0447\u0443","Y adem\xE1s","Und dazu"],warr:["Valid for the whole 2027 season. Void without practice. Happy New Year!","\u0414\u0435\u0439\u0441\u0442\u0432\u0443\u0435\u0442 \u0432\u0435\u0441\u044C \u0441\u0435\u0437\u043E\u043D 2027. \u0411\u0435\u0437 \u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043E\u043A \u043D\u0435 \u0440\u0430\u0431\u043E\u0442\u0430\u0435\u0442. \u0421 \u041D\u043E\u0432\u044B\u043C \u0433\u043E\u0434\u043E\u043C!","V\xE1lido toda la temporada 2027. Sin entrenar no funciona. \xA1Feliz A\xF1o Nuevo!","G\xFCltig f\xFCr die ganze Saison 2027. Ohne Training wirkungslos. Frohes neues Jahr!"],share:["Send to a friend","\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u0434\u0440\u0443\u0433\u0443","Enviar a un amigo","An Freunde senden"],pic:["Make a picture","\u0421\u0434\u0435\u043B\u0430\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443","Crear imagen","Bild erstellen"],again:["Swing again","\u0415\u0449\u0451 \u0443\u0434\u0430\u0440","Otro golpe","Noch ein Schlag"],face:["Add my photo","\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C \u043C\u043E\u0451 \u0444\u043E\u0442\u043E","A\xF1adir mi foto","Mein Foto dazu"],send:["Send picture","\u041E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443","Enviar imagen","Bild senden"],hold:["Press and hold the picture to save it. Your photo stays on this phone.","\u0427\u0442\u043E\u0431\u044B \u0441\u043E\u0445\u0440\u0430\u043D\u0438\u0442\u044C, \u043D\u0430\u0436\u043C\u0438 \u0438 \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443. \u0424\u043E\u0442\u043E \u043D\u0435 \u043F\u043E\u043A\u0438\u0434\u0430\u0435\u0442 \u0442\u0435\u043B\u0435\u0444\u043E\u043D.","Mant\xE9n pulsada la imagen para guardarla. Tu foto no sale del m\xF3vil.","Zum Speichern Bild gedr\xFCckt halten. Dein Foto bleibt auf diesem Handy."],close:["Close","\u0417\u0430\u043A\u0440\u044B\u0442\u044C","Cerrar","Schlie\xDFen"],copied:["Copied, paste it to a friend","\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E, \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u044F\u0439 \u0434\u0440\u0443\u0433\u0443","Copiado, p\xE9galo a un amigo","Kopiert, ab an die Freunde"],msg:["Santa gave me \u201C{g}\u201D for my {s}. What will you get?","\u0414\u0435\u0434 \u041C\u043E\u0440\u043E\u0437 \u043F\u043E\u0434\u0430\u0440\u0438\u043B \u043C\u043D\u0435 \xAB{g}\xBB. \u041C\u043E\u0439 \u0443\u0434\u0430\u0440: {s}. \u0410 \u0447\u0442\u043E \u0434\u043E\u0441\u0442\u0430\u043D\u0435\u0442\u0441\u044F \u0442\u0435\u0431\u0435?","Pap\xE1 Noel me ha regalado \xAB{g}\xBB. Mi golpe: {s}. \xBFQu\xE9 te tocar\xE1 a ti?","Der Weihnachtsmann schenkt mir \u201E{g}\u201C. Mein Schlag: {s}. Was bekommst du?"],scan:["Scan it, your turn","\u041D\u0430\u0432\u0435\u0434\u0438 \u043A\u0430\u043C\u0435\u0440\u0443: \u0442\u0432\u043E\u044F \u043E\u0447\u0435\u0440\u0435\u0434\u044C","Escan\xE9alo, te toca","Scannen, du bist dran"]};Object.assign(Nn,{like:["match with","\u0441\u0445\u043E\u0434\u0441\u0442\u0432\u043E","parecido con","\xC4hnlichkeit mit"],tech:["textbook technique","\u0442\u0435\u0445\u043D\u0438\u043A\u0430 \u043F\u043E \u0443\u0447\u0435\u0431\u043D\u0438\u043A\u0443","t\xE9cnica de manual","Lehrbuchtechnik"],m_path:["Swing path","\u0422\u0440\u0430\u0435\u043A\u0442\u043E\u0440\u0438\u044F","Trayectoria","Schwungbahn"],m_angle:["Angle at the ball","\u0423\u0433\u043E\u043B \u0443 \u043C\u044F\u0447\u0430","\xC1ngulo en la bola","Winkel am Ball"],m_pace:["Racquet speed","\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0440\u0430\u043A\u0435\u0442\u043A\u0438","Velocidad","Tempo des Schl\xE4gers"],m_finish:["Follow-through","\u041F\u0440\u043E\u0432\u043E\u0434\u043A\u0430","Terminaci\xF3n","Ausschwung"],m_tempo:["Timing","\u0420\u0438\u0442\u043C \u0437\u0430\u043C\u0430\u0445\u0430","Ritmo","Timing"],you:["you","\u0442\u044B","t\xFA","du"],ideal:["model","\u044D\u0442\u0430\u043B\u043E\u043D","modelo","Vorbild"],next:["Now for the present","\u0410 \u0442\u0435\u043F\u0435\u0440\u044C \u0437\u0430 \u043F\u043E\u0434\u0430\u0440\u043A\u043E\u043C","Y ahora, el regalo","Und jetzt zum Geschenk"],meas:["Model uses a published figure: {x}. The rest is our estimate, so this is a game, not a coach.","\u0412 \u044D\u0442\u0430\u043B\u043E\u043D\u0435 \u0435\u0441\u0442\u044C \u043E\u043F\u0443\u0431\u043B\u0438\u043A\u043E\u0432\u0430\u043D\u043D\u044B\u0439 \u0437\u0430\u043C\u0435\u0440: {x}. \u041E\u0441\u0442\u0430\u043B\u044C\u043D\u043E\u0435 \u043C\u044B \u043F\u0440\u0438\u043A\u0438\u043D\u0443\u043B\u0438 \u043F\u043E \u0441\u0442\u0438\u043B\u044E: \u044D\u0442\u043E \u0438\u0433\u0440\u0430, \u0430 \u043D\u0435 \u0442\u0440\u0435\u043D\u0435\u0440.","El modelo usa un dato publicado: {x}. El resto es estimaci\xF3n: esto es un juego, no un entrenador.","Das Vorbild nutzt einen ver\xF6ffentlichten Wert: {x}. Der Rest ist gesch\xE4tzt: ein Spiel, kein Trainer."],est:["The model is our estimate of this player\u2019s style: it\u2019s a game, not a coach.","\u042D\u0442\u0430\u043B\u043E\u043D \u043F\u0440\u0438\u043A\u0438\u043D\u0443\u0442 \u043F\u043E \u0441\u0442\u0438\u043B\u044E \u0438\u0433\u0440\u043E\u043A\u0430: \u044D\u0442\u043E \u0438\u0433\u0440\u0430, \u0430 \u043D\u0435 \u0442\u0440\u0435\u043D\u0435\u0440.","El modelo es una estimaci\xF3n del estilo: esto es un juego, no un entrenador.","Das Vorbild ist nach Spielstil gesch\xE4tzt: ein Spiel, kein Trainer."]});Object.assign(Nn,{rh:["Take your stance!","\u0412\u0441\u0442\u0430\u043D\u044C \u0432 \u0441\u0442\u043E\u0439\u043A\u0443!","\xA1En posici\xF3n!","In Grundstellung!"],zero:["Your stance is the zero point. The measurement starts from it.","\u0421\u0442\u043E\u0439\u043A\u0430 \u0441\u043B\u0443\u0436\u0438\u0442 \u043D\u0443\u043B\u0451\u043C: \u043E\u0442 \u043D\u0435\u0451 \u043D\u0430\u0447\u043D\u0451\u0442\u0441\u044F \u0437\u0430\u043C\u0435\u0440 \u0443\u0434\u0430\u0440\u0430.","Tu posici\xF3n es el punto cero. Desde ah\xED se mide el golpe.","Deine Stellung ist der Nullpunkt. Ab hier wird gemessen."],zok:["Zero is set. The whole shot: backswing, contact, follow-through!","\u041D\u043E\u043B\u044C \u0437\u0430\u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u043D. \u0412\u0435\u0441\u044C \u0443\u0434\u0430\u0440 \u0446\u0435\u043B\u0438\u043A\u043E\u043C: \u0437\u0430\u043C\u0430\u0445, \u043C\u044F\u0447, \u043F\u0440\u043E\u0432\u043E\u0434\u043A\u0430!","Cero fijado. El golpe entero: preparaci\xF3n, impacto y final.","Nullpunkt gesetzt. Der ganze Schlag: Ausholen, Treffpunkt, Ausschwung!"],c1:["Feet wide, knees soft, face the net","\u041D\u043E\u0433\u0438 \u0448\u0438\u0440\u0435, \u043A\u043E\u043B\u0435\u043D\u0438 \u043C\u044F\u0433\u0447\u0435, \u043B\u0438\u0446\u043E\u043C \u043A \u0441\u0435\u0442\u043A\u0435","Pies separados, rodillas flexionadas, cara a la red","Beine breit, Knie locker, Blick zum Netz"],c2:["Phone in front like a racquet: upright, screen to you","\u0422\u0435\u043B\u0435\u0444\u043E\u043D \u043F\u0435\u0440\u0435\u0434 \u0441\u043E\u0431\u043E\u0439, \u043A\u0430\u043A \u0440\u0430\u043A\u0435\u0442\u043A\u0430: \u0432\u0435\u0440\u0442\u0438\u043A\u0430\u043B\u044C\u043D\u043E, \u044D\u043A\u0440\u0430\u043D\u043E\u043C \u043A \u0441\u0435\u0431\u0435","M\xF3vil delante como una raqueta: vertical, pantalla hacia ti","Handy vor dir wie ein Schl\xE4ger: senkrecht, Display zu dir"],c3:["Freeze for the countdown","\u0417\u0430\u043C\u0440\u0438 \u043D\u0430 \u0441\u0447\u0451\u0442 3\u20132\u20131","Quieto durante la cuenta atr\xE1s","Stillhalten beim Countdown"],its:["That was your","\u0414\u0435\u0434 \u041C\u043E\u0440\u043E\u0437 \u0432\u0438\u0434\u0438\u0442:","Eso ha sido:","Das war dein Schlag:"],yes:["Yes, that\u2019s my shot","\u0414\u0430, \u044D\u0442\u043E \u043C\u043E\u0439 \u0443\u0434\u0430\u0440","S\xED, ese es mi golpe","Ja, das ist mein Schlag"],sure2:["No doubt about it","\u0421\u043E\u043C\u043D\u0435\u043D\u0438\u0439 \u043D\u0435\u0442","Sin ninguna duda","Kein Zweifel"],unsure2:["The reindeer insist on: {y}","\u041E\u043B\u0435\u043D\u0438 \u043D\u0430\u0441\u0442\u0430\u0438\u0432\u0430\u044E\u0442: {y}","Los renos insisten: {y}","Die Rentiere bestehen auf: {y}"],conf2:["Confession accepted","\u041F\u0440\u0438\u0437\u043D\u0430\u043D\u0438\u0435 \u043F\u0440\u0438\u043D\u044F\u0442\u043E","Confesi\xF3n aceptada","Gest\xE4ndnis angenommen"]});var ih=[[85,["Officials are asking for your passport.","\u0421\u0443\u0434\u044C\u0438 \u043F\u0440\u043E\u0441\u044F\u0442 \u043F\u043E\u043A\u0430\u0437\u0430\u0442\u044C \u043F\u0430\u0441\u043F\u043E\u0440\u0442.","Los jueces te piden el pasaporte.","Die Schiedsrichter wollen deinen Ausweis sehen."]],[70,["From the back row, nobody could tell you apart.","\u0421 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u0440\u044F\u0434\u0430 \u0432\u0430\u0441 \u043D\u0435 \u043E\u0442\u043B\u0438\u0447\u0438\u0442\u044C.","Desde la \xFAltima fila, sois iguales.","Aus der letzten Reihe kaum zu unterscheiden."]],[50,["Same sport. That\u2019s already something.","\u0412\u0438\u0434 \u0441\u043F\u043E\u0440\u0442\u0430 \u0441\u043E\u0432\u043F\u0430\u043B. \u0423\u0436\u0435 \u043D\u0435\u043F\u043B\u043E\u0445\u043E.","Coincide el deporte. Ya es algo.","Die Sportart stimmt. Immerhin."]],[30,["A bold personal interpretation.","\u0421\u043C\u0435\u043B\u0430\u044F \u0430\u0432\u0442\u043E\u0440\u0441\u043A\u0430\u044F \u0442\u0440\u0430\u043A\u0442\u043E\u0432\u043A\u0430.","Una versi\xF3n libre y valiente.","Eine mutige eigene Interpretation."]],[0,["Santa checked twice: it was a racquet, not a fly swatter?","\u0414\u0435\u0434 \u041C\u043E\u0440\u043E\u0437 \u0443\u0442\u043E\u0447\u043D\u044F\u0435\u0442: \u044D\u0442\u043E \u0442\u043E\u0447\u043D\u043E \u0431\u044B\u043B\u0430 \u0440\u0430\u043A\u0435\u0442\u043A\u0430, \u0430 \u043D\u0435 \u043C\u0443\u0445\u043E\u0431\u043E\u0439\u043A\u0430?","Pap\xE1 Noel pregunta: \xBFera una raqueta o un matamoscas?","Der Weihnachtsmann fragt nach: Schl\xE4ger oder Fliegenklatsche?"]]],qn={serve:["serve","\u043F\u043E\u0434\u0430\u0447\u0430","saque","Aufschlag"],smash:["smash","\u0441\u043C\u044D\u0448","remate","Schmetterball"],forehand:["forehand","\u0444\u043E\u0440\u0445\u0435\u043D\u0434","derecha","Vorhand"],backhand:["backhand","\u0431\u044D\u043A\u0445\u0435\u043D\u0434","rev\xE9s","R\xFCckhand"],slice:["slice","\u0441\u043B\u0430\u0439\u0441","cortado","Slice"],volley:["volley","\u0443\u0434\u0430\u0440 \u0441 \u043B\u0451\u0442\u0430","volea","Volley"],drop:["drop shot","\u0443\u043A\u043E\u0440\u043E\u0447\u0435\u043D\u043D\u044B\u0439","dejada","Stoppball"],lob:["lob","\u0441\u0432\u0435\u0447\u0430","globo","Lob"]},ut=(i,e,...t)=>({n:[i,e,i,i],c:t}),di={serve:[ut("Pete Sampras","\u041F\u0438\u0442 \u0421\u0430\u043C\u043F\u0440\u0430\u0441","A second serve like most people\u2019s first","\u0412\u0442\u043E\u0440\u0430\u044F \u043F\u043E\u0434\u0430\u0447\u0430 \u043A\u0430\u043A \u0443 \u0434\u0440\u0443\u0433\u0438\u0445 \u043F\u0435\u0440\u0432\u0430\u044F","Un segundo saque que parece el primero","Ein zweiter Aufschlag wie ein erster"),ut("Serena Williams","\u0421\u0435\u0440\u0435\u043D\u0430 \u0423\u0438\u043B\u044C\u044F\u043C\u0441","Aces exactly when needed","\u042D\u0439\u0441\u044B \u0440\u043E\u0432\u043D\u043E \u0442\u043E\u0433\u0434\u0430, \u043A\u043E\u0433\u0434\u0430 \u043D\u0430\u0434\u043E","Aces justo cuando hacen falta","Asse genau dann, wenn es z\xE4hlt"),ut("John Isner","\u0414\u0436\u043E\u043D \u0418\u0437\u043D\u0435\u0440","Delivered from the third floor","\u041F\u0440\u0438\u043B\u0435\u0442\u0430\u0435\u0442 \u0441 \u0442\u0440\u0435\u0442\u044C\u0435\u0433\u043E \u044D\u0442\u0430\u0436\u0430","Saca desde un tercer piso","Kommt aus dem dritten Stock"),ut("Elena Rybakina","\u0415\u043B\u0435\u043D\u0430 \u0420\u044B\u0431\u0430\u043A\u0438\u043D\u0430","Huge serve, zero facial expression","\u041C\u043E\u0449\u044C \u0438 \u043D\u0438 \u043E\u0434\u0438\u043D \u043C\u0443\u0441\u043A\u0443\u043B \u043D\u0430 \u043B\u0438\u0446\u0435","Potencia y ni un gesto","Viel Wucht, keine Miene verzogen")],smash:[ut("Pete Sampras","\u041F\u0438\u0442 \u0421\u0430\u043C\u043F\u0440\u0430\u0441","The famous jumping slam dunk","\u0422\u043E\u0442 \u0441\u0430\u043C\u044B\u0439 \u0441\u043C\u044D\u0448 \u0432 \u043F\u0440\u044B\u0436\u043A\u0435","El famoso remate en salto","Der ber\xFChmte Sprungschmetterball"),ut("Martina Navratilova","\u041C\u0430\u0440\u0442\u0438\u043D\u0430 \u041D\u0430\u0432\u0440\u0430\u0442\u0438\u043B\u043E\u0432\u0430","Nothing gets past the net","\u0423 \u0441\u0435\u0442\u043A\u0438 \u043C\u0438\u043C\u043E \u043D\u0435 \u043F\u0440\u043E\u0439\u0434\u0451\u0442","En la red no pasa nada","Am Netz kommt nichts vorbei"),ut("Rafael Nadal","\u0420\u0430\u0444\u0430\u044D\u043B\u044C \u041D\u0430\u0434\u0430\u043B\u044C","Finishes it, even off the bounce","\u0414\u043E\u0431\u0438\u0432\u0430\u0435\u0442 \u0434\u0430\u0436\u0435 \u0441 \u043E\u0442\u0441\u043A\u043E\u043A\u0430","Lo remata hasta tras el bote","Macht ihn auch nach dem Aufspringen rein"),ut("Serena Williams","\u0421\u0435\u0440\u0435\u043D\u0430 \u0423\u0438\u043B\u044C\u044F\u043C\u0441","Lob her at your own risk","\u0421\u0432\u0435\u0447\u0438 \u0435\u0439 \u043D\u0430 \u0441\u0432\u043E\u0439 \u0441\u0442\u0440\u0430\u0445 \u0438 \u0440\u0438\u0441\u043A","Hazle un globo si te atreves","Lobs auf eigene Gefahr")],forehand:[ut("Roger Federer","\u0420\u043E\u0434\u0436\u0435\u0440 \u0424\u0435\u0434\u0435\u0440\u0435\u0440","Looks effortless. It isn\u2019t","\u041A\u0430\u0436\u0435\u0442\u0441\u044F, \u0447\u0442\u043E \u043B\u0435\u0433\u043A\u043E. \u041D\u0435 \u043B\u0435\u0433\u043A\u043E","Parece f\xE1cil. No lo es","Sieht leicht aus. Ist es nicht"),ut("Steffi Graf","\u0428\u0442\u0435\u0444\u0444\u0438 \u0413\u0440\u0430\u0444","Nicknamed Fr\xE4ulein Forehand","\u041F\u0440\u043E\u0437\u0432\u0438\u0449\u0435 \xAB\u0424\u0440\u043E\u0439\u043B\u044F\u0439\u043D \u0424\u043E\u0440\u0445\u0435\u043D\u0434\xBB","Apodada \xABFr\xE4ulein Forehand\xBB","Spitzname \u201EFr\xE4ulein Vorhand\u201C"),ut("Rafael Nadal","\u0420\u0430\u0444\u0430\u044D\u043B\u044C \u041D\u0430\u0434\u0430\u043B\u044C","Spin that climbs over your head","\u0412\u0440\u0430\u0449\u0435\u043D\u0438\u0435, \u043E\u0442 \u043A\u043E\u0442\u043E\u0440\u043E\u0433\u043E \u043C\u044F\u0447 \u043B\u0435\u0437\u0435\u0442 \u043D\u0430 \u0437\u0430\u0431\u043E\u0440","Un efecto que sube por la valla","Spin, der bis \xFCber den Zaun klettert"),ut("Iga Swiatek","\u0418\u0433\u0430 \u0421\u0432\u0451\u043D\u0442\u0435\u043A","Clay-court wrecking ball","\u041D\u0430 \u0433\u0440\u0443\u043D\u0442\u0435 \u0441\u043D\u043E\u0441\u0438\u0442 \u0432\u0441\u0451","En tierra lo arrasa todo","Auf Sand eine Abrissbirne")],backhand:[ut("Novak Djokovic","\u041D\u043E\u0432\u0430\u043A \u0414\u0436\u043E\u043A\u043E\u0432\u0438\u0447","Down the line, from the splits","\u041F\u043E \u043B\u0438\u043D\u0438\u0438 \u0438 \u043F\u0440\u044F\u043C\u043E \u0441\u043E \u0448\u043F\u0430\u0433\u0430\u0442\u0430","Paralelo y en pleno espagat","Longline, direkt aus dem Spagat"),ut("Justine Henin","\u0416\u044E\u0441\u0442\u0438\u043D \u042D\u043D\u0435\u043D","One hand, pure art","\u041E\u0434\u043D\u0430 \u0440\u0443\u043A\u0430, \u0447\u0438\u0441\u0442\u043E\u0435 \u0438\u0441\u043A\u0443\u0441\u0441\u0442\u0432\u043E","A una mano, puro arte","Einh\xE4ndig, reine Kunst"),ut("Stan Wawrinka","\u0421\u0442\u044D\u043D \u0412\u0430\u0432\u0440\u0438\u043D\u043A\u0430","One hand, pure cannon","\u041E\u0434\u043D\u0430 \u0440\u0443\u043A\u0430, \u0447\u0438\u0441\u0442\u0430\u044F \u043F\u0443\u0448\u043A\u0430","A una mano, puro ca\xF1\xF3n","Einh\xE4ndig, reine Kanone"),ut("Victoria Azarenka","\u0412\u0438\u043A\u0442\u043E\u0440\u0438\u044F \u0410\u0437\u0430\u0440\u0435\u043D\u043A\u043E","Early, deep and no mercy","\u0420\u0430\u043D\u043E, \u0433\u043B\u0443\u0431\u043E\u043A\u043E \u0438 \u0431\u0435\u0437 \u043F\u043E\u0449\u0430\u0434\u044B","Pronto, profundo y sin piedad","Fr\xFCh, tief und gnadenlos")],slice:[ut("Roger Federer","\u0420\u043E\u0434\u0436\u0435\u0440 \u0424\u0435\u0434\u0435\u0440\u0435\u0440","Low, short and deeply annoying","\u041D\u0438\u0437\u043A\u043E, \u043A\u043E\u0440\u043E\u0442\u043A\u043E \u0438 \u043E\u0447\u0435\u043D\u044C \u043E\u0431\u0438\u0434\u043D\u043E","Bajo, corto y muy molesto","Flach, kurz und richtig l\xE4stig"),ut("Steffi Graf","\u0428\u0442\u0435\u0444\u0444\u0438 \u0413\u0440\u0430\u0444","Skids like on ice","\u0421\u043A\u043E\u043B\u044C\u0437\u0438\u0442 \u043A\u0430\u043A \u043F\u043E \u043B\u044C\u0434\u0443","Resbala como en hielo","Rutscht wie auf Eis"),ut("Ken Rosewall","\u041A\u0435\u043D \u0420\u043E\u0443\u0437\u043E\u043B\u043B","The vintage edition","\u041A\u043E\u043B\u043B\u0435\u043A\u0446\u0438\u043E\u043D\u043D\u0430\u044F \u043A\u043B\u0430\u0441\u0441\u0438\u043A\u0430","Edici\xF3n cl\xE1sica","Die klassische Ausgabe"),ut("Ash Barty","\u042D\u0448\u043B\u0438 \u0411\u0430\u0440\u0442\u0438","Breaks rhythm and patience","\u041B\u043E\u043C\u0430\u0435\u0442 \u0440\u0438\u0442\u043C \u0438 \u0442\u0435\u0440\u043F\u0435\u043D\u0438\u0435","Rompe el ritmo y la paciencia","Zerst\xF6rt Rhythmus und Geduld")],volley:[ut("Stefan Edberg","\u0421\u0442\u0435\u0444\u0430\u043D \u042D\u0434\u0431\u0435\u0440\u0433","Serve, run, point","\u041F\u043E\u0434\u0430\u0447\u0430, \u0440\u044B\u0432\u043E\u043A, \u043E\u0447\u043A\u043E","Saque, carrera, punto","Aufschlag, Sprint, Punkt"),ut("Martina Navratilova","\u041C\u0430\u0440\u0442\u0438\u043D\u0430 \u041D\u0430\u0432\u0440\u0430\u0442\u0438\u043B\u043E\u0432\u0430","The queen of the net","\u041A\u043E\u0440\u043E\u043B\u0435\u0432\u0430 \u0441\u0435\u0442\u043A\u0438","La reina de la red","Die K\xF6nigin am Netz"),ut("Patrick Rafter","\u041F\u0430\u0442\u0440\u0438\u043A \u0420\u0430\u0444\u0442\u0435\u0440","Comes in. Always","\u0412\u044B\u0445\u043E\u0434\u0438\u0442 \u043A \u0441\u0435\u0442\u043A\u0435. \u0412\u0441\u0435\u0433\u0434\u0430","Sube a la red. Siempre","Kommt ans Netz. Immer"),ut("Jana Novotna","\u042F\u043D\u0430 \u041D\u043E\u0432\u043E\u0442\u043D\u0430","Soft hands, brave feet","\u041C\u044F\u0433\u043A\u0438\u0435 \u0440\u0443\u043A\u0438, \u0441\u043C\u0435\u043B\u044B\u0435 \u043D\u043E\u0433\u0438","Manos suaves, pies valientes","Weiche H\xE4nde, mutige F\xFC\xDFe")],drop:[ut("Carlos Alcaraz","\u041A\u0430\u0440\u043B\u043E\u0441 \u0410\u043B\u044C\u043A\u0430\u0440\u0430\u0441","Winds up big, lands tiny","\u0417\u0430\u043C\u0430\u0445 \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0439, \u043C\u044F\u0447 \u043A\u0440\u043E\u0448\u0435\u0447\u043D\u044B\u0439","Gran amago, bola diminuta","Riesig ausgeholt, winzig gelandet"),ut("Ons Jabeur","\u041E\u043D\u0441 \u0416\u0430\u0431\u0435\u0440","From anywhere, for fun","\u041E\u0442\u043A\u0443\u0434\u0430 \u0443\u0433\u043E\u0434\u043D\u043E \u0438 \u0440\u0430\u0434\u0438 \u0432\u0435\u0441\u0435\u043B\u044C\u044F","Desde cualquier sitio y por gusto","Von \xFCberall und aus Spa\xDF"),ut("Alexander Bublik","\u0410\u043B\u0435\u043A\u0441\u0430\u043D\u0434\u0440 \u0411\u0443\u0431\u043B\u0438\u043A","Because why not","\u0410 \u043F\u043E\u0447\u0435\u043C\u0443 \u0431\u044B \u0438 \u043D\u0435\u0442","\xBFY por qu\xE9 no?","Warum auch nicht"),ut("Marketa Vondrousova","\u041C\u0430\u0440\u043A\u0435\u0442\u0430 \u0412\u043E\u043D\u0434\u0440\u043E\u0443\u0448\u043E\u0432\u0430","Lefty with sneaky hands","\u041B\u0435\u0432\u0448\u0430 \u0441 \u0445\u0438\u0442\u0440\u043E\u0439 \u043A\u0438\u0441\u0442\u044C\u044E","Zurda de mu\xF1eca traviesa","Linksh\xE4nderin mit fiesem H\xE4ndchen")],lob:[ut("Andy Murray","\u042D\u043D\u0434\u0438 \u041C\u0430\u0440\u0440\u0435\u0439","Right over your ego","\u0422\u043E\u0447\u043D\u043E \u043D\u0430\u0434 \u0441\u0430\u043C\u043E\u043B\u044E\u0431\u0438\u0435\u043C \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430","Justo por encima del ego","Genau \xFCber dein Ego"),ut("Agnieszka Radwanska","\u0410\u0433\u043D\u0435\u0448\u043A\u0430 \u0420\u0430\u0434\u0432\u0430\u043D\u044C\u0441\u043A\u0430\u044F","Wins without raising her voice","\u0412\u044B\u0438\u0433\u0440\u044B\u0432\u0430\u0435\u0442, \u043D\u0435 \u043F\u043E\u0432\u044B\u0448\u0430\u044F \u0433\u043E\u043B\u043E\u0441\u0430","Gana sin levantar la voz","Gewinnt, ohne laut zu werden"),ut("Lleyton Hewitt","\u041B\u043B\u0435\u0439\u0442\u043E\u043D \u0425\u044C\u044E\u0438\u0442\u0442","Lob first, c\u2019mon later","\u0421\u043D\u0430\u0447\u0430\u043B\u0430 \u0441\u0432\u0435\u0447\u0430, \u043F\u043E\u0442\u043E\u043C \xAB\u043A\u0430\u043C\u043E\u043D!\xBB","Primero globo, luego \xAB\xA1c\u2019mon!\xBB","Erst Lob, dann \u201EC\u2019mon!\u201C"),ut("Martina Hingis","\u041C\u0430\u0440\u0442\u0438\u043D\u0430 \u0425\u0438\u043D\u0433\u0438\u0441","Chess with a net","\u0428\u0430\u0445\u043C\u0430\u0442\u044B, \u0442\u043E\u043B\u044C\u043A\u043E \u0441 \u0441\u0435\u0442\u043A\u043E\u0439","Ajedrez con red","Schach mit Netz")]};for(let i in nh)Nn[i]&&(Nn[i]=[...Nn[i].slice(0,4),...nh[i]]);Object.assign(Nn,cd);for(let i in Nn)Nn[i].length<6&&delete Nn[i];for(let i in qn)qn[i].push(...rd[i]);for(let i in di)di[i].forEach((e,t)=>{let[n,s,r]=ad[i][t];e.id=e.n[0],e.n.push(n,od[e.n[0]]||e.n[0]),e.c.push(s,r)});ih.forEach((i,e)=>i[1].push(...ld[e]));var X_=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2],Mo=180/Math.PI,sh=(i,e)=>Math.acos(Math.max(-1,Math.min(1,X_(i,e))))*Mo,q_=i=>Math.max(0,Math.min(1,i)),hd={serve:1300,smash:1e3,forehand:850,backhand:800,slice:560,volley:330,drop:300,lob:520},zr={serve:[[1.03,null,1],[1,null,.95],[1.1,null,1.1],[1,null,.9,null,"175 km/h"]],smash:[[1.08,null,.6],[.95,null,.55],[1.05,null,.65],[1.02,null,.6]],forehand:[[1,30,.6,null,"2800 rpm"],[1.05,16,.5,[-.8,.5,.3]],[1.05,44,.6,[-.15,-.45,.88],"3200 rpm"],[1,40,.55,null,"117 km/h"]],backhand:[[1,22,.55],[1.02,32,.65,[.85,.1,.6]],[1.1,34,.7,[.9,0,.5],"2400 rpm"],[1,16,.5]],slice:[[1,-26,.55],[1.05,-20,.5],[.92,-15,.55],[1,-28,.5]],volley:[[1,null,.35],[1,null,.35],[1.05,null,.4],[.95,null,.35]],drop:[[1.05,-30,.75],[.95,-28,.5],[1,-35,.45],[.95,-25,.5]],lob:[[1.02,48,.6],[.95,40,.6],[1.05,50,.55],[.95,42,.6]]};function rh(i,e){let t=i.length,n=[0];for(let f=1;f<t;f++)n[f]=n[f-1]+i[f].dt;let s=i.map((f,w)=>w?sh(i[w-1].p,f.p)/Math.max(.004,f.dt):0),r=s.map((f,w)=>{let M=s.slice(Math.max(0,w-2),w+3);return M.reduce((y,D)=>y+D,0)/M.length}),a=e;for(let f=Math.max(1,e-6);f<=Math.min(t-1,e+6);f++)r[f]>r[a]&&(a=f);let o=r[a],l=[0,0,0];for(let f=Math.max(1,a-3);f<=Math.min(t-1,a+3);f++)l=l.map((w,M)=>w+i[f].p[M]-i[f-1].p[M]);let c=Math.hypot(...l)||1,h=Math.asin(l[1]/c)*Mo,u=a;for(;u>0&&!(r[u]<45&&n[a]-n[u]>.15&&r.slice(Math.max(0,u-6),u).every(f=>f<60));)u--;let d=a;for(;d<t-1&&r[d]>o*.15;)d++;let p=[0];for(let f=1;f<t;f++)p[f]=p[f-1]+s[f]*i[f].dt;let x=f=>{let w=p[a]+f,M=p.findIndex(y=>y>=w);return M<0&&(M=t-1),i[M].p},v=p[a]-p[u],m=p[d]-p[a];return{pk:o,angle:h,prep:n[a]-n[u],end:i[d].p,after:m,at:x,lo:v,hi:m}}var Br=(i,e)=>Math.exp(-.5*(i/e)**2);function ud(i,e,{pace:t,angle:n,prep:s}){let r=(p,x)=>{let v=Math.cos(x),m=Math.sin(x);return[p[0]*v-p[2]*m,p[1],p[0]*m+p[2]*v]},a=180,o=0;for(let p=-35;p<=35;p+=5){let x=[];for(let m=-75;m<=75;m+=12.5)m<-e.lo||m>e.hi||x.push(sh(r(i.at(m),p/Mo),e.at(m)));x.sort((m,f)=>m-f),x.length>5&&(x.length-=2);let v=x.reduce((m,f)=>m+f,0)/(x.length||1);v<a&&(a=v,o=p)}let l=i.pk/t,c={path:Br(Math.max(0,a-8),24),angle:Br(Math.max(0,Math.abs(i.angle-n)-4),17),pace:l<1?q_(l)**1.1:Br(Math.max(0,l-1.35),.6),finish:Br(Math.max(0,sh(r(i.end,o/Mo),e.end)-12),42),tempo:Br(Math.log(Math.max(.08,i.prep)/s),.55)},h={path:.3,angle:.25,pace:.2,finish:.15,tempo:.1},u=0;for(let p in h)u+=h[p]*c[p];let d=p=>Math.round(Math.max(3,Math.min(99,p*100)));return{total:d(u),parts:Object.fromEntries(Object.entries(c).map(([p,x])=>[p,d(x)])),raw:{pk:i.pk,pace:t,angle:i.angle,target:n,prep:i.prep,tprep:s,dev:a}}}var Ks=function(i,e){let s=i,r=kr[e],a=null,o=0,l=null,c=[],h={},u=function(b,E){o=s*4+17,a=(function(_){let g=new Array(_);for(let A=0;A<_;A+=1){g[A]=new Array(_);for(let P=0;P<_;P+=1)g[A][P]=null}return g})(o),d(0,0),d(o-7,0),d(0,o-7),v(),x(),f(b,E),s>=7&&m(b),l==null&&(l=y(s,r,c)),w(l,E)},d=function(b,E){for(let _=-1;_<=7;_+=1)if(!(b+_<=-1||o<=b+_))for(let g=-1;g<=7;g+=1)E+g<=-1||o<=E+g||(0<=_&&_<=6&&(g==0||g==6)||0<=g&&g<=6&&(_==0||_==6)||2<=_&&_<=4&&2<=g&&g<=4?a[b+_][E+g]=!0:a[b+_][E+g]=!1)},p=function(){let b=0,E=0;for(let _=0;_<8;_+=1){u(!0,_);let g=Li.getLostPoint(h);(_==0||b>g)&&(b=g,E=_)}return E},x=function(){for(let b=8;b<o-8;b+=1)a[b][6]==null&&(a[b][6]=b%2==0);for(let b=8;b<o-8;b+=1)a[6][b]==null&&(a[6][b]=b%2==0)},v=function(){let b=Li.getPatternPosition(s);for(let E=0;E<b.length;E+=1)for(let _=0;_<b.length;_+=1){let g=b[E],A=b[_];if(a[g][A]==null)for(let P=-2;P<=2;P+=1)for(let L=-2;L<=2;L+=1)P==-2||P==2||L==-2||L==2||P==0&&L==0?a[g+P][A+L]=!0:a[g+P][A+L]=!1}},m=function(b){let E=Li.getBCHTypeNumber(s);for(let _=0;_<18;_+=1){let g=!b&&(E>>_&1)==1;a[Math.floor(_/3)][_%3+o-8-3]=g}for(let _=0;_<18;_+=1){let g=!b&&(E>>_&1)==1;a[_%3+o-8-3][Math.floor(_/3)]=g}},f=function(b,E){let _=r<<3|E,g=Li.getBCHTypeInfo(_);for(let A=0;A<15;A+=1){let P=!b&&(g>>A&1)==1;A<6?a[A][8]=P:A<8?a[A+1][8]=P:a[o-15+A][8]=P}for(let A=0;A<15;A+=1){let P=!b&&(g>>A&1)==1;A<8?a[8][o-A-1]=P:A<9?a[8][15-A-1+1]=P:a[8][15-A-1]=P}a[o-8][8]=!b},w=function(b,E){let _=-1,g=o-1,A=7,P=0,L=Li.getMaskFunction(E);for(let z=o-1;z>0;z-=2)for(z==6&&(z-=1);;){for(let Z=0;Z<2;Z+=1)if(a[g][z-Z]==null){let G=!1;P<b.length&&(G=(b[P]>>>A&1)==1),L(g,z-Z)&&(G=!G),a[g][z-Z]=G,A-=1,A==-1&&(P+=1,A=7)}if(g+=_,g<0||o<=g){g-=_,_=-_;break}}},M=function(b,E){let _=0,g=0,A=0,P=new Array(E.length),L=new Array(E.length);for(let q=0;q<E.length;q+=1){let k=E[q].dataCount,ae=E[q].totalCount-k;g=Math.max(g,k),A=Math.max(A,ae),P[q]=new Array(k);for(let Le=0;Le<P[q].length;Le+=1)P[q][Le]=255&b.getBuffer()[Le+_];_+=k;let se=Li.getErrorCorrectPolynomial(ae),ve=Vr(P[q],se.getLength()-1).mod(se);L[q]=new Array(se.getLength()-1);for(let Le=0;Le<L[q].length;Le+=1){let $=Le+ve.getLength()-L[q].length;L[q][Le]=$>=0?ve.getAt($):0}}let z=0;for(let q=0;q<E.length;q+=1)z+=E[q].totalCount;let Z=new Array(z),G=0;for(let q=0;q<g;q+=1)for(let k=0;k<E.length;k+=1)q<P[k].length&&(Z[G]=P[k][q],G+=1);for(let q=0;q<A;q+=1)for(let k=0;k<E.length;k+=1)q<L[k].length&&(Z[G]=L[k][q],G+=1);return Z},y=function(b,E,_){let g=dd.getRSBlocks(b,E),A=fd();for(let L=0;L<_.length;L+=1){let z=_[L];A.put(z.getMode(),4),A.put(z.getLength(),Li.getLengthInBits(z.getMode(),b)),z.write(A)}let P=0;for(let L=0;L<g.length;L+=1)P+=g[L].dataCount;if(A.getLengthInBits()>P*8)throw"code length overflow. ("+A.getLengthInBits()+">"+P*8+")";for(A.getLengthInBits()+4<=P*8&&A.put(0,4);A.getLengthInBits()%8!=0;)A.putBit(!1);for(;!(A.getLengthInBits()>=P*8||(A.put(236,8),A.getLengthInBits()>=P*8));)A.put(17,8);return M(A,g)};h.addData=function(b,E){E=E||"Byte";let _=null;switch(E){case"Numeric":_=Y_(b);break;case"Alphanumeric":_=Z_(b);break;case"Byte":_=$_(b);break;case"Kanji":_=j_(b);break;default:throw"mode:"+E}c.push(_),l=null},h.isDark=function(b,E){if(b<0||o<=b||E<0||o<=E)throw b+","+E;return a[b][E]},h.getModuleCount=function(){return o},h.make=function(){if(s<1){let b=1;for(;b<40;b++){let E=dd.getRSBlocks(b,r),_=fd();for(let A=0;A<c.length;A++){let P=c[A];_.put(P.getMode(),4),_.put(P.getLength(),Li.getLengthInBits(P.getMode(),b)),P.write(_)}let g=0;for(let A=0;A<E.length;A++)g+=E[A].dataCount;if(_.getLengthInBits()<=g*8)break}s=b}u(!1,p())},h.createTableTag=function(b,E){b=b||2,E=typeof E>"u"?b*4:E;let _="";_+='<table style="',_+=" border-width: 0px; border-style: none;",_+=" border-collapse: collapse;",_+=" padding: 0px; margin: "+E+"px;",_+='">',_+="<tbody>";for(let g=0;g<h.getModuleCount();g+=1){_+="<tr>";for(let A=0;A<h.getModuleCount();A+=1)_+='<td style="',_+=" border-width: 0px; border-style: none;",_+=" border-collapse: collapse;",_+=" padding: 0px; margin: 0px;",_+=" width: "+b+"px;",_+=" height: "+b+"px;",_+=" background-color: ",_+=h.isDark(g,A)?"#000000":"#ffffff",_+=";",_+='"/>';_+="</tr>"}return _+="</tbody>",_+="</table>",_},h.createSvgTag=function(b,E,_,g){let A={};typeof arguments[0]=="object"&&(A=arguments[0],b=A.cellSize,E=A.margin,_=A.alt,g=A.title),b=b||2,E=typeof E>"u"?b*4:E,_=typeof _=="string"?{text:_}:_||{},_.text=_.text||null,_.id=_.text?_.id||"qrcode-description":null,g=typeof g=="string"?{text:g}:g||{},g.text=g.text||null,g.id=g.text?g.id||"qrcode-title":null;let P=h.getModuleCount()*b+E*2,L,z,Z,G,q="",k;for(k="l"+b+",0 0,"+b+" -"+b+",0 0,-"+b+"z ",q+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',q+=A.scalable?"":' width="'+P+'px" height="'+P+'px"',q+=' viewBox="0 0 '+P+" "+P+'" ',q+=' preserveAspectRatio="xMinYMin meet"',q+=g.text||_.text?' role="img" aria-labelledby="'+D([g.id,_.id].join(" ").trim())+'"':"",q+=">",q+=g.text?'<title id="'+D(g.id)+'">'+D(g.text)+"</title>":"",q+=_.text?'<description id="'+D(_.id)+'">'+D(_.text)+"</description>":"",q+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',q+='<path d="',Z=0;Z<h.getModuleCount();Z+=1)for(G=Z*b+E,L=0;L<h.getModuleCount();L+=1)h.isDark(Z,L)&&(z=L*b+E,q+="M"+z+","+G+k);return q+='" stroke="transparent" fill="black"/>',q+="</svg>",q},h.createDataURL=function(b,E){b=b||2,E=typeof E>"u"?b*4:E;let _=h.getModuleCount()*b+E*2,g=E,A=_-E;return ex(_,_,function(P,L){if(g<=P&&P<A&&g<=L&&L<A){let z=Math.floor((P-g)/b),Z=Math.floor((L-g)/b);return h.isDark(Z,z)?0:1}else return 1})},h.createImgTag=function(b,E,_){b=b||2,E=typeof E>"u"?b*4:E;let g=h.getModuleCount()*b+E*2,A="";return A+="<img",A+=' src="',A+=h.createDataURL(b,E),A+='"',A+=' width="',A+=g,A+='"',A+=' height="',A+=g,A+='"',_&&(A+=' alt="',A+=D(_),A+='"'),A+="/>",A};let D=function(b){let E="";for(let _=0;_<b.length;_+=1){let g=b.charAt(_);switch(g){case"<":E+="&lt;";break;case">":E+="&gt;";break;case"&":E+="&amp;";break;case'"':E+="&quot;";break;default:E+=g;break}}return E},R=function(b){b=typeof b>"u"?2:b;let _=h.getModuleCount()*1+b*2,g=b,A=_-b,P,L,z,Z,G,q={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},k={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},ae="";for(P=0;P<_;P+=2){for(z=Math.floor((P-g)/1),Z=Math.floor((P+1-g)/1),L=0;L<_;L+=1)G="\u2588",g<=L&&L<A&&g<=P&&P<A&&h.isDark(z,Math.floor((L-g)/1))&&(G=" "),g<=L&&L<A&&g<=P+1&&P+1<A&&h.isDark(Z,Math.floor((L-g)/1))?G+=" ":G+="\u2588",ae+=b<1&&P+1>=A?k[G]:q[G];ae+=`
`}return _%2&&b>0?ae.substring(0,ae.length-_-1)+Array(_+1).join("\u2580"):ae.substring(0,ae.length-1)};return h.createASCII=function(b,E){if(b=b||1,b<2)return R(E);b-=1,E=typeof E>"u"?b*2:E;let _=h.getModuleCount()*b+E*2,g=E,A=_-E,P,L,z,Z,G=Array(b+1).join("\u2588\u2588"),q=Array(b+1).join("  "),k="",ae="";for(P=0;P<_;P+=1){for(z=Math.floor((P-g)/b),ae="",L=0;L<_;L+=1)Z=1,g<=L&&L<A&&g<=P&&P<A&&h.isDark(z,Math.floor((L-g)/b))&&(Z=0),ae+=Z?G:q;for(z=0;z<b;z+=1)k+=ae+`
`}return k.substring(0,k.length-1)},h.renderTo2dContext=function(b,E){E=E||2;let _=h.getModuleCount();for(let g=0;g<_;g++)for(let A=0;A<_;A++)b.fillStyle=h.isDark(g,A)?"black":"white",b.fillRect(A*E,g*E,E,E)},h};Ks.stringToBytes=function(i){let e=[];for(let t=0;t<i.length;t+=1){let n=i.charCodeAt(t);e.push(n&255)}return e};Ks.createStringToBytes=function(i,e){let t=(function(){let s=K_(i),r=function(){let l=s.read();if(l==-1)throw"eof";return l},a=0,o={};for(;;){let l=s.read();if(l==-1)break;let c=r(),h=r(),u=r(),d=String.fromCharCode(l<<8|c),p=h<<8|u;o[d]=p,a+=1}if(a!=e)throw a+" != "+e;return o})(),n=63;return function(s){let r=[];for(let a=0;a<s.length;a+=1){let o=s.charCodeAt(a);if(o<128)r.push(o);else{let l=t[s.charAt(a)];typeof l=="number"?(l&255)==l?r.push(l):(r.push(l>>>8),r.push(l&255)):r.push(n)}}return r}};var Qt={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},kr={L:1,M:0,Q:3,H:2},Ii={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},Li=(function(){let i=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,t=7973,n=21522,s={},r=function(a){let o=0;for(;a!=0;)o+=1,a>>>=1;return o};return s.getBCHTypeInfo=function(a){let o=a<<10;for(;r(o)-r(e)>=0;)o^=e<<r(o)-r(e);return(a<<10|o)^n},s.getBCHTypeNumber=function(a){let o=a<<12;for(;r(o)-r(t)>=0;)o^=t<<r(o)-r(t);return a<<12|o},s.getPatternPosition=function(a){return i[a-1]},s.getMaskFunction=function(a){switch(a){case Ii.PATTERN000:return function(o,l){return(o+l)%2==0};case Ii.PATTERN001:return function(o,l){return o%2==0};case Ii.PATTERN010:return function(o,l){return l%3==0};case Ii.PATTERN011:return function(o,l){return(o+l)%3==0};case Ii.PATTERN100:return function(o,l){return(Math.floor(o/2)+Math.floor(l/3))%2==0};case Ii.PATTERN101:return function(o,l){return o*l%2+o*l%3==0};case Ii.PATTERN110:return function(o,l){return(o*l%2+o*l%3)%2==0};case Ii.PATTERN111:return function(o,l){return(o*l%3+(o+l)%2)%2==0};default:throw"bad maskPattern:"+a}},s.getErrorCorrectPolynomial=function(a){let o=Vr([1],0);for(let l=0;l<a;l+=1)o=o.multiply(Vr([1,Di.gexp(l)],0));return o},s.getLengthInBits=function(a,o){if(1<=o&&o<10)switch(a){case Qt.MODE_NUMBER:return 10;case Qt.MODE_ALPHA_NUM:return 9;case Qt.MODE_8BIT_BYTE:return 8;case Qt.MODE_KANJI:return 8;default:throw"mode:"+a}else if(o<27)switch(a){case Qt.MODE_NUMBER:return 12;case Qt.MODE_ALPHA_NUM:return 11;case Qt.MODE_8BIT_BYTE:return 16;case Qt.MODE_KANJI:return 10;default:throw"mode:"+a}else if(o<41)switch(a){case Qt.MODE_NUMBER:return 14;case Qt.MODE_ALPHA_NUM:return 13;case Qt.MODE_8BIT_BYTE:return 16;case Qt.MODE_KANJI:return 12;default:throw"mode:"+a}else throw"type:"+o},s.getLostPoint=function(a){let o=a.getModuleCount(),l=0;for(let u=0;u<o;u+=1)for(let d=0;d<o;d+=1){let p=0,x=a.isDark(u,d);for(let v=-1;v<=1;v+=1)if(!(u+v<0||o<=u+v))for(let m=-1;m<=1;m+=1)d+m<0||o<=d+m||v==0&&m==0||x==a.isDark(u+v,d+m)&&(p+=1);p>5&&(l+=3+p-5)}for(let u=0;u<o-1;u+=1)for(let d=0;d<o-1;d+=1){let p=0;a.isDark(u,d)&&(p+=1),a.isDark(u+1,d)&&(p+=1),a.isDark(u,d+1)&&(p+=1),a.isDark(u+1,d+1)&&(p+=1),(p==0||p==4)&&(l+=3)}for(let u=0;u<o;u+=1)for(let d=0;d<o-6;d+=1)a.isDark(u,d)&&!a.isDark(u,d+1)&&a.isDark(u,d+2)&&a.isDark(u,d+3)&&a.isDark(u,d+4)&&!a.isDark(u,d+5)&&a.isDark(u,d+6)&&(l+=40);for(let u=0;u<o;u+=1)for(let d=0;d<o-6;d+=1)a.isDark(d,u)&&!a.isDark(d+1,u)&&a.isDark(d+2,u)&&a.isDark(d+3,u)&&a.isDark(d+4,u)&&!a.isDark(d+5,u)&&a.isDark(d+6,u)&&(l+=40);let c=0;for(let u=0;u<o;u+=1)for(let d=0;d<o;d+=1)a.isDark(d,u)&&(c+=1);let h=Math.abs(100*c/o/o-50)/5;return l+=h*10,l},s})(),Di=(function(){let i=new Array(256),e=new Array(256);for(let n=0;n<8;n+=1)i[n]=1<<n;for(let n=8;n<256;n+=1)i[n]=i[n-4]^i[n-5]^i[n-6]^i[n-8];for(let n=0;n<255;n+=1)e[i[n]]=n;let t={};return t.glog=function(n){if(n<1)throw"glog("+n+")";return e[n]},t.gexp=function(n){for(;n<0;)n+=255;for(;n>=256;)n-=255;return i[n]},t})(),Vr=function(i,e){if(typeof i.length>"u")throw i.length+"/"+e;let t=(function(){let s=0;for(;s<i.length&&i[s]==0;)s+=1;let r=new Array(i.length-s+e);for(let a=0;a<i.length-s;a+=1)r[a]=i[a+s];return r})(),n={};return n.getAt=function(s){return t[s]},n.getLength=function(){return t.length},n.multiply=function(s){let r=new Array(n.getLength()+s.getLength()-1);for(let a=0;a<n.getLength();a+=1)for(let o=0;o<s.getLength();o+=1)r[a+o]^=Di.gexp(Di.glog(n.getAt(a))+Di.glog(s.getAt(o)));return Vr(r,0)},n.mod=function(s){if(n.getLength()-s.getLength()<0)return n;let r=Di.glog(n.getAt(0))-Di.glog(s.getAt(0)),a=new Array(n.getLength());for(let o=0;o<n.getLength();o+=1)a[o]=n.getAt(o);for(let o=0;o<s.getLength();o+=1)a[o]^=Di.gexp(Di.glog(s.getAt(o))+r);return Vr(a,0).mod(s)},n},dd=(function(){let i=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],e=function(s,r){let a={};return a.totalCount=s,a.dataCount=r,a},t={},n=function(s,r){switch(r){case kr.L:return i[(s-1)*4+0];case kr.M:return i[(s-1)*4+1];case kr.Q:return i[(s-1)*4+2];case kr.H:return i[(s-1)*4+3];default:return}};return t.getRSBlocks=function(s,r){let a=n(s,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+s+"/errorCorrectionLevel:"+r;let o=a.length/3,l=[];for(let c=0;c<o;c+=1){let h=a[c*3+0],u=a[c*3+1],d=a[c*3+2];for(let p=0;p<h;p+=1)l.push(e(u,d))}return l},t})(),fd=function(){let i=[],e=0,t={};return t.getBuffer=function(){return i},t.getAt=function(n){let s=Math.floor(n/8);return(i[s]>>>7-n%8&1)==1},t.put=function(n,s){for(let r=0;r<s;r+=1)t.putBit((n>>>s-r-1&1)==1)},t.getLengthInBits=function(){return e},t.putBit=function(n){let s=Math.floor(e/8);i.length<=s&&i.push(0),n&&(i[s]|=128>>>e%8),e+=1},t},Y_=function(i){let e=Qt.MODE_NUMBER,t=i,n={};n.getMode=function(){return e},n.getLength=function(a){return t.length},n.write=function(a){let o=t,l=0;for(;l+2<o.length;)a.put(s(o.substring(l,l+3)),10),l+=3;l<o.length&&(o.length-l==1?a.put(s(o.substring(l,l+1)),4):o.length-l==2&&a.put(s(o.substring(l,l+2)),7))};let s=function(a){let o=0;for(let l=0;l<a.length;l+=1)o=o*10+r(a.charAt(l));return o},r=function(a){if("0"<=a&&a<="9")return a.charCodeAt(0)-48;throw"illegal char :"+a};return n},Z_=function(i){let e=Qt.MODE_ALPHA_NUM,t=i,n={};n.getMode=function(){return e},n.getLength=function(r){return t.length},n.write=function(r){let a=t,o=0;for(;o+1<a.length;)r.put(s(a.charAt(o))*45+s(a.charAt(o+1)),11),o+=2;o<a.length&&r.put(s(a.charAt(o)),6)};let s=function(r){if("0"<=r&&r<="9")return r.charCodeAt(0)-48;if("A"<=r&&r<="Z")return r.charCodeAt(0)-65+10;switch(r){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+r}};return n},$_=function(i){let e=Qt.MODE_8BIT_BYTE,t=i,n=Ks.stringToBytes(i),s={};return s.getMode=function(){return e},s.getLength=function(r){return n.length},s.write=function(r){for(let a=0;a<n.length;a+=1)r.put(n[a],8)},s},j_=function(i){let e=Qt.MODE_KANJI,t=i,n=Ks.stringToBytes;(function(a,o){let l=n(a);if(l.length!=2||(l[0]<<8|l[1])!=o)throw"sjis not supported."})("\u53CB",38726);let s=n(i),r={};return r.getMode=function(){return e},r.getLength=function(a){return~~(s.length/2)},r.write=function(a){let o=s,l=0;for(;l+1<o.length;){let c=(255&o[l])<<8|255&o[l+1];if(33088<=c&&c<=40956)c-=33088;else if(57408<=c&&c<=60351)c-=49472;else throw"illegal char at "+(l+1)+"/"+c;c=(c>>>8&255)*192+(c&255),a.put(c,13),l+=2}if(l<o.length)throw"illegal char at "+(l+1)},r},pd=function(){let i=[],e={};return e.writeByte=function(t){i.push(t&255)},e.writeShort=function(t){e.writeByte(t),e.writeByte(t>>>8)},e.writeBytes=function(t,n,s){n=n||0,s=s||t.length;for(let r=0;r<s;r+=1)e.writeByte(t[r+n])},e.writeString=function(t){for(let n=0;n<t.length;n+=1)e.writeByte(t.charCodeAt(n))},e.toByteArray=function(){return i},e.toString=function(){let t="";t+="[";for(let n=0;n<i.length;n+=1)n>0&&(t+=","),t+=i[n];return t+="]",t},e},J_=function(){let i=0,e=0,t=0,n="",s={},r=function(o){n+=String.fromCharCode(a(o&63))},a=function(o){if(o<0)throw"n:"+o;if(o<26)return 65+o;if(o<52)return 97+(o-26);if(o<62)return 48+(o-52);if(o==62)return 43;if(o==63)return 47;throw"n:"+o};return s.writeByte=function(o){for(i=i<<8|o&255,e+=8,t+=1;e>=6;)r(i>>>e-6),e-=6},s.flush=function(){if(e>0&&(r(i<<6-e),i=0,e=0),t%3!=0){let o=3-t%3;for(let l=0;l<o;l+=1)n+="="}},s.toString=function(){return n},s},K_=function(i){let e=i,t=0,n=0,s=0,r={};r.read=function(){for(;s<8;){if(t>=e.length){if(s==0)return-1;throw"unexpected end of file./"+s}let l=e.charAt(t);if(t+=1,l=="=")return s=0,-1;if(l.match(/^\s$/))continue;n=n<<6|a(l.charCodeAt(0)),s+=6}let o=n>>>s-8&255;return s-=8,o};let a=function(o){if(65<=o&&o<=90)return o-65;if(97<=o&&o<=122)return o-97+26;if(48<=o&&o<=57)return o-48+52;if(o==43)return 62;if(o==47)return 63;throw"c:"+o};return r},Q_=function(i,e){let t=i,n=e,s=new Array(i*e),r={};r.setPixel=function(c,h,u){s[h*t+c]=u},r.write=function(c){c.writeString("GIF87a"),c.writeShort(t),c.writeShort(n),c.writeByte(128),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(0),c.writeByte(255),c.writeByte(255),c.writeByte(255),c.writeString(","),c.writeShort(0),c.writeShort(0),c.writeShort(t),c.writeShort(n),c.writeByte(0);let h=2,u=o(h);c.writeByte(h);let d=0;for(;u.length-d>255;)c.writeByte(255),c.writeBytes(u,d,255),d+=255;c.writeByte(u.length-d),c.writeBytes(u,d,u.length-d),c.writeByte(0),c.writeString(";")};let a=function(c){let h=c,u=0,d=0,p={};return p.write=function(x,v){if(x>>>v)throw"length over";for(;u+v>=8;)h.writeByte(255&(x<<u|d)),v-=8-u,x>>>=8-u,d=0,u=0;d=x<<u|d,u=u+v},p.flush=function(){u>0&&h.writeByte(d)},p},o=function(c){let h=1<<c,u=(1<<c)+1,d=c+1,p=l();for(let w=0;w<h;w+=1)p.add(String.fromCharCode(w));p.add(String.fromCharCode(h)),p.add(String.fromCharCode(u));let x=pd(),v=a(x);v.write(h,d);let m=0,f=String.fromCharCode(s[m]);for(m+=1;m<s.length;){let w=String.fromCharCode(s[m]);m+=1,p.contains(f+w)?f=f+w:(v.write(p.indexOf(f),d),p.size()<4095&&(p.size()==1<<d&&(d+=1),p.add(f+w)),f=w)}return v.write(p.indexOf(f),d),v.write(u,d),v.flush(),x.toByteArray()},l=function(){let c={},h=0,u={};return u.add=function(d){if(u.contains(d))throw"dup key:"+d;c[d]=h,h+=1},u.size=function(){return h},u.indexOf=function(d){return c[d]},u.contains=function(d){return typeof c[d]<"u"},u};return r},ex=function(i,e,t){let n=Q_(i,e);for(let o=0;o<e;o+=1)for(let l=0;l<i;l+=1)n.setPixel(l,o,t(l,o));let s=pd();n.write(s);let r=J_(),a=s.toByteArray();for(let o=0;o<a.length;o+=1)r.writeByte(a[o]);return r.flush(),"data:image/gif;base64,"+r},md=Ks,nv=Ks.stringToBytes;var lh={TG:"https://t.me/TennisNY_bot/start",LINK:"https://mandarinslam.com/s",...window.SWING||{}},le=i=>document.getElementById(i),To=new URLSearchParams(location.search);var xd=matchMedia("(prefers-reduced-motion:reduce)").matches,Vt=0;{let i=To.get("lang");try{i=i||localStorage.lang}catch{}i=i||(navigator.languages||[navigator.language]).map(e=>(e||"").slice(0,2)).find(e=>Fn.includes(e))||"en",Vt=Math.max(0,Fn.indexOf(i))}var Rt=i=>i[Vt],ft=(i,e={})=>Rt(Nn[i]).replace(/\{(\w)\}/g,(t,n)=>e[n]??""),Ao=i=>i[0].toUpperCase()+i.slice(1),On=null;try{On=id(le("c"),xd),On.start()}catch(i){console.warn(i),document.body.classList.add("flat")}var Zn=(i,...e)=>On?.[i]?.(...e),en,Ht={init(){try{en=en||new(window.AudioContext||webkitAudioContext),en.resume()}catch{}},tone(i,e=.2,t=.18,n="sine",s){try{let r=en.createOscillator(),a=en.createGain(),o=en.currentTime;r.type=n,r.frequency.setValueAtTime(i,o),s&&r.frequency.exponentialRampToValueAtTime(s,o+e),a.gain.setValueAtTime(t,o),a.gain.exponentialRampToValueAtTime(.001,o+e),r.connect(a).connect(en.destination),r.start(),r.stop(o+e)}catch{}},noise(i,e,t,n){try{let s=en.currentTime,r=en.createBuffer(1,en.sampleRate*i,en.sampleRate),a=r.getChannelData(0);for(let h=0;h<a.length;h++)a[h]=(Math.random()*2-1)*(1-h/a.length)**2;let o=en.createBufferSource(),l=en.createBiquadFilter(),c=en.createGain();o.buffer=r,l.type="lowpass",l.frequency.setValueAtTime(e,s),l.frequency.exponentialRampToValueAtTime(t,s+i),c.gain.value=n,o.connect(l).connect(c).connect(en.destination),o.start()}catch{}},bells(){[784,988,1175,1568].forEach((i,e)=>setTimeout(()=>Ht.tone(i,1.1,.09),e*110))}},Oi=i=>{try{navigator.vibrate?.(i)}catch{}};On&&(On.onHit=()=>{Ht.tone(190,.14,.4,"triangle",70),Ht.noise(.09,5e3,900,.5),Oi(40)},On.onBurst=()=>{en&&setTimeout(()=>Ht.noise(1.1,420,60,.16),260)});var fi="start",Ro=1,tn="",qr=null,vd="",pi=null;var Yn=null,Fi="",os=!1,yd=0,So=0,Xr=[],bo,Qs,ah=1,Ui=0,Hr=0,Gr=0,tr,uh=!1,Sn=null,wo=!1,Yr=!1,an=null,tx={lang:"start",shot:"shot",cmp:"cmp",start:"start",ready:"ready",think:"replay",pick:"quiz",quiz:"quiz",res:"result"};function Bn(i){fi=i;for(let e of document.querySelectorAll(".panel"))e.hidden=e.id!="s-"+i;Zn("set",tx[i]),Zn("low",!1),document.body.dataset.s=i,scrollTo(0,0)}function Md(){document.documentElement.lang=Fn[Vt],document.title=ft("title");for(let e of document.querySelectorAll("[data-t]"))e.textContent=ft(e.dataset.t);for(let e of le("langs").children)e.setAttribute("aria-pressed",e.dataset.l==Fn[Vt]);le("lang").innerHTML=bd(Fn[Vt])+Sd[Fn[Vt]],le("picks").innerHTML=Object.keys(qn).map(e=>`<button data-k="${e}">${Ao(Rt(qn[e]))}</button>`).join("");let i=(To.get("from")||To.get("tgWebAppStartParam")||"").match(/^(\w+)[-_]([0-3])(?:[-_](\d+))?$/);i&&di[i[1]]&&(le("st-sub").textContent=ft("from",{x:Ao(Rt(qn[i[1]]))+", "+Rt(di[i[1]][i[2]].n)+(i[3]?" "+i[3]+"%":"")})),fi=="shot"&&fh(),fi=="quiz"&&Ed(),fi=="res"&&gh(!1)}var Wr=(...i)=>i.map(([e,t,n])=>`<path d="M0 ${e}h60v${t}H0z" fill="${n}"/>`).join(""),nx={en:'<path d="M0 0h60v40H0z" fill="#012169"/><path d="M0 0l60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0l60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="13"/><path d="M30 0v40M0 20h60" stroke="#c8102e" stroke-width="7"/>',ru:Wr([0,14,"#fff"],[13.3,14,"#0039a6"],[26.6,14,"#d52b1e"]),es:Wr([0,40,"#c60b1e"],[10,20,"#ffc400"]),de:Wr([0,14,"#000"],[13.3,14,"#d00"],[26.6,14,"#ffce00"]),uk:Wr([0,20,"#0057b7"],[20,20,"#ffd700"]),pl:Wr([0,20,"#fff"],[20,20,"#dc143c"])},Sd={en:"English",ru:"\u0420\u0443\u0441\u0441\u043A\u0438\u0439",es:"Espa\xF1ol",de:"Deutsch",uk:"\u0423\u043A\u0440\u0430\u0457\u043D\u0441\u044C\u043A\u0430",pl:"Polski"},bd=i=>`<svg class="fl" viewBox="0 0 60 40" aria-hidden="true">${nx[i]}</svg>`,ch="start";le("langs").innerHTML=Fn.map(i=>`<button data-l="${i}" lang="${i}">${bd(i)}${Sd[i]}</button>`).join("");le("lang").onclick=()=>{ch=fi,Fi="",Bn("lang")};le("langs").onclick=i=>{let e=i.target.closest("button")?.dataset.l;if(e){Vt=Fn.indexOf(e);try{localStorage.lang=e}catch{}Ht.init(),Ht.tone(520,.14,.12,"triangle"),Bn(ch),Md(),{ready:Zr,think:dh,cmp:()=>Ad(!0)}[ch]?.()}};function Ni(i){Fi="",clearTimeout(tr),le("p-p").textContent=ft(i),Bn("pick")}function Zr(){Fi="still",Xr=[],Ui=0,yt={lead:rx++?2:4,calm:0,bad:0,good:null,c0:0,n:0},le("s-ready").classList.remove("hit","still"),le("cnt").textContent="",le("ring").classList.remove("run");for(let i of["k1","k2","k3"])le(i).classList.remove("ok");le("r-h").textContent=ft("rh"),le("r-p").textContent=ft(wo?"sigh":"zero"),yt.sigh=wo,wo=!1,Bn("ready"),setTimeout(()=>{fi=="ready"&&Zn("low",2)},900)}async function ix(){if(Ro=+document.querySelector("[name=hand]:checked").value,Ht.init(),!uh){if(typeof DeviceMotionEvent>"u")return Ni("nos");if(DeviceMotionEvent.requestPermission){let i;try{i=await DeviceMotionEvent.requestPermission()}catch{return Ni("nos")}if(i!="granted")return Ni(self!==top?"nos":"den")}}navigator.wakeLock?.request("screen").catch(()=>{}),yd=So=0,os=!1,removeEventListener("devicemotion",gd),addEventListener("devicemotion",gd),Zr(),clearTimeout(tr),tr=setTimeout(()=>{!os&&!sx()&&Ni("nos")},1500)}function gd(i){let e=i.accelerationIncludingGravity,t=i.acceleration,n=i.rotationRate;if(!e||e.x==null)return;yd++;let s=t&&t.x!=null?[e.x-t.x,e.y-t.y,e.z-t.z]:[e.x,e.y,e.z],r=st.norm(s);Fi!="swing"&&Zn("tilt",r[0]*(s[1]>0?-1:1)*1.6,0),!(!n||n.alpha==null)&&(os=!0,wd(r,[n.alpha,n.beta,n.gamma],i.timeStamp||performance.now()))}function sx(){let i=window.Telegram?.WebApp;if(!i?.Gyroscope||!i?.Accelerometer||!i.isVersionAtLeast?.("8.0"))return!1;let e=57.29578;return i.Accelerometer.start({refresh_rate:20}),i.Gyroscope.start({refresh_rate:20}),i.onEvent("gyroscopeChanged",()=>{let t=i.Accelerometer,n=i.Gyroscope;t.x!=null&&(os=!0,wd(st.norm([t.x,t.y,t.z]),[n.x*e,n.y*e,n.z*e],performance.now()))}),setTimeout(()=>{os||Ni("nos")},1500),!0}var _d=1,yt={},rx=0;function oh(i){if(yt.n=i,le("cnt").textContent=i||"",le("s-ready").classList.toggle("still",i>0),le("k3").classList.toggle("ok",i>0),i==3){let e=le("ring");e.classList.remove("run"),e.offsetWidth,e.classList.add("run")}i||le("ring").classList.remove("run"),i&&(Ht.tone(i==1?560:440,.1,.2),Oi(25))}function wd(i,e,t){let n=So?Math.min(.05,Math.max(.002,(t-So)/1e3)):.016;if(So=t,!Fi)return;let s=Math.hypot(...e);if(Fi=="still"){let r=Math.abs(i[1])>.6;ah=i[1]>0?1:-1,Qs=st.mul(i,ah),yt.t0??(yt.t0=t);let a=(t-yt.t0)/1e3>yt.lead;yt.calm=r&&s<45?yt.calm+n:0,yt.bad=!r||s>120?yt.bad+n:Math.max(0,yt.bad-n*2);let o=r&&yt.bad<.35;if(o!=yt.good){yt.good=o;for(let h of["k1","k2"])le(h).classList.toggle("ok",o);(!yt.sigh||!o)&&(le("r-p").textContent=ft(o?"zero":"rup")),yt.sigh=!1}if(!yt.c0){a&&yt.calm>.5&&(yt.c0=t,oh(3));return}if(yt.bad>.45){yt.c0=0,yt.calm=0,oh(0);return}let l=(t-yt.c0)/1e3,c=3-Math.floor(l/_d);if(c>0){c!=yt.n&&oh(c);return}if(yt.calm<.12&&l<3*_d+1.5)return;Fi="swing",bo=Qs,Xr=[],Ui=Hr=Gr=0,le("s-ready").classList.add("hit"),le("r-h").textContent=ft("hit"),le("r-p").textContent=ft("zok"),Ht.tone(880,.25,.3),Oi(150);return}if(Qs=st.mul(i,ah),!Gr){if(s<45){bo=Qs;return}Gr=t,Ht.noise(.5,300,1400,.12)}if(Xr.push({dt:n,w:e,up:Qs}),Ui=Math.max(Ui,s),Hr=s<45?Hr+n:0,Ui<100&&Hr>.6){Xr=[],Gr=Ui=0,bo=Qs;return}(Ui>=100&&Hr>(Ui>450?.5:.8)||(t-Gr)/1e3>6)&&ax()}function ax(){Fi="",Oi([60,60,60]);let i=sd(Xr,bo,Ro);if(To.has("debug")&&(le("dbg").hidden=!1,le("dbg").textContent=JSON.stringify({id:i.id,P:i.P,F:i.F},(e,t)=>typeof t=="number"?+t.toFixed(2):t)),i.id=="sigh")return wo=!0,Zr();tn=i.id,qr=i.conf,vd=i.second,Sn={path:i.path,k:i.k,pk:i.F.pk},dh()}function dh(){Bn("think"),le("hud").textContent=Sn.pk?Math.round(Sn.pk).toLocaleString(Fn[Vt])+"\xB0/s":"",le("hud-l").textContent=Sn.pk?ft("speed"):ft("demo");let i=()=>{i=()=>{},clearTimeout(tr),fi=="think"&&fh()};On&&Zn("replay",Sn.path,Sn.k,()=>i()),clearTimeout(tr),tr=setTimeout(()=>i(),On?9e3:1500)}function Td(i){if(Yr)return Yr=!1,tn=i,qr=null,fh();tn=i,qr=null;let e=eh(i,Ro);Sn={path:e.path,k:e.k,pk:0},dh()}function fh(){let i=le("sh-n");i.textContent=Rt(qn[tn]),le("sh-c").textContent=qr==null?ft("conf2"):qr>.8?ft("sure2"):ft("unsure2",{y:Rt(qn[vd])}),Bn("shot"),ph(),Zn("punch"),Ht.tone(70,.5,.5,"sine",38),Ht.noise(.3,3e3,300,.35),setTimeout(()=>Ht.bells(),180),Oi([90,50,30])}function ph(){let i=le("sh-n");if(fi!="shot")return;i.style.animation="none",i.style.display="inline-block",i.style.justifySelf="center",i.style.fontSize="60px";let e=i.offsetWidth,t=i.parentNode.clientWidth-36;i.style.fontSize=Math.min(104,Math.floor(60*t/e))+"px",i.offsetWidth,i.style.animation=""}addEventListener("resize",ph);document.fonts?.ready.then(ph);le("b-yes").onclick=()=>{pi=null,Ed(),Bn("quiz"),Zn("nod")};var mh=i=>eh(tn,Ro,zr[tn][i][3]&&zr[tn][i][3]);function ox(){let i=zr[tn][pi],e=mh(pi),t=rh(e.path,e.k);an=Sn.pk?ud(rh(Sn.path,Sn.k),t,{pace:hd[tn]*i[0],angle:i[1]??t.angle,prep:i[2]}):null}var er=(i,e=0)=>i.toLocaleString(Fn[Vt],{maximumFractionDigits:e,minimumFractionDigits:e});function Ad(i){let e=di[tn][pi],t=an.raw,n=zr[tn][pi];le("cp-p").textContent=Rt(e.n),le("cp-v").textContent=Rt(ih.find(c=>an.total>=c[0])[1]),le("cp-s").textContent=n[4]?ft("meas",{x:n[4]}):ft("est");let s={path:"",angle:`${er(t.angle)}\xB0 / ${er(t.target)}\xB0`,pace:`${er(t.pk)} / ${er(t.pace)} \xB0/s`,finish:"",tempo:`${er(t.prep,1)} / ${er(t.tprep,1)} s`};if(le("bars").innerHTML=Object.keys(an.parts).map(c=>`<div style="--v:${an.parts[c]}"><span>${ft("m_"+c)} <small>${s[c]}</small></span><em>${an.parts[c]}%</em><u></u></div>`).join(""),!i){le("cp-n").textContent=an.total+"%";return}Bn("cmp");let r=performance.now(),a=an.total,o=()=>{let c=xd?1:Math.min(1,(performance.now()-r)/1300);le("cp-n").textContent=Math.round(a*(1-(1-c)**3))+"%",c<1?requestAnimationFrame(o):(Ht.bells(),Oi(40))};o();let l=()=>{fi=="cmp"&&Zn("replay",Sn.path,Sn.k,()=>setTimeout(l,500),mh(pi))};l()}le("b-next").onclick=()=>gh(!0);function lx(i){let e=mh(i),t=e.path.slice(Math.max(0,e.k-22)),n=t.map(u=>[u.p[0]*44+u.p[2]*12,-u.p[1]*26]),s=n.map(u=>u[0]),r=n.map(u=>u[1]),a=n[Math.min(22,e.k)],o=u=>Math.min(...u),l=u=>Math.max(...u)-o(u),c=Math.max(70,l(s)+18),h=Math.max(40,l(r)+18);return`<svg viewBox="${o(s)+l(s)/2-c/2} ${o(r)+l(r)/2-h/2} ${c} ${h}" aria-hidden="true"><path d="M${n.map(u=>u.map(d=>d.toFixed(1)).join(" ")).join("L")}" fill="none" stroke="#ff4d86" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${a[0].toFixed(1)}" cy="${a[1].toFixed(1)}" r="5.5" fill="#d8f238"/></svg>`}function Ed(){le("q-r").textContent=Ao(Rt(qn[tn])),le("q-q").textContent=ft("qs"),le("opts").innerHTML=di[tn].map((i,e)=>`<button data-i="${e}" style="--i:${e}"><span>${lx(e)}<b>${Rt(i.n)}</b><small>${Rt(i.c)}</small></span></button>`).join("")}le("opts").onclick=i=>{let e=i.target.closest("button");!e||le("opts").dataset.off||(le("opts").dataset.off=1,e.classList.add("sel"),Ht.tone(520,.16,.14,"triangle"),Oi(15),pi=+e.dataset.i,ox(),setTimeout(()=>{delete le("opts").dataset.off,an?Ad(!0):gh(!0)},420))};function cx(){if(!an)return[Or.path,Or.tempo];let i=an.raw,e=t=>t=="angle"?i.target>0?i.angle<i.target?"angle_up":"angle_flat":i.angle>i.target?"angle_down":"angle_flat":t=="pace"?i.pk<i.pace?"pace_up":"pace_down":t;return Object.entries(an.parts).sort((t,n)=>t[1]-n[1]).slice(0,2).map(([t])=>Or[e(t)])}function gh(i){let e=di[tn][pi],t=vo[e.id];le("g-s").textContent=ft("gift"),le("g-k").textContent=ft(t?"quote":"lesson"),le("g-q").textContent=t?(Vt==1||Vt==4?"\xAB":Vt==3||Vt==5?"\u201E":Vt==2?"\xAB":"\u201C")+Rt(t)+(Vt==1||Vt==4||Vt==2?"\xBB":Vt==3?"\u201C":"\u201D"):Rt(yo[e.id]),le("g-a").textContent=Rt(e.n),le("g-n").textContent=ft(t?"qtr":"ours"),le("g-n").hidden=!le("g-n").textContent,le("g-t").innerHTML=cx().map(n=>`<li>${Rt(n)}</li>`).join(""),le("b-share").textContent=ft("share"),i&&(Bn("res"),Zn("gift"),le("s-res").classList.remove("in"),le("s-res").offsetWidth,le("s-res").classList.add("in"),setTimeout(()=>{Ht.tone(90,.3,.4,"sine",45)},650),setTimeout(()=>{Ht.bells(),Oi([30,40,30,40,80])},1250))}var Eo=()=>lh.TG||lh.LINK;async function Cd(i){let e=window.Telegram?.WebApp;if(uh&&!i&&e?.openTelegramLink){e.openTelegramLink("https://t.me/share/url?url="+encodeURIComponent(Eo()));return}let t=i?{files:[i]}:{url:Eo()};if(navigator.share&&(!i||navigator.canShare?.(t)))try{await navigator.share(t);return}catch(n){if(n.name=="AbortError")return}hx(i)}function hx(i){let e=encodeURIComponent(Eo());le("sh-t").textContent=ft(i?"sheetp":"sheet"),le("sh-l").innerHTML=[["Telegram","https://t.me/share/url?url="+e],["WhatsApp","https://wa.me/?text="+e],["Email","mailto:?subject="+encodeURIComponent(ft("title"))+"&body="+e]].map(([t,n])=>`<a class="btn" href="${n}" target="_blank" rel="noopener">${t}</a>`).join(""),le("sh-x").hidden=!i,le("sh-cl").textContent=ft("clink"),le("sh-ci").textContent=ft("cimg"),le("share").showModal()}var Co=(i,e)=>{i.textContent=ft(e?"done":"fail")};le("sh-cl").onclick=async i=>{try{await navigator.clipboard.writeText(Eo()),Co(i.target,1)}catch{Co(i.target,0)}};le("sh-ci").onclick=async i=>{try{let e=document.createElement("canvas"),t=le("card");e.width=t.naturalWidth,e.height=t.naturalHeight,e.getContext("2d").drawImage(t,0,0),await navigator.clipboard.write([new ClipboardItem({"image/png":new Promise(n=>e.toBlob(n,"image/png"))})]),Co(i.target,1)}catch{Co(i.target,0)}};le("sh-dl").onclick=()=>{let i=document.createElement("a");i.href=le("card").src,i.download="santa-tennis.jpg",i.click()};le("sh-c0").onclick=()=>le("share").close();le("b-share").onclick=()=>Cd();var hh=null;async function _h(){await Promise.all([document.fonts.load("800 60px Unbounded","A\u044F"),document.fonts.load("500 40px Onest","A\u044F")]).catch(()=>{});let t;if(On)t=On.shot(1080,1350);else{t=document.createElement("canvas"),t.width=1080,t.height=1350;let f=t.getContext("2d");f.fillStyle="#07203a",f.fillRect(0,0,1080,1350)}let n=t.getContext("2d"),s=n.createLinearGradient(0,1350*.5,0,1350*.74);s.addColorStop(0,"rgba(3,12,26,0)"),s.addColorStop(1,"rgba(3,12,26,.95)"),n.fillStyle=s,n.fillRect(0,1350*.5,1080,1350*.5);let r=(f,w,M,y,D,R,b,E=3)=>{n.font=D,n.fillStyle=b;let _=[],g="";for(let A of f.split(" ")){let P=g?g+" "+A:A;n.measureText(P).width>y&&g?(_.push(g),g=A):g=P}return _.push(g),_.slice(0,E).forEach((A,P)=>n.fillText(A,w,M+P*R)),M+Math.min(E,_.length)*R},a=di[tn][pi],o=64;n.textBaseline="top";let l=1350*.665;n.font="800 58px Unbounded";let c=58,h=Ao(Rt(qn[tn]));if(l=r(h,o,l,1080-2*o,"800 58px Unbounded",64,"#fff",1),an){n.font="800 128px Unbounded";let f=n.measureText(an.total+"%").width;n.fillStyle="#fff",n.fillText(an.total+"%",o,l+2),r(ft("like"),o+f+26,l+14,1080-2*o-f-26,"600 32px Onest",40,"#cfe0f5",1);let w=46;for(n.font=`800 ${w}px Unbounded`;n.measureText(Rt(a.n)).width>1080-2*o-f-26&&w>26;)n.font=`800 ${w-=2}px Unbounded`;n.fillStyle="#d8f238",n.fillText(Rt(a.n),o+f+26,l+58),l+=142}else l=r(Rt(a.n),o,l,1080-2*o,"800 46px Unbounded",56,"#d8f238",1)+14;let u=vo[a.id];r(u?"\u201C"+Rt(u)+"\u201D":Rt(yo[a.id]),o,l,1080-2*o-230,"500 33px Onest",43,"#fff",4),r(ft("ny"),o,1350-o-34,600,"600 28px Onest",34,"#d8f238",1);let d=md(0,"M");d.addData(lh.LINK),d.make();let p=d.getModuleCount(),x=176/p,v=1080-o-176,m=1350-o-176;n.fillStyle="#fff",n.beginPath(),n.roundRect(v-14,m-14,204,204,20),n.fill(),n.fillStyle="#04101f";for(let f=0;f<p;f++)for(let w=0;w<p;w++)d.isDark(f,w)&&n.fillRect(v+w*x,m+f*x,x+.6,x+.6);if(Yn){let w=1080-o-132,M=o+132;n.save(),n.shadowColor="#d8f238",n.shadowBlur=40,n.fillStyle="#d8f238",n.beginPath(),n.arc(w,M,140,0,7),n.fill(),n.restore(),n.save(),n.beginPath(),n.arc(w,M,132,0,7),n.clip();let y=Math.max(264/Yn.width,264/Yn.height);n.drawImage(Yn,w-Yn.width*y/2,M-Yn.height*y/2,Yn.width*y,Yn.height*y),n.restore()}hh=await new Promise(f=>t.toBlob(f,"image/jpeg",.92)),le("card").src&&URL.revokeObjectURL(le("card").src),le("card").src=URL.createObjectURL(hh)}le("b-pic").onclick=async()=>{le("b-send").textContent=ft("send"),await _h(),le("modal").showModal()};le("b-send").onclick=()=>Cd(new File([hh],"santa-tennis.jpg",{type:"image/jpeg"}));le("b-close").onclick=()=>le("modal").close();le("face").onchange=async i=>{let e=i.target.files[0];if(e){try{Yn=await createImageBitmap(e)}catch{let t=new Image;t.src=URL.createObjectURL(e);try{await t.decode(),Yn=t}catch{return}}await _h()}};le("b-go").onclick=ix;le("b-manual").onclick=()=>{Yr=!1,Ni("pp")};le("b-wrong").onclick=()=>{Yr=!1,os?Zr():Ni("pp")};le("b-hand").onclick=()=>{Yr=!!Sn?.pk,Ni("pp")};le("b-again").onclick=()=>os?Zr():Bn("start");le("picks").onclick=i=>{let e=i.target.dataset.k;e&&(Ht.init(),Td(e))};addEventListener("pointermove",i=>Zn("tilt",i.clientX/innerWidth*2-1,1-i.clientY/innerHeight*2));if(/tgWebApp/.test(location.hash+location.search)){let i=document.createElement("script");i.src="https://telegram.org/js/telegram-web-app.js",i.onload=()=>{let e=window.Telegram?.WebApp;if(!e)return;uh=!0;let t=n=>e.isVersionAtLeast?.(n);e.ready(),e.expand();try{t("7.7")&&e.disableVerticalSwipes(),t("6.1")&&e.setHeaderColor("#04101f")}catch{}},document.head.append(i)}Md();Bn("lang");window.__t={manual:Td,scene:On,card:_h};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

(()=>{var vc=Object.defineProperty,_c=(e,t)=>{for(var i in t)vc(e,i,{get:t[i],enumerable:!0})},xc=0,vl=1,Mc=2,Pa=1,yc=2,Ia=3,Lr=0,ai=1,_i=2,Kr=0,Da=1,_l=2,xl=3,Ml=4,Sc=5,Jr=100,Ec=101,bc=102,Tc=103,wc=104,Ac=200,Rc=201,Cc=202,Lc=203,yl=204,Sl=205,Nc=206,Pc=207,Ic=208,Dc=209,Uc=210,Oc=211,Fc=212,zc=213,Bc=214,Ms=0,ys=1,Ss=2,Ua=3,Es=4,bs=5,Ts=6,ws=7,As=0,Gc=1,Vc=2,ar=0,El=1,bl=2,Tl=3,Rs=4,wl=5,Al=6,Rl=7,Cl=300,_r=301,Nr=302,dn=303,pn=304,Pr=1e3,nr=1001,Cs=1002,jt=1003,Ls=1004,Ll=1005,Si=1006,kc=1007,$r=1008,bi=1009,Nl=1010,Pl=1011,Oa=1012,Ns=1013,Hi=1014,Pi=1015,Wi=1016,Ps=1017,Is=1018,Qr=1020,Il=35902,Dl=35899,Ul=1021,Ol=1022,Xi=1023,sr=1026,or=1027,Ds=1028,Us=1029,Ir=1030,Os=1031,Fs=1033,fn=33776,mn=33777,gn=33778,vn=33779,zs=35840,Bs=35841,Gs=35842,Vs=35843,ks=36196,Hs=37492,Ws=37496,Xs=37488,qs=37489,_n=37490,js=37491,Ys=37808,Zs=37809,Ks=37810,Js=37811,$s=37812,Qs=37813,eo=37814,to=37815,io=37816,ro=37817,ao=37818,no=37819,so=37820,oo=37821,lo=36492,uo=36494,ho=36495,co=36283,po=36284,xn=36285,fo=36286,Mn=2300,mo=2301,go=2302,Fl=2303,zl=2400,Bl=2401,Gl=2402,Hc=3200,yn=0,Wc=1,xr="",Ti="srgb",Sn="srgb-linear",En="linear",It="srgb",vo=7680,Xc=519,qc=512,jc=513,Yc=514,Vl=515,Zc=516,Kc=517,kl=518,Hl=519,Jc=35044,Wl="300 es",Ui=2e3,Fa=2001;function $c(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Qc={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array!="undefined"&&(Qc.Float16Array=Float16Array);function ed(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function bn(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function td(){let e=bn("canvas");return e.style.display="block",e}var Xl={},ea=null;function ql(...e){let t="THREE."+e.shift();ea?ea("log",t,...e):console.log(t,...e)}function jl(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ct(...e){e=jl(e);let t="THREE."+e.shift();if(ea)ea("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function ut(...e){e=jl(e);let t="THREE."+e.shift();if(ea)ea("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function lr(...e){let t=e.join(" ");t in Xl||(Xl[t]=!0,ct(...e))}function id(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var rd={[Ms]:Ms,[Ss]:Ts,[Es]:Es,[Ua]:bs,[ys]:ys,[Ts]:Ss,[ws]:ws,[bs]:Ua},Dr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_o=Math.PI/180,xo=180/Math.PI;function ta(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(di[e&255]+di[e>>8&255]+di[e>>16&255]+di[e>>24&255]+"-"+di[t&255]+di[t>>8&255]+"-"+di[t>>16&15|64]+di[t>>24&255]+"-"+di[i&63|128]+di[i>>8&255]+"-"+di[i>>16&255]+di[i>>24&255]+di[r&255]+di[r>>8&255]+di[r>>16&255]+di[r>>24&255]).toLowerCase()}function St(e,t,i){return Math.max(t,Math.min(i,e))}function ad(e,t){return(e%t+t)%t}function Mo(e,t,i){return(1-i)*e+i*t}function yo(e){return Math.pow(2,Math.floor(Math.log2(e)))}function So(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nd(e,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return e;let i=So(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function sd(e,t){if(t.constructor===Float32Array||typeof Float16Array!="undefined"&&t.constructor===Float16Array)return e;let i=So(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Yl=class{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=St(this.x,t.x,i.x),this.y=St(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=St(this.x,t,i),this.y=St(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(St(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-t.x,s=this.y-t.y;return this.x=n*r-s*a+t.x,this.y=n*a+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Yl.prototype.isVector2=!0;var Fe=Yl,qi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let l=i[r+0],o=i[r+1],u=i[r+2],h=i[r+3],d=a[n+0],c=a[n+1],f=a[n+2],_=a[n+3];if(h!==_||l!==d||o!==c||u!==f){let v=l*d+o*c+u*f+h*_;v<0&&(d=-d,c=-c,f=-f,_=-_,v=-v);let m=1-s;if(v<.9995){let p=Math.acos(v),y=Math.sin(p);m=Math.sin(m*p)/y,s=Math.sin(s*p)/y,l=l*m+d*s,o=o*m+c*s,u=u*m+f*s,h=h*m+_*s}else{l=l*m+d*s,o=o*m+c*s,u=u*m+f*s,h=h*m+_*s;let p=1/Math.sqrt(l*l+o*o+u*u+h*h);l*=p,o*=p,u*=p,h*=p}}e[t]=l,e[t+1]=o,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],l=i[r+1],o=i[r+2],u=i[r+3],h=a[n],d=a[n+1],c=a[n+2],f=a[n+3];return e[t]=s*f+u*h+l*c-o*d,e[t+1]=l*f+u*d+o*h-s*c,e[t+2]=o*f+u*c+s*d-l*h,e[t+3]=u*f-s*h-l*d-o*c,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,l=Math.sin,o=s(i/2),u=s(r/2),h=s(a/2),d=l(i/2),c=l(r/2),f=l(a/2);switch(n){case"XYZ":this._x=d*u*h+o*c*f,this._y=o*c*h-d*u*f,this._z=o*u*f+d*c*h,this._w=o*u*h-d*c*f;break;case"YXZ":this._x=d*u*h+o*c*f,this._y=o*c*h-d*u*f,this._z=o*u*f-d*c*h,this._w=o*u*h+d*c*f;break;case"ZXY":this._x=d*u*h-o*c*f,this._y=o*c*h+d*u*f,this._z=o*u*f+d*c*h,this._w=o*u*h-d*c*f;break;case"ZYX":this._x=d*u*h-o*c*f,this._y=o*c*h+d*u*f,this._z=o*u*f-d*c*h,this._w=o*u*h+d*c*f;break;case"YZX":this._x=d*u*h+o*c*f,this._y=o*c*h+d*u*f,this._z=o*u*f-d*c*h,this._w=o*u*h-d*c*f;break;case"XZY":this._x=d*u*h-o*c*f,this._y=o*c*h-d*u*f,this._z=o*u*f+d*c*h,this._w=o*u*h+d*c*f;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],l=t[9],o=t[2],u=t[6],h=t[10],d=i+s+h;if(d>0){let c=.5/Math.sqrt(d+1);this._w=.25/c,this._x=(u-l)*c,this._y=(a-o)*c,this._z=(n-r)*c}else if(i>s&&i>h){let c=2*Math.sqrt(1+i-s-h);this._w=(u-l)/c,this._x=.25*c,this._y=(r+n)/c,this._z=(a+o)/c}else if(s>h){let c=2*Math.sqrt(1+s-i-h);this._w=(a-o)/c,this._x=(r+n)/c,this._y=.25*c,this._z=(l+u)/c}else{let c=2*Math.sqrt(1+h-i-s);this._w=(n-r)/c,this._x=(a+o)/c,this._y=(l+u)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,l=t._y,o=t._z,u=t._w;return this._x=i*u+n*s+r*o-a*l,this._y=r*u+n*l+a*s-i*o,this._z=a*u+n*o+i*l-r*s,this._w=n*u-i*s-r*l-a*o,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let l=1-t;if(s<.9995){let o=Math.acos(s),u=Math.sin(o);l=Math.sin(l*o)/u,t=Math.sin(t*o)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zl=class{constructor(t=0,i=0,r=0){this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Kl.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Kl.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=t.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,a=this.z,n=t.x,s=t.y,l=t.z,o=t.w,u=2*(s*a-l*r),h=2*(l*i-n*a),d=2*(n*r-s*i);return this.x=i+o*u+s*d-l*h,this.y=r+o*h+l*u-n*d,this.z=a+o*d+n*h-s*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,a=this.z,n=t.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=St(this.x,t.x,i.x),this.y=St(this.y,t.y,i.y),this.z=St(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=St(this.x,t,i),this.y=St(this.y,t,i),this.z=St(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,a=t.y,n=t.z,s=i.x,l=i.y,o=i.z;return this.x=a*o-n*l,this.y=n*s-r*o,this.z=r*l-a*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Eo.copy(this).projectOnVector(t),this.sub(Eo)}reflect(t){return this.sub(Eo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(St(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,a=this.z-t.z;return i*i+r*r+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let a=Math.sin(i)*t;return this.x=a*Math.sin(r),this.y=Math.cos(i)*t,this.z=a*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zl.prototype.isVector3=!0;var j=Zl,Eo=new j,Kl=new qi,Jl=class{constructor(t,i,r,a,n,s,l,o,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,l,o,u)}set(t,i,r,a,n,s,l,o,u){let h=this.elements;return h[0]=t,h[1]=a,h[2]=l,h[3]=i,h[4]=n,h[5]=o,h[6]=r,h[7]=s,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],l=r[3],o=r[6],u=r[1],h=r[4],d=r[7],c=r[2],f=r[5],_=r[8],v=a[0],m=a[3],p=a[6],y=a[1],A=a[4],M=a[7],R=a[2],w=a[5],g=a[8];return n[0]=s*v+l*y+o*R,n[3]=s*m+l*A+o*w,n[6]=s*p+l*M+o*g,n[1]=u*v+h*y+d*R,n[4]=u*m+h*A+d*w,n[7]=u*p+h*M+d*g,n[2]=c*v+f*y+_*R,n[5]=c*m+f*A+_*w,n[8]=c*p+f*M+_*g,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],l=t[5],o=t[6],u=t[7],h=t[8];return i*s*h-i*l*u-r*n*h+r*l*o+a*n*u-a*s*o}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],l=t[5],o=t[6],u=t[7],h=t[8],d=h*s-l*u,c=l*o-h*n,f=u*n-s*o,_=i*d+r*c+a*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=d*v,t[1]=(a*u-h*r)*v,t[2]=(l*r-a*s)*v,t[3]=c*v,t[4]=(h*i-a*o)*v,t[5]=(a*n-l*i)*v,t[6]=f*v,t[7]=(r*o-u*i)*v,t[8]=(s*i-r*n)*v,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,a,n,s,l){let o=Math.cos(n),u=Math.sin(n);return this.set(r*o,r*u,-r*(o*s+u*l)+s+t,-a*u,a*o,-a*(-u*s+o*l)+l+i,0,0,1),this}scale(t,i){return lr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bo.makeScale(t,i)),this}rotate(t){return lr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bo.makeRotation(-t)),this}translate(t,i){return lr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bo.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Jl.prototype.isMatrix3=!0;var _t=Jl,bo=new _t,$l=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ql=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function od(){let e={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===It&&(a.r=ur(a.r),a.g=ur(a.g),a.b=ur(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===It&&(a.r=ia(a.r),a.g=ia(a.g),a.b=ia(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===xr?En:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Sn]:{primaries:t,whitePoint:r,transfer:En,toXYZ:$l,fromXYZ:Ql,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Ti},outputColorSpaceConfig:{drawingBufferColorSpace:Ti}},[Ti]:{primaries:t,whitePoint:r,transfer:It,toXYZ:$l,fromXYZ:Ql,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Ti}}}),e}var wt=od();function ur(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ia(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var ra,ld=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ra===void 0&&(ra=bn("canvas")),ra.width=e.width,ra.height=e.height;let r=ra.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ra}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=bn("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=ur(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ur(t[i]/255)*255):t[i]=ur(t[i]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ud=0,To=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(wo(r[n].image)):a.push(wo(r[n]))}else a=wo(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function wo(e){return typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap?ld.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}var hd=0,Ao=new j,Ii=class xs extends Dr{constructor(t=xs.DEFAULT_IMAGE,i=xs.DEFAULT_MAPPING,r=nr,a=nr,n=Si,s=$r,l=Xi,o=bi,u=xs.DEFAULT_ANISOTROPY,h=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=ta(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ao).x}get height(){return this.source.getSize(Ao).y}get depth(){return this.source.getSize(Ao).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){ct(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){ct(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case nr:t.x=t.x<0?0:1;break;case Cs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case nr:t.y=t.y<0?0:1;break;case Cs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ii.DEFAULT_IMAGE=null,Ii.DEFAULT_MAPPING=Cl,Ii.DEFAULT_ANISOTROPY=1;var eu=class{constructor(t=0,i=0,r=0,a=1){this.x=t,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,a){return this.x=t,this.y=i,this.z=r,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,a=this.z,n=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let i=St(t.w,-1,1);this.w=2*Math.acos(i);let r=Math.sqrt(1-i*i);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let i,r,a,n,s=t.elements,l=s[0],o=s[4],u=s[8],h=s[1],d=s[5],c=s[9],f=s[2],_=s[6],v=s[10];if(Math.abs(o-h)<.01&&Math.abs(u-f)<.01&&Math.abs(c-_)<.01){if(Math.abs(o+h)<.1&&Math.abs(u+f)<.1&&Math.abs(c+_)<.1&&Math.abs(l+d+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let p=(l+1)/2,y=(d+1)/2,A=(v+1)/2,M=(o+h)/4,R=(u+f)/4,w=(c+_)/4;return p>y&&p>A?p<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(p),a=M/r,n=R/r):y>A?y<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(y),r=M/a,n=w/a):A<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(A),r=R/n,a=w/n),this.set(r,a,n,i),this}let m=Math.sqrt((_-c)*(_-c)+(u-f)*(u-f)+(h-o)*(h-o));return Math.abs(m)<.001&&(m=1),this.x=(_-c)/m,this.y=(u-f)/m,this.z=(h-o)/m,this.w=Math.acos((l+d+v-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=St(this.x,t.x,i.x),this.y=St(this.y,t.y,i.y),this.z=St(this.z,t.z,i.z),this.w=St(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=St(this.x,t,i),this.y=St(this.y,t,i),this.z=St(this.z,t,i),this.w=St(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};eu.prototype.isVector4=!0;var Wt=eu,cd=class extends Dr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Ii({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],l=s.images?s.images[0]:s.image;l.width=e,l.height=t,l.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new To(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ji=class extends cd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},tu=class extends Ii{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},dd=class extends Ii{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},iu=class ec{constructor(t,i,r,a,n,s,l,o,u,h,d,c,f,_,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,l,o,u,h,d,c,f,_,v,m)}set(t,i,r,a,n,s,l,o,u,h,d,c,f,_,v,m){let p=this.elements;return p[0]=t,p[4]=i,p[8]=r,p[12]=a,p[1]=n,p[5]=s,p[9]=l,p[13]=o,p[2]=u,p[6]=h,p[10]=d,p[14]=c,p[3]=f,p[7]=_,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ec().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/aa.setFromMatrixColumn(t,0).length(),n=1/aa.setFromMatrixColumn(t,1).length(),s=1/aa.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),l=Math.sin(r),o=Math.cos(a),u=Math.sin(a),h=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let c=s*h,f=s*d,_=l*h,v=l*d;i[0]=o*h,i[4]=-o*d,i[8]=u,i[1]=f+_*u,i[5]=c-v*u,i[9]=-l*o,i[2]=v-c*u,i[6]=_+f*u,i[10]=s*o}else if(t.order==="YXZ"){let c=o*h,f=o*d,_=u*h,v=u*d;i[0]=c+v*l,i[4]=_*l-f,i[8]=s*u,i[1]=s*d,i[5]=s*h,i[9]=-l,i[2]=f*l-_,i[6]=v+c*l,i[10]=s*o}else if(t.order==="ZXY"){let c=o*h,f=o*d,_=u*h,v=u*d;i[0]=c-v*l,i[4]=-s*d,i[8]=_+f*l,i[1]=f+_*l,i[5]=s*h,i[9]=v-c*l,i[2]=-s*u,i[6]=l,i[10]=s*o}else if(t.order==="ZYX"){let c=s*h,f=s*d,_=l*h,v=l*d;i[0]=o*h,i[4]=_*u-f,i[8]=c*u+v,i[1]=o*d,i[5]=v*u+c,i[9]=f*u-_,i[2]=-u,i[6]=l*o,i[10]=s*o}else if(t.order==="YZX"){let c=s*o,f=s*u,_=l*o,v=l*u;i[0]=o*h,i[4]=v-c*d,i[8]=_*d+f,i[1]=d,i[5]=s*h,i[9]=-l*h,i[2]=-u*h,i[6]=f*d+_,i[10]=c-v*d}else if(t.order==="XZY"){let c=s*o,f=s*u,_=l*o,v=l*u;i[0]=o*h,i[4]=-d,i[8]=u*h,i[1]=c*d+v,i[5]=s*h,i[9]=f*d-_,i[2]=_*d-f,i[6]=l*h,i[10]=v*d+c}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,fd)}lookAt(t,i,r){let a=this.elements;return wi.subVectors(t,i),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Mr.crossVectors(r,wi),Mr.lengthSq()===0&&(Math.abs(r.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Mr.crossVectors(r,wi)),Mr.normalize(),Tn.crossVectors(wi,Mr),a[0]=Mr.x,a[4]=Tn.x,a[8]=wi.x,a[1]=Mr.y,a[5]=Tn.y,a[9]=wi.y,a[2]=Mr.z,a[6]=Tn.z,a[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],l=r[4],o=r[8],u=r[12],h=r[1],d=r[5],c=r[9],f=r[13],_=r[2],v=r[6],m=r[10],p=r[14],y=r[3],A=r[7],M=r[11],R=r[15],w=a[0],g=a[4],b=a[8],I=a[12],z=a[1],L=a[5],B=a[9],F=a[13],G=a[2],H=a[6],X=a[10],U=a[14],te=a[3],J=a[7],Q=a[11],de=a[15];return n[0]=s*w+l*z+o*G+u*te,n[4]=s*g+l*L+o*H+u*J,n[8]=s*b+l*B+o*X+u*Q,n[12]=s*I+l*F+o*U+u*de,n[1]=h*w+d*z+c*G+f*te,n[5]=h*g+d*L+c*H+f*J,n[9]=h*b+d*B+c*X+f*Q,n[13]=h*I+d*F+c*U+f*de,n[2]=_*w+v*z+m*G+p*te,n[6]=_*g+v*L+m*H+p*J,n[10]=_*b+v*B+m*X+p*Q,n[14]=_*I+v*F+m*U+p*de,n[3]=y*w+A*z+M*G+R*te,n[7]=y*g+A*L+M*H+R*J,n[11]=y*b+A*B+M*X+R*Q,n[15]=y*I+A*F+M*U+R*de,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],l=t[5],o=t[9],u=t[13],h=t[2],d=t[6],c=t[10],f=t[14],_=t[3],v=t[7],m=t[11],p=t[15],y=o*f-u*c,A=l*f-u*d,M=l*c-o*d,R=s*f-u*h,w=s*c-o*h,g=s*d-l*h;return i*(v*y-m*A+p*M)-r*(_*y-m*R+p*w)+a*(_*A-v*R+p*g)-n*(_*M-v*w+m*g)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],l=t[9],o=t[2],u=t[6],h=t[10];return i*(s*h-l*u)-r*(n*h-l*o)+a*(n*u-s*o)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],l=t[5],o=t[6],u=t[7],h=t[8],d=t[9],c=t[10],f=t[11],_=t[12],v=t[13],m=t[14],p=t[15],y=i*l-r*s,A=i*o-a*s,M=i*u-n*s,R=r*o-a*l,w=r*u-n*l,g=a*u-n*o,b=h*v-d*_,I=h*m-c*_,z=h*p-f*_,L=d*m-c*v,B=d*p-f*v,F=c*p-f*m,G=y*F-A*B+M*L+R*z-w*I+g*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/G;return t[0]=(l*F-o*B+u*L)*H,t[1]=(a*B-r*F-n*L)*H,t[2]=(v*g-m*w+p*R)*H,t[3]=(c*w-d*g-f*R)*H,t[4]=(o*z-s*F-u*I)*H,t[5]=(i*F-a*z+n*I)*H,t[6]=(m*M-_*g-p*A)*H,t[7]=(h*g-c*M+f*A)*H,t[8]=(s*B-l*z+u*b)*H,t[9]=(r*z-i*B-n*b)*H,t[10]=(_*w-v*M+p*y)*H,t[11]=(d*M-h*w-f*y)*H,t[12]=(l*I-s*L-o*b)*H,t[13]=(i*L-r*I+a*b)*H,t[14]=(v*A-_*R-m*y)*H,t[15]=(h*R-d*A+c*y)*H,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,l=t.y,o=t.z,u=n*s,h=n*l;return this.set(u*s+r,u*l-a*o,u*o+a*l,0,u*l+a*o,h*l+r,h*o-a*s,0,u*o-a*l,h*o+a*s,n*o*o+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,l=i._z,o=i._w,u=n+n,h=s+s,d=l+l,c=n*u,f=n*h,_=n*d,v=s*h,m=s*d,p=l*d,y=o*u,A=o*h,M=o*d,R=r.x,w=r.y,g=r.z;return a[0]=(1-(v+p))*R,a[1]=(f+M)*R,a[2]=(_-A)*R,a[3]=0,a[4]=(f-M)*w,a[5]=(1-(c+p))*w,a[6]=(m+y)*w,a[7]=0,a[8]=(_+A)*g,a[9]=(m-y)*g,a[10]=(1-(c+v))*g,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=aa.set(a[0],a[1],a[2]).length(),l=aa.set(a[4],a[5],a[6]).length(),o=aa.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Oi.copy(this);let u=1/s,h=1/l,d=1/o;return Oi.elements[0]*=u,Oi.elements[1]*=u,Oi.elements[2]*=u,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=d,Oi.elements[9]*=d,Oi.elements[10]*=d,i.setFromRotationMatrix(Oi),r.x=s,r.y=l,r.z=o,this}makePerspective(t,i,r,a,n,s,l=Ui,o=!1){let u=this.elements,h=2*n/(i-t),d=2*n/(r-a),c=(i+t)/(i-t),f=(r+a)/(r-a),_,v;if(o)_=n/(s-n),v=s*n/(s-n);else if(l===Ui)_=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(l===Fa)_=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=d,u[9]=f,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,i,r,a,n,s,l=Ui,o=!1){let u=this.elements,h=2/(i-t),d=2/(r-a),c=-(i+t)/(i-t),f=-(r+a)/(r-a),_,v;if(o)_=1/(s-n),v=s/(s-n);else if(l===Ui)_=-2/(s-n),v=-(s+n)/(s-n);else if(l===Fa)_=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=d,u[9]=0,u[13]=f,u[2]=0,u[6]=0,u[10]=_,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}};iu.prototype.isMatrix4=!0;var Ut=iu,aa=new j,Oi=new Ut,pd=new j(0,0,0),fd=new j(1,1,1),Mr=new j,Tn=new j,wi=new j,ru=new Ut,au=new qi,Ur=class tc{constructor(t=0,i=0,r=0,a=tc.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],l=a[8],o=a[1],u=a[5],h=a[9],d=a[2],c=a[6],f=a[10];switch(i){case"XYZ":this._y=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(o,u)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(St(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(o,n));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,f),this._z=Math.atan2(o,n)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-St(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(l,n)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ur.DEFAULT_ORDER="XYZ";var nu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},md=0,su=new j,na=new qi,hr=new Ut,wn=new j,za=new j,gd=new j,vd=new qi,ou=new j(1,0,0),lu=new j(0,1,0),uu=new j(0,0,1),hu={type:"added"},_d={type:"removed"},sa={type:"childadded",child:null},Ro={type:"childremoved",child:null},Co=!0,Lo=!0,Fi=class ic extends Dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ic.DEFAULT_UP.clone();let t=new j,i=new Ur,r=new qi,a=new j(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ut},normalMatrix:{value:new _t}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Co,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return na.setFromAxisAngle(t,i),this.quaternion.multiply(na),this}rotateOnWorldAxis(t,i){return na.setFromAxisAngle(t,i),this.quaternion.premultiply(na),this}rotateX(t){return this.rotateOnAxis(ou,t)}rotateY(t){return this.rotateOnAxis(lu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,i){return su.copy(t).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(ou,t)}translateY(t){return this.translateOnAxis(lu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?wn.copy(t):wn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hr.lookAt(za,wn,this.up):hr.lookAt(wn,za,this.up),this.quaternion.setFromRotationMatrix(hr),a&&(hr.extractRotation(a.matrixWorld),na.setFromRotationMatrix(hr),this.quaternion.premultiply(na.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(ut("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hu),sa.child=t,this.dispatchEvent(sa),sa.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(_d),Ro.child=t,this.dispatchEvent(Ro),Ro.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hr.multiply(t.parent.matrixWorld)),t.applyMatrix4(hr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hu),sa.child=t,this.dispatchEvent(sa),sa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,t,gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,l=n.length;s<l;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(l=>({...l})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let u=0,h=o.length;u<h;u++){let d=o[u];n(t.shapes,d)}else n(t.shapes,o)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,u=this.material.length;o<u;o++)l.push(n(t.materials,this.material[o]));a.material=l}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let l=0;l<this.children.length;l++)a.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];a.animations.push(n(t.animations,o))}}if(i){let l=s(t.geometries),o=s(t.materials),u=s(t.textures),h=s(t.images),d=s(t.shapes),c=s(t.skeletons),f=s(t.animations),_=s(t.nodes);l.length>0&&(r.geometries=l),o.length>0&&(r.materials=o),u.length>0&&(r.textures=u),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),c.length>0&&(r.skeletons=c),f.length>0&&(r.animations=f),_.length>0&&(r.nodes=_)}return r.object=a,r;function s(l){let o=[];for(let u in l){let h=l[u];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return lr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Co}static set DEFAULT_MATRIX_AUTO_UPDATE(t){lr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Co=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return lr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){lr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=t}};Fi.DEFAULT_UP=new j(0,1,0);var hi=class extends Fi{constructor(){super(),this.isGroup=!0,this.type="Group"}},xd={type:"move"},No=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,l=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){n=!0;for(let _ of e.hand.values()){let v=t.getJointPose(_,i),m=this._getHandJoint(o,_);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let u=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],d=u.position.distanceTo(h.position),c=.02,f=.005;o.inputState.pinching&&d>c+f?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&d<=c-f&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(xd)))}return s!==null&&(s.visible=r!==null),l!==null&&(l.visible=a!==null),o!==null&&(o.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new hi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Or={h:0,s:0,l:0};function Po(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var gt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,wt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=wt.workingColorSpace){if(e=ad(e,1),t=St(t,0,1),i=St(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=Po(n,a,e+1/3),this.g=Po(n,a,e),this.b=Po(n,a,e-1/3)}return wt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ti){function i(a){a!==void 0&&parseFloat(a)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ti){let i=cu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ti){return wt.workingToColorSpace(pi.copy(this),e),Math.round(St(pi.r*255,0,255))*65536+Math.round(St(pi.g*255,0,255))*256+Math.round(St(pi.b*255,0,255))}getHexString(e=Ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(pi.copy(this),t);let i=pi.r,r=pi.g,a=pi.b,n=Math.max(i,r,a),s=Math.min(i,r,a),l,o,u=(s+n)/2;if(s===n)l=0,o=0;else{let h=n-s;switch(o=u<=.5?h/(n+s):h/(2-n-s),n){case i:l=(r-a)/h+(r<a?6:0);break;case r:l=(a-i)/h+2;break;case a:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=o,e.l=u,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(pi.copy(this),t),e.r=pi.r,e.g=pi.g,e.b=pi.b,e}getStyle(e=Ti){wt.workingToColorSpace(pi.copy(this),e);let t=pi.r,i=pi.g,r=pi.b;return e!==Ti?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Or),zi.s===0&&(zi.h=Or.h),Or.s===0&&(Or.h=zi.h);let i=Mo(zi.h,Or.h,t),r=Mo(zi.s,Or.s,t),a=Mo(zi.l,Or.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new gt;gt.NAMES=cu;var du=class extends Fi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ur,this.environmentIntensity=1,this.environmentRotation=new Ur,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bi=new j,cr=new j,Io=new j,dr=new j,oa=new j,la=new j,pu=new j,Do=new j,Uo=new j,Oo=new j,Fo=new Wt,zo=new Wt,Bo=new Wt,fu=class La{constructor(t=new j,i=new j,r=new j){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Bi.subVectors(t,i),a.cross(Bi);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Bi.subVectors(a,i),cr.subVectors(r,i),Io.subVectors(t,i);let s=Bi.dot(Bi),l=Bi.dot(cr),o=Bi.dot(Io),u=cr.dot(cr),h=cr.dot(Io),d=s*u-l*l;if(d===0)return n.set(0,0,0),null;let c=1/d,f=(u*o-l*h)*c,_=(s*h-l*o)*c;return n.set(1-f-_,_,f)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,dr)===null?!1:dr.x>=0&&dr.y>=0&&dr.x+dr.y<=1}static getInterpolation(t,i,r,a,n,s,l,o){return this.getBarycoord(t,i,r,a,dr)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(n,dr.x),o.addScaledVector(s,dr.y),o.addScaledVector(l,dr.z),o)}static getInterpolatedAttribute(t,i,r,a,n,s){return Fo.setScalar(0),zo.setScalar(0),Bo.setScalar(0),Fo.fromBufferAttribute(t,i),zo.fromBufferAttribute(t,r),Bo.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Fo,n.x),s.addScaledVector(zo,n.y),s.addScaledVector(Bo,n.z),s}static isFrontFacing(t,i,r,a){return Bi.subVectors(r,i),cr.subVectors(t,i),Bi.cross(cr).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bi.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Bi.cross(cr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return La.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return La.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return La.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return La.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return La.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,l;oa.subVectors(a,r),la.subVectors(n,r),Do.subVectors(t,r);let o=oa.dot(Do),u=la.dot(Do);if(o<=0&&u<=0)return i.copy(r);Uo.subVectors(t,a);let h=oa.dot(Uo),d=la.dot(Uo);if(h>=0&&d<=h)return i.copy(a);let c=o*d-h*u;if(c<=0&&o>=0&&h<=0&&o-h>0)return s=o/(o-h),i.copy(r).addScaledVector(oa,s);Oo.subVectors(t,n);let f=oa.dot(Oo),_=la.dot(Oo);if(_>=0&&f<=_)return i.copy(n);let v=f*u-o*_;if(v<=0&&u>=0&&_<=0)return l=u/(u-_),i.copy(r).addScaledVector(la,l);let m=h*_-f*d;if(m<=0&&d-h>=0&&f-_>=0)return pu.subVectors(n,a),l=(d-h)/(d-h+(f-_)),i.copy(a).addScaledVector(pu,l);let p=1/(m+v+c);return s=v*p,l=c*p,i.copy(r).addScaledVector(oa,s).addScaledVector(la,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fr=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Gi):Gi.fromBufferAttribute(a,n),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),An.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),An.copy(i.boundingBox)),An.applyMatrix4(e.matrixWorld),this.union(An)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ba),Rn.subVectors(this.max,Ba),ua.subVectors(e.a,Ba),ha.subVectors(e.b,Ba),ca.subVectors(e.c,Ba),!Go(Md,ua,ha,ca,Rn)))return!1;yr.subVectors(ha,ua),Sr.subVectors(ca,ha),zr.subVectors(ua,ca);let t=[0,-yr.z,yr.y,0,-Sr.z,Sr.y,0,-zr.z,zr.y,yr.z,0,-yr.x,Sr.z,0,-Sr.x,zr.z,0,-zr.x,-yr.y,yr.x,0,-Sr.y,Sr.x,0,-zr.y,zr.x,0];return Go(t,ua,ha,ca,Rn)?(Cn.crossVectors(yr,Sr),t=[Cn.x,Cn.y,Cn.z],Go(t,ua,ha,ca,Rn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},pr=[new j,new j,new j,new j,new j,new j,new j,new j],Gi=new j,An=new Fr,ua=new j,ha=new j,ca=new j,yr=new j,Sr=new j,zr=new j,Ba=new j,Rn=new j,Cn=new j,Br=new j,Md=[1,0,0,0,1,0,0,0,1];function Go(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Br.fromArray(e,n);let l=a.x*Math.abs(Br.x)+a.y*Math.abs(Br.y)+a.z*Math.abs(Br.z),o=t.dot(Br),u=i.dot(Br),h=r.dot(Br);if(Math.max(-Math.max(o,u,h),Math.min(o,u,h))>l)return!1}return!0}var ti=new j,Ln=new Fe,yd=0,ci=class extends Dr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jc,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=e!==void 0?So(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix3(e),this.setXY(t,Ln.x,Ln.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix3(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):nd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sd(e,this.array)}},mu=class extends ci{constructor(e,t,i){super(new Uint16Array(e),t,i)}},gu=class extends ci{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Dt=class extends ci{constructor(e,t,i){super(new Float32Array(e),t,i)}},Sd=new Fr,Ga=new j,Vo=new j,Va=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Sd.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ga.subVectors(e,this.center);let t=Ga.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ga,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ga.copy(e.center).add(Vo)),this.expandByPoint(Ga.copy(e.center).sub(Vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ed=0,Di=new Ut,ko=new Fi,da=new j,Ai=new Fr,ka=new Fr,Yi=new j,Nn=new j,Pn=new j,fi=class rc extends Dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($c(t)?gu:mu)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new _t().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,i,r){return Di.makeTranslation(t,i,r),this.applyMatrix4(Di),this}scale(t,i,r){return Di.makeScale(t,i,r),this.applyMatrix4(Di),this}lookAt(t){return ko.lookAt(t),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Dt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Ai.setFromBufferAttribute(n),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,Ai.min),Pn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Nn),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Va);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(t){let r=this.boundingSphere.center;if(Ai.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let l=i[n];ka.setFromBufferAttribute(l),this.morphTargetsRelative?(Nn.addVectors(Ai.min,ka.min),Pn.addVectors(Ai.max,ka.max),Ai.expandByPoint(Nn),Ai.expandByPoint(Pn)):(Ai.expandByPoint(ka.min),Ai.expandByPoint(ka.max))}Ai.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Yi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Yi));if(i)for(let n=0,s=i.length;n<s;n++){let l=i[n],o=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)Yi.fromBufferAttribute(l,u),o&&(da.fromBufferAttribute(t,u),Yi.add(da)),a=Math.max(a,r.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new ci(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let l=[],o=[],u=new Uint8Array(r.count);for(let I=0;I<r.count;I++)l[I]=new j,o[I]=new j;let h=new j,d=new j,c=new j,f=new Fe,_=new Fe,v=new Fe,m=new j,p=new j;function y(I,z,L){u[I]=u[z]=u[L]=1,h.fromBufferAttribute(r,I),d.fromBufferAttribute(r,z),c.fromBufferAttribute(r,L),f.fromBufferAttribute(n,I),_.fromBufferAttribute(n,z),v.fromBufferAttribute(n,L),d.sub(h),c.sub(h),_.sub(f),v.sub(f);let B=1/(_.x*v.y-v.x*_.y);isFinite(B)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(c,-_.y).multiplyScalar(B),p.copy(c).multiplyScalar(_.x).addScaledVector(d,-v.x).multiplyScalar(B),l[I].add(m),l[z].add(m),l[L].add(m),o[I].add(p),o[z].add(p),o[L].add(p))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,z=A.length;I<z;++I){let L=A[I],B=L.start,F=L.count;for(let G=B,H=Math.min(t.count,B+F);G<H;G+=3)y(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let M=new j,R=new j,w=new j,g=new j;function b(I){w.fromBufferAttribute(a,I),g.copy(w);let z=l[I];M.copy(z),M.sub(w.multiplyScalar(w.dot(z))).normalize(),M.lengthSq()===0&&(Math.abs(g.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(g,M).normalize()),R.crossVectors(g,z);let L=R.dot(o[I])<0?-1:1;s.setXYZW(I,M.x,M.y,M.z,L)}for(let I=0,z=r.count;I<z;++I)u[I]&&b(I);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new ci(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let c=0,f=r.count;c<f;c++)r.setXYZ(c,0,0,0);let a=new j,n=new j,s=new j,l=new j,o=new j,u=new j,h=new j,d=new j;if(t)for(let c=0,f=t.count;c<f;c+=3){let _=t.getX(c+0),v=t.getX(c+1),m=t.getX(c+2);a.fromBufferAttribute(i,_),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,m),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),l.fromBufferAttribute(r,_),o.fromBufferAttribute(r,v),u.fromBufferAttribute(r,m),l.add(h),o.add(h),u.add(h),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(m,u.x,u.y,u.z)}else for(let c=0,f=i.count;c<f;c+=3)a.fromBufferAttribute(i,c+0),n.fromBufferAttribute(i,c+1),s.fromBufferAttribute(i,c+2),h.subVectors(s,n),d.subVectors(a,n),h.cross(d),r.setXYZ(c+0,h.x,h.y,h.z),r.setXYZ(c+1,h.x,h.y,h.z),r.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Yi.fromBufferAttribute(t,i),Yi.normalize(),t.setXYZ(i,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function t(l,o){let u=l.array,h=l.itemSize,d=l.normalized,c=new u.constructor(o.length*h),f=0,_=0;for(let v=0,m=o.length;v<m;v++){l.isInterleavedBufferAttribute?f=o[v]*l.data.stride+l.offset:f=o[v]*h;for(let p=0;p<h;p++)c[_++]=u[f++]}return new ci(c,h,d)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new rc,r=this.index.array,a=this.attributes;for(let l in a){let o=a[l],u=t(o,r);i.setAttribute(l,u)}let n=this.morphAttributes;for(let l in n){let o=[],u=n[l];for(let h=0,d=u.length;h<d;h++){let c=u[h],f=t(c,r);o.push(f)}i.morphAttributes[l]=o}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let l=0,o=s.length;l<o;l++){let u=s[l];i.addGroup(u.start,u.count,u.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let u in o)o[u]!==void 0&&(t[u]=o[u]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let o in r){let u=r[o];t.data.attributes[o]=u.toJSON(t.data)}let a={},n=!1;for(let o in this.morphAttributes){let u=this.morphAttributes[o],h=[];for(let d=0,c=u.length;d<c;d++){let f=u[d];h.push(f.toJSON(t.data))}h.length>0&&(a[o]=h,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let u in a){let h=a[u];this.setAttribute(u,h.clone(i))}let n=t.morphAttributes;for(let u in n){let h=[],d=n[u];for(let c=0,f=d.length;c<f;c++)h.push(d[c].clone(i));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let u=0,h=s.length;u<h;u++){let d=s[u];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ho=new j,bd=new j,Td=new _t,Er=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ho.subVectors(i,t).cross(bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Ho),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Td.getNormalMatrix(e),r=this.coplanarPoint(Ho).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wd=0,pa=class extends Dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=ta(),this.name="",this.type="Material",this.blending=Da,this.side=Lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yl,this.blendDst=Sl,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=Ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let l=a[s];delete l.metadata,n.push(l)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Er().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Fe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fr=new j,Wo=new j,In=new j,Dn=new j,Ad=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,t),fr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Wo.copy(e).add(t).multiplyScalar(.5),In.copy(t).sub(e).normalize(),Dn.copy(this.origin).sub(Wo);let a=e.distanceTo(t)*.5,n=-this.direction.dot(In),s=Dn.dot(this.direction),l=-Dn.dot(In),o=Dn.lengthSq(),u=Math.abs(1-n*n),h,d,c,f;if(u>0)if(h=n*l-s,d=n*s-l,f=a*u,h>=0)if(d>=-f)if(d<=f){let _=1/u;h*=_,d*=_,c=h*(h+n*d+2*s)+d*(n*h+d+2*l)+o}else d=a,h=Math.max(0,-(n*d+s)),c=-h*h+d*(d+2*l)+o;else d=-a,h=Math.max(0,-(n*d+s)),c=-h*h+d*(d+2*l)+o;else d<=-f?(h=Math.max(0,-(-n*a+s)),d=h>0?-a:Math.min(Math.max(-a,-l),a),c=-h*h+d*(d+2*l)+o):d<=f?(h=0,d=Math.min(Math.max(-a,-l),a),c=d*(d+2*l)+o):(h=Math.max(0,-(n*a+s)),d=h>0?a:Math.min(Math.max(-a,-l),a),c=-h*h+d*(d+2*l)+o);else d=n>0?-a:a,h=Math.max(0,-(n*d+s)),c=-h*h+d*(d+2*l)+o;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Wo).addScaledVector(In,d),c}intersectSphere(e,t){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);let i=fr.dot(this.direction),r=fr.dot(fr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,l=i+n;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,l,o=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return o>=0?(i=(e.min.x-d.x)*o,r=(e.max.x-d.x)*o):(i=(e.max.x-d.x)*o,r=(e.min.x-d.x)*o),u>=0?(a=(e.min.y-d.y)*u,n=(e.max.y-d.y)*u):(a=(e.max.y-d.y)*u,n=(e.min.y-d.y)*u),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),i>l||s>r)||((s>i||i!==i)&&(i=s),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,l=s.x,o=s.y,u=s.z,h=e.x-n.x,d=e.y-n.y,c=e.z-n.z,f=t.x-n.x,_=t.y-n.y,v=t.z-n.z,m=i.x-n.x,p=i.y-n.y,y=i.z-n.z,A=Math.abs(l),M=Math.abs(o),R=Math.abs(u),w,g,b,I,z,L,B,F,G,H,X,U;if(A>=M&&A>=R?(b=l,L=h,G=f,U=m,l>=0?(w=o,g=u,I=d,z=c,B=_,F=v,H=p,X=y):(w=u,g=o,I=c,z=d,B=v,F=_,H=y,X=p)):M>=R?(b=o,L=d,G=_,U=p,o>=0?(w=u,g=l,I=c,z=h,B=v,F=f,H=y,X=m):(w=l,g=u,I=h,z=c,B=f,F=v,H=m,X=y)):(b=u,L=c,G=v,U=y,u>=0?(w=l,g=o,I=h,z=d,B=f,F=_,H=m,X=p):(w=o,g=l,I=d,z=h,B=_,F=f,H=p,X=m)),b===0)return null;let te=w/b,J=g/b,Q=1/b,de=I-te*L,ce=z-J*L,Z=B-te*G,he=F-J*G,ze=H-te*U,oe=X-J*U,Ye=ze*he-oe*Z,Te=de*oe-ce*ze,Ke=Z*ce-he*de;if(r){if(Ye<0||Te<0||Ke<0)return null}else if((Ye<0||Te<0||Ke<0)&&(Ye>0||Te>0||Ke>0))return null;let ye=Ye+Te+Ke;if(ye===0)return null;let ve=Q*(Ye*L+Te*G+Ke*U);return(ye>0?ve<0:ve>0)?null:this.at(ve/ye,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zi=class extends pa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.combine=As,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vu=new Ut,Gr=new Ad,Un=new Va,_u=new j,On=new j,Fn=new j,zn=new j,xu=new j,Mu=new j,yu=new j,Bn=new Fe,Gn=new Fe,Vn=new Fe,Xo=new Wt,kn=new Wt,Su=new j,Hn=new j,nt=class extends Fi{constructor(e=new fi,t=new Zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(n&&l){kn.setScalar(0);for(let o=0,u=n.length;o<u;o++){let h=l[o];h!==0&&(Xo.fromBufferAttribute(n[o],t),s?kn.addScaledVector(Xo,h):kn.addScaledVector(Xo.sub(i),h))}i.add(kn)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Un.copy(i.boundingSphere),Un.applyMatrix4(a),Gr.copy(e.ray).recast(e.near),!(Un.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Un,_u)===null||Gr.origin.distanceToSquared(_u)>(e.far-e.near)**2))&&(vu.copy(a).invert(),Gr.copy(e.ray).applyMatrix4(vu),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,l=a.attributes.position,o=a.attributes.uv,u=a.attributes.uv1,h=a.attributes.normal,d=a.groups,c=a.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,_=d.length;f<_;f++){let v=d[f],m=n[v.materialIndex],p=Math.max(v.start,c.start),y=Math.min(s.count,Math.min(v.start+v.count,c.start+c.count));for(let A=p,M=y;A<M;A+=3){let R=s.getX(A),w=s.getX(A+1),g=s.getX(A+2);r=Wn(this,m,e,i,o,u,h,R,w,g),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let f=Math.max(0,c.start),_=Math.min(s.count,c.start+c.count);for(let v=f,m=_;v<m;v+=3){let p=s.getX(v),y=s.getX(v+1),A=s.getX(v+2);r=Wn(this,n,e,i,o,u,h,p,y,A),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(n))for(let f=0,_=d.length;f<_;f++){let v=d[f],m=n[v.materialIndex],p=Math.max(v.start,c.start),y=Math.min(l.count,Math.min(v.start+v.count,c.start+c.count));for(let A=p,M=y;A<M;A+=3){let R=A,w=A+1,g=A+2;r=Wn(this,m,e,i,o,u,h,R,w,g),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let f=Math.max(0,c.start),_=Math.min(l.count,c.start+c.count);for(let v=f,m=_;v<m;v+=3){let p=v,y=v+1,A=v+2;r=Wn(this,n,e,i,o,u,h,p,y,A),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Rd(e,t,i,r,a,n,s,l){let o;if(t.side===ai?o=r.intersectTriangle(s,n,a,!0,l):o=r.intersectTriangle(a,n,s,t.side===Lr,l),o===null)return null;Hn.copy(l),Hn.applyMatrix4(e.matrixWorld);let u=i.ray.origin.distanceTo(Hn);return u<i.near||u>i.far?null:{distance:u,point:Hn.clone(),object:e}}function Wn(e,t,i,r,a,n,s,l,o,u){e.getVertexAttribute("position",l,On),e.getVertexAttribute("position",o,Fn),e.getVertexAttribute("position",u,zn);let h=Rd(e,t,i,r,On,Fn,zn,Su);if(h){let d=new j;fu.getBarycoord(Su,On,Fn,zn,d),a&&(e.getVertexAttribute("uv",l,Bn),e.getVertexAttribute("uv",o,Gn),e.getVertexAttribute("uv",u,Vn),h.uv=new Fe().addScaledVector(Bn,d.x).addScaledVector(Gn,d.y).addScaledVector(Vn,d.z)),n&&(e.getVertexAttribute("uv1",l,Bn),e.getVertexAttribute("uv1",o,Gn),e.getVertexAttribute("uv1",u,Vn),h.uv1=new Fe().addScaledVector(Bn,d.x).addScaledVector(Gn,d.y).addScaledVector(Vn,d.z)),s&&(e.getVertexAttribute("normal",l,xu),e.getVertexAttribute("normal",o,Mu),e.getVertexAttribute("normal",u,yu),h.normal=new j().addScaledVector(xu,d.x).addScaledVector(Mu,d.y).addScaledVector(yu,d.z),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let c={a:l,b:o,c:u,normal:new j,materialIndex:0};fu.getNormal(On,Fn,zn,c.normal),h.face=c,h.barycoord=d}return h}var Eu=class extends Ii{constructor(e=null,t=1,i=1,r,a,n,s,l,o=jt,u=jt,h,d){super(null,n,s,l,o,u,r,a,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fa=class extends ci{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ma=new Ut,bu=new Ut,Xn=[],Tu=new Fr,Cd=new Ut,Ha=new nt,Wa=new Va,qn=class extends nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Cd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),Tu.copy(e.boundingBox).applyMatrix4(ma),this.boundingBox.union(Tu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Va),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ma),Wa.copy(e.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(Wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ha.geometry=this.geometry,Ha.material=this.material,Ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wa.copy(this.boundingSphere),Wa.applyMatrix4(i),e.ray.intersectsSphere(Wa)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ma),bu.multiplyMatrices(i,ma),Ha.matrixWorld=bu,Ha.raycast(e,Xn);for(let n=0,s=Xn.length;n<s;n++){let l=Xn[n];l.instanceId=a,l.object=this,t.push(l)}Xn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Eu(new Float32Array(r*this.count),r,this.count,Ds,Pi));let a=this.morphTexture.source.data.data,n=0;for(let o=0;o<i.length;o++)n+=i[o];let s=this.geometry.morphTargetsRelative?1:1-n,l=r*e;return a[l]=s,a.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vr=new Va,Ld=new Fe(.5,.5),jn=new j,Xa=class{constructor(e=new Er,t=new Er,i=new Er,r=new Er,a=new Er,n=new Er){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ui,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],l=a[2],o=a[3],u=a[4],h=a[5],d=a[6],c=a[7],f=a[8],_=a[9],v=a[10],m=a[11],p=a[12],y=a[13],A=a[14],M=a[15];if(r[0].setComponents(o-n,c-u,m-f,M-p).normalize(),r[1].setComponents(o+n,c+u,m+f,M+p).normalize(),r[2].setComponents(o+s,c+h,m+_,M+y).normalize(),r[3].setComponents(o-s,c-h,m-_,M-y).normalize(),i)r[4].setComponents(l,d,v,A).normalize(),r[5].setComponents(o-l,c-d,m-v,M-A).normalize();else if(r[4].setComponents(o-l,c-d,m-v,M-A).normalize(),t===Ui)r[5].setComponents(o+l,c+d,m+v,M+A).normalize();else if(t===Fa)r[5].setComponents(l,d,v,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);let t=Ld.distanceTo(e.center);return Vr.radius=.7071067811865476+t,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(jn.x=r.normal.x>0?e.max.x:e.min.x,jn.y=r.normal.y>0?e.max.y:e.min.y,jn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(jn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wu=new Ut,Nd=class ac{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Xa),r[a].setFromProjectionMatrix(wu,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Xa),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new ac().copy(this)}},Au=class extends Ii{constructor(e=[],t=_r,i,r,a,n,s,l,o,u){super(e,t,i,r,a,n,s,l,o,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pd=class extends Ii{constructor(e,t,i,r,a,n,s,l,o){super(e,t,i,r,a,n,s,l,o),this.isCanvasTexture=!0,this.needsUpdate=!0}},ga=class extends Ii{constructor(e,t,i=Hi,r,a,n,s=jt,l=jt,o,u=sr,h=1){if(u!==sr&&u!==or)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,a,n,s,l,u,i,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new To(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ru=class extends ga{constructor(e,t=Hi,i=_r,r,a,n=jt,s=jt,l,o=sr){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,a,n,s,l,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cu=class extends Ii{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},At=class nc extends fi{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let l=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let o=[],u=[],h=[],d=[],c=0,f=0;_("z","y","x",-1,-1,r,i,t,s,n,0),_("z","y","x",1,-1,r,i,-t,s,n,1),_("x","z","y",1,1,t,r,i,a,s,2),_("x","z","y",1,-1,t,r,-i,a,s,3),_("x","y","z",1,-1,t,i,r,a,n,4),_("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(o),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(d,2));function _(v,m,p,y,A,M,R,w,g,b,I){let z=M/g,L=R/b,B=M/2,F=R/2,G=w/2,H=g+1,X=b+1,U=0,te=0,J=new j;for(let Q=0;Q<X;Q++){let de=Q*L-F;for(let ce=0;ce<H;ce++){let Z=ce*z-B;J[v]=Z*y,J[m]=de*A,J[p]=G,u.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[p]=w>0?1:-1,h.push(J.x,J.y,J.z),d.push(ce/g),d.push(1-Q/b),U+=1}}for(let Q=0;Q<b;Q++)for(let de=0;de<g;de++){let ce=c+de+H*Q,Z=c+de+H*(Q+1),he=c+(de+1)+H*(Q+1),ze=c+(de+1)+H*Q;o.push(ce,Z,ze),o.push(Z,he,ze),te+=6}l.addGroup(f,te,I),f+=te,c+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nc(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Lu=class sc extends fi{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],l=[],o=[],u=new j,h=new Fe;s.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let d=0,c=3;d<=i;d++,c+=3){let f=r+d/i*a;u.x=t*Math.cos(f),u.y=t*Math.sin(f),s.push(u.x,u.y,u.z),l.push(0,0,1),h.x=(s[c]/t+1)/2,h.y=(s[c+1]/t+1)/2,o.push(h.x,h.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sc(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xt=class oc extends fi{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:l,thetaLength:o};let u=this;a=Math.floor(a),n=Math.floor(n);let h=[],d=[],c=[],f=[],_=0,v=[],m=r/2,p=0;y(),s===!1&&(t>0&&A(!0),i>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Dt(d,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(f,2));function y(){let M=new j,R=new j,w=0,g=(i-t)/r;for(let b=0;b<=n;b++){let I=[],z=b/n,L=z*(i-t)+t;for(let B=0;B<=a;B++){let F=B/a,G=F*o+l,H=Math.sin(G),X=Math.cos(G);R.x=L*H,R.y=-z*r+m,R.z=L*X,d.push(R.x,R.y,R.z),M.set(H,g,X).normalize(),c.push(M.x,M.y,M.z),f.push(F,1-z),I.push(_++)}v.push(I)}for(let b=0;b<a;b++)for(let I=0;I<n;I++){let z=v[I][b],L=v[I+1][b],B=v[I+1][b+1],F=v[I][b+1];(t>0||I!==0)&&(h.push(z,L,F),w+=3),(i>0||I!==n-1)&&(h.push(L,B,F),w+=3)}u.addGroup(p,w,0),p+=w}function A(M){let R=_,w=new Fe,g=new j,b=0,I=M===!0?t:i,z=M===!0?1:-1;for(let B=1;B<=a;B++)d.push(0,m*z,0),c.push(0,z,0),f.push(.5,.5),_++;let L=_;for(let B=0;B<=a;B++){let F=B/a*o+l,G=Math.cos(F),H=Math.sin(F);g.x=I*H,g.y=m*z,g.z=I*G,d.push(g.x,g.y,g.z),c.push(0,z,0),w.x=G*.5+.5,w.y=H*.5*z+.5,f.push(w.x,w.y),_++}for(let B=0;B<a;B++){let F=R+B,G=L+B;M===!0?h.push(G,G+1,F):h.push(G+1,G,F),b+=3}u.addGroup(p,b,M===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Id=class lc extends Xt{constructor(t=1,i=1,r=32,a=1,n=!1,s=0,l=Math.PI*2){super(0,t,i,r,a,n,s,l),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:r,heightSegments:a,openEnded:n,thetaStart:s,thetaLength:l}}static fromJSON(t){return new lc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,l=a-1,o;for(;s<=l;)if(r=Math.floor(s+(l-s)/2),o=i[r]-n,o<0)s=r+1;else if(o>0)l=r-1;else{l=r;break}if(r=l,i[r]===n)return r/(a-1);let u=i[r],h=i[r+1]-u,d=(n-u)/h;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Fe:new j);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new j,r=[],a=[],n=[],s=new j,l=new Ut;for(let c=0;c<=e;c++){let f=c/e;r[c]=this.getTangentAt(f,new j)}a[0]=new j,n[0]=new j;let o=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=o&&(o=u,i.set(1,0,0)),h<=o&&(o=h,i.set(0,1,0)),d<=o&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let c=1;c<=e;c++){if(a[c]=a[c-1].clone(),n[c]=n[c-1].clone(),s.crossVectors(r[c-1],r[c]),s.length()>Number.EPSILON){s.normalize();let f=Math.acos(St(r[c-1].dot(r[c]),-1,1));a[c].applyMatrix4(l.makeRotationAxis(s,f))}n[c].crossVectors(r[c],a[c])}if(t===!0){let c=Math.acos(St(a[0].dot(a[e]),-1,1));c/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(c=-c);for(let f=1;f<=e;f++)a[f].applyMatrix4(l.makeRotationAxis(r[f],c*f)),n[f].crossVectors(r[f],a[f])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qo=class extends Ki{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=l}getPoint(e,t=new Fe){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,l=this.aX+this.xRadius*Math.cos(s),o=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,c=o-this.aY;l=d*u-c*h+this.aX,o=d*h+c*u+this.aY}return i.set(l,o)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Dd=class extends qo{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}};function jo(){let e=0,t=0,i=0,r=0;function a(n,s,l,o){e=n,t=l,i=-3*n+3*s-2*l-o,r=2*n-2*s+l+o}return{initCatmullRom:function(n,s,l,o,u){a(s,l,u*(l-n),u*(o-s))},initNonuniformCatmullRom:function(n,s,l,o,u,h,d){let c=(s-n)/u-(l-n)/(u+h)+(l-s)/h,f=(l-s)/h-(o-s)/(h+d)+(o-l)/d;c*=h,f*=h,a(s,l,c,f)},calc:function(n){let s=n*n,l=s*n;return e+t*n+i*s+r*l}}}var Nu=new j,Pu=new j,Yo=new jo,Zo=new jo,Ko=new jo,Ud=class extends Ki{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new j){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),l=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:l===0&&s===a-1&&(s=a-2,l=1);let o,u;this.closed||s>0?o=r[(s-1)%a]:(Pu.subVectors(r[0],r[1]).add(r[0]),o=Pu);let h=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?u=r[(s+2)%a]:(Nu.subVectors(r[a-1],r[a-2]).add(r[a-1]),u=Nu),this.curveType==="centripetal"||this.curveType==="chordal"){let c=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(h),c),_=Math.pow(h.distanceToSquared(d),c),v=Math.pow(d.distanceToSquared(u),c);_<1e-4&&(_=1),f<1e-4&&(f=_),v<1e-4&&(v=_),Yo.initNonuniformCatmullRom(o.x,h.x,d.x,u.x,f,_,v),Zo.initNonuniformCatmullRom(o.y,h.y,d.y,u.y,f,_,v),Ko.initNonuniformCatmullRom(o.z,h.z,d.z,u.z,f,_,v)}else this.curveType==="catmullrom"&&(Yo.initCatmullRom(o.x,h.x,d.x,u.x,this.tension),Zo.initCatmullRom(o.y,h.y,d.y,u.y,this.tension),Ko.initCatmullRom(o.z,h.z,d.z,u.z,this.tension));return i.set(Yo.calc(l),Zo.calc(l),Ko.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Iu(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,l=e*e,o=e*l;return(2*i-2*r+n+s)*o+(-3*i+3*r-2*n-s)*l+n*e+i}function Od(e,t){let i=1-e;return i*i*t}function Fd(e,t){return 2*(1-e)*e*t}function zd(e,t){return e*e*t}function qa(e,t,i,r){return Od(e,t)+Fd(e,i)+zd(e,r)}function Bd(e,t){let i=1-e;return i*i*i*t}function Gd(e,t){let i=1-e;return 3*i*i*e*t}function Vd(e,t){return 3*(1-e)*e*e*t}function kd(e,t){return e*e*e*t}function ja(e,t,i,r,a){return Bd(e,t)+Gd(e,i)+Vd(e,r)+kd(e,a)}var Du=class extends Ki{constructor(e=new Fe,t=new Fe,i=new Fe,r=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Fe){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(ja(e,r.x,a.x,n.x,s.x),ja(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hd=class extends Ki{constructor(e=new j,t=new j,i=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new j){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(ja(e,r.x,a.x,n.x,s.x),ja(e,r.y,a.y,n.y,s.y),ja(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uu=class extends Ki{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wd=class extends Ki{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ou=class extends Ki{constructor(e=new Fe,t=new Fe,i=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Fe){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(qa(e,r.x,a.x,n.x),qa(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xd=class extends Ki{constructor(e=new j,t=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new j){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(qa(e,r.x,a.x,n.x),qa(e,r.y,a.y,n.y),qa(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fu=class extends Ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,l=r[n===0?n:n-1],o=r[n],u=r[n>r.length-2?r.length-1:n+1],h=r[n>r.length-3?r.length-1:n+2];return i.set(Iu(s,l.x,o.x,u.x,h.x),Iu(s,l.y,o.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Fe().fromArray(r))}return this}},Jo=Object.freeze({__proto__:null,ArcCurve:Dd,CatmullRomCurve3:Ud,CubicBezierCurve:Du,CubicBezierCurve3:Hd,EllipseCurve:qo,LineCurve:Uu,LineCurve3:Wd,QuadraticBezierCurve:Ou,QuadraticBezierCurve3:Xd,SplineCurve:Fu}),qd=class extends Ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jo[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],l=s.getLength(),o=l===0?0:1-n/l;return s.getPointAt(o,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,l=n.getPoints(s);for(let o=0;o<l.length;o++){let u=l[o];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Jo[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ya=class extends qd{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Uu(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Ou(this.currentPoint.clone(),new Fe(e,t),new Fe(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Du(this.currentPoint.clone(),new Fe(e,t),new Fe(i,r),new Fe(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Fu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+s,t+l,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,l){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+o,t+u,i,r,a,n,s,l),this}absellipse(e,t,i,r,a,n,s,l){let o=new qo(e,t,i,r,a,n,s,l);if(this.curves.length>0){let h=o.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(o);let u=o.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},kr=class extends Ya{constructor(e){super(e),this.uuid=ta(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Ya().fromJSON(r))}return this}};function jd(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=zu(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let l,o,u;if(r&&(n=$d(e,t,n,i)),e.length>80*i){l=e[0],o=e[1];let h=l,d=o;for(let c=i;c<a;c+=i){let f=e[c],_=e[c+1];f<l&&(l=f),_<o&&(o=_),f>h&&(h=f),_>d&&(d=_)}u=Math.max(h-l,d-o),u=u!==0?32767/u:0}return Za(n,s,i,l,o,u,0),s}function zu(e,t,i,r,a){let n;if(a===up(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=ku(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=ku(s/r|0,e[s],e[s+1],n);return n&&va(n,n.next)&&($a(n),n=n.next),n}function Hr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(va(i,i.next)||qt(i.prev,i,i.next)===0)){if($a(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function Za(e,t,i,r,a,n,s){if(!e)return;!s&&n&&rp(e,r,a,n);let l=e;for(;e.prev!==e.next;){let o=e.prev,u=e.next;if(n?Zd(e,r,a,n):Yd(e)){t.push(o.i,e.i,u.i),$a(e),e=u.next,l=u.next;continue}if(e=u,e===l){s?s===1?(e=Kd(Hr(e),t),Za(e,t,i,r,a,n,2)):s===2&&Jd(e,t,i,r,a,n):Za(Hr(e),t,i,r,a,n,1);break}}}function Yd(e){let t=e.prev,i=e,r=e.next;if(qt(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,l=t.y,o=i.y,u=r.y,h=Math.min(a,n,s),d=Math.min(l,o,u),c=Math.max(a,n,s),f=Math.max(l,o,u),_=r.next;for(;_!==t;){if(_.x>=h&&_.x<=c&&_.y>=d&&_.y<=f&&Ka(a,l,n,o,s,u,_.x,_.y)&&qt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Zd(e,t,i,r){let a=e.prev,n=e,s=e.next;if(qt(a,n,s)>=0)return!1;let l=a.x,o=n.x,u=s.x,h=a.y,d=n.y,c=s.y,f=Math.min(l,o,u),_=Math.min(h,d,c),v=Math.max(l,o,u),m=Math.max(h,d,c),p=$o(f,_,t,i,r),y=$o(v,m,t,i,r),A=e.prevZ,M=e.nextZ;for(;A&&A.z>=p&&M&&M.z<=y;){if(A.x>=f&&A.x<=v&&A.y>=_&&A.y<=m&&A!==a&&A!==s&&Ka(l,h,o,d,u,c,A.x,A.y)&&qt(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=f&&M.x<=v&&M.y>=_&&M.y<=m&&M!==a&&M!==s&&Ka(l,h,o,d,u,c,M.x,M.y)&&qt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=p;){if(A.x>=f&&A.x<=v&&A.y>=_&&A.y<=m&&A!==a&&A!==s&&Ka(l,h,o,d,u,c,A.x,A.y)&&qt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=v&&M.y>=_&&M.y<=m&&M!==a&&M!==s&&Ka(l,h,o,d,u,c,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Kd(e,t){let i=e;do{let r=i.prev,a=i.next.next;!va(r,a)&&Gu(r,i,i.next,a)&&Ja(r,a)&&Ja(a,r)&&(t.push(r.i,i.i,a.i),$a(i),$a(i.next),i=e=a),i=i.next}while(i!==e);return Hr(i)}function Jd(e,t,i,r,a,n){let s=e;do{let l=s.next.next;for(;l!==s.prev;){if(s.i!==l.i&&sp(s,l)){let o=Vu(s,l);s=Hr(s,s.next),o=Hr(o,o.next),Za(s,t,i,r,a,n,0),Za(o,t,i,r,a,n,0);return}l=l.next}s=s.next}while(s!==e)}function $d(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let l=t[n]*r,o=n<s-1?t[n+1]*r:e.length,u=zu(e,l,o,r,!1);u===u.next&&(u.steiner=!0),a.push(np(u))}a.sort(Qd);for(let n=0;n<a.length;n++)i=ep(a[n],i);return i}function Qd(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function ep(e,t){let i=tp(e,t);if(!i)return t;let r=Vu(i,e);return Hr(r,r.next),Hr(i,i.next)}function tp(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(va(e,i))return i;do{if(va(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==t);if(!s)return null;let l=s,o=s.x,u=s.y,h=1/0;i=s;do{if(r>=i.x&&i.x>=o&&r!==i.x&&Bu(a<u?r:n,a,o,u,a<u?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);Ja(i,e)&&(d<h||d===h&&(i.x>s.x||i.x===s.x&&ip(s,i)))&&(s=i,h=d)}i=i.next}while(i!==l);return s}function ip(e,t){return qt(e.prev,e,t.prev)<0&&qt(t.next,e,e.next)<0}function rp(e,t,i,r){let a=e;do a.z===0&&(a.z=$o(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,ap(a)}function ap(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,l=0;for(let u=0;u<i&&(l++,s=s.nextZ,!!s);u++);let o=i;for(;l>0||o>0&&s;)l!==0&&(o===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,l--):(a=s,s=s.nextZ,o--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function $o(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function np(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function Bu(e,t,i,r,a,n,s,l){return(a-s)*(t-l)>=(e-s)*(n-l)&&(e-s)*(r-l)>=(i-s)*(t-l)&&(i-s)*(n-l)>=(a-s)*(r-l)}function Ka(e,t,i,r,a,n,s,l){return!(e===s&&t===l)&&Bu(e,t,i,r,a,n,s,l)}function sp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!op(e,t)&&(Ja(e,t)&&Ja(t,e)&&lp(e,t)&&(qt(e.prev,e,t.prev)||qt(e,t.prev,t))||va(e,t)&&qt(e.prev,e,e.next)>0&&qt(t.prev,t,t.next)>0)}function qt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function va(e,t){return e.x===t.x&&e.y===t.y}function Gu(e,t,i,r){let a=Zn(qt(e,t,i)),n=Zn(qt(e,t,r)),s=Zn(qt(i,r,e)),l=Zn(qt(i,r,t));return!!(a!==n&&s!==l||a===0&&Yn(e,i,t)||n===0&&Yn(e,r,t)||s===0&&Yn(i,e,r)||l===0&&Yn(i,t,r))}function Yn(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function Zn(e){return e>0?1:e<0?-1:0}function op(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Gu(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function Ja(e,t){return qt(e.prev,e,e.next)<0?qt(e,t,e.next)>=0&&qt(e,e.prev,t)>=0:qt(e,t,e.prev)<0||qt(e,e.next,t)<0}function lp(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Vu(e,t){let i=Qo(e.i,e.x,e.y),r=Qo(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function ku(e,t,i,r){let a=Qo(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function $a(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Qo(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function up(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}var hp=class{static triangulate(e,t,i=2){return jd(e,t,i)}},Kn=class uc{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return uc.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Hu(t),Wu(r,t);let s=t.length;i.forEach(Hu);for(let o=0;o<i.length;o++)a.push(s),s+=i[o].length,Wu(r,i[o]);let l=hp.triangulate(r,a);for(let o=0;o<l.length;o+=3)n.push(l.slice(o,o+3));return n}};function Hu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Wu(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}var _a=class hc extends fi{constructor(t=new kr([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let l=0,o=t.length;l<o;l++){let u=t[l];s(u)}this.setAttribute("position",new Dt(a,3)),this.setAttribute("uv",new Dt(n,2)),this.computeVertexNormals();function s(l){let o=[],u=i.curveSegments!==void 0?i.curveSegments:12,h=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,c=i.bevelEnabled!==void 0?i.bevelEnabled:!0,f=i.bevelThickness!==void 0?i.bevelThickness:.2,_=i.bevelSize!==void 0?i.bevelSize:f-.1,v=i.bevelOffset!==void 0?i.bevelOffset:0,m=i.bevelSegments!==void 0?i.bevelSegments:3,p=i.extrudePath,y=i.UVGenerator!==void 0?i.UVGenerator:cp,A,M=!1,R,w,g,b;if(p){A=p.getSpacedPoints(h),M=!0,c=!1;let ge=p.isCatmullRomCurve3?p.closed:!1;R=p.computeFrenetFrames(h,ge),w=new j,g=new j,b=new j}c||(m=0,f=0,_=0,v=0);let I=l.extractPoints(u),z=I.shape,L=I.holes;!Kn.isClockWise(z)&&(z=z.reverse());for(let ge=0,we=L.length;ge<we;ge++){let Ee=L[ge];Kn.isClockWise(Ee)&&(L[ge]=Ee.reverse())}function B(ge){let we=10000000000000001e-36,Ee=ge[0];for(let Le=1;Le<=ge.length;Le++){let Oe=Le%ge.length,qe=ge[Oe],Ve=qe.x-Ee.x,st=qe.y-Ee.y,re=Ve*Ve+st*st,Se=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(Ee.x),Math.abs(Ee.y)),D=we*Se*Se;if(re<=D){ge.splice(Oe,1),Le--;continue}Ee=qe}}B(z),L.forEach(B);let F=L.length,G=z;for(let ge=0;ge<F;ge++){let we=L[ge];z=z.concat(we)}function H(ge,we,Ee){return we||ut("ExtrudeGeometry: vec does not exist"),ge.clone().addScaledVector(we,Ee)}let X=z.length;function U(ge,we,Ee){let Le,Oe,qe,Ve=ge.x-we.x,st=ge.y-we.y,re=Ee.x-ge.x,Se=Ee.y-ge.y,D=Ve*Ve+st*st,Pe=Ve*Se-st*re;if(Math.abs(Pe)>Number.EPSILON){let Ne=Math.sqrt(D),Re=Math.sqrt(re*re+Se*Se),Ce=we.x-st/Ne,yt=we.y+Ve/Ne,et=Ee.x-Se/Re,it=Ee.y+re/Re,pt=((et-Ce)*Se-(it-yt)*re)/(Ve*Se-st*re);Le=Ce+Ve*pt-ge.x,Oe=yt+st*pt-ge.y;let N=Le*Le+Oe*Oe;if(N<=2)return new Fe(Le,Oe);qe=Math.sqrt(N/2)}else{let Ne=!1;Ve>Number.EPSILON?re>Number.EPSILON&&(Ne=!0):Ve<-Number.EPSILON?re<-Number.EPSILON&&(Ne=!0):Math.sign(st)===Math.sign(Se)&&(Ne=!0),Ne?(Le=-st,Oe=Ve,qe=Math.sqrt(D)):(Le=Ve,Oe=st,qe=Math.sqrt(D/2))}return new Fe(Le/qe,Oe/qe)}let te=[];for(let ge=0,we=G.length,Ee=we-1,Le=ge+1;ge<we;ge++,Ee++,Le++)Ee===we&&(Ee=0),Le===we&&(Le=0),te[ge]=U(G[ge],G[Ee],G[Le]);let J=[],Q,de=te.concat();for(let ge=0,we=F;ge<we;ge++){let Ee=L[ge];Q=[];for(let Le=0,Oe=Ee.length,qe=Oe-1,Ve=Le+1;Le<Oe;Le++,qe++,Ve++)qe===Oe&&(qe=0),Ve===Oe&&(Ve=0),Q[Le]=U(Ee[Le],Ee[qe],Ee[Ve]);J.push(Q),de=de.concat(Q)}let ce;if(m===0)ce=Kn.triangulateShape(G,L);else{let ge=[],we=[];for(let Ee=0;Ee<m;Ee++){let Le=Ee/m,Oe=f*Math.cos(Le*Math.PI/2),qe=_*Math.sin(Le*Math.PI/2)+v;for(let Ve=0,st=G.length;Ve<st;Ve++){let re=H(G[Ve],te[Ve],qe);Te(re.x,re.y,-Oe),Le===0&&ge.push(re)}for(let Ve=0,st=F;Ve<st;Ve++){let re=L[Ve];Q=J[Ve];let Se=[];for(let D=0,Pe=re.length;D<Pe;D++){let Ne=H(re[D],Q[D],qe);Te(Ne.x,Ne.y,-Oe),Le===0&&Se.push(Ne)}Le===0&&we.push(Se)}}ce=Kn.triangulateShape(ge,we)}let Z=ce.length,he=_+v;for(let ge=0;ge<X;ge++){let we=c?H(z[ge],de[ge],he):z[ge];M?(g.copy(R.normals[0]).multiplyScalar(we.x),w.copy(R.binormals[0]).multiplyScalar(we.y),b.copy(A[0]).add(g).add(w),Te(b.x,b.y,b.z)):Te(we.x,we.y,0)}for(let ge=1;ge<=h;ge++)for(let we=0;we<X;we++){let Ee=c?H(z[we],de[we],he):z[we];M?(g.copy(R.normals[ge]).multiplyScalar(Ee.x),w.copy(R.binormals[ge]).multiplyScalar(Ee.y),b.copy(A[ge]).add(g).add(w),Te(b.x,b.y,b.z)):Te(Ee.x,Ee.y,d/h*ge)}for(let ge=m-1;ge>=0;ge--){let we=ge/m,Ee=f*Math.cos(we*Math.PI/2),Le=_*Math.sin(we*Math.PI/2)+v;for(let Oe=0,qe=G.length;Oe<qe;Oe++){let Ve=H(G[Oe],te[Oe],Le);Te(Ve.x,Ve.y,d+Ee)}for(let Oe=0,qe=L.length;Oe<qe;Oe++){let Ve=L[Oe];Q=J[Oe];for(let st=0,re=Ve.length;st<re;st++){let Se=H(Ve[st],Q[st],Le);M?Te(Se.x,Se.y+A[h-1].y,A[h-1].x+Ee):Te(Se.x,Se.y,d+Ee)}}}ze(),oe();function ze(){let ge=a.length/3;if(c){let we=0,Ee=X*we;for(let Le=0;Le<Z;Le++){let Oe=ce[Le];Ke(Oe[2]+Ee,Oe[1]+Ee,Oe[0]+Ee)}we=h+m*2,Ee=X*we;for(let Le=0;Le<Z;Le++){let Oe=ce[Le];Ke(Oe[0]+Ee,Oe[1]+Ee,Oe[2]+Ee)}}else{for(let we=0;we<Z;we++){let Ee=ce[we];Ke(Ee[2],Ee[1],Ee[0])}for(let we=0;we<Z;we++){let Ee=ce[we];Ke(Ee[0]+X*h,Ee[1]+X*h,Ee[2]+X*h)}}r.addGroup(ge,a.length/3-ge,0)}function oe(){let ge=a.length/3,we=0;Ye(G,we),we+=G.length;for(let Ee=0,Le=L.length;Ee<Le;Ee++){let Oe=L[Ee];Ye(Oe,we),we+=Oe.length}r.addGroup(ge,a.length/3-ge,1)}function Ye(ge,we){let Ee=ge.length;for(;--Ee>=0;){let Le=Ee,Oe=Ee-1;Oe<0&&(Oe=ge.length-1);for(let qe=0,Ve=h+m*2;qe<Ve;qe++){let st=X*qe,re=X*(qe+1),Se=we+Le+st,D=we+Oe+st,Pe=we+Oe+re,Ne=we+Le+re;ye(Se,D,Pe,Ne)}}}function Te(ge,we,Ee){o.push(ge),o.push(we),o.push(Ee)}function Ke(ge,we,Ee){ve(ge),ve(we),ve(Ee);let Le=a.length/3,Oe=y.generateTopUV(r,a,Le-3,Le-2,Le-1);$e(Oe[0]),$e(Oe[1]),$e(Oe[2])}function ye(ge,we,Ee,Le){ve(ge),ve(we),ve(Le),ve(we),ve(Ee),ve(Le);let Oe=a.length/3,qe=y.generateSideWallUV(r,a,Oe-6,Oe-3,Oe-2,Oe-1);$e(qe[0]),$e(qe[1]),$e(qe[3]),$e(qe[1]),$e(qe[2]),$e(qe[3])}function ve(ge){a.push(o[ge*3+0]),a.push(o[ge*3+1]),a.push(o[ge*3+2])}function $e(ge){n.push(ge.x),n.push(ge.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return dp(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let l=i[t.shapes[n]];r.push(l)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Jo[a.type]().fromJSON(a)),new hc(r,t.options)}},cp={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],l=t[r*3],o=t[r*3+1],u=t[a*3],h=t[a*3+1];return[new Fe(n,s),new Fe(l,o),new Fe(u,h)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],l=t[i*3+1],o=t[i*3+2],u=t[r*3],h=t[r*3+1],d=t[r*3+2],c=t[a*3],f=t[a*3+1],_=t[a*3+2],v=t[n*3],m=t[n*3+1],p=t[n*3+2];return Math.abs(l-h)<Math.abs(s-u)?[new Fe(s,1-o),new Fe(u,1-d),new Fe(c,1-_),new Fe(v,1-p)]:[new Fe(l,1-o),new Fe(h,1-d),new Fe(f,1-_),new Fe(m,1-p)]}};function dp(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}var xa=class cc extends fi{constructor(t=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=St(a,0,Math.PI*2);let n=[],s=[],l=[],o=[],u=[],h=1/i,d=new j,c=new Fe,f=new j,_=new j,v=new j,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),o.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),o.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),o.push(f.x,f.y,f.z),v.copy(_)}for(let y=0;y<=i;y++){let A=r+y*h*a,M=Math.sin(A),R=Math.cos(A);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*M,d.y=t[w].y,d.z=t[w].x*R,s.push(d.x,d.y,d.z),c.x=y/i,c.y=w/(t.length-1),l.push(c.x,c.y);let g=o[3*w+0]*M,b=o[3*w+1],I=o[3*w+0]*R;u.push(g,b,I)}}for(let y=0;y<i;y++)for(let A=0;A<t.length-1;A++){let M=A+y*t.length,R=M,w=M+t.length,g=M+t.length+1,b=M+1;n.push(R,w,b),n.push(g,b,w)}this.setIndex(n),this.setAttribute("position",new Dt(s,3)),this.setAttribute("uv",new Dt(l,2)),this.setAttribute("normal",new Dt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cc(t.points,t.segments,t.phiStart,t.phiLength)}},Ji=class dc extends fi{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,l=Math.floor(r),o=Math.floor(a),u=l+1,h=o+1,d=t/l,c=i/o,f=[],_=[],v=[],m=[];for(let p=0;p<h;p++){let y=p*c-s;for(let A=0;A<u;A++){let M=A*d-n;_.push(M,-y,0),v.push(0,0,1),m.push(A/l),m.push(1-p/o)}}for(let p=0;p<o;p++)for(let y=0;y<l;y++){let A=y+u*p,M=y+u*(p+1),R=y+1+u*(p+1),w=y+1+u*p;f.push(A,M,w),f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new Dt(_,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dc(t.width,t.height,t.widthSegments,t.heightSegments)}},Xu=class pc extends fi{constructor(t=.5,i=1,r=32,a=1,n=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:r,phiSegments:a,thetaStart:n,thetaLength:s},r=Math.max(3,r),a=Math.max(1,a);let l=[],o=[],u=[],h=[],d=t,c=(i-t)/a,f=new j,_=new Fe;for(let v=0;v<=a;v++){for(let m=0;m<=r;m++){let p=n+m/r*s;f.x=d*Math.cos(p),f.y=d*Math.sin(p),o.push(f.x,f.y,f.z),u.push(0,0,1),_.x=(f.x/i+1)/2,_.y=(f.y/i+1)/2,h.push(_.x,_.y)}d+=c}for(let v=0;v<a;v++){let m=v*(r+1);for(let p=0;p<r;p++){let y=p+m,A=y,M=y+r+1,R=y+r+2,w=y+1;l.push(A,M,w),l.push(M,R,w)}}this.setIndex(l),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pc(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ri=class fc extends fi{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:l},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let o=Math.min(s+l,Math.PI),u=0,h=[],d=new j,c=new j,f=[],_=[],v=[],m=[];for(let p=0;p<=r;p++){let y=[],A=p/r,M=s+A*l,R=t*Math.cos(M),w=Math.sqrt(t*t-R*R),g=0;p===0&&s===0?g=.5/i:p===r&&o===Math.PI&&(g=-.5/i);for(let b=0;b<=i;b++){let I=b/i,z=a+I*n;d.x=-w*Math.cos(z),d.y=R,d.z=w*Math.sin(z),_.push(d.x,d.y,d.z),c.copy(d).normalize(),v.push(c.x,c.y,c.z),m.push(I+g,1-A),y.push(u++)}h.push(y)}for(let p=0;p<r;p++)for(let y=0;y<i;y++){let A=h[p][y+1],M=h[p][y],R=h[p+1][y],w=h[p+1][y+1];(p!==0||s>0)&&f.push(A,M,w),(p!==r-1||o<Math.PI)&&f.push(M,R,w)}this.setIndex(f),this.setAttribute("position",new Dt(_,3)),this.setAttribute("normal",new Dt(v,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ma=class mc extends fi{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:l},r=Math.floor(r),a=Math.floor(a);let o=[],u=[],h=[],d=[],c=new j,f=new j,_=new j;for(let v=0;v<=r;v++){let m=s+v/r*l;for(let p=0;p<=a;p++){let y=p/a*n;f.x=(t+i*Math.cos(m))*Math.cos(y),f.y=(t+i*Math.cos(m))*Math.sin(y),f.z=i*Math.sin(m),u.push(f.x,f.y,f.z),c.x=t*Math.cos(y),c.y=t*Math.sin(y),_.subVectors(f,c).normalize(),h.push(_.x,_.y,_.z),d.push(p/a),d.push(v/r)}}for(let v=1;v<=r;v++)for(let m=1;m<=a;m++){let p=(a+1)*v+m-1,y=(a+1)*(v-1)+m-1,A=(a+1)*(v-1)+m,M=(a+1)*v+m;o.push(p,y,M),o.push(y,A,M)}this.setIndex(o),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ya(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(qu(a))a.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(qu(a[0])){let n=[];for(let s=0,l=a.length;s<l;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function xi(e){let t={};for(let i=0;i<e.length;i++){let r=ya(e[i]);for(let a in r)t[a]=r[a]}return t}function qu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function pp(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function ju(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:wt.workingColorSpace}var fp={clone:ya,merge:xi},mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mr=class extends pa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mp,this.fragmentShader=gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ya(e.uniforms),this.uniformsGroups=pp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new gt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Fe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new j().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Wt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new _t().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vp=class extends mr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ot=class extends pa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yn,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yu=class extends pa{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yn,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ur,this.combine=As,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_p=class extends pa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xp=class extends pa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Sa(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Jn(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Qa=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mp=class extends Qa{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zl,endingEnd:zl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],l=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Bl:a=e,s=2*t-i;break;case Gl:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bl:n=e,l=2*i-t;break;case Gl:n=1,l=i+r[1]-r[0];break;default:n=e-1,l=t}let o=(i-t)*.5,u=this.valueSize;this._weightPrev=o/(t-s),this._weightNext=o/(l-i),this._offsetPrev=a*u,this._offsetNext=n*u}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,c=this._weightNext,f=(i-t)/(r-t),_=f*f,v=_*f,m=-d*v+2*d*_-d*f,p=(1+d)*v+(-1.5-2*d)*_+(-.5+d)*f+1,y=(-1-c)*v+(1.5+c)*_+.5*f,A=c*v-c*_;for(let M=0;M!==s;++M)a[M]=m*n[u+M]+p*n[o+M]+y*n[l+M]+A*n[h+M];return a}},yp=class extends Qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,u=(i-t)/(r-t),h=1-u;for(let d=0;d!==s;++d)a[d]=n[o+d]*h+n[l+d]*u;return a}},Sp=class extends Qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ep=class extends Qa{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=e*s,o=l-s,u=this.inTangents,h=this.outTangents;if(!u||!h){let f=(i-t)/(r-t),_=1-f;for(let v=0;v!==s;++v)a[v]=n[o+v]*_+n[l+v]*f;return a}let d=s*2,c=e-1;for(let f=0;f!==s;++f){let _=n[o+f],v=n[l+f],m=c*d+f*2,p=h[m],y=h[m+1],A=e*d+f*2,M=u[A],R=u[A+1],w=Tp(i,t,p,M,r);a[f]=Zu(w,_,y,R,v)}return a}};function Zu(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function bp(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function Tp(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let l=Zu(n,t,i,r,a)-e;if(Math.abs(l)<1e-10)break;let o=bp(n,t,i,r,a);if(Math.abs(o)<1e-10)break;n=Math.max(0,Math.min(1,n-l/o))}return n}var $i=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Jn(e.settings)&&(i.settings={inTangents:Sa(e.settings.inTangents,Array),outTangents:Sa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ep(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mn:t=this.InterpolantFactoryMethodDiscrete;break;case mo:t=this.InterpolantFactoryMethodLinear;break;case go:t=this.InterpolantFactoryMethodSmooth;break;case Fl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ct("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mn;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Fl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Jn(this.settings)&&(Ku(this.settings.inTangents,e),Ku(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Jn(this.settings)&&(Ju(this.settings.inTangents,e),Ju(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let l=i[s];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,s,l),e=!1;break}if(n!==null&&n>l){ut("KeyframeTrack: Out of order keys.",this,s,l,n),e=!1;break}n=l}if(r!==void 0&&ed(r))for(let s=0,l=r.length;s!==l;++s){let o=r[s];if(isNaN(o)){ut("KeyframeTrack: Value is not a valid number.",this,s,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===go,a=e.length-1,n=1;for(let s=1;s<a;++s){let l=!1,o=e[s],u=e[s+1];if(o!==u&&(s!==1||o!==e[0]))if(r)l=!0;else{let h=s*i,d=h-i,c=h+i;for(let f=0;f!==i;++f){let _=t[h+f];if(_!==t[d+f]||_!==t[c+f]){l=!0;break}}}if(l){if(s!==n){e[n]=e[s];let h=s*i,d=n*i;for(let c=0;c!==i;++c)t[d+c]=t[h+c]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,l=n*i,o=0;o!==i;++o)t[l+o]=t[s+o];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Jn(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ku(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Ju(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}$i.prototype.ValueTypeName="",$i.prototype.TimeBufferType=Float32Array,$i.prototype.ValueBufferType=Float32Array,$i.prototype.DefaultInterpolation=mo;var en=class extends $i{constructor(e,t,i){super(e,t,i)}};en.prototype.ValueTypeName="bool",en.prototype.ValueBufferType=Array,en.prototype.DefaultInterpolation=Mn,en.prototype.InterpolantFactoryMethodLinear=void 0,en.prototype.InterpolantFactoryMethodSmooth=void 0;var wp=class extends $i{constructor(e,t,i,r){super(e,t,i,r)}};wp.prototype.ValueTypeName="color";var Ap=class extends $i{constructor(e,t,i,r){super(e,t,i,r)}};Ap.prototype.ValueTypeName="number";var Rp=class extends Qa{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,l=(i-t)/(r-t),o=e*s;for(let u=o+s;o!==u;o+=4)qi.slerpFlat(a,0,n,o-s,n,o,l);return a}},$u=class extends $i{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Rp(this.times,this.values,this.getValueSize(),e)}};$u.prototype.ValueTypeName="quaternion",$u.prototype.InterpolantFactoryMethodSmooth=void 0;var tn=class extends $i{constructor(e,t,i){super(e,t,i)}};tn.prototype.ValueTypeName="string",tn.prototype.ValueBufferType=Array,tn.prototype.DefaultInterpolation=Mn,tn.prototype.InterpolantFactoryMethodLinear=void 0,tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Cp=class extends $i{constructor(e,t,i,r){super(e,t,i,r)}};Cp.prototype.ValueTypeName="vector";var Lp=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,l,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){s++,a===!1&&r.onStart!==void 0&&r.onStart(u,n,s),a=!0},this.itemEnd=function(u){n++,r.onProgress!==void 0&&r.onProgress(u,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return o.push(u,h),this},this.removeHandler=function(u){let h=o.indexOf(u);return h!==-1&&o.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=o.length;h<d;h+=2){let c=o[h],f=o[h+1];if(c.global&&(c.lastIndex=0),c.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Np=new Lp,Pp=class{constructor(e){this.manager=e!==void 0?e:Np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Pp.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qu=class extends Fi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ip=class extends Qu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},el=new Ut,eh=new j,th=new j,Dp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=bi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xa,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;eh.setFromMatrixPosition(e.matrixWorld),t.position.copy(eh),th.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(th),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){el.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(el,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,l=r?r.x/a.x:0,o=r?r.y/a.y:0;e.coordinateSystem===Fa||e.reversedDepth?t.set(.5*n,0,0,.5*n+l,0,.5*s,0,.5*s+o,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+l,0,.5*s,0,.5*s+o,0,0,.5,.5,0,0,0,1),t.multiply(el)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$n=new j,Qn=new qi,Qi=new j,ih=class extends Fi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($n,Qn,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($n,Qn,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose($n,Qn,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($n,Qn,Qi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},br=new j,rh=new Fe,ah=new Fe,Vi=class extends ih{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(_o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(_o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,rh,ah),t.subVectors(ah,rh)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(_o*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let l=n.fullWidth,o=n.fullHeight;a+=n.offsetX*r/l,t-=n.offsetY*i/o,r*=n.width/l,i*=n.height/o}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},nh=class extends ih{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=o*this.view.offsetX,n=a+o*this.view.width,s-=u*this.view.offsetY,l=s-u*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Up=class extends Dp{constructor(){super(new nh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Op=class extends Qu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fi.DEFAULT_UP),this.updateMatrix(),this.target=new Fi,this.shadow=new Up}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},sh=class extends fi{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ea=-90,ba=1,tl=class extends Fi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Vi(Ea,ba,e,t);r.layers=this.layers,this.add(r);let a=new Vi(Ea,ba,e,t);a.layers=this.layers,this.add(a);let n=new Vi(Ea,ba,e,t);n.layers=this.layers,this.add(n);let s=new Vi(Ea,ba,e,t);s.layers=this.layers,this.add(s);let l=new Vi(Ea,ba,e,t);l.layers=this.layers,this.add(l);let o=new Vi(Ea,ba,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,l]=t;for(let o of t)this.remove(o);if(e===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,l,o,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),c=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,c),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Fp=class extends Vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},il="\\[\\]\\.:\\/",zp=new RegExp("["+il+"]","g"),rl="[^"+il+"]",Bp="[^"+il.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",rl),Vp=/(WCOD+)?/.source.replace("WCOD",Bp),kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rl),Hp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rl),Wp=new RegExp("^"+Gp+Vp+kp+Hp+"$"),Xp=["material","materials","bones","map"],es=["__proto__","constructor","prototype"],qp=class{constructor(e,t,i){let r=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class Na{constructor(t,i,r){this.path=i,this.parsedPath=r||Na.parseTrackName(i),this.node=Na.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Na.Composite(t,i,r):new Na(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let i=Wp.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Xp.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let l=n[s];if(l.name===i||l.uuid===i)return l;let o=r(l.children);if(o)return o}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Na.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ct("PropertyBinding: No target node found for track: "+this.path+".");return}if(es.includes(r)||es.includes(i.objectIndex)||es.includes(a)||es.includes(n)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let s=t[a];if(s===void 0){let u=i.nodeName;ut("PropertyBinding: Trying to update property for track: "+u+"."+a+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(o=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=qp,Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray],Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p_=new Float32Array(1),oh=class{constructor(t,i,r,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,i,r,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,i=0){for(let r=0;r<4;r++)this.elements[r]=t[r+i];return this}set(t,i,r,a){let n=this.elements;return n[0]=t,n[2]=i,n[1]=r,n[3]=a,this}};oh.prototype.isMatrix2=!0;var f_=oh;function lh(e,t,i,r){let a=jp(r);switch(i){case Ul:return e*t;case Ds:return e*t/a.components*a.byteLength;case Us:return e*t/a.components*a.byteLength;case Ir:return e*t*2/a.components*a.byteLength;case Os:return e*t*2/a.components*a.byteLength;case Ol:return e*t*3/a.components*a.byteLength;case Xi:return e*t*4/a.components*a.byteLength;case Fs:return e*t*4/a.components*a.byteLength;case fn:case mn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gn:case vn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Bs:case Vs:return Math.max(e,16)*Math.max(t,8)/4;case zs:case Gs:return Math.max(e,8)*Math.max(t,8)/2;case ks:case Hs:case Xs:case qs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ws:case _n:case js:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ys:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Zs:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ks:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Js:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case $s:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Qs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case eo:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case to:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case io:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ro:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ao:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case no:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case so:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case oo:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case lo:case uo:case ho:return Math.ceil(e/4)*Math.ceil(t/4)*16;case co:case po:return Math.ceil(e/4)*Math.ceil(t/4)*8;case xn:case fo:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function jp(e){switch(e){case bi:case Nl:return{byteLength:1,components:1};case Oa:case Pl:case Wi:return{byteLength:2,components:1};case Ps:case Is:return{byteLength:2,components:4};case Hi:case Ns:case Pi:return{byteLength:4,components:1};case Il:case Dl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window!="undefined"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function uh(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Yp(e){let t=new WeakMap;function i(o,u){let h=o.array,d=o.usage,c=h.byteLength,f=e.createBuffer();e.bindBuffer(u,f),e.bufferData(u,h,d),o.onUploadCallback();let _;if(h instanceof Float32Array)_=e.FLOAT;else if(typeof Float16Array!="undefined"&&h instanceof Float16Array)_=e.HALF_FLOAT;else if(h instanceof Uint16Array)_=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=e.SHORT;else if(h instanceof Uint32Array)_=e.UNSIGNED_INT;else if(h instanceof Int32Array)_=e.INT;else if(h instanceof Int8Array)_=e.BYTE;else if(h instanceof Uint8Array)_=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function r(o,u,h){let d=u.array,c=u.updateRanges;if(e.bindBuffer(h,o),c.length===0)e.bufferSubData(h,0,d);else{c.sort(a);let f=0;for(let _=1;_<c.length;_++){let v=c[f],m=c[_];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,c[f]=m)}c.length=f+1;for(let _=0,v=c.length;_<v;_++){let m=c[_];e.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function a(o,u){return o.start-u.start}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=t.get(o);u&&(e.deleteBuffer(u.buffer),t.delete(o))}function l(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,i(o,u));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,o,u),h.version=o.version}}return{get:n,remove:s,update:l}}var Zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,Jp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uf=`#ifdef USE_IRIDESCENCE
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
#endif`,hf=`#ifdef USE_BUMPMAP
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
#endif`,cf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_f=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,Mf=`vec3 transformedNormal = objectNormal;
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
#endif`,yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",wf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,If=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Of=`#ifdef USE_GRADIENTMAP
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
}`,Ff=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vf=`#ifdef USE_ANISOTROPY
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
#endif`,kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qf=`PhysicalMaterial material;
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
#endif`,jf=`uniform sampler2D dfgLUT;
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
}`,Yf=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,um=`#if defined( USE_MORPHCOLORS )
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
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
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
}`,Tm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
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
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dm=`float getShadowMask() {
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
}`,Um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Om=`#ifdef USE_SKINNING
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
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,km=`#ifndef saturate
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
}`,Km=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$m=`uniform float backgroundBlurriness;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`#include <common>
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
}`,i0=`#if DEPTH_PACKING == 3200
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
}`,r0=`#define DISTANCE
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
}`,a0=`#define DISTANCE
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,s0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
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
}`,l0=`uniform vec3 diffuse;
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
}`,u0=`#include <common>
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
}`,h0=`uniform vec3 diffuse;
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
}`,c0=`#define LAMBERT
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
}`,d0=`#define LAMBERT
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
}`,p0=`#define MATCAP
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
}`,f0=`#define MATCAP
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
}`,m0=`#define NORMAL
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
}`,g0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,_0=`#define PHONG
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
}`,x0=`#define STANDARD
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
}`,M0=`#define STANDARD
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
}`,y0=`#define TOON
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
}`,S0=`#define TOON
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
}`,E0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,w0=`uniform vec3 color;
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
}`,A0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Zp,alphahash_pars_fragment:Kp,alphamap_fragment:Jp,alphamap_pars_fragment:$p,alphatest_fragment:Qp,alphatest_pars_fragment:ef,aomap_fragment:tf,aomap_pars_fragment:rf,batching_pars_vertex:af,batching_vertex:nf,begin_vertex:sf,beginnormal_vertex:of,bsdfs:lf,iridescence_fragment:uf,bumpmap_pars_fragment:hf,clipping_planes_fragment:cf,clipping_planes_pars_fragment:df,clipping_planes_pars_vertex:pf,clipping_planes_vertex:ff,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:vf,color_vertex:_f,common:xf,defaultnormal_vertex:Mf,displacementmap_pars_vertex:yf,displacementmap_vertex:Sf,emissivemap_fragment:Ef,emissivemap_pars_fragment:bf,colorspace_fragment:Tf,colorspace_pars_fragment:wf,envmap_fragment:Af,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:Lf,envmap_physical_pars_fragment:Vf,envmap_vertex:Nf,fog_vertex:Pf,fog_pars_vertex:If,fog_fragment:Df,fog_pars_fragment:Uf,gradientmap_pars_fragment:Of,lightmap_pars_fragment:Ff,lights_lambert_fragment:zf,lights_lambert_pars_fragment:Bf,lights_pars_begin:Gf,lights_toon_fragment:kf,lights_toon_pars_fragment:Hf,lights_phong_fragment:Wf,lights_phong_pars_fragment:Xf,lights_physical_fragment:qf,lights_physical_pars_fragment:jf,lights_fragment_begin:Yf,lights_fragment_maps:Zf,lights_fragment_end:Kf,lightprobes_pars_fragment:Jf,logdepthbuf_fragment:$f,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:tm,map_fragment:im,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:nm,metalnessmap_fragment:sm,metalnessmap_pars_fragment:om,morphinstance_vertex:lm,morphcolor_vertex:um,morphnormal_vertex:hm,morphtarget_pars_vertex:cm,morphtarget_vertex:dm,normal_fragment_begin:pm,normal_fragment_maps:fm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:vm,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:xm,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:ym,iridescence_pars_fragment:Sm,opaque_fragment:Em,packing:bm,premultiplied_alpha_fragment:Tm,project_vertex:wm,dithering_fragment:Am,dithering_pars_fragment:Rm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Nm,shadowmap_pars_vertex:Pm,shadowmap_vertex:Im,shadowmask_pars_fragment:Dm,skinbase_vertex:Um,skinning_pars_vertex:Om,skinning_vertex:Fm,skinnormal_vertex:zm,specularmap_fragment:Bm,specularmap_pars_fragment:Gm,tonemapping_fragment:Vm,tonemapping_pars_fragment:km,transmission_fragment:Hm,transmission_pars_fragment:Wm,uv_pars_fragment:Xm,uv_pars_vertex:qm,uv_vertex:jm,worldpos_vertex:Ym,background_vert:Zm,background_frag:Km,backgroundCube_vert:Jm,backgroundCube_frag:$m,cube_vert:Qm,cube_frag:e0,depth_vert:t0,depth_frag:i0,distance_vert:r0,distance_frag:a0,equirect_vert:n0,equirect_frag:s0,linedashed_vert:o0,linedashed_frag:l0,meshbasic_vert:u0,meshbasic_frag:h0,meshlambert_vert:c0,meshlambert_frag:d0,meshmatcap_vert:p0,meshmatcap_frag:f0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:v0,meshphong_frag:_0,meshphysical_vert:x0,meshphysical_frag:M0,meshtoon_vert:y0,meshtoon_frag:S0,points_vert:E0,points_frag:b0,shadow_vert:T0,shadow_frag:w0,sprite_vert:A0,sprite_frag:R0},al=class extends ji{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Au(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new At(5,5,5),a=new mr({name:"CubemapFromEquirect",uniforms:ya(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ai,blending:Kr});a.uniforms.tEquirect.value=t;let n=new nt(r,a),s=t.minFilter;return t.minFilter===$r&&(t.minFilter=Si),new tl(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},hh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new tl(1,10,null),this._boxMesh=new nt(new At(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===_r||e.mapping===Nr?(this._cubemapMaterial===null&&(this._cubemapMaterial=dh(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ch(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ts(e,t,i){return new al(e,{minFilter:$r,generateMipmaps:t,type:Wi,colorSpace:Sn,depthBuffer:i})}function Ta(e,t,i){return new mr({name:e,uniforms:t,vertexShader:Mt.cube_vert,fragmentShader:i,side:ai,blending:Kr,depthTest:!1,depthWrite:!1})}function ch(e){return Ta(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dh(e){return Ta(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C0=256,ph=256,L0=512,N0=class{constructor(e){this._cubeMapGenerator=new hh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(yo(6/a),16),C0),s=Math.min(2*n,ph),l=2/s,o=2/n,u=Math.max(Math.sqrt(Math.max(a*a-o*o/3-l*l/6,0)),.25*o);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=ts(n,!1,!1),i.texture.minFilter=Si);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=P0());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===_r||e.mapping===Nr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yo(i),ph),L0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ts(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function P0(){return Ta("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var je={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},er={basic:{uniforms:xi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:xi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:xi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:xi([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:xi([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new gt(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:xi([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:xi([je.points,je.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:xi([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:xi([je.common,je.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:xi([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:xi([je.sprite,je.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:xi([je.common,je.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:xi([je.lights,je.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};er.physical={uniforms:xi([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var is={r:0,b:0,g:0},I0=new Ut,fh=new _t;fh.set(-1,0,0,0,1,0,0,0,1);function D0(e,t,i,r,a,n){let s=new gt(0),l=a===!0?0:1,o,u,h=null,d=0,c=null,f=new WeakMap,_=null;function v(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let g=w.mapping;(g===_r||g===Nr||g===dn||g===pn)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(R):w=t.get(w)}return w}function m(R){let w=R.background,g=f.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},f.set(R,g));let b=R.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==b){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new N0(e)),g.renderTarget=_.fromTexture(w,b,g.renderTarget),g.texture!==w&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),w.addEventListener("dispose",g.onTextureDispose),g.texture=w),g.version=w.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function p(R){let w=!1,g=v(R);g===null?A(s,l):g&&g.isColor&&(A(g,1),w=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,n):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function y(R,w){let g=v(w);g&&g.isCubeTexture?(u===void 0&&(u=new nt(new At(1,1,1),new mr({name:"BackgroundCubeMaterial",uniforms:ya(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,I,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(I0.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(fh),u.material.toneMapped=wt.getTransfer(g.colorSpace)!==It,(h!==g||d!==g.version||c!==e.toneMapping)&&(u.material.needsUpdate=!0,h=g,d=g.version,c=e.toneMapping),u.layers.enableAll(),R.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new nt(new Ji(2,2),new mr({name:"BackgroundMaterial",uniforms:ya(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:Lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=wt.getTransfer(g.colorSpace)!==It,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||c!==e.toneMapping)&&(o.material.needsUpdate=!0,h=g,d=g.version,c=e.toneMapping),o.layers.enableAll(),R.unshift(o,o.geometry,o.material,0,0,null))}function A(R,w){R.getRGB(is,ju(e)),i.buffers.color.setClear(is.r,is.g,is.b,w,n)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return s},setClearColor:function(R,w=1){s.set(R),l=w,A(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,A(s,l)},render:p,addToRenderList:y,dispose:M}}function U0(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=c(null),n=a,s=!1;function l(L,B,F,G,H){let X=!1,U=d(L,G,F,B);n!==U&&(n=U,u(n.object)),X=f(L,G,F,H),X&&_(L,G,F,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,M(L,B,F,G),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function o(){return e.createVertexArray()}function u(L){return e.bindVertexArray(L)}function h(L){return e.deleteVertexArray(L)}function d(L,B,F,G){let H=G.wireframe===!0,X=r[B.id];X===void 0&&(X={},r[B.id]=X);let U=L.isInstancedMesh===!0?L.id:0,te=X[U];te===void 0&&(te={},X[U]=te);let J=te[F.id];J===void 0&&(J={},te[F.id]=J);let Q=J[H];return Q===void 0&&(Q=c(o()),J[H]=Q),Q}function c(L){let B=[],F=[],G=[];for(let H=0;H<i;H++)B[H]=0,F[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:F,attributeDivisors:G,object:L,attributes:{},index:null}}function f(L,B,F,G){let H=n.attributes,X=B.attributes,U=0,te=F.getAttributes();for(let J in te)if(te[J].location>=0){let Q=H[J],de=X[J];if(de===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(de=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(de=L.instanceColor)),Q===void 0||Q.attribute!==de||de&&Q.data!==de.data)return!0;U++}return n.attributesNum!==U||n.index!==G}function _(L,B,F,G){let H={},X=B.attributes,U=0,te=F.getAttributes();for(let J in te)if(te[J].location>=0){let Q=X[J];Q===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor));let de={};de.attribute=Q,Q&&Q.data&&(de.data=Q.data),H[J]=de,U++}n.attributes=H,n.attributesNum=U,n.index=G}function v(){let L=n.newAttributes;for(let B=0,F=L.length;B<F;B++)L[B]=0}function m(L){p(L,0)}function p(L,B){let F=n.newAttributes,G=n.enabledAttributes,H=n.attributeDivisors;F[L]=1,G[L]===0&&(e.enableVertexAttribArray(L),G[L]=1),H[L]!==B&&(e.vertexAttribDivisor(L,B),H[L]=B)}function y(){let L=n.newAttributes,B=n.enabledAttributes;for(let F=0,G=B.length;F<G;F++)B[F]!==L[F]&&(e.disableVertexAttribArray(F),B[F]=0)}function A(L,B,F,G,H,X,U){U===!0?e.vertexAttribIPointer(L,B,F,H,X):e.vertexAttribPointer(L,B,F,G,H,X)}function M(L,B,F,G){v();let H=G.attributes,X=F.getAttributes(),U=B.defaultAttributeValues;for(let te in X){let J=X[te];if(J.location>=0){let Q=H[te];if(Q===void 0&&(te==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),te==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let de=Q.normalized,ce=Q.itemSize,Z=t.get(Q);if(Z===void 0)continue;let he=Z.buffer,ze=Z.type,oe=Z.bytesPerElement,Ye=ze===e.INT||ze===e.UNSIGNED_INT||Q.gpuType===Ns;if(Q.isInterleavedBufferAttribute){let Te=Q.data,Ke=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,ye=Q.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let ve=0;ve<J.locationSize;ve++)p(J.location+ve,Te.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let ve=0;ve<J.locationSize;ve++)m(J.location+ve);e.bindBuffer(e.ARRAY_BUFFER,he);for(let ve=0;ve<J.locationSize;ve++)A(J.location+ve,ce/J.locationSize,ze,de,Ke*oe,(ye+ce/J.locationSize*ve)*oe,Ye)}else{if(Q.isInstancedBufferAttribute){for(let Te=0;Te<J.locationSize;Te++)p(J.location+Te,Q.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Te=0;Te<J.locationSize;Te++)m(J.location+Te);e.bindBuffer(e.ARRAY_BUFFER,he);for(let Te=0;Te<J.locationSize;Te++)A(J.location+Te,ce/J.locationSize,ze,de,ce*oe,ce/J.locationSize*Te*oe,Ye)}}else if(U!==void 0){let de=U[te];if(de!==void 0)switch(de.length){case 2:e.vertexAttrib2fv(J.location,de);break;case 3:e.vertexAttrib3fv(J.location,de);break;case 4:e.vertexAttrib4fv(J.location,de);break;default:e.vertexAttrib1fv(J.location,de)}}}}y()}function R(){I();for(let L in r){let B=r[L];for(let F in B){let G=B[F];for(let H in G){let X=G[H];for(let U in X)h(X[U].object),delete X[U];delete G[H]}}delete r[L]}}function w(L){if(r[L.id]===void 0)return;let B=r[L.id];for(let F in B){let G=B[F];for(let H in G){let X=G[H];for(let U in X)h(X[U].object),delete X[U];delete G[H]}}delete r[L.id]}function g(L){for(let B in r){let F=r[B];for(let G in F){let H=F[G];if(H[L.id]===void 0)continue;let X=H[L.id];for(let U in X)h(X[U].object),delete X[U];delete H[L.id]}}}function b(L){for(let B in r){let F=r[B],G=L.isInstancedMesh===!0?L.id:0,H=F[G];if(H!==void 0){for(let X in H){let U=H[X];for(let te in U)h(U[te].object),delete U[te];delete H[X]}delete F[G],Object.keys(F).length===0&&delete r[B]}}}function I(){z(),s=!0,n!==a&&(n=a,u(n.object))}function z(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:l,reset:I,resetDefaultState:z,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function O0(e,t,i){let r;function a(o){r=o}function n(o,u){e.drawArrays(r,o,u),i.update(u,r,1)}function s(o,u,h){h!==0&&(e.drawArraysInstanced(r,o,u,h),i.update(u,r,h))}function l(o,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,o,0,u,0,h);let d=0;for(let c=0;c<h;c++)d+=u[c];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=l}function F0(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(g){return!(g!==Xi&&r.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let b=g===Wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==bi&&g!==Pi&&!b&&r.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function o(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=i.precision!==void 0?i.precision:"highp",h=o(u);h!==u&&(ct("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),A=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:o,textureFormatReadable:s,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:M,maxSamples:R,samples:w}}function z0(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Er,l=new _t,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let f=d.length!==0||c||r!==0||a;return a=c,r=d.length,f},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,c){i=h(d,c,0)},this.setState=function(d,c,f){let _=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=e.get(d);if(!a||_===null||_.length===0||n&&!m)n?h(null):u();else{let y=n?0:r,A=y*4,M=p.clippingState||null;o.value=M,M=h(_,c,A,f);for(let R=0;R!==A;++R)M[R]=i[R];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function u(){o.value!==i&&(o.value=i,o.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(d,c,f,_){let v=d!==null?d.length:0,m=null;if(v!==0){if(m=o.value,_!==!0||m===null){let p=f+v*4,y=c.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let A=0,M=f;A!==v;++A,M+=4)s.copy(d[A]).applyMatrix4(y,l),s.normal.toArray(m,M),m[M+3]=s.constant}o.value=m,o.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var mh=256,B0=3,G0=20,gh=256,vh=16,V0=3,k0=new j,H0=new gt,nl=class gc{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:l=k0}=n,o=this._renderer;this._setSize(s);let u=this._allocateTarget(),h=this._getSourceTarget(!0);i>0&&(h.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,c=o.autoClearColor,f=o.autoClearDepth,_=o.autoClearStencil,v=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,v===null&&(t.background=o.getClearColor(H0));let m=new tl(r,a,h);return m.position.copy(l),m.update(o,t),o.autoClear=d,o.autoClearColor=c,o.autoClearDepth=f,o.autoClearStencil=_,t.background=v,i>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,i)),this._applyPMREM(u),u}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(mh,yo(t))}_fromTexture(t,i){t.mapping===_r||t.mapping===Nr?this._setSize(t.image.length===0?mh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=ts(t,!1,!1),r=Math.log2(t)-B0;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=ts(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=W0(),this._integrationMaterial=X0());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/vh);for(let s=0;s<=r;s++){let l=gc.lodToRoughness(s,r);if(s>r-V0)n.roughness.value=l,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let o=l>0?Math.log2(i)+.5*Math.log2(6/(gh*Math.pow(l,4)))+.5:0;a.roughness.value=l,a.lodBias.value=o,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=q0());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}};function W0(){return Ta("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gh}u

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
	`)}function X0(){return Ta("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vh}},`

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
	`)}function q0(){return Ta("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G0}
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
	`)}function j0(e){let t=new WeakMap,i=new WeakMap,r=null;function a(c,f=!1){return c==null?null:f?s(c):n(c)}function n(c){if(c&&c.isTexture){let f=c.mapping;if(f===dn||f===pn)if(t.has(c)){let _=t.get(c).texture;return l(_,c.mapping)}else{let _=c.image;if(_&&_.height>0){let v=new al(_.height);return v.fromEquirectangularTexture(e,c),t.set(c,v),c.addEventListener("dispose",u),l(v.texture,c.mapping)}else return null}}return c}function s(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let f=c.mapping,_=f===dn||f===pn,v=f===_r||f===Nr;if(_||v){let m=i.get(c),p=m!==void 0?m.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return r===null&&(r=new nl(e)),m=_?r.fromEquirectangular(c,m):r.fromCubemap(c,m),m.texture.pmremVersion=c.pmremVersion,i.set(c,m),m.texture;if(m!==void 0)return m.texture;{let y=c.image;return _&&y&&y.height>0||v&&y&&o(y)?(r===null&&(r=new nl(e)),m=_?r.fromEquirectangular(c):r.fromCubemap(c),m.texture.pmremVersion=c.pmremVersion,i.set(c,m),c.addEventListener("dispose",h),m.texture):null}}}return c}function l(c,f){return f===dn?c.mapping=_r:f===pn&&(c.mapping=Nr),c}function o(c){let f=0,_=6;for(let v=0;v<_;v++)c[v]!==void 0&&f++;return f===_}function u(c){let f=c.target;f.removeEventListener("dispose",u);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function h(c){let f=c.target;f.removeEventListener("dispose",h);let _=i.get(f);_!==void 0&&(i.delete(f),_.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Y0(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&lr("WebGLRenderer: "+r+" extension not supported."),a}}}function Z0(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(_=>delete a[_]);function l(_){o(_.target)}function o(_){_.index!==null&&t.remove(_.index);for(let m in _.attributes)t.remove(_.attributes[m]);_.removeEventListener("dispose",l),delete a[_.id],s.unregister(_);let v=n.get(_);v&&(t.remove(v),n.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,i.memory.geometries--}function u(_,v){return a[v.id]!==void 0||(v.addEventListener("dispose",l),a[v.id]=new WeakRef(v),s.register(v,v.id,v),i.memory.geometries++),v}function h(_){let v=_.attributes;for(let m in v)t.update(v[m],e.ARRAY_BUFFER)}function d(_){let v=_.index,m=_.attributes.position,p=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,A=m.count>=65535?gu:mu,M=new A(Math.ceil(y/3)*6,1),R=M.array;if(v!==null){let g=v.array;p=v.version;for(let b=0,I=0;b<y;b+=3){let z=g[b+0],L=g[b+1],B=g[b+2];R[I++]=z,R[I++]=L,R[I++]=L,R[I++]=B,R[I++]=B,R[I++]=z}}else{p=m.version;for(let g=0,b=0;g<y;g+=3){let I=g+0,z=g+1,L=g+2;R[b++]=I,R[b++]=z,R[b++]=z,R[b++]=L,R[b++]=L,R[b++]=I}}M.version=p;let w=n.get(_);w&&t.remove(w),n.set(_,M)}function c(_){let v=n.get(_);if(v){let m=_.index;m!==null&&v.version<m.version&&d(_)}else d(_);return n.get(_)}function f(){for(let _ in a){let v=a[_].deref();v!==void 0&&o(v)}}return{get:u,update:h,getWireframeAttribute:c,dispose:f}}function K0(e,t,i){let r;function a(d){r=d}let n,s;function l(d){n=d.type,s=d.bytesPerElement}function o(d,c){e.drawElements(r,c,n,d*s),i.update(c,r,1)}function u(d,c,f){f!==0&&(e.drawElementsInstanced(r,c,n,d*s,f),i.update(c,r,f))}function h(d,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,c,0,n,d,0,f);let _=0;for(let v=0;v<f;v++)_+=c[v];i.update(_,r,1)}this.setMode=a,this.setIndex=l,this.render=o,this.renderInstances=u,this.renderMultiDraw=h}function J0(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,l){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=l*(n/3);break;case e.LINES:i.lines+=l*(n/2);break;case e.LINE_STRIP:i.lines+=l*(n-1);break;case e.LINE_LOOP:i.lines+=l*n;break;case e.POINTS:i.points+=l*n;break;default:ut("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function $0(e,t,i){let r=new WeakMap,a=new Wt;function n(s,l,o){let u=s.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,c=r.get(l);if(c===void 0||c.count!==d){let f=function(){b.dispose(),r.delete(l),l.removeEventListener("dispose",f)};c!==void 0&&c.texture.dispose();let _=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,m=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],y=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],M=0;_===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let R=l.attributes.position.count*M,w=1;R>t.maxTextureSize&&(w=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let g=new Float32Array(R*w*4*d),b=new tu(g,R,w,d);b.type=Pi,b.needsUpdate=!0;let I=M*4;for(let z=0;z<d;z++){let L=p[z],B=y[z],F=A[z],G=R*w*4*z;for(let H=0;H<L.count;H++){let X=H*I;_===!0&&(a.fromBufferAttribute(L,H),g[G+X+0]=a.x,g[G+X+1]=a.y,g[G+X+2]=a.z,g[G+X+3]=0),v===!0&&(a.fromBufferAttribute(B,H),g[G+X+4]=a.x,g[G+X+5]=a.y,g[G+X+6]=a.z,g[G+X+7]=0),m===!0&&(a.fromBufferAttribute(F,H),g[G+X+8]=a.x,g[G+X+9]=a.y,g[G+X+10]=a.z,g[G+X+11]=F.itemSize===4?a.w:1)}}c={count:d,texture:b,size:new Fe(R,w)},r.set(l,c),l.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)o.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let f=0;for(let v=0;v<u.length;v++)f+=u[v];let _=l.morphTargetsRelative?1:1-f;o.getUniforms().setValue(e,"morphTargetBaseInfluence",_),o.getUniforms().setValue(e,"morphTargetInfluences",u)}o.getUniforms().setValue(e,"morphTargetsTexture",c.texture,i),o.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:n}}function Q0(e,t,i,r,a){let n=new WeakMap;function s(u){let h=a.render.frame,d=u.geometry,c=t.get(u,d);if(n.get(c)!==h&&(t.update(c),n.set(c,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",o)===!1&&u.addEventListener("dispose",o),n.get(u)!==h&&(i.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&i.update(u.instanceColor,e.ARRAY_BUFFER),n.set(u,h))),u.isSkinnedMesh){let f=u.skeleton;n.get(f)!==h&&(f.update(),n.set(f,h))}return c}function l(){n=new WeakMap}function o(u){let h=u.target;h.removeEventListener("dispose",o),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:l}}var eg={[El]:"LINEAR_TONE_MAPPING",[bl]:"REINHARD_TONE_MAPPING",[Tl]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[Al]:"AGX_TONE_MAPPING",[Rl]:"NEUTRAL_TONE_MAPPING",[wl]:"CUSTOM_TONE_MAPPING"};function tg(e,t,i,r,a,n){let s=new ji(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,u=null,h=new fi;h.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let d=new vp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new nt(h,d),f=new nh(-1,1,1,-1,0,1),_=null,v=null,m=!1,p,y=null,A=[],M=!1,R=performance.now();this.setSize=function(w,g){s.setSize(w,g),l!==null&&l.setSize(w,g),o!==null&&o.setSize(w,g);for(let b=0;b<A.length;b++){let I=A[b];I.setSize&&I.setSize(w,g)}},this.setEffects=function(w){A=w,M=A.length>0&&A[0].isRenderPass===!0;let g=s.width,b=s.height;A.length>0&&l===null&&(l=new ji(g,b,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),o=new ji(g,b,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));let I=a===!0&&A.some(z=>z.needsDepthTexture===!0);I!==(s.depthTexture!==null)&&(I===!0&&u===null&&(u=new ga(g,b),n===!0&&(u.format=or,u.type=Qr)),s.dispose(),s.depthTexture=I?u:null,s.resolveDepthBuffer=I,s.storeMultisampledDepthBuffer=I);for(let z=0;z<A.length;z++){let L=A[z];L.setSize&&L.setSize(g,b),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(u)}},this.begin=function(w,g){if(m||w.toneMapping===ar&&A.length===0)return!1;if(y=g,g!==null){let b=g.width,I=g.height;(s.width!==b||s.height!==I)&&this.setSize(b,I)}return M===!1&&w.setRenderTarget(s),p=w.toneMapping,w.toneMapping=ar,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=p,m=!0;let g=performance.now(),b=(g-R)/1e3;R=g;let I=s,z=l;for(let L=0;L<A.length;L++){let B=A[L];B.enabled!==!1&&(B.render(w,z,I,b),B.needsSwap!==!1&&(I=z,z=z===l?o:l))}if(_!==w.outputColorSpace||v!==w.toneMapping){_=w.outputColorSpace,v=w.toneMapping,d.defines={},wt.getTransfer(_)===It&&(d.defines.SRGB_TRANSFER="");let L=eg[v];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(y),w.render(c,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),u!==null&&u.dispose(),h.dispose(),d.dispose()}}var _h=new Ii,xh=new ga(1,1),Mh=new Ru(1),yh=new tu,Sh=new dd,Eh=new Au,bh=[],Th=[],wh=new Float32Array(16),Ah=new Float32Array(9),Rh=new Float32Array(4);function wa(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=bh[a];if(n===void 0&&(n=new Float32Array(a),bh[a]=n),t!==0){r.toArray(n,0);for(let s=1,l=0;s!==t;++s)l+=i,e[s].toArray(n,l)}return n}function ni(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function si(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function rs(e,t){let i=Th[t];i===void 0&&(i=new Int32Array(t),Th[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function ig(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function rg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ni(i,t))return;e.uniform2fv(this.addr,t),si(i,t)}}function ag(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ni(i,t))return;e.uniform3fv(this.addr,t),si(i,t)}}function ng(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ni(i,t))return;e.uniform4fv(this.addr,t),si(i,t)}}function sg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ni(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),si(i,t)}else{if(ni(i,r))return;Rh.set(r),e.uniformMatrix2fv(this.addr,!1,Rh),si(i,r)}}function og(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ni(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),si(i,t)}else{if(ni(i,r))return;Ah.set(r),e.uniformMatrix3fv(this.addr,!1,Ah),si(i,r)}}function lg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ni(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),si(i,t)}else{if(ni(i,r))return;wh.set(r),e.uniformMatrix4fv(this.addr,!1,wh),si(i,r)}}function ug(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function hg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ni(i,t))return;e.uniform2iv(this.addr,t),si(i,t)}}function cg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ni(i,t))return;e.uniform3iv(this.addr,t),si(i,t)}}function dg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ni(i,t))return;e.uniform4iv(this.addr,t),si(i,t)}}function pg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function fg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ni(i,t))return;e.uniform2uiv(this.addr,t),si(i,t)}}function mg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ni(i,t))return;e.uniform3uiv(this.addr,t),si(i,t)}}function gg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ni(i,t))return;e.uniform4uiv(this.addr,t),si(i,t)}}function as(e){return e.version===0&&(e.compareFunction=Hl,e.needsUpdate=!0),e}function vg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=as(xh):n=_h,i.setTexture2D(t||n,a)}function _g(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Sh,a)}function xg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=as(Mh):n=Eh,i.setTextureCube(t||n,a)}function Mg(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||yh,a)}function yg(e){switch(e){case 5126:return ig;case 35664:return rg;case 35665:return ag;case 35666:return ng;case 35674:return sg;case 35675:return og;case 35676:return lg;case 5124:case 35670:return ug;case 35667:case 35671:return hg;case 35668:case 35672:return cg;case 35669:case 35673:return dg;case 5125:return pg;case 36294:return fg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return _g;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return Mg}}function Sg(e,t){e.uniform1fv(this.addr,t)}function Eg(e,t){let i=wa(t,this.size,2);e.uniform2fv(this.addr,i)}function bg(e,t){let i=wa(t,this.size,3);e.uniform3fv(this.addr,i)}function Tg(e,t){let i=wa(t,this.size,4);e.uniform4fv(this.addr,i)}function wg(e,t){let i=wa(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Ag(e,t){let i=wa(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Rg(e,t){let i=wa(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Cg(e,t){e.uniform1iv(this.addr,t)}function Lg(e,t){e.uniform2iv(this.addr,t)}function Ng(e,t){e.uniform3iv(this.addr,t)}function Pg(e,t){e.uniform4iv(this.addr,t)}function Ig(e,t){e.uniform1uiv(this.addr,t)}function Dg(e,t){e.uniform2uiv(this.addr,t)}function Ug(e,t){e.uniform3uiv(this.addr,t)}function Og(e,t){e.uniform4uiv(this.addr,t)}function Fg(e,t,i){let r=this.cache,a=t.length,n=rs(i,a);ni(r,n)||(e.uniform1iv(this.addr,n),si(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=as(xh):s=_h;for(let l=0;l!==a;++l)i.setTexture2D(t[l]||s,n[l])}function zg(e,t,i){let r=this.cache,a=t.length,n=rs(i,a);ni(r,n)||(e.uniform1iv(this.addr,n),si(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Sh,n[s])}function Bg(e,t,i){let r=this.cache,a=t.length,n=rs(i,a);ni(r,n)||(e.uniform1iv(this.addr,n),si(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=as(Mh):s=Eh;for(let l=0;l!==a;++l)i.setTextureCube(t[l]||s,n[l])}function Gg(e,t,i){let r=this.cache,a=t.length,n=rs(i,a);ni(r,n)||(e.uniform1iv(this.addr,n),si(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||yh,n[s])}function Vg(e){switch(e){case 5126:return Sg;case 35664:return Eg;case 35665:return bg;case 35666:return Tg;case 35674:return wg;case 35675:return Ag;case 35676:return Rg;case 5124:case 35670:return Cg;case 35667:case 35671:return Lg;case 35668:case 35672:return Ng;case 35669:case 35673:return Pg;case 5125:return Ig;case 36294:return Dg;case 36295:return Ug;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Gg}}var kg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=yg(t.type)}},Hg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vg(t.type)}},Wg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},sl=/(\w+)(\])?(\[|\.)?/g;function Ch(e,t){e.seq.push(t),e.map[t.id]=t}function Xg(e,t,i){let r=e.name,a=r.length;for(sl.lastIndex=0;;){let n=sl.exec(r),s=sl.lastIndex,l=n[1],o=n[2]==="]",u=n[3];if(o&&(l=l|0),u===void 0||u==="["&&s+2===a){Ch(i,u===void 0?new kg(l,e,t):new Hg(l,e,t));break}else{let h=i.map[l];h===void 0&&(h=new Wg(l),Ch(i,h)),i=h}}}var ns=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),l=e.getUniformLocation(t,s.name);Xg(s,l,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],l=i[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Lh(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var qg=37297,jg=0;function Yg(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let l=s+1;r.push(`${l===t?">":" "} ${l}: ${i[s]}`)}return r.join(`
`)}var Nh=new _t;function Zg(e){wt._getMatrix(Nh,wt.workingColorSpace,e);let t=`mat3( ${Nh.elements.map(i=>i.toFixed(4))} )`;switch(wt.getTransfer(e)){case En:return[t,"LinearTransferOETF"];case It:return[t,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ph(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Yg(e.getShaderSource(t),s)}else return a}function Kg(e,t){let i=Zg(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Jg={[El]:"Linear",[bl]:"Reinhard",[Tl]:"Cineon",[Rs]:"ACESFilmic",[Al]:"AgX",[Rl]:"Neutral",[wl]:"Custom"};function $g(e,t){let i=Jg[t];return i===void 0?(ct("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var ss=new j;function Qg(){wt.getLuminanceCoefficients(ss);let e=ss.x.toFixed(4),t=ss.y.toFixed(4),i=ss.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ev(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rn).join(`
`)}function tv(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function iv(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,l=1;n.type===e.FLOAT_MAT2&&(l=2),n.type===e.FLOAT_MAT3&&(l=3),n.type===e.FLOAT_MAT4&&(l=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:l}}return i}function rn(e){return e!==""}function Ih(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dh(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(e){return e.replace(rv,av)}function av(e,t){let i=Mt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ol(i)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(e){return e.replace(nv,sv)}function sv(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Oh(e){let t=`precision ${e.precision} float;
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
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ov={[Pa]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function lv(e){return ov[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uv={[Nr]:"ENVMAP_MODE_REFRACTION"};function hv(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":uv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cv={[As]:"ENVMAP_BLENDING_MULTIPLY",[Gc]:"ENVMAP_BLENDING_MIX",[Vc]:"ENVMAP_BLENDING_ADD"};function dv(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":cv[e.combine]||"ENVMAP_BLENDING_NONE"}function pv(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,l=i.fragmentShader,o=lv(i),u=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=hv(i),d=dv(i),c=ev(i),f=tv(n),_=a.createProgram(),v,m,p=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(rn).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f].filter(rn).join(`
`),m.length>0&&(m+=`
`)):(v=[Oh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+o:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rn).join(`
`),m=[Oh(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,f,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+u:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+o:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ar?"#define TONE_MAPPING":"",i.toneMapping!==ar?Mt.tonemapping_pars_fragment:"",i.toneMapping!==ar?$g("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,Kg("linearToOutputTexel",i.outputColorSpace),Qg(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(rn).join(`
`)),s=ol(s),s=Ih(s,i),s=Dh(s,i),l=ol(l),l=Ih(l,i),l=Dh(l,i),s=Uh(s),l=Uh(l),i.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,v=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",i.glslVersion===Wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+v+s,A=p+m+l,M=Lh(a,a.VERTEX_SHADER,y),R=Lh(a,a.FRAGMENT_SHADER,A);a.attachShader(_,M),a.attachShader(_,R),i.index0AttributeName!==void 0?a.bindAttribLocation(_,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function w(z){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(_)||"",B=a.getShaderInfoLog(M)||"",F=a.getShaderInfoLog(R)||"",G=L.trim(),H=B.trim(),X=F.trim(),U=!0,te=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(U=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,_,M,R);else{let J=Ph(a,M,"vertex"),Q=Ph(a,R,"fragment");ut("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+J+`
`+Q)}else G!==""?ct("WebGLProgram: Program Info Log:",G):(H===""||X==="")&&(te=!1);te&&(z.diagnostics={runnable:U,programLog:G,vertexShader:{log:H,prefix:v},fragmentShader:{log:X,prefix:m}})}a.deleteShader(M),a.deleteShader(R),g=new ns(a,_),b=iv(a,_)}let g;this.getUniforms=function(){return g===void 0&&w(this),g};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let I=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=a.getProgramParameter(_,qg)),I},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=jg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=R,this}var fv=0,mv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new gv(e),t.set(e,i)),i}},gv=class{constructor(e){this.id=fv++,this.code=e,this.usedTimes=0}};function vv(e){return e===Ir||e===_n||e===xn}function _v(e,t,i,r,a,n){let s=new nu,l=new mv,o=new Set,u=[],h=new Map,d=r.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(g){return o.add(g),g===0?"uv":`uv${g}`}function _(g,b,I,z,L,B){let F=z.fog,G=L.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?z.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,U=t.get(g.envMap||H,X),te=c[g.type],J=r.precision;g.precision!==null&&(J=r.getMaxPrecision(g.precision),J!==g.precision&&ct("WebGLProgram.getParameters:",g.precision,"not supported, using",J,"instead."));let Q=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=Q!==void 0?Q.length:0,ce=0;G.morphAttributes.position!==void 0&&(ce=1),G.morphAttributes.normal!==void 0&&(ce=2),G.morphAttributes.color!==void 0&&(ce=3);let Z,he,ze,oe;if(te){let He=er[te];Z=He.vertexShader,he=He.fragmentShader}else{Z=g.vertexShader,he=g.fragmentShader;let He=l.getVertexShaderStage(g),ft=l.getFragmentShaderStage(g);l.update(g,He,ft),ze=He.id,oe=ft.id}let Ye=e.getRenderTarget(),Te=e.state.buffers.depth.getReversed(),Ke=L.isInstancedMesh===!0,ye=L.isBatchedMesh===!0,ve=!!g.map,$e=!!g.matcap,ge=!!U,we=ge&&U.isPMREMTexture===!0,Ee=!!g.aoMap,Le=!!g.lightMap,Oe=!!g.bumpMap&&g.wireframe===!1,qe=!!g.normalMap,Ve=!!g.displacementMap,st=!!g.emissiveMap,re=!!g.metalnessMap,Se=!!g.roughnessMap,D=g.anisotropy>0,Pe=g.clearcoat>0,Ne=g.diffuseRoughness>0,Re=g.dispersion>0,Ce=g.retroreflectivity>0,yt=g.iridescence>0,et=g.sheen>0,it=g.transmission>0,pt=D&&!!g.anisotropyMap,N=Pe&&!!g.clearcoatMap,S=Pe&&!!g.clearcoatNormalMap,K=Pe&&!!g.clearcoatRoughnessMap,Ae=Ne&&!!g.diffuseRoughnessMap,me=yt&&!!g.iridescenceMap,Ie=yt&&!!g.iridescenceThicknessMap,Be=et&&!!g.sheenColorMap,V=et&&!!g.sheenRoughnessMap,xe=!!g.specularMap,P=!!g.specularColorMap,W=!!g.specularIntensityMap,E=it&&!!g.transmissionMap,$=it&&!!g.thicknessMap,le=!!g.gradientMap,be=!!g.alphaMap,ke=g.alphaTest>0,De=!!g.alphaHash,ne=!!g.extensions,Je=ar;g.toneMapped&&(Ye===null||Ye.isXRRenderTarget===!0)&&(Je=e.toneMapping);let mt=we?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,rt={shaderID:te,shaderType:g.type,shaderName:g.name,vertexShader:Z,fragmentShader:he,defines:g.defines,customVertexShaderID:ze,customFragmentShaderID:oe,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:J,batching:ye,batchingColor:ye&&L._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&L.instanceColor!==null,instancingMorph:Ke&&L.morphTexture!==null,outputColorSpace:Ye===null?e.outputColorSpace:Ye.isXRRenderTarget===!0?Ye.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ve,matcap:$e,envMap:ge,envMapMode:ge&&U.mapping,envMapPMREM:we,envMapMaxLod:we?mt.length-1:null,envMapSize:we?mt[0].width:null,aoMap:Ee,lightMap:Le,bumpMap:Oe,normalMap:qe,displacementMap:Ve,emissiveMap:st,normalMapObjectSpace:qe&&g.normalMapType===Wc,normalMapTangentSpace:qe&&g.normalMapType===yn,packedNormalMap:qe&&g.normalMapType===yn&&vv(g.normalMap.format),metalnessMap:re,roughnessMap:Se,anisotropy:D,anisotropyMap:pt,clearcoat:Pe,clearcoatMap:N,clearcoatNormalMap:S,clearcoatRoughnessMap:K,diffuseRoughness:Ne,diffuseRoughnessMap:Ae,dispersion:Re,retroreflection:Ce,iridescence:yt,iridescenceMap:me,iridescenceThicknessMap:Ie,sheen:et,sheenColorMap:Be,sheenRoughnessMap:V,specularMap:xe,specularColorMap:P,specularIntensityMap:W,transmission:it,transmissionMap:E,thicknessMap:$,gradientMap:le,opaque:g.transparent===!1&&g.blending===Da&&g.alphaToCoverage===!1,alphaMap:be,alphaTest:ke,alphaHash:De,combine:g.combine,mapUv:ve&&f(g.map.channel),aoMapUv:Ee&&f(g.aoMap.channel),lightMapUv:Le&&f(g.lightMap.channel),bumpMapUv:Oe&&f(g.bumpMap.channel),normalMapUv:qe&&f(g.normalMap.channel),displacementMapUv:Ve&&f(g.displacementMap.channel),emissiveMapUv:st&&f(g.emissiveMap.channel),metalnessMapUv:re&&f(g.metalnessMap.channel),roughnessMapUv:Se&&f(g.roughnessMap.channel),anisotropyMapUv:pt&&f(g.anisotropyMap.channel),clearcoatMapUv:N&&f(g.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&f(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&f(g.diffuseRoughnessMap.channel),iridescenceMapUv:me&&f(g.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&f(g.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&f(g.sheenColorMap.channel),sheenRoughnessMapUv:V&&f(g.sheenRoughnessMap.channel),specularMapUv:xe&&f(g.specularMap.channel),specularColorMapUv:P&&f(g.specularColorMap.channel),specularIntensityMapUv:W&&f(g.specularIntensityMap.channel),transmissionMapUv:E&&f(g.transmissionMap.channel),thicknessMapUv:$&&f(g.thicknessMap.channel),alphaMapUv:be&&f(g.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(qe||D),vertexNormals:!!G.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(ve||be),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||G.attributes.normal===void 0&&qe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Te,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:ce,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(He=>He.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&I.length>0,shadowMapType:e.shadowMap.type,toneMapping:Je,decodeVideoTexture:ve&&g.map.isVideoTexture===!0&&wt.getTransfer(g.map.colorSpace)===It,decodeVideoTextureEmissive:st&&g.emissiveMap.isVideoTexture===!0&&wt.getTransfer(g.emissiveMap.colorSpace)===It,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===_i,flipSided:g.side===ai,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:ne&&g.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&g.extensions.multiDraw===!0||ye)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return rt.vertexUv1s=o.has(1),rt.vertexUv2s=o.has(2),rt.vertexUv3s=o.has(3),o.clear(),rt}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let I in g.defines)b.push(I),b.push(g.defines[I]);return g.isRawShaderMaterial===!1&&(m(b,g),p(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function p(g,b){s.disableAll(),b.instancing&&s.enable(0),b.instancingColor&&s.enable(1),b.instancingMorph&&s.enable(2),b.matcap&&s.enable(3),b.envMap&&s.enable(4),b.normalMapObjectSpace&&s.enable(5),b.normalMapTangentSpace&&s.enable(6),b.clearcoat&&s.enable(7),b.iridescence&&s.enable(8),b.alphaTest&&s.enable(9),b.vertexColors&&s.enable(10),b.vertexAlphas&&s.enable(11),b.vertexUv1s&&s.enable(12),b.vertexUv2s&&s.enable(13),b.vertexUv3s&&s.enable(14),b.vertexTangents&&s.enable(15),b.anisotropy&&s.enable(16),b.alphaHash&&s.enable(17),b.batching&&s.enable(18),b.dispersion&&s.enable(19),b.retroreflection&&s.enable(24),b.diffuseRoughness&&s.enable(25),b.batchingColor&&s.enable(20),b.gradientMap&&s.enable(21),b.packedNormalMap&&s.enable(22),b.vertexNormals&&s.enable(23),g.push(s.mask),s.disableAll(),b.fog&&s.enable(0),b.useFog&&s.enable(1),b.flatShading&&s.enable(2),b.logarithmicDepthBuffer&&s.enable(3),b.reversedDepthBuffer&&s.enable(4),b.skinning&&s.enable(5),b.morphTargets&&s.enable(6),b.morphNormals&&s.enable(7),b.morphColors&&s.enable(8),b.premultipliedAlpha&&s.enable(9),b.shadowMapEnabled&&s.enable(10),b.doubleSided&&s.enable(11),b.flipSided&&s.enable(12),b.useDepthPacking&&s.enable(13),b.dithering&&s.enable(14),b.transmission&&s.enable(15),b.sheen&&s.enable(16),b.opaque&&s.enable(17),b.pointsUvs&&s.enable(18),b.decodeVideoTexture&&s.enable(19),b.decodeVideoTextureEmissive&&s.enable(20),b.alphaToCoverage&&s.enable(21),b.numLightProbeGrids>0&&s.enable(22),b.hasPositionAttribute&&s.enable(23),g.push(s.mask)}function y(g){let b=c[g.type],I;if(b){let z=er[b];I=fp.clone(z.uniforms)}else I=g.uniforms;return I}function A(g,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new pv(e,b,g,a),u.push(I),h.set(b,I)),I}function M(g){if(--g.usedTimes===0){let b=u.indexOf(g);u[b]=u[u.length-1],u.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){l.remove(g)}function w(){l.dispose()}return{getParameters:_,getProgramCacheKey:v,getUniforms:y,acquireProgram:A,releaseProgram:M,releaseShaderCache:R,programs:u,dispose:w}}function xv(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let l=e.get(s);return l===void 0&&(l={},e.set(s,l)),l}function r(s){e.delete(s)}function a(s,l,o){e.get(s)[l]=o}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function Mv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Fh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function zh(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(c){let f=0;return c.isInstancedMesh&&(f+=2),c.isSkinnedMesh&&(f+=1),f}function l(c,f,_,v,m,p){let y=e[t];return y===void 0?(y={id:c.id,object:c,geometry:f,material:_,materialVariant:s(c),groupOrder:v,renderOrder:c.renderOrder,z:m,group:p},e[t]=y):(y.id=c.id,y.object=c,y.geometry=f,y.material=_,y.materialVariant=s(c),y.groupOrder=v,y.renderOrder=c.renderOrder,y.z=m,y.group=p),t++,y}function o(c,f,_,v,m,p,y){y.reversedDepth===!0&&(m=-m);let A=l(c,f,_,v,m,p);_.transmission>0?r.push(A):_.transparent===!0?a.push(A):i.push(A)}function u(c,f,_,v,m,p){let y=l(c,f,_,v,m,p);_.transmission>0?r.unshift(y):_.transparent===!0?a.unshift(y):i.unshift(y)}function h(c,f){i.length>1&&i.sort(c||Mv),r.length>1&&r.sort(f||Fh),a.length>1&&a.sort(f||Fh)}function d(){for(let c=t,f=e.length;c<f;c++){let _=e[c];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:u,finish:d,sort:h}}function yv(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new zh,e.set(r,[s])):a>=n.length?(s=new zh,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function Sv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new j,color:new gt};break;case"SpotLight":i={position:new j,direction:new j,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new j,color:new gt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new j,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":i={color:new gt,position:new j,halfWidth:new j,halfHeight:new j};break}return e[t.id]=i,i}}}function Ev(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var bv=0;function Tv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function wv(e){let t=new Sv,i=Ev(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new j,n=new Ut,s=new Ut;function l(u){let h=0,d=0,c=0,f=0,_=0,v=0,m=0,p=0,y=0,A=0,M=0,R=0,w=0,g=0,b=0,I=0;u.sort(Tv);for(let L=0,B=u.length;L<B;L++){let F=u[L],G=F.color,H=F.intensity,X=F.distance,U=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ir?U=F.shadow.map.texture:U=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=G.r*H,d+=G.g*H,c+=G.b*H;else if(F.isSunLight){let te=t.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let J=F.shadow,Q=i.get(F);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),r.sunShadow[_]=Q,r.sunShadowMap[_]=U;let de=J.getViewportCount();for(let ce=0;ce<de;ce++)r.sunShadowMatrix[v+ce]=J.getMatrix(ce),r.sunShadowCascade[v+ce]=J._cascadeData[ce];v+=de,_++}r.sun[f]=te,f++}else if(F.isDirectionalLight){let te=t.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let J=F.shadow,Q=i.get(F);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,r.directionalShadow[m]=Q,r.directionalShadowMap[m]=U,r.directionalShadowMatrix[m]=F.shadow.matrix,R++}r.directional[m]=te,m++}else if(F.isSpotLight){let te=t.get(F);te.position.setFromMatrixPosition(F.matrixWorld),te.color.copy(G).multiplyScalar(H),te.distance=X,te.coneCos=Math.cos(F.angle),te.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),te.decay=F.decay,r.spot[y]=te;let J=F.shadow;if(F.map&&(r.spotLightMap[b]=F.map,b++,J.updateMatrices(F),F.castShadow&&I++),r.spotLightMatrix[y]=J.matrix,F.castShadow){let Q=i.get(F);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,r.spotShadow[y]=Q,r.spotShadowMap[y]=U,g++}y++}else if(F.isRectAreaLight){let te=t.get(F);te.color.copy(G).multiplyScalar(H),te.halfWidth.set(F.width*.5,0,0),te.halfHeight.set(0,F.height*.5,0),r.rectArea[A]=te,A++}else if(F.isPointLight){let te=t.get(F);if(te.color.copy(F.color).multiplyScalar(F.intensity),te.distance=F.distance,te.decay=F.decay,F.castShadow){let J=F.shadow,Q=i.get(F);Q.shadowIntensity=J.intensity,Q.shadowBias=J.bias,Q.shadowNormalBias=J.normalBias,Q.shadowRadius=J.radius,Q.shadowMapSize=J.mapSize,Q.shadowCameraNear=J.camera.near,Q.shadowCameraFar=J.camera.far,r.pointShadow[p]=Q,r.pointShadowMap[p]=U,r.pointShadowMatrix[p]=F.shadow.matrix,w++}r.point[p]=te,p++}else if(F.isHemisphereLight){let te=t.get(F);te.skyColor.copy(F.color).multiplyScalar(H),te.groundColor.copy(F.groundColor).multiplyScalar(H),r.hemi[M]=te,M++}}A>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=je.LTC_FLOAT_1,r.rectAreaLTC2=je.LTC_FLOAT_2):(r.rectAreaLTC1=je.LTC_HALF_1,r.rectAreaLTC2=je.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=c;let z=r.hash;(z.sunLength!==f||z.directionalLength!==m||z.pointLength!==p||z.spotLength!==y||z.rectAreaLength!==A||z.hemiLength!==M||z.numSunShadows!==_||z.numDirectionalShadows!==R||z.numPointShadows!==w||z.numSpotShadows!==g||z.numSpotMaps!==b)&&(r.sun.length=f,r.directional.length=m,r.spot.length=y,r.rectArea.length=A,r.point.length=p,r.hemi.length=M,r.sunShadow.length=_,r.sunShadowMap.length=_,r.sunShadowMatrix.length=v,r.sunShadowCascade.length=v,r.directionalShadow.length=R,r.directionalShadowMap.length=R,r.directionalShadowMatrix.length=R,r.pointShadow.length=w,r.pointShadowMap.length=w,r.pointShadowMatrix.length=w,r.spotShadow.length=g,r.spotShadowMap.length=g,r.spotLightMatrix.length=g+b-I,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=I,z.sunLength=f,z.directionalLength=m,z.pointLength=p,z.spotLength=y,z.rectAreaLength=A,z.hemiLength=M,z.numSunShadows=_,z.numDirectionalShadows=R,z.numPointShadows=w,z.numSpotShadows=g,z.numSpotMaps=b,r.version=bv++)}function o(u,h){let d=0,c=0,f=0,_=0,v=0,m=0,p=h.matrixWorldInverse;for(let y=0,A=u.length;y<A;y++){let M=u[y];if(M.isSunLight){let R=r.sun[d];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),d++}else if(M.isDirectionalLight){let R=r.directional[c];R.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(p),c++}else if(M.isSpotLight){let R=r.spot[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(p),_++}else if(M.isRectAreaLight){let R=r.rectArea[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),s.identity(),n.copy(M.matrixWorld),n.premultiply(p),s.extractRotation(n),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(s),R.halfHeight.applyMatrix4(s),v++}else if(M.isPointLight){let R=r.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){let R=r.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:l,setupView:o,state:r}}function Bh(e){let t=new wv(e),i=[],r=[],a=[];function n(d){h.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function l(d){r.push(d)}function o(){t.setup(i),a.sort((d,c)=>d.priority-c.priority||d.id-c.id)}function u(d){t.setupView(i,d)}let h={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:o,setupLightsView:u,pushLight:s,pushShadow:l}}function Av(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),l;return s===void 0?(l=new Bh(e),t.set(a,[l])):n>=s.length?(l=new Bh(e),s.push(l)):l=s[n],l}function r(){t=new WeakMap}return{get:i,dispose:r}}var Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
}`,Lv=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Nv=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Gh=new Ut,an=new j,ll=new j;function Pv(e,t,i){let r=new Xa,a=new Fe,n=new Fe,s=new Wt,l=new _p,o=new xp,u={},h=i.maxTextureSize,d={[Lr]:ai,[ai]:Lr,[_i]:_i},c=new mr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Rv,fragmentShader:Cv}),f=c.clone();f.defines.HORIZONTAL_PASS=1;let _=new fi;_.setAttribute("position",new ci(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new nt(_,c),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pa;let p=this.type;this.render=function(w,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===yc&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pa);let I=e.getRenderTarget(),z=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),B=e.state;B.setBlending(Kr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=p!==this.type;F&&g.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=w.length;G<H;G++){let X=w[G],U=X.shadow;if(U===void 0){ct("WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;a.copy(U.mapSize);let te=U.getFrameExtents();a.multiply(te),n.copy(U.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/te.x),a.x=n.x*te.x,U.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/te.y),a.y=n.y*te.y,U.mapSize.y=n.y));let J=e.state.buffers.depth.getReversed();if(U.camera._reversedDepth=J,U.map===null||F===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Ia){if(X.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new ji(a.x,a.y,{format:Ir,type:Wi,minFilter:Si,magFilter:Si,generateMipmaps:!1}),U.map.texture.name=X.name+".shadowMap",U.map.depthTexture=new ga(a.x,a.y,Pi),U.map.depthTexture.name=X.name+".shadowMapDepth",U.map.depthTexture.format=sr,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=jt,U.map.depthTexture.magFilter=jt}else X.isPointLight?(U.map=new al(a.x),U.map.depthTexture=new Ru(a.x,Hi)):(U.map=new ji(a.x,a.y),U.map.depthTexture=new ga(a.x,a.y,Hi)),U.map.depthTexture.name=X.name+".shadowMap",U.map.depthTexture.format=sr,this.type===Pa?(U.map.depthTexture.compareFunction=J?kl:Vl,U.map.depthTexture.minFilter=Si,U.map.depthTexture.magFilter=Si):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=jt,U.map.depthTexture.magFilter=jt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==a.x||U.map.height!==a.y)&&U.map.setSize(a.x,a.y);let Q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();X.isPointLight!==!0&&U.updateMatrices(X,b);let de=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:b.layers;for(let ce=0;ce<Q;ce++){let Z=U.getCamera(ce);if(X.isPointLight){let he=U.camera,ze=U.matrix,oe=X.distance||he.far;oe!==he.far&&(he.far=oe,he.updateProjectionMatrix()),an.setFromMatrixPosition(X.matrixWorld),he.position.copy(an),ll.copy(he.position),ll.add(Lv[ce]),he.up.copy(Nv[ce]),he.lookAt(ll),he.updateMatrixWorld(),ze.makeTranslation(-an.x,-an.y,-an.z),Gh.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Gh,he.coordinateSystem,he.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)e.setRenderTarget(U.map,ce),e.clear();else{ce===0&&(e.setRenderTarget(U.map),e.clear());let he=U.getViewport(ce);s.set(n.x*he.x,n.y*he.y,n.x*he.z,n.y*he.w),B.viewport(s)}r=U.getFrustum(ce),M(g,b,Z,X,de,this.type)}U.isPointLightShadow!==!0&&this.type===Ia&&y(U,b),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(I,z,L)};function y(w,g){let b=t.update(v);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ji(a.x,a.y,{format:Ir,type:Wi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),c.uniforms.shadow_pass.value=w.map.depthTexture,c.uniforms.resolution.value.set(w.map.width,w.map.height),c.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(g,null,b,c,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(g,null,b,f,v,null)}function A(w,g,b,I){let z=null,L=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)z=L;else if(z=b.isPointLight===!0?o:l,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let B=z.uuid,F=g.uuid,G=u[B];G===void 0&&(G={},u[B]=G);let H=G[F];H===void 0&&(H=z.clone(),G[F]=H,g.addEventListener("dispose",R)),z=H}if(z.visible=g.visible,z.wireframe=g.wireframe,I===Ia?z.side=g.shadowSide!==null?g.shadowSide:g.side:z.side=g.shadowSide!==null?g.shadowSide:d[g.side],z.alphaMap=g.alphaMap,z.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,z.map=g.map,z.clipShadows=g.clipShadows,z.clippingPlanes=g.clippingPlanes,z.clipIntersection=g.clipIntersection,z.displacementMap=g.displacementMap,z.displacementScale=g.displacementScale,z.displacementBias=g.displacementBias,z.wireframeLinewidth=g.wireframeLinewidth,z.linewidth=g.linewidth,b.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let B=e.properties.get(z);B.light=b}return z}function M(w,g,b,I,z,L){if(w.visible===!1)return;if(w.layers.test(z)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Ia)&&(!w.frustumCulled||w.intersectsFrustum(r))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let F=t.update(w),G=w.material;if(Array.isArray(G)){let H=F.groups;for(let X=0,U=H.length;X<U;X++){let te=H[X],J=G[te.materialIndex];if(J&&J.visible){let Q=A(w,J,I,L);w.onBeforeShadow(e,w,g,b,F,Q,te),e.renderBufferDirect(b,null,F,Q,w,te),w.onAfterShadow(e,w,g,b,F,Q,te)}}}else if(G.visible){let H=A(w,G,I,L);w.onBeforeShadow(e,w,g,b,F,H,null),e.renderBufferDirect(b,null,F,H,w,null),w.onAfterShadow(e,w,g,b,F,H,null)}}let B=w.children;for(let F=0,G=B.length;F<G;F++)M(B[F],g,b,I,z,L)}function R(w){w.target.removeEventListener("dispose",R);for(let g in u){let b=u[g],I=w.target.uuid;I in b&&(b[I].dispose(),delete b[I])}}}function Iv(e,t){function i(){let E=!1,$=new Wt,le=null,be=new Wt(0,0,0,0);return{setMask:function(ke){le!==ke&&!E&&(e.colorMask(ke,ke,ke,ke),le=ke)},setLocked:function(ke){E=ke},setClear:function(ke,De,ne,Je,mt){mt===!0&&(ke*=Je,De*=Je,ne*=Je),$.set(ke,De,ne,Je),be.equals($)===!1&&(e.clearColor(ke,De,ne,Je),be.copy($))},reset:function(){E=!1,le=null,be.set(-1,0,0,0)}}}function r(){let E=!1,$=!1,le=null,be=null,ke=null;return{setReversed:function(De){if($!==De){let ne=t.get("EXT_clip_control");De?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),$=De;let Je=ke;ke=null,this.setClear(Je)}},getReversed:function(){return $},setTest:function(De){De?Te(e.DEPTH_TEST):Ke(e.DEPTH_TEST)},setMask:function(De){le!==De&&!E&&(e.depthMask(De),le=De)},setFunc:function(De){if($&&(De=rd[De]),be!==De){switch(De){case Ms:e.depthFunc(e.NEVER);break;case ys:e.depthFunc(e.ALWAYS);break;case Ss:e.depthFunc(e.LESS);break;case Ua:e.depthFunc(e.LEQUAL);break;case Es:e.depthFunc(e.EQUAL);break;case bs:e.depthFunc(e.GEQUAL);break;case Ts:e.depthFunc(e.GREATER);break;case ws:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}be=De}},setLocked:function(De){E=De},setClear:function(De){ke!==De&&(ke=De,$&&(De=1-De),e.clearDepth(De))},reset:function(){E=!1,le=null,be=null,ke=null,$=!1}}}function a(){let E=!1,$=null,le=null,be=null,ke=null,De=null,ne=null,Je=null,mt=null;return{setTest:function(rt){E||(rt?Te(e.STENCIL_TEST):Ke(e.STENCIL_TEST))},setMask:function(rt){$!==rt&&!E&&(e.stencilMask(rt),$=rt)},setFunc:function(rt,He,ft){(le!==rt||be!==He||ke!==ft)&&(e.stencilFunc(rt,He,ft),le=rt,be=He,ke=ft)},setOp:function(rt,He,ft){(De!==rt||ne!==He||Je!==ft)&&(e.stencilOp(rt,He,ft),De=rt,ne=He,Je=ft)},setLocked:function(rt){E=rt},setClear:function(rt){mt!==rt&&(e.clearStencil(rt),mt=rt)},reset:function(){E=!1,$=null,le=null,be=null,ke=null,De=null,ne=null,Je=null,mt=null}}}let n=new i,s=new r,l=new a,o={},u=new WeakMap,h={},d={},c={},f=new WeakMap,_=[],v=null,m=!1,p=null,y=null,A=null,M=null,R=null,w=null,g=null,b=new gt(0,0,0),I=0,z=!1,L=null,B=null,F=null,G=null,H=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,te=0,J=e.getParameter(e.VERSION);J.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(J)[1]),U=te>=1):J.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),U=te>=2);let Q=null,de={},ce=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),he=new Wt().fromArray(ce),ze=new Wt().fromArray(Z);function oe(E,$,le,be){let ke=new Uint8Array(4),De=e.createTexture();e.bindTexture(E,De),e.texParameteri(E,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(E,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let ne=0;ne<le;ne++)E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY?e.texImage3D($,0,e.RGBA,1,1,be,0,e.RGBA,e.UNSIGNED_BYTE,ke):e.texImage2D($+ne,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ke);return De}let Ye={};Ye[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),Ye[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ye[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ye[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),l.setClear(0),Te(e.DEPTH_TEST),s.setFunc(Ua),qe(!1),Ve(vl),Te(e.CULL_FACE),Le(Kr);function Te(E){h[E]!==!0&&(e.enable(E),h[E]=!0)}function Ke(E){h[E]!==!1&&(e.disable(E),h[E]=!1)}function ye(E,$){return E===e.FRAMEBUFFER?c[e.DRAW_FRAMEBUFFER]===$&&c[e.READ_FRAMEBUFFER]===$?!1:(e.bindFramebuffer(e.FRAMEBUFFER,$),c[e.DRAW_FRAMEBUFFER]=$,c[e.READ_FRAMEBUFFER]=$,!0):c[E]===$?!1:(e.bindFramebuffer(E,$),c[E]=$,!0)}function ve(E){return E===e.FRAMEBUFFER&&(E=e.DRAW_FRAMEBUFFER),c[E]||null}function $e(E,$){let le=_,be=!1;if(E){le=f.get($),le===void 0&&(le=[],f.set($,le));let ke=E.textures;if(le.length!==ke.length||le[0]!==e.COLOR_ATTACHMENT0){for(let De=0,ne=ke.length;De<ne;De++)le[De]=e.COLOR_ATTACHMENT0+De;le.length=ke.length,be=!0}}else le[0]!==e.BACK&&(le[0]=e.BACK,be=!0);be&&e.drawBuffers(le)}function ge(E){return v!==E?(e.useProgram(E),v=E,!0):!1}let we={[Jr]:e.FUNC_ADD,[Ec]:e.FUNC_SUBTRACT,[bc]:e.FUNC_REVERSE_SUBTRACT};we[Tc]=e.MIN,we[wc]=e.MAX;let Ee={[Ac]:e.ZERO,[Rc]:e.ONE,[Cc]:e.SRC_COLOR,[yl]:e.SRC_ALPHA,[Uc]:e.SRC_ALPHA_SATURATE,[Ic]:e.DST_COLOR,[Nc]:e.DST_ALPHA,[Lc]:e.ONE_MINUS_SRC_COLOR,[Sl]:e.ONE_MINUS_SRC_ALPHA,[Dc]:e.ONE_MINUS_DST_COLOR,[Pc]:e.ONE_MINUS_DST_ALPHA,[Oc]:e.CONSTANT_COLOR,[Fc]:e.ONE_MINUS_CONSTANT_COLOR,[zc]:e.CONSTANT_ALPHA,[Bc]:e.ONE_MINUS_CONSTANT_ALPHA};function Le(E,$,le,be,ke,De,ne,Je,mt,rt){if(E===Kr){m===!0&&(Ke(e.BLEND),m=!1);return}if(m===!1&&(Te(e.BLEND),m=!0),E!==Sc){if(E!==p||rt!==z){if((y!==Jr||R!==Jr)&&(e.blendEquation(e.FUNC_ADD),y=Jr,R=Jr),rt)switch(E){case Da:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _l:e.blendFunc(e.ONE,e.ONE);break;case xl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Ml:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ut("WebGLState: Invalid blending: ",E);break}else switch(E){case Da:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _l:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case xl:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ml:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",E);break}A=null,M=null,w=null,g=null,b.set(0,0,0),I=0,p=E,z=rt}return}ke=ke||$,De=De||le,ne=ne||be,($!==y||ke!==R)&&(e.blendEquationSeparate(we[$],we[ke]),y=$,R=ke),(le!==A||be!==M||De!==w||ne!==g)&&(e.blendFuncSeparate(Ee[le],Ee[be],Ee[De],Ee[ne]),A=le,M=be,w=De,g=ne),(Je.equals(b)===!1||mt!==I)&&(e.blendColor(Je.r,Je.g,Je.b,mt),b.copy(Je),I=mt),p=E,z=!1}function Oe(E,$){E.side===_i?Ke(e.CULL_FACE):Te(e.CULL_FACE);let le=E.side===ai;$&&(le=!le),qe(le),E.blending===Da&&E.transparent===!1?Le(Kr):Le(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),s.setFunc(E.depthFunc),s.setTest(E.depthTest),s.setMask(E.depthWrite),n.setMask(E.colorWrite);let be=E.stencilWrite;l.setTest(be),be&&(l.setMask(E.stencilWriteMask),l.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),l.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),re(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?Te(e.SAMPLE_ALPHA_TO_COVERAGE):Ke(e.SAMPLE_ALPHA_TO_COVERAGE)}function qe(E){L!==E&&(E?e.frontFace(e.CW):e.frontFace(e.CCW),L=E)}function Ve(E){E!==xc?(Te(e.CULL_FACE),E!==B&&(E===vl?e.cullFace(e.BACK):E===Mc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ke(e.CULL_FACE),B=E}function st(E){E!==F&&(U&&e.lineWidth(E),F=E)}function re(E,$,le){E?(Te(e.POLYGON_OFFSET_FILL),(G!==$||H!==le)&&(G=$,H=le,s.getReversed()&&($=-$,le=-le),e.polygonOffset($,le))):Ke(e.POLYGON_OFFSET_FILL)}function Se(E){E?Te(e.SCISSOR_TEST):Ke(e.SCISSOR_TEST)}function D(E){E===void 0&&(E=e.TEXTURE0+X-1),Q!==E&&(e.activeTexture(E),Q=E)}function Pe(E,$,le){le===void 0&&(Q===null?le=e.TEXTURE0+X-1:le=Q);let be=de[le];be===void 0&&(be={type:void 0,texture:void 0},de[le]=be),(be.type!==E||be.texture!==$)&&(Q!==le&&(e.activeTexture(le),Q=le),e.bindTexture(E,$||Ye[E]),be.type=E,be.texture=$)}function Ne(){let E=de[Q];E!==void 0&&E.type!==void 0&&(e.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function Re(){try{e.compressedTexImage2D(...arguments)}catch(E){ut("WebGLState:",E)}}function Ce(){try{e.compressedTexImage3D(...arguments)}catch(E){ut("WebGLState:",E)}}function yt(){try{e.texSubImage2D(...arguments)}catch(E){ut("WebGLState:",E)}}function et(){try{e.texSubImage3D(...arguments)}catch(E){ut("WebGLState:",E)}}function it(){try{e.compressedTexSubImage2D(...arguments)}catch(E){ut("WebGLState:",E)}}function pt(){try{e.compressedTexSubImage3D(...arguments)}catch(E){ut("WebGLState:",E)}}function N(){try{e.texStorage2D(...arguments)}catch(E){ut("WebGLState:",E)}}function S(){try{e.texStorage3D(...arguments)}catch(E){ut("WebGLState:",E)}}function K(){try{e.texImage2D(...arguments)}catch(E){ut("WebGLState:",E)}}function Ae(){try{e.texImage3D(...arguments)}catch(E){ut("WebGLState:",E)}}function me(E){return d[E]!==void 0?d[E]:e.getParameter(E)}function Ie(E,$){d[E]!==$&&(e.pixelStorei(E,$),d[E]=$)}function Be(E){he.equals(E)===!1&&(e.scissor(E.x,E.y,E.z,E.w),he.copy(E))}function V(E){ze.equals(E)===!1&&(e.viewport(E.x,E.y,E.z,E.w),ze.copy(E))}function xe(E,$){let le=u.get($);le===void 0&&(le=new WeakMap,u.set($,le));let be=le.get(E);be===void 0&&(be=e.getUniformBlockIndex($,E.name),e.uniformBlockBinding($,be,be),le.set(E,be))}function P(E,$,le){let be=u.get($).get(E);o[be]!==le&&(e.bindBufferBase(e.UNIFORM_BUFFER,be,le),o[be]=le)}function W(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,de={},c={},o={},f=new WeakMap,_=[],v=null,m=!1,p=null,y=null,A=null,M=null,R=null,w=null,g=null,b=new gt(0,0,0),I=0,z=!1,L=null,B=null,F=null,G=null,H=null,he.set(0,0,e.canvas.width,e.canvas.height),ze.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),l.reset()}return{buffers:{color:n,depth:s,stencil:l},enable:Te,disable:Ke,bindFramebuffer:ye,getBoundFramebuffer:ve,drawBuffers:$e,useProgram:ge,setBlending:Le,setMaterial:Oe,setFlipSided:qe,setCullFace:Ve,setLineWidth:st,setPolygonOffset:re,setScissorTest:Se,activeTexture:D,bindTexture:Pe,unbindTexture:Ne,compressedTexImage2D:Re,compressedTexImage3D:Ce,texImage2D:K,texImage3D:Ae,pixelStorei:Ie,getParameter:me,updateUBOMapping:xe,uniformBlockBinding:P,texStorage2D:N,texStorage3D:S,texSubImage2D:yt,texSubImage3D:et,compressedTexSubImage2D:it,compressedTexSubImage3D:pt,scissor:Be,viewport:V,reset:W}}function Dv(e,t,i,r,a,n,s){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Fe,h=new WeakMap,d=new Set,c,f=new WeakMap,_=new Set,v=new FinalizationRegistry(N=>_.delete(N)),m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(N){}function p(N,S){return m?new OffscreenCanvas(N,S):bn("canvas")}function y(N,S,K){let Ae=1,me=pt(N);if((me.width>K||me.height>K)&&(Ae=K/Math.max(me.width,me.height)),Ae<1)if(typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&N instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&N instanceof ImageBitmap||typeof VideoFrame!="undefined"&&N instanceof VideoFrame){let Ie=Math.floor(Ae*me.width),Be=Math.floor(Ae*me.height);c===void 0&&(c=p(Ie,Be));let V=S?p(Ie,Be):c;return V.width=Ie,V.height=Be,V.getContext("2d").drawImage(N,0,0,Ie,Be),ct("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ie+"x"+Be+")."),V}else return"data"in N&&ct("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),N;return N}function A(N){return N.type===Pi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){e.generateMipmap(N)}function R(N){return N.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?e.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(N,S,K,Ae,me,Ie=!1){if(N!==null){if(e[N]!==void 0)return e[N];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Be;Ae&&(Be=t.get("EXT_texture_norm16"),Be||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=S;if(S===e.RED&&(K===e.FLOAT&&(V=e.R32F),K===e.HALF_FLOAT&&(V=e.R16F),K===e.UNSIGNED_BYTE&&(V=e.R8),K===e.UNSIGNED_SHORT&&Be&&(V=Be.R16_EXT),K===e.SHORT&&Be&&(V=Be.R16_SNORM_EXT)),S===e.RED_INTEGER&&(K===e.UNSIGNED_BYTE&&(V=e.R8UI),K===e.UNSIGNED_SHORT&&(V=e.R16UI),K===e.UNSIGNED_INT&&(V=e.R32UI),K===e.BYTE&&(V=e.R8I),K===e.SHORT&&(V=e.R16I),K===e.INT&&(V=e.R32I)),S===e.RG&&(K===e.FLOAT&&(V=e.RG32F),K===e.HALF_FLOAT&&(V=e.RG16F),K===e.UNSIGNED_BYTE&&(V=e.RG8),K===e.UNSIGNED_SHORT&&Be&&(V=Be.RG16_EXT),K===e.SHORT&&Be&&(V=Be.RG16_SNORM_EXT)),S===e.RG_INTEGER&&(K===e.UNSIGNED_BYTE&&(V=e.RG8UI),K===e.UNSIGNED_SHORT&&(V=e.RG16UI),K===e.UNSIGNED_INT&&(V=e.RG32UI),K===e.BYTE&&(V=e.RG8I),K===e.SHORT&&(V=e.RG16I),K===e.INT&&(V=e.RG32I)),S===e.RGB_INTEGER&&(K===e.UNSIGNED_BYTE&&(V=e.RGB8UI),K===e.UNSIGNED_SHORT&&(V=e.RGB16UI),K===e.UNSIGNED_INT&&(V=e.RGB32UI),K===e.BYTE&&(V=e.RGB8I),K===e.SHORT&&(V=e.RGB16I),K===e.INT&&(V=e.RGB32I)),S===e.RGBA_INTEGER&&(K===e.UNSIGNED_BYTE&&(V=e.RGBA8UI),K===e.UNSIGNED_SHORT&&(V=e.RGBA16UI),K===e.UNSIGNED_INT&&(V=e.RGBA32UI),K===e.BYTE&&(V=e.RGBA8I),K===e.SHORT&&(V=e.RGBA16I),K===e.INT&&(V=e.RGBA32I)),S===e.RGB&&(K===e.UNSIGNED_SHORT&&Be&&(V=Be.RGB16_EXT),K===e.SHORT&&Be&&(V=Be.RGB16_SNORM_EXT),K===e.UNSIGNED_INT_5_9_9_9_REV&&(V=e.RGB9_E5),K===e.UNSIGNED_INT_10F_11F_11F_REV&&(V=e.R11F_G11F_B10F)),S===e.RGBA){let xe=Ie?En:wt.getTransfer(me);K===e.FLOAT&&(V=e.RGBA32F),K===e.HALF_FLOAT&&(V=e.RGBA16F),K===e.UNSIGNED_BYTE&&(V=xe===It?e.SRGB8_ALPHA8:e.RGBA8),K===e.UNSIGNED_SHORT&&Be&&(V=Be.RGBA16_EXT),K===e.SHORT&&Be&&(V=Be.RGBA16_SNORM_EXT),K===e.UNSIGNED_SHORT_4_4_4_4&&(V=e.RGBA4),K===e.UNSIGNED_SHORT_5_5_5_1&&(V=e.RGB5_A1)}return(V===e.R16F||V===e.R32F||V===e.RG16F||V===e.RG32F||V===e.RGBA16F||V===e.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function g(N,S){let K;return N?S===null||S===Hi||S===Qr?K=e.DEPTH24_STENCIL8:S===Pi?K=e.DEPTH32F_STENCIL8:S===Oa&&(K=e.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hi||S===Qr?K=e.DEPTH_COMPONENT24:S===Pi?K=e.DEPTH_COMPONENT32F:S===Oa&&(K=e.DEPTH_COMPONENT16),K}function b(N,S){return A(N)===!0||N.isFramebufferTexture&&N.minFilter!==jt&&N.minFilter!==Si?Math.log2(Math.max(S.width,S.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?S.mipmaps.length:1}function I(N){let S=new WeakRef(N);r.get(N).__ref=S,_.add(S),v.register(N,S,S)}function z(N){let S=r.get(N).__ref;S!==void 0&&(_.delete(S),v.unregister(S))}function L(N){F(N.target)}function B(N){G(N.target)}function F(N){N.removeEventListener("dispose",L),z(N),X(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&d.delete(N)}function G(N){N.removeEventListener("dispose",B),z(N),te(N)}function H(){for(let N of _){let S=N.deref();S!==void 0&&(S.isRenderTarget===!0?G(S):F(S))}_.clear(),d.clear()}function X(N){let S=r.get(N);if(S.__webglInit===void 0)return;let K=N.source,Ae=f.get(K);if(Ae){let me=Ae[S.__cacheKey];me.usedTimes--,me.usedTimes===0&&U(N),Object.keys(Ae).length===0&&f.delete(K)}r.remove(N)}function U(N){let S=r.get(N);e.deleteTexture(S.__webglTexture);let K=N.source,Ae=f.get(K);delete Ae[S.__cacheKey],s.memory.textures--}function te(N){let S=r.get(N);S.__depthDisposeCallback&&S.__depthDisposeCallback();let K=N.depthTexture;if(K&&K.renderTarget===N&&F(K),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(S.__webglFramebuffer[me]))for(let Ie=0;Ie<S.__webglFramebuffer[me].length;Ie++)e.deleteFramebuffer(S.__webglFramebuffer[me][Ie]);else e.deleteFramebuffer(S.__webglFramebuffer[me]);S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer[me])}else{if(Array.isArray(S.__webglFramebuffer))for(let me=0;me<S.__webglFramebuffer.length;me++)e.deleteFramebuffer(S.__webglFramebuffer[me]);else e.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&e.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&e.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let me=0;me<S.__webglColorRenderbuffer.length;me++)S.__webglColorRenderbuffer[me]&&e.deleteRenderbuffer(S.__webglColorRenderbuffer[me]);S.__webglDepthRenderbuffer&&e.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Ae=N.textures;for(let me=0,Ie=Ae.length;me<Ie;me++){let Be=r.get(Ae[me]);Be.__webglTexture&&(e.deleteTexture(Be.__webglTexture),s.memory.textures--),r.remove(Ae[me])}r.remove(N)}let J=0;function Q(){J=0}function de(){return J}function ce(N){J=N}function Z(){let N=J;return N>=a.maxTextures&&ct("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+a.maxTextures),J+=1,N}function he(N){let S=[];return S.push(N.wrapS),S.push(N.wrapT),S.push(N.wrapR||0),S.push(N.magFilter),S.push(N.minFilter),S.push(N.anisotropy),S.push(N.internalFormat),S.push(N.format),S.push(N.type),S.push(N.generateMipmaps),S.push(N.mipmapsAutoUpdate),S.push(N.premultiplyAlpha),S.push(N.flipY),S.push(N.unpackAlignment),S.push(N.colorSpace),S.join()}function ze(N,S){let K=r.get(N);if(N.isVideoTexture&&et(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&K.__version!==N.version){let Ae=N.image;if(Ae===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(K,N,S);return}}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,K.__webglTexture,e.TEXTURE0+S)}function oe(N,S){let K=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Le(K,N,S);return}else N.isExternalTexture&&(K.__webglTexture=N.sourceTexture?N.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,K.__webglTexture,e.TEXTURE0+S)}function Ye(N,S){let K=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&K.__version!==N.version){Le(K,N,S);return}i.bindTexture(e.TEXTURE_3D,K.__webglTexture,e.TEXTURE0+S)}function Te(N,S){let K=r.get(N);if(N.version>0&&K.__version!==N.version){Oe(K,N,S);return}i.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture,e.TEXTURE0+S)}let Ke={[Pr]:e.REPEAT,[nr]:e.CLAMP_TO_EDGE,[Cs]:e.MIRRORED_REPEAT},ye={[jt]:e.NEAREST,[Ls]:e.NEAREST_MIPMAP_NEAREST,[Ll]:e.NEAREST_MIPMAP_LINEAR,[Si]:e.LINEAR,[kc]:e.LINEAR_MIPMAP_NEAREST,[$r]:e.LINEAR_MIPMAP_LINEAR},ve={[qc]:e.NEVER,[Hl]:e.ALWAYS,[jc]:e.LESS,[Vl]:e.LEQUAL,[Yc]:e.EQUAL,[kl]:e.GEQUAL,[Zc]:e.GREATER,[Kc]:e.NOTEQUAL};function $e(N,S){let K=S.magFilter,Ae=S.minFilter;if(S.type===Pi&&S.format!==sr&&S.format!==or&&t.has("OES_texture_float_linear")===!1&&((K!==jt||Ae!==jt&&Ae!==Ls)&&lr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=jt,Ae=Ae!==jt&&Ae!==Si&&S.mipmaps.length>0?Ls:jt),e.texParameteri(N,e.TEXTURE_WRAP_S,Ke[S.wrapS]),e.texParameteri(N,e.TEXTURE_WRAP_T,Ke[S.wrapT]),(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)&&e.texParameteri(N,e.TEXTURE_WRAP_R,Ke[S.wrapR]),e.texParameteri(N,e.TEXTURE_MAG_FILTER,ye[K]),e.texParameteri(N,e.TEXTURE_MIN_FILTER,ye[Ae]),S.compareFunction&&(e.texParameteri(N,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(N,e.TEXTURE_COMPARE_FUNC,ve[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===jt||S.minFilter!==Ll&&S.minFilter!==$r||S.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||r.get(S).__currentAnisotropy){let me=t.get("EXT_texture_filter_anisotropic");e.texParameterf(N,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,a.getMaxAnisotropy())),r.get(S).__currentAnisotropy=S.anisotropy}}}function ge(N,S){let K=!1;N.__webglInit===void 0&&(N.__webglInit=!0,S.addEventListener("dispose",L),I(S));let Ae=S.source,me=f.get(Ae);me===void 0&&(me={},f.set(Ae,me));let Ie=he(S);if(Ie!==N.__cacheKey){me[Ie]===void 0&&(me[Ie]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,K=!0),me[Ie].usedTimes++;let Be=me[N.__cacheKey];Be!==void 0&&(me[N.__cacheKey].usedTimes--,Be.usedTimes===0&&U(S)),N.__cacheKey=Ie,N.__webglTexture=me[Ie].texture}return K}function we(N,S,K){return Math.floor(Math.floor(N/K)/S)}function Ee(N,S,K,Ae){let me=N.updateRanges;if(me.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,S.width,S.height,K,Ae,S.data);else{me.sort((P,W)=>P.start-W.start);let Ie=0;for(let P=1;P<me.length;P++){let W=me[Ie],E=me[P],$=W.start+W.count,le=we(E.start,S.width,4),be=we(W.start,S.width,4);E.start<=$+1&&le===be&&we(E.start+E.count-1,S.width,4)===le?W.count=Math.max(W.count,E.start+E.count-W.start):(++Ie,me[Ie]=E)}me.length=Ie+1;let Be=i.getParameter(e.UNPACK_ROW_LENGTH),V=i.getParameter(e.UNPACK_SKIP_PIXELS),xe=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,S.width);for(let P=0,W=me.length;P<W;P++){let E=me[P],$=Math.floor(E.start/4),le=Math.ceil(E.count/4),be=$%S.width,ke=Math.floor($/S.width),De=le;i.pixelStorei(e.UNPACK_SKIP_PIXELS,be),i.pixelStorei(e.UNPACK_SKIP_ROWS,ke),i.texSubImage2D(e.TEXTURE_2D,0,be,ke,De,1,K,Ae,S.data)}N.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Be),i.pixelStorei(e.UNPACK_SKIP_PIXELS,V),i.pixelStorei(e.UNPACK_SKIP_ROWS,xe)}}function Le(N,S,K){let Ae=e.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Ae=e.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Ae=e.TEXTURE_3D);let me=ge(N,S),Ie=S.source;i.bindTexture(Ae,N.__webglTexture,e.TEXTURE0+K);let Be=r.get(Ie);if(Ie.version!==Be.__version||me===!0){if(i.activeTexture(e.TEXTURE0+K),!(typeof ImageBitmap!="undefined"&&S.image instanceof ImageBitmap)){let ne=wt.getPrimaries(wt.workingColorSpace),Je=S.colorSpace===xr?null:wt.getPrimaries(S.colorSpace),mt=S.colorSpace===xr||ne===Je?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}i.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment);let V=y(S.image,!1,a.maxTextureSize);V=it(S,V);let xe=n.convert(S.format,S.colorSpace),P=n.convert(S.type),W=w(S.internalFormat,xe,P,S.normalized,S.colorSpace,S.isVideoTexture);$e(Ae,S);let E,$=S.mipmaps,le=S.isVideoTexture!==!0,be=Be.__version===void 0||me===!0,ke=Ie.dataReady,De=b(S,V);if(S.isDepthTexture)W=g(S.format===or,S.type),be&&(le?i.texStorage2D(e.TEXTURE_2D,1,W,V.width,V.height):i.texImage2D(e.TEXTURE_2D,0,W,V.width,V.height,0,xe,P,null));else if(S.isDataTexture)if($.length>0){le&&be&&i.texStorage2D(e.TEXTURE_2D,De,W,$[0].width,$[0].height);for(let ne=0,Je=$.length;ne<Je;ne++)E=$[ne],le?ke&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,E.width,E.height,xe,P,E.data):i.texImage2D(e.TEXTURE_2D,ne,W,E.width,E.height,0,xe,P,E.data);S.generateMipmaps=!1}else le?(be&&i.texStorage2D(e.TEXTURE_2D,De,W,V.width,V.height),ke&&Ee(S,V,xe,P)):i.texImage2D(e.TEXTURE_2D,0,W,V.width,V.height,0,xe,P,V.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){le&&be&&i.texStorage3D(e.TEXTURE_2D_ARRAY,De,W,$[0].width,$[0].height,V.depth);for(let ne=0,Je=$.length;ne<Je;ne++)if(E=$[ne],S.format!==Xi)if(xe!==null)if(le){if(ke)if(S.layerUpdates.size>0){let mt=lh(E.width,E.height,S.format,S.type);for(let rt of S.layerUpdates){let He=E.data.subarray(rt*mt/E.data.BYTES_PER_ELEMENT,(rt+1)*mt/E.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,rt,E.width,E.height,1,xe,He)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,E.width,E.height,V.depth,xe,E.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ne,W,E.width,E.height,V.depth,0,E.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ke&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,ne,0,0,0,E.width,E.height,V.depth,xe,P,E.data):i.texImage3D(e.TEXTURE_2D_ARRAY,ne,W,E.width,E.height,V.depth,0,xe,P,E.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{le&&be&&i.texStorage2D(e.TEXTURE_2D,De,W,$[0].width,$[0].height);for(let ne=0,Je=$.length;ne<Je;ne++)E=$[ne],S.format!==Xi?xe!==null?le?ke&&i.compressedTexSubImage2D(e.TEXTURE_2D,ne,0,0,E.width,E.height,xe,E.data):i.compressedTexImage2D(e.TEXTURE_2D,ne,W,E.width,E.height,0,E.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ke&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,E.width,E.height,xe,P,E.data):i.texImage2D(e.TEXTURE_2D,ne,W,E.width,E.height,0,xe,P,E.data)}else if(S.isDataArrayTexture)if(le){if(be&&i.texStorage3D(e.TEXTURE_2D_ARRAY,De,W,V.width,V.height,V.depth),ke)if(S.layerUpdates.size>0){let ne=lh(V.width,V.height,S.format,S.type);for(let Je of S.layerUpdates){let mt=V.data.subarray(Je*ne/V.data.BYTES_PER_ELEMENT,(Je+1)*ne/V.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Je,V.width,V.height,1,xe,P,mt)}S.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,xe,P,V.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,W,V.width,V.height,V.depth,0,xe,P,V.data);else if(S.isData3DTexture)le?(be&&i.texStorage3D(e.TEXTURE_3D,De,W,V.width,V.height,V.depth),ke&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,xe,P,V.data)):i.texImage3D(e.TEXTURE_3D,0,W,V.width,V.height,V.depth,0,xe,P,V.data);else if(S.isFramebufferTexture){if(be)if(le)i.texStorage2D(e.TEXTURE_2D,De,W,V.width,V.height);else{let ne=V.width,Je=V.height;for(let mt=0;mt<De;mt++)i.texImage2D(e.TEXTURE_2D,mt,W,ne,Je,0,xe,P,null),ne>>=1,Je>>=1}}else if(S.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let ne=e.canvas;if(ne.getAttribute("content")!=="drawable"&&ne.setAttribute("content","drawable"),V.hasAttribute("drawable")||V.setAttribute("drawable",""),V.parentNode!==ne){ne.appendChild(V),d.add(S),ne.onpaint=He=>{let ft=He.changedElements;for(let Y of d)ft.includes(Y.image)&&(Y.needsUpdate=!0)},ne.requestPaint();return}let Je;try{Je=ne.getElementImageDefaultSize(V)}catch(He){if(He.name!=="InvalidStateError")throw He;ne.requestPaint();return}let mt=Math.ceil(Je.width),rt=Math.ceil(Je.height);if(mt===0||rt===0)return;(be||N.__width!==mt||N.__height!==rt)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,mt,rt,0,e.RGBA,e.UNSIGNED_BYTE,null),N.__width=mt,N.__height=rt),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,V,{width:mt,height:rt}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if($.length>0){if(le&&be){let ne=pt($[0]);i.texStorage2D(e.TEXTURE_2D,De,W,ne.width,ne.height)}for(let ne=0,Je=$.length;ne<Je;ne++)E=$[ne],le?ke&&i.texSubImage2D(e.TEXTURE_2D,ne,0,0,xe,P,E):i.texImage2D(e.TEXTURE_2D,ne,W,xe,P,E);S.generateMipmaps=!1}else if(le){if(be){let ne=pt(V);i.texStorage2D(e.TEXTURE_2D,De,W,ne.width,ne.height)}ke&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,xe,P,V)}else i.texImage2D(e.TEXTURE_2D,0,W,xe,P,V);A(S)&&S.mipmapsAutoUpdate===!0&&M(Ae),Be.__version=Ie.version,S.onUpdate&&S.onUpdate(S)}N.__version=S.version}function Oe(N,S,K){if(S.image.length!==6)return;let Ae=ge(N,S),me=S.source;i.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+K);let Ie=r.get(me);if(me.version!==Ie.__version||Ae===!0){i.activeTexture(e.TEXTURE0+K);let Be=wt.getPrimaries(wt.workingColorSpace),V=S.colorSpace===xr?null:wt.getPrimaries(S.colorSpace),xe=S.colorSpace===xr||Be===V?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let P=S.isCompressedTexture||S.image[0].isCompressedTexture,W=S.image[0]&&S.image[0].isDataTexture,E=[];for(let He=0;He<6;He++)!P&&!W?E[He]=y(S.image[He],!0,a.maxCubemapSize):E[He]=W?S.image[He].image:S.image[He],E[He]=it(S,E[He]);let $=E[0],le=n.convert(S.format,S.colorSpace),be=n.convert(S.type),ke=w(S.internalFormat,le,be,S.normalized,S.colorSpace),De=S.isVideoTexture!==!0,ne=Ie.__version===void 0||Ae===!0,Je=me.dataReady,mt=b(S,$);$e(e.TEXTURE_CUBE_MAP,S);let rt;if(S.isDepthTexture){if(ke=g(S.format===or,S.type),ne)if(De)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,ke,$.width,$.height);else for(let He=0;He<6;He++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,ke,$.width,$.height,0,le,be,null)}else if(P){De&&ne&&i.texStorage2D(e.TEXTURE_CUBE_MAP,mt,ke,$.width,$.height);for(let He=0;He<6;He++){rt=E[He].mipmaps;for(let ft=0;ft<rt.length;ft++){let Y=rt[ft];S.format!==Xi?le!==null?De?Je&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft,0,0,Y.width,Y.height,le,Y.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft,ke,Y.width,Y.height,0,Y.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?Je&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft,0,0,Y.width,Y.height,le,be,Y.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft,ke,Y.width,Y.height,0,le,be,Y.data)}}}else{if(rt=S.mipmaps,De&&ne){rt.length>0&&mt++;let He=pt(E[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,mt,ke,He.width,He.height)}for(let He=0;He<6;He++)if(W){De?Je&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,E[He].width,E[He].height,le,be,E[He].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,ke,E[He].width,E[He].height,0,le,be,E[He].data);for(let ft=0;ft<rt.length;ft++){let Y=rt[ft].image[He].image;De?Je&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft+1,0,0,Y.width,Y.height,le,be,Y.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft+1,ke,Y.width,Y.height,0,le,be,Y.data)}}else{De?Je&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,0,0,le,be,E[He]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,0,ke,le,be,E[He]);for(let ft=0;ft<rt.length;ft++){let Y=rt[ft];De?Je&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft+1,0,0,le,be,Y.image[He]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+He,ft+1,ke,le,be,Y.image[He])}}}A(S)&&S.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),Ie.__version=me.version,S.onUpdate&&S.onUpdate(S)}N.__version=S.version}function qe(N,S,K,Ae,me,Ie){let Be=n.convert(K.format,K.colorSpace),V=n.convert(K.type),xe=w(K.internalFormat,Be,V,K.normalized,K.colorSpace),P=r.get(S),W=r.get(K);if(W.__renderTarget=S,!P.__hasExternalTextures){let E=Math.max(1,S.width>>Ie),$=Math.max(1,S.height>>Ie);me===e.TEXTURE_3D||me===e.TEXTURE_2D_ARRAY?i.texImage3D(me,Ie,xe,E,$,S.depth,0,Be,V,null):i.texImage2D(me,Ie,xe,E,$,0,Be,V,null)}i.bindFramebuffer(e.FRAMEBUFFER,N),yt(S)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Ae,me,W.__webglTexture,0,Ce(S)):(me===e.TEXTURE_2D||me>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Ae,me,W.__webglTexture,Ie),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Ve(N,S,K){if(e.bindRenderbuffer(e.RENDERBUFFER,N),S.depthBuffer){let Ae=S.depthTexture,me=Ae&&Ae.isDepthTexture?Ae.type:null,Ie=g(S.stencilBuffer,me),Be=S.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;yt(S)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(S),Ie,S.width,S.height):K?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(S),Ie,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,Ie,S.width,S.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Be,e.RENDERBUFFER,N)}else{let Ae=S.textures;for(let me=0;me<Ae.length;me++){let Ie=Ae[me],Be=n.convert(Ie.format,Ie.colorSpace),V=n.convert(Ie.type),xe=w(Ie.internalFormat,Be,V,Ie.normalized,Ie.colorSpace);yt(S)?l.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ce(S),xe,S.width,S.height):K?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce(S),xe,S.width,S.height):e.renderbufferStorage(e.RENDERBUFFER,xe,S.width,S.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function st(N,S,K){let Ae=S.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,N),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=r.get(S.depthTexture);me.__renderTarget=S;let Ie=Ae?S.depthTexture.image[0]:S.depthTexture.image;(!me.__webglTexture||Ie.width!==S.width||Ie.height!==S.height)&&(Ie.width=S.width,Ie.height=S.height,S.depthTexture.needsUpdate=!0),Ae?Te(S.depthTexture,0):ze(S.depthTexture,0);let Be=me.__webglTexture,V=Ce(S),xe=Ae?e.TEXTURE_CUBE_MAP_POSITIVE_X+K:e.TEXTURE_2D,P=S.depthTexture.format===or?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(S.depthTexture.format===sr)yt(S)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,P,xe,Be,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,P,xe,Be,0);else if(S.depthTexture.format===or)yt(S)?l.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,P,xe,Be,0,V):e.framebufferTexture2D(e.FRAMEBUFFER,P,xe,Be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(N){let S=r.get(N),K=N.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==N.depthTexture){let Ae=N.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Ae){let me=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Ae.removeEventListener("dispose",me)};Ae.addEventListener("dispose",me),S.__depthDisposeCallback=me}S.__boundDepthTexture=Ae}if(N.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let Ae=0;Ae<6;Ae++)st(S.__webglFramebuffer[Ae],N,Ae);else N.texture.mipmaps.length>0?st(S.__webglFramebuffer[0],N,0):st(S.__webglFramebuffer,N,0);else if(K){S.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[Ae]),S.__webglDepthbuffer[Ae]===void 0)S.__webglDepthbuffer[Ae]=e.createRenderbuffer(),Ve(S.__webglDepthbuffer[Ae],N,!1);else{let me=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ie=S.__webglDepthbuffer[Ae];e.bindRenderbuffer(e.RENDERBUFFER,Ie),e.framebufferRenderbuffer(e.FRAMEBUFFER,me,e.RENDERBUFFER,Ie)}}else if(N.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=e.createRenderbuffer(),Ve(S.__webglDepthbuffer,N,!1);else{let Ae=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=S.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ae,e.RENDERBUFFER,me)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(N,S,K){let Ae=r.get(N);S!==void 0&&qe(Ae.__webglFramebuffer,N,N.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),K!==void 0&&re(N)}function D(N){let S=N.texture,K=r.get(N),Ae=r.get(S);N.addEventListener("dispose",B),I(N);let me=N.textures,Ie=N.isWebGLCubeRenderTarget===!0,Be=me.length>1;if(Be||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=e.createTexture()),Ae.__version=S.version,s.memory.textures++),Ie){K.__webglFramebuffer=[];for(let V=0;V<6;V++)if(S.mipmaps.length>0){K.__webglFramebuffer[V]=[];for(let xe=0;xe<S.mipmaps.length;xe++)K.__webglFramebuffer[V][xe]=e.createFramebuffer()}else K.__webglFramebuffer[V]=e.createFramebuffer()}else{if(S.mipmaps.length>0){K.__webglFramebuffer=[];for(let V=0;V<S.mipmaps.length;V++)K.__webglFramebuffer[V]=e.createFramebuffer()}else K.__webglFramebuffer=e.createFramebuffer();if(Be)for(let V=0,xe=me.length;V<xe;V++){let P=r.get(me[V]);P.__webglTexture===void 0&&(P.__webglTexture=e.createTexture(),s.memory.textures++)}if(N.samples>0&&yt(N)===!1){K.__webglMultisampledFramebuffer=e.createFramebuffer(),K.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let V=0;V<me.length;V++){let xe=me[V];K.__webglColorRenderbuffer[V]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,K.__webglColorRenderbuffer[V]);let P=n.convert(xe.format,xe.colorSpace),W=n.convert(xe.type),E=w(xe.internalFormat,P,W,xe.normalized,xe.colorSpace,N.isXRRenderTarget===!0),$=Ce(N);e.renderbufferStorageMultisample(e.RENDERBUFFER,$,E,N.width,N.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+V,e.RENDERBUFFER,K.__webglColorRenderbuffer[V])}e.bindRenderbuffer(e.RENDERBUFFER,null),N.depthBuffer&&(K.__webglDepthRenderbuffer=e.createRenderbuffer(),Ve(K.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Ie){i.bindTexture(e.TEXTURE_CUBE_MAP,Ae.__webglTexture),$e(e.TEXTURE_CUBE_MAP,S);for(let V=0;V<6;V++)if(S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)qe(K.__webglFramebuffer[V][xe],N,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,xe);else qe(K.__webglFramebuffer[V],N,S,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);A(S)?M(e.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}else if(Be){for(let V=0,xe=me.length;V<xe;V++){let P=me[V],W=r.get(P),E=e.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(E=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(E,W.__webglTexture),$e(E,P),qe(K.__webglFramebuffer,N,P,e.COLOR_ATTACHMENT0+V,E,0),A(P)&&M(E)}i.unbindTexture()}else{let V=e.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(V=N.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(V,Ae.__webglTexture),$e(V,S),S.mipmaps.length>0)for(let xe=0;xe<S.mipmaps.length;xe++)qe(K.__webglFramebuffer[xe],N,S,e.COLOR_ATTACHMENT0,V,xe);else qe(K.__webglFramebuffer,N,S,e.COLOR_ATTACHMENT0,V,0);A(S)?M(V):S.mipmaps.length>0&&e.texParameteri(V,e.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),i.unbindTexture()}N.depthBuffer&&re(N)}function Pe(N){let S=N.textures;for(let K=0,Ae=S.length;K<Ae;K++){let me=S[K];if(A(me)&&me.mipmapsAutoUpdate===!0){let Ie=R(N),Be=r.get(me).__webglTexture;i.bindTexture(Ie,Be),M(Ie),i.unbindTexture()}}}let Ne=[];function Re(N){if(N.samples>0){if(yt(N)===!1){let S=N.textures,K=N.width,Ae=N.height,me=e.COLOR_BUFFER_BIT,Ie=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Be=r.get(N),V=S.length>1;if(V)for(let xe=0;xe<S.length;xe++)i.bindFramebuffer(e.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Be.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Be.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let xe=0;xe<S.length;xe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(me|=e.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(me|=e.STENCIL_BUFFER_BIT)),V){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Be.__webglColorRenderbuffer[xe]);let P=r.get(S[xe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,P,0)}e.blitFramebuffer(0,0,K,Ae,0,0,K,Ae,me,e.NEAREST),o===!0&&(Ne.length=0,Ne.push(e.COLOR_ATTACHMENT0+xe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Ne.push(Ie),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ne))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),V)for(let xe=0;xe<S.length;xe++){i.bindFramebuffer(e.FRAMEBUFFER,Be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.RENDERBUFFER,Be.__webglColorRenderbuffer[xe]);let P=r.get(S[xe]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+xe,e.TEXTURE_2D,P,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Be.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&o){let S=N.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[S])}}}function Ce(N){return Math.min(a.maxSamples,N.samples)}function yt(N){let S=r.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function et(N){let S=s.render.frame;h.get(N)!==S&&(h.set(N,S),N.update())}function it(N,S){let K=N.colorSpace,Ae=N.format,me=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||K!==Sn&&K!==xr&&(wt.getTransfer(K)===It?(Ae!==Xi||me!==bi)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",K)),S}function pt(N){return typeof HTMLImageElement!="undefined"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame!="undefined"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=Z,this.resetTextureUnits=Q,this.getTextureUnits=de,this.setTextureUnits=ce,this.setTexture2D=ze,this.setTexture2DArray=oe,this.setTexture3D=Ye,this.setTextureCube=Te,this.rebindTextures=Se,this.setupRenderTarget=D,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=yt,this.dispose=H}function Uv(e,t){function i(r,a=xr){let n,s=wt.getTransfer(a);if(r===bi)return e.UNSIGNED_BYTE;if(r===Ps)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Is)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Il)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Dl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Nl)return e.BYTE;if(r===Pl)return e.SHORT;if(r===Oa)return e.UNSIGNED_SHORT;if(r===Ns)return e.INT;if(r===Hi)return e.UNSIGNED_INT;if(r===Pi)return e.FLOAT;if(r===Wi)return e.HALF_FLOAT;if(r===Ul)return e.ALPHA;if(r===Ol)return e.RGB;if(r===Xi)return e.RGBA;if(r===sr)return e.DEPTH_COMPONENT;if(r===or)return e.DEPTH_STENCIL;if(r===Ds)return e.RED;if(r===Us)return e.RED_INTEGER;if(r===Ir)return e.RG;if(r===Os)return e.RG_INTEGER;if(r===Fs)return e.RGBA_INTEGER;if(r===fn||r===mn||r===gn||r===vn)if(s===It)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===fn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===mn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===gn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===fn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===mn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===gn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===zs||r===Bs||r===Gs||r===Vs)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===zs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Bs)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gs)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Vs)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ks||r===Hs||r===Ws||r===Xs||r===qs||r===_n||r===js)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===ks||r===Hs)return s===It?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Ws)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Xs)return n.COMPRESSED_R11_EAC;if(r===qs)return n.COMPRESSED_SIGNED_R11_EAC;if(r===_n)return n.COMPRESSED_RG11_EAC;if(r===js)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Ys||r===Zs||r===Ks||r===Js||r===$s||r===Qs||r===eo||r===to||r===io||r===ro||r===ao||r===no||r===so||r===oo)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Ys)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Zs)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ks)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Js)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===$s)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Qs)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===eo)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===to)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===io)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ro)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ao)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===no)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===so)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===oo)return s===It?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===lo||r===uo||r===ho)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===lo)return s===It?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===uo)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ho)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===co||r===po||r===xn||r===fo)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===co)return n.COMPRESSED_RED_RGTC1_EXT;if(r===po)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===xn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===fo)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Qr?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var Ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fv=`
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

}`,zv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Cu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mr({vertexShader:Ov,fragmentShader:Fv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Ji(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bv=class extends Dr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",l=1,o=null,u=null,h=null,d=null,c=null,f=null,_=typeof XRWebGLBinding!="undefined",v=new zv,m={},p=t.getContextAttributes(),y=null,A=null,M=[],R=[],w=new Fe,g=null,b=null,I=new Vi;I.viewport=new Wt;let z=new Vi;z.viewport=new Wt;let L=[I,z],B=new Fp,F=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=M[Z];return he===void 0&&(he=new No,M[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=M[Z];return he===void 0&&(he=new No,M[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=M[Z];return he===void 0&&(he=new No,M[Z]=he),he.getHandSpace()};function H(Z){let he=R.indexOf(Z.inputSource);if(he===-1)return;let ze=M[he];ze!==void 0&&(ze.update(Z.inputSource,Z.frame,o||n),ze.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",U);for(let Z=0;Z<M.length;Z++){let he=R[Z];he!==null&&(R[Z]=null,M[Z].disconnect(he))}F=null,G=null,v.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(y),c=null,d=null,h=null,r=null,A=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(g),e.setSize(w.width,w.height,!1),b!==null){let Z=b.camera;Z.fov=b.fov,Z.zoom=b.zoom,Z.updateProjectionMatrix(),b=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){a=Z,i.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){s=Z,i.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||n},this.setReferenceSpace=function(Z){o=Z},this.getBaseLayer=function(){return d!==null?d:c},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",X),r.addEventListener("inputsourceschange",U),p.xrCompatible!==!0&&await t.makeXRCompatible(),g=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,ze=null,oe=null;p.depth&&(oe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=p.stencil?or:sr,ze=p.stencil?Qr:Hi);let Ye={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:a};h=this.getBinding(),d=h.createProjectionLayer(Ye),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new ji(d.textureWidth,d.textureHeight,{format:Xi,type:bi,depthTexture:new ga(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let he={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:a};c=new XRWebGLLayer(r,t,he),r.updateRenderState({baseLayer:c}),e.setPixelRatio(1),e.setSize(c.framebufferWidth,c.framebufferHeight,!1),A=new ji(c.framebufferWidth,c.framebufferHeight,{format:Xi,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),o=null,n=await r.requestReferenceSpace(s),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(Z){for(let he=0;he<Z.removed.length;he++){let ze=Z.removed[he],oe=R.indexOf(ze);oe>=0&&(R[oe]=null,M[oe].disconnect(ze))}for(let he=0;he<Z.added.length;he++){let ze=Z.added[he],oe=R.indexOf(ze);if(oe===-1){for(let Te=0;Te<M.length;Te++)if(Te>=R.length){R.push(ze),oe=Te;break}else if(R[Te]===null){R[Te]=ze,oe=Te;break}if(oe===-1)break}let Ye=M[oe];Ye&&Ye.connect(ze)}}function te(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let he=Z.near,ze=Z.far;v.texture!==null&&(v.depthNear>0&&(he=v.depthNear),v.depthFar>0&&(ze=v.depthFar)),B.near=z.near=I.near=he,B.far=z.far=I.far=ze,(F!==B.near||G!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),F=B.near,G=B.far),B.layers.mask=Z.layers.mask|6,I.layers.mask=B.layers.mask&-5,z.layers.mask=B.layers.mask&-3;let oe=Z.parent,Ye=B.cameras;te(B,oe);for(let Te=0;Te<Ye.length;Te++)te(Ye[Te],oe);B.projectionMatrix.copy(I.projectionMatrix),B.projectionMatrixInverse.copy(I.projectionMatrixInverse),b===null&&Z.isPerspectiveCamera&&(b={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,B,oe)};function J(Z,he,ze){ze===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(ze.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=xo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&c===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),c!==null&&c.fixedFoveation!==void 0&&(c.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(B)},this.getCameraTexture=function(Z){return m[Z]};let Q=null;function de(Z,he){if(u=he.getViewerPose(o||n),f=he,u!==null){let ze=u.views;c!==null&&(e.setRenderTargetFramebuffer(A,c.framebuffer),e.setRenderTarget(A));let oe=!1;ze.length!==B.cameras.length&&(B.cameras.length=0,oe=!0);for(let Te=0;Te<ze.length;Te++){let Ke=ze[Te],ye=null;if(c!==null)ye=c.getViewport(Ke);else{let $e=h.getViewSubImage(d,Ke);ye=$e.viewport,Te===0&&(e.setRenderTargetTextures(A,$e.colorTexture,$e.depthStencilTexture),e.setRenderTarget(A))}let ve=L[Te];ve===void 0&&(ve=new Vi,ve.layers.enable(Te),ve.viewport=new Wt,L[Te]=ve),ve.matrix.fromArray(Ke.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Ke.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(ye.x,ye.y,ye.width,ye.height),Te===0&&(B.matrix.copy(ve.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),oe===!0&&B.cameras.push(ve)}let Ye=r.enabledFeatures;if(Ye&&Ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let Te=h.getDepthInformation(ze[0]);Te&&Te.isValid&&Te.texture&&v.init(Te,r.renderState)}if(Ye&&Ye.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let Te=0;Te<ze.length;Te++){let Ke=ze[Te].camera;if(Ke){let ye=m[Ke];ye||(ye=new Cu,m[Ke]=ye);let ve=h.getCameraImage(Ke);ye.sourceTexture=ve}}}}for(let ze=0;ze<M.length;ze++){let oe=R[ze],Ye=M[ze];oe!==null&&Ye!==void 0&&Ye.update(oe,he,o||n)}Q&&Q(Z,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),f=null}let ce=new uh;ce.setAnimationLoop(de),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},Gv=new Ut,Vh=new _t;Vh.set(-1,0,0,0,1,0,0,0,1);function Vv(e,t){function i(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function r(m,p){p.color.getRGB(m.fogColor.value,ju(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function a(m,p,y,A,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?n(m,p):p.isMeshLambertMaterial?(n(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(n(m,p),d(m,p)):p.isMeshPhongMaterial?(n(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(n(m,p),c(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(n(m,p),_(m,p)):p.isMeshDepthMaterial?n(m,p):p.isMeshDistanceMaterial?(n(m,p),v(m,p)):p.isMeshNormalMaterial?n(m,p):p.isLineBasicMaterial?(s(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?o(m,p,y,A):p.isSpriteMaterial?u(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function n(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,i(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ai&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,i(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ai&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,i(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,i(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,i(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),A=y.envMap,M=y.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Gv.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Vh),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,i(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,i(p.aoMap,m.aoMapTransform))}function s(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function o(m,p,y,A){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=A*.5,p.map&&(m.map.value=p.map,i(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,i(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,i(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function c(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,i(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,i(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,i(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,i(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,i(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,i(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,i(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,i(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ai&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,i(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,i(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,i(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,i(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,i(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,i(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,i(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function kv(e,t,i,r){let a={},n={};function s(y,A){let M=A.program;r.uniformBlockBinding(y,M,a[y.id])}function l(y,A){let M=a[y.id];M===void 0&&(_(y),M=o(y),a[y.id]=M,y.addEventListener("dispose",m));let R=A.program;r.updateUBOMapping(y,R);let w=t.render.frame;n[y.id]!==w&&(u(y),n[y.id]=w)}function o(y){let A=e.createBuffer(),M=y.__size,R=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,A),e.bufferData(e.UNIFORM_BUFFER,M,R),e.bindBuffer(e.UNIFORM_BUFFER,null),A}function u(y){let A=a[y.id],M=y.uniforms,R=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,A);for(let w=0,g=M.length;w<g;w++){let b=M[w];if(Array.isArray(b))for(let I=0,z=b.length;I<z;I++)h(b[I],w,I,R);else h(b,w,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(y,A,M,R){if(c(y,A,M,R)===!0){let w=y.__offset,g=y.value;if(Array.isArray(g)){let b=0;for(let I=0;I<g.length;I++){let z=g[I],L=v(z,!0);d(z,y.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,y.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,y.__data)}}function d(y,A,M){typeof y=="number"||typeof y=="boolean"?A[M]=y:y.isMatrix3?(A[M]=y.elements[0],A[M+1]=y.elements[1],A[M+2]=y.elements[2],A[M+3]=0,A[M+4]=y.elements[3],A[M+5]=y.elements[4],A[M+6]=y.elements[5],A[M+7]=0,A[M+8]=y.elements[6],A[M+9]=y.elements[7],A[M+10]=y.elements[8],A[M+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-M),M):y.toArray(A,M)}function c(y,A,M,R){let w=y.value,g=A+"_"+M;if(Array.isArray(w)){R[g]===void 0&&(R[g]=[]);let b=R[g],I=!1;for(let z=0;z<w.length;z++)f(w[z],b,z)===!0&&(I=!0);return I}return f(w,R,g)}function f(y,A,M){if(A[M]===void 0)return typeof y=="number"||typeof y=="boolean"?A[M]=y:ArrayBuffer.isView(y)?A[M]=y.slice():A[M]=y.clone(),!0;{let R=A[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return A[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function _(y){let A=y.uniforms,M=0,R=16;for(let g=0,b=A.length;g<b;g++){let I=Array.isArray(A[g])?A[g]:[A[g]];for(let z=0,L=I.length;z<L;z++){let B=I[z],F=Array.isArray(B.value)?B.value:[B.value],G=Array.isArray(A[g])||Array.isArray(B.value),H=M;for(let U=0,te=F.length;U<te;U++){let J=F[U],Q=v(J,G),de=M%R,ce=de%Q.boundary,Z=de+ce;M+=ce,Z!==0&&R-Z<Q.storage&&(M+=R-Z),U===0&&(H=M),M+=Q.storage}let X=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new X((M-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}let w=M%R;return w>0&&(M+=R-w),y.__size=M,y.__cache={},this}function v(y,A){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let A=y.target;A.removeEventListener("dispose",m),e.deleteBuffer(a[A.id]),delete a[A.id],delete n[A.id]}function p(){for(let y in a)e.deleteBuffer(a[y]);a={},n={}}return{bind:s,update:l,dispose:p}}var Hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),tr=null;function Wv(){return tr===null&&(tr=new Eu(Hv,16,16,Ir,Wi),tr.name="DFG_LUT",tr.minFilter=Si,tr.magFilter=Si,tr.wrapS=nr,tr.wrapT=nr,tr.generateMipmaps=!1,tr.needsUpdate=!0),tr}var Xv=class{constructor(e={}){let{canvas:t=td(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:o=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:c=bi}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=n;let _=c,v=new Set([Fs,Os,Us]),m=new Set([bi,Hi,Oa,Qr,Ps,Is]),p=new Uint32Array(4),y=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,R=null,w=[],g=[],b=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,z=!1,L=null,B=null,F=null,G=null;this._outputColorSpace=Ti;let H=0,X=0,U=null,te=-1,J=null,Q=new Wt,de=new Wt,ce=null,Z=new gt(0),he=0,ze=t.width,oe=t.height,Ye=1,Te=null,Ke=null,ye=new Wt(0,0,ze,oe),ve=new Wt(0,0,ze,oe),$e=!1,ge=new Xa,we=new Nd,Ee=!1,Le=!1,Oe=new Ut,qe=new j,Ve=new Wt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},re=!1;function Se(){return U===null?Ye:1}let D=i;function Pe(T,k){return t.getContext(T,k)}let Ne,Re,Ce,yt,et,it,pt,N,S,K,Ae,me,Ie,Be,V,xe,P,W,E,$,le,be,ke;try{let T={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:o,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",rt,!1),D===null){let k="webgl2";if(D=Pe(k,T),D===null)throw Pe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(T){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",rt,!1),ut("WebGLRenderer: "+T.message),T}function De(){Ne=new Y0(D),Ne.init(),le=new Uv(D,Ne),Re=new F0(D,Ne,e,le),Ce=new Iv(D,Ne),Re.reversedDepthBuffer&&d&&Ce.buffers.depth.setReversed(!0),B=D.createFramebuffer(),F=D.createFramebuffer(),G=D.createFramebuffer(),yt=new J0(D),et=new xv,it=new Dv(D,Ne,Ce,et,Re,le,yt),pt=new j0(I),N=new Yp(D),be=new U0(D,N),S=new Z0(D,N,yt,be),K=new Q0(D,S,N,be,yt),W=new $0(D,Re,it),V=new z0(et),Ae=new _v(I,pt,Ne,Re,be,V),me=new Vv(I,et),Ie=new yv,Be=new Av(Ne),P=new D0(I,pt,Ce,K,f,l),xe=new Pv(I,K,Re),ke=new kv(D,yt,Re,Ce),E=new O0(D,Ne,yt),$=new K0(D,Ne,yt),yt.programs=Ae.programs,I.capabilities=Re,I.extensions=Ne,I.properties=et,I.renderLists=Ie,I.shadowMap=xe,I.state=Ce,I.info=yt}_!==bi&&(b=new tg(_,t.width,t.height,s,r,a));let ne=new Bv(I,D);this.xr=ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ye},this.setPixelRatio=function(T){T===void 0||T===Ye||(Ye=T,this.setSize(ze,oe,!1))},this.getSize=function(T){return T.set(ze,oe)},this.setSize=function(T,k,ue=!0){if(ne.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=T,oe=k,t.width=Math.floor(T*Ye),t.height=Math.floor(k*Ye),ue===!0&&(t.style.width=T+"px",t.style.height=k+"px"),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(ze*Ye,oe*Ye).floor()},this.setDrawingBufferSize=function(T,k,ue){ze=T,oe=k,Ye=ue,t.width=Math.floor(T*ue),t.height=Math.floor(k*ue),b!==null&&b.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(_===bi){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}b.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Q)},this.getViewport=function(T){return T.copy(ye)},this.setViewport=function(T,k,ue,ie){T.isVector4?ye.set(T.x,T.y,T.z,T.w):ye.set(T,k,ue,ie),Ce.viewport(Q.copy(ye).multiplyScalar(Se()).round())},this.getScissor=function(T){return T.copy(ve)},this.setScissor=function(T,k,ue,ie){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,k,ue,ie),Ce.scissor(de.copy(ve).multiplyScalar(Se()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(T){Ce.setScissorTest($e=T)},this.setOpaqueSort=function(T){Te=T},this.setTransparentSort=function(T){Ke=T},this.getClearColor=function(T){return T.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,ue=!0){let ie=0;if(T){let ee=!1;if(U!==null){let Ge=U.texture.format;ee=v.has(Ge)}if(ee){let Ge=U.texture.type,Ze=m.has(Ge),Xe=P.getClearColor(),Qe=P.getClearAlpha(),dt=Xe.r,xt=Xe.g,Ct=Xe.b;Ze?(p[0]=dt,p[1]=xt,p[2]=Ct,p[3]=Qe,D.clearBufferuiv(D.COLOR,0,p)):(y[0]=dt,y[1]=xt,y[2]=Ct,y[3]=Qe,D.clearBufferiv(D.COLOR,0,y))}else ie|=D.COLOR_BUFFER_BIT}k&&(ie|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ie|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&D.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",rt,!1),b!==null&&b.dispose(),P.dispose(),Ie.dispose(),Be.dispose(),it.dispose(),et.dispose(),pt.dispose(),K.dispose(),S.dispose(),be.dispose(),ke.dispose(),Ae.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",x),ne.removeEventListener("sessionend",C),O.stop()};function Je(T){T.preventDefault(),ql("WebGLRenderer: Context Lost."),z=!0}function mt(){ql("WebGLRenderer: Context Restored."),z=!1;let T=yt.autoReset,k=xe.enabled,ue=xe.autoUpdate,ie=xe.needsUpdate,ee=xe.type;De(),yt.autoReset=T,xe.enabled=k,xe.autoUpdate=ue,xe.needsUpdate=ie,xe.type=ee}function rt(T){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function He(T){let k=T.target;k.removeEventListener("dispose",He),ft(k)}function ft(T){Y(T),et.remove(T)}function Y(T){let k=et.get(T).programs;k!==void 0&&(k.forEach(function(ue){Ae.releaseProgram(ue)}),(T.isShaderMaterial||T.isNodeMaterial)&&Ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,ue,ie,ee,Ge){k===null&&(k=st);let Ze=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Xe=zt(T,k,ue,ie,ee);Ce.setMaterial(ie,Ze);let Qe=ue.index,dt=1;if(ie.wireframe===!0){if(Qe=S.getWireframeAttribute(ue),Qe===void 0)return;dt=2}let xt=ue.drawRange,Ct=ue.attributes.position,tt=xt.start*dt,Nt=(xt.start+xt.count)*dt;Ge!==null&&(tt=Math.max(tt,Ge.start*dt),Nt=Math.min(Nt,(Ge.start+Ge.count)*dt)),Qe!==null?(tt=Math.max(tt,0),Nt=Math.min(Nt,Qe.count)):Ct!=null&&(tt=Math.max(tt,0),Nt=Math.min(Nt,Ct.count));let Kt=Nt-tt;if(Kt<0||Kt===1/0)return;be.setup(ee,ie,Xe,ue,Qe);let Bt,Vt=E;if(Qe!==null&&(Bt=N.get(Qe),Vt=$,Vt.setIndex(Bt)),ee.isMesh)ie.wireframe===!0?(Ce.setLineWidth(ie.wireframeLinewidth*Se()),Vt.setMode(D.LINES)):Vt.setMode(D.TRIANGLES);else if(ee.isLine){let Jt=ie.linewidth;Jt===void 0&&(Jt=1),Ce.setLineWidth(Jt*Se()),ee.isLineSegments?Vt.setMode(D.LINES):ee.isLineLoop?Vt.setMode(D.LINE_LOOP):Vt.setMode(D.LINE_STRIP)}else ee.isPoints?Vt.setMode(D.POINTS):ee.isSprite&&Vt.setMode(D.TRIANGLES);if(ee.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))Vt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Jt=ee._multiDrawStarts,at=ee._multiDrawCounts,yi=ee._multiDrawCount,jr=Qe?N.get(Qe).bytesPerElement:1,Yr=et.get(ie).currentProgram.getUniforms();for(let gi=0;gi<yi;gi++)Yr.setValue(D,"_gl_DrawID",gi),Vt.render(Jt[gi]/jr,at[gi])}else if(ee.isInstancedMesh)Vt.renderInstances(tt,Kt,ee.count);else if(ue.isInstancedBufferGeometry){let Jt=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,at=Math.min(ue.instanceCount,Jt);Vt.renderInstances(tt,Kt,at)}else Vt.render(tt,Kt)};function fe(T,k,ue,ie){L!==null&&T.isNodeMaterial&&L.setObject(ie,T),Ee===!0&&V.setState(T,ue,!1),T.transparent===!0&&T.side===_i&&T.forceSinglePass===!1?(T.side=ai,T.needsUpdate=!0,ht(T,k,ie),T.side=Lr,T.needsUpdate=!0,ht(T,k,ie),T.side=_i):ht(T,k,ie)}this.compile=function(T,k,ue=null){ue===null&&(ue=T),L!==null&&L.renderStart(T,k,ue),R=Be.get(ue),R.init(k),g.push(R),ue.traverseVisible(function(ee){ee.isLight&&ee.layers.test(k.layers)&&(R.pushLight(ee),ee.castShadow&&R.pushShadow(ee))}),T!==ue&&T.traverseVisible(function(ee){ee.isLight&&ee.layers.test(k.layers)&&(R.pushLight(ee),ee.castShadow&&R.pushShadow(ee))}),R.setupLights(),L!==null&&L.updateLights(R.state.lightsArray),Le=this.localClippingEnabled,Ee=V.init(this.clippingPlanes,Le),Ee===!0&&V.setGlobalState(this.clippingPlanes,k),L!==null&&xe.render(R.state.shadowsArray,ue,k);let ie=new Set;return T.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ge=ee.material;if(Ge)if(Array.isArray(Ge))for(let Ze=0;Ze<Ge.length;Ze++){let Xe=Ge[Ze];fe(Xe,ue,k,ee),ie.add(Xe)}else fe(Ge,ue,k,ee),ie.add(Ge)}),R=g.pop(),L!==null&&L.renderEnd(),ie},this.compileAsync=function(T,k,ue=null){let ie=this.compile(T,k,ue);return new Promise(ee=>{function Ge(){if(ie.forEach(function(Ze){let Xe=et.get(Ze).currentProgram;(Xe===void 0||Xe.isReady())&&ie.delete(Ze)}),ie.size===0){ee(T);return}setTimeout(Ge,10)}Ne.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let ae=null;function pe(T){ae&&ae(T)}function x(){O.stop()}function C(){O.start()}let O=new uh;O.setAnimationLoop(pe),typeof self!="undefined"&&O.setContext(self),this.setAnimationLoop=function(T){ae=T,ne.setAnimationLoop(T),T===null?O.stop():O.start()},ne.addEventListener("sessionstart",x),ne.addEventListener("sessionend",C),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;L!==null&&L.renderStart(T,k);let ue=ne.enabled===!0&&ne.isPresenting===!0,ie=b!==null&&(U===null||ue)&&b.begin(I,U);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(b===null||b.isCompositing()===!1)&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(k),k=ne.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,k,U),R=Be.get(T,g.length),R.init(k),R.state.textureUnits=it.getTextureUnits(),g.push(R),Oe.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?we.setFromArrayCamera(k):ge.setFromProjectionMatrix(Oe,Ui,k.reversedDepth),Le=this.localClippingEnabled,Ee=V.init(this.clippingPlanes,Le),M=Ie.get(T,w.length),M.init(),w.push(M),this.info.render.frame++,ne.enabled===!0&&ne.isPresenting===!0){let Ge=I.xr.getDepthSensingMesh();Ge!==null&&q(Ge,k,-1/0,I.sortObjects)}q(T,k,0,I.sortObjects),M.finish(),L!==null&&L.updateLights(R.state.lightsArray),I.sortObjects===!0&&M.sort(Te,Ke),re=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,re&&P.addToRenderList(M,T),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&V.beginShadows();let ee=R.state.shadowsArray;if(xe.render(ee,T,k),Ee===!0&&V.endShadows(),(ie&&b.hasRenderPass())===!1){let Ge=M.opaque,Ze=M.transmissive;if(R.setupLights(),k.isArrayCamera){let Xe=k.cameras;if(Ze.length>0)for(let Qe=0,dt=Xe.length;Qe<dt;Qe++){let xt=Xe[Qe];Me(Ge,Ze,T,xt)}re&&P.render(T);for(let Qe=0,dt=Xe.length;Qe<dt;Qe++){let xt=Xe[Qe];se(M,T,xt,xt.viewport)}}else Ze.length>0&&Me(Ge,Ze,T,k),re&&P.render(T),se(M,T,k)}U!==null&&X===0&&(it.updateMultisampleRenderTarget(U),it.updateRenderTargetMipmap(U)),ie&&b.end(I),T.isScene===!0&&T.onAfterRender(I,T,k),be.resetDefaultState(),te=-1,J=null,g.pop(),g.length>0?(R=g[g.length-1],it.setTextureUnits(R.state.textureUnits),Ee===!0&&V.setGlobalState(I.clippingPlanes,R.state.camera)):R=null,w.pop(),w.length>0?M=w[w.length-1]:M=null,L!==null&&L.renderEnd()};function q(T,k,ue,ie){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)ue=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)R.pushLight(T),T.castShadow&&R.pushShadow(T);else if(T.isSprite){let Ge=k.isArrayCamera?we:ge;if(!T.frustumCulled||T.intersectsFrustum(Ge)){ie&&Ve.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Oe);let Ze=K.update(T),Xe=T.material;Xe.visible&&M.push(T,Ze,Xe,ue,Ve.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Ge=k.isArrayCamera?we:ge;if(!T.frustumCulled||T.intersectsFrustum(Ge)){let Ze=K.update(T),Xe=T.material;if(ie&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ve.copy(T.boundingSphere.center)):(Ze.boundingSphere===null&&Ze.computeBoundingSphere(),Ve.copy(Ze.boundingSphere.center)),Ve.applyMatrix4(T.matrixWorld).applyMatrix4(Oe)),Array.isArray(Xe)){let Qe=Ze.groups;for(let dt=0,xt=Qe.length;dt<xt;dt++){let Ct=Qe[dt],tt=Xe[Ct.materialIndex];tt&&tt.visible&&M.push(T,Ze,tt,ue,Ve.z,Ct,k)}}else Xe.visible&&M.push(T,Ze,Xe,ue,Ve.z,null,k)}}}let ee=T.children;for(let Ge=0,Ze=ee.length;Ge<Ze;Ge++)q(ee[Ge],k,ue,ie)}function se(T,k,ue,ie){let{opaque:ee,transmissive:Ge,transparent:Ze}=T;R.setupLightsView(ue),Ee===!0&&V.setGlobalState(I.clippingPlanes,ue),ie&&Ce.viewport(Q.copy(ie)),ee.length>0&&Ue(ee,k,ue),Ge.length>0&&Ue(Ge,k,ue),Ze.length>0&&Ue(Ze,k,ue),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Me(T,k,ue,ie){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[ie.id]===void 0){let Ct=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[ie.id]=new ji(1,1,{generateMipmaps:!0,type:Ct?Wi:bi,minFilter:$r,samples:Math.max(4,Re.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let ee=R.state.transmissionRenderTarget[ie.id],Ge=ie.viewport||Q;ee.setSize(Ge.z*I.transmissionResolutionScale,Ge.w*I.transmissionResolutionScale);let Ze=I.getRenderTarget(),Xe=I.getActiveCubeFace(),Qe=I.getActiveMipmapLevel();I.setRenderTarget(ee),I.getClearColor(Z),he=I.getClearAlpha(),he<1&&I.setClearColor(16777215,.5),I.clear(),re&&P.render(ue);let dt=I.toneMapping;I.toneMapping=ar;let xt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),R.setupLightsView(ie),Ee===!0&&V.setGlobalState(I.clippingPlanes,ie),Ue(T,ue,ie),it.updateMultisampleRenderTarget(ee),it.updateRenderTargetMipmap(ee),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let tt=0,Nt=k.length;tt<Nt;tt++){let Kt=k[tt],{object:Bt,geometry:Vt,material:Jt,group:at}=Kt;if(Jt.side===_i&&Bt.layers.test(ie.layers)){let yi=Jt.side;Jt.side=ai,Jt.needsUpdate=!0,_e(Bt,ue,ie,Vt,Jt,at),Jt.side=yi,Jt.needsUpdate=!0,Ct=!0}}Ct===!0&&(it.updateMultisampleRenderTarget(ee),it.updateRenderTargetMipmap(ee))}I.setRenderTarget(Ze,Xe,Qe),I.setClearColor(Z,he),xt!==void 0&&(ie.viewport=xt),I.toneMapping=dt}function Ue(T,k,ue){let ie=k.isScene===!0?k.overrideMaterial:null;for(let ee=0,Ge=T.length;ee<Ge;ee++){let Ze=T[ee],{object:Xe,geometry:Qe,group:dt}=Ze,xt=Ze.material;xt.allowOverride===!0&&ie!==null&&(xt=ie),Xe.layers.test(ue.layers)&&_e(Xe,k,ue,Qe,xt,dt)}}function _e(T,k,ue,ie,ee,Ge){L!==null&&ee.isNodeMaterial&&L.setObject(T,ee),T.onBeforeRender(I,k,ue,ie,ee,Ge),T.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ee.onBeforeRender(I,k,ue,ie,T,Ge),ee.transparent===!0&&ee.side===_i&&ee.forceSinglePass===!1?(ee.side=ai,ee.needsUpdate=!0,I.renderBufferDirect(ue,k,ie,ee,T,Ge),ee.side=Lr,ee.needsUpdate=!0,I.renderBufferDirect(ue,k,ie,ee,T,Ge),ee.side=_i):I.renderBufferDirect(ue,k,ie,ee,T,Ge),T.onAfterRender(I,k,ue,ie,ee,Ge)}function We(T){let k=0;for(let ue of T)ue.texture!==null&&k++;return k}function ht(T,k,ue){k.isScene!==!0&&(k=st);let ie=et.get(T),ee=R.state.lights,Ge=R.state.shadowsArray,Ze=ee.state.version,Xe=Ae.getParameters(T,ee.state,Ge,k,ue,R.state.lightProbeGridArray),Qe=Ae.getProgramCacheKey(Xe),dt=ie.programs;ie.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,ie.fog=k.fog;let xt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ie.envMap=pt.get(T.envMap||ie.environment,xt),ie.envMapRotation=ie.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,dt===void 0&&(T.addEventListener("dispose",He),dt=new Map,ie.programs=dt,ie.programVariants=new Map);let Ct=dt.get(Qe);if(Ct!==void 0){if(ie.currentProgram===Ct&&ie.lightsStateVersion===Ze)return Rt(T,Xe),Ct}else Xe.uniforms=Ae.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,ue,Xe),T.onBeforeCompile(Xe,I),Ct=Ae.acquireProgram(Xe,Qe),dt.set(Qe,Ct),ie.uniforms=Xe.uniforms;let tt=ie.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(tt.clippingPlanes=V.uniform),Rt(T,Xe),ie.needsLights=gl(T),ie.lightsStateVersion=Ze,ie.needsLights&&(tt.ambientLightColor.value=ee.state.ambient,tt.sunLights.value=ee.state.sun,tt.sunLightShadows.value=ee.state.sunShadow,tt.directionalLights.value=ee.state.directional,tt.directionalLightShadows.value=ee.state.directionalShadow,tt.spotLights.value=ee.state.spot,tt.spotLightShadows.value=ee.state.spotShadow,tt.rectAreaLights.value=ee.state.rectArea,tt.ltc_1.value=ee.state.rectAreaLTC1,tt.ltc_2.value=ee.state.rectAreaLTC2,tt.pointLights.value=ee.state.point,tt.pointLightShadows.value=ee.state.pointShadow,tt.hemisphereLights.value=ee.state.hemi,tt.sunShadowMatrix.value=ee.state.sunShadowMatrix,tt.sunShadowCascade.value=ee.state.sunShadowCascade,tt.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,tt.spotLightMatrix.value=ee.state.spotLightMatrix,tt.spotLightMap.value=ee.state.spotLightMap,tt.pointShadowMatrix.value=ee.state.pointShadowMatrix),ie.numLightProbeGrids=We(R.state.lightProbeGridArray),ie.currentProgram=Ct,ie.uniformsList=null,Ct}function Tt(T,k,ue,ie,ee){let Ge=et.get(T),Ze=Ge.currentProgram.id+","+ie+","+ee,Xe=Ge.programVariants.get(Ze);return Xe===void 0?(Xe=ht(T,k,ue),Ge.programVariants.set(Ze,Xe)):(Ge.currentProgram=Xe,Ge.uniformsList=null,Ge.outputColorSpace=ie,Ge.toneMapping=ee),Xe}function Ot(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=ns.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Rt(T,k){let ue=et.get(T);ue.outputColorSpace=k.outputColorSpace,ue.batching=k.batching,ue.batchingColor=k.batchingColor,ue.instancing=k.instancing,ue.instancingColor=k.instancingColor,ue.instancingMorph=k.instancingMorph,ue.skinning=k.skinning,ue.morphTargets=k.morphTargets,ue.morphNormals=k.morphNormals,ue.morphColors=k.morphColors,ue.morphTargetsCount=k.morphTargetsCount,ue.numClippingPlanes=k.numClippingPlanes,ue.numIntersection=k.numClipIntersection,ue.vertexAlphas=k.vertexAlphas,ue.vertexTangents=k.vertexTangents,ue.toneMapping=k.toneMapping}function zt(T,k,ue,ie,ee){k.isScene!==!0&&(k=st),it.resetTextureUnits();let Ge=k.fog,Ze=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?k.environment:null,Xe=U===null?I.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:wt.workingColorSpace,Qe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,dt=pt.get(ie.envMap||Ze,Qe),xt=ie.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Ct=!!ue.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),tt=!!ue.morphAttributes.position,Nt=!!ue.morphAttributes.normal,Kt=!!ue.morphAttributes.color,Bt=ar;ie.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Bt=I.toneMapping);let Vt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Jt=Vt!==void 0?Vt.length:0,at=et.get(ie),yi=R.state.lights;if(Ee===!0&&(Le===!0||T!==J)){let Gt=T===J&&ie.id===te;V.setState(ie,T,Gt)}let jr=!1,Yr=!1;ie.version===at.__version?at.needsLights&&at.lightsStateVersion!==yi.state.version||ee.isBatchedMesh&&at.batching===!1||!ee.isBatchedMesh&&at.batching===!0||ee.isBatchedMesh&&at.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&at.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&at.instancing===!1||!ee.isInstancedMesh&&at.instancing===!0||ee.isSkinnedMesh&&at.skinning===!1||!ee.isSkinnedMesh&&at.skinning===!0||ee.isInstancedMesh&&at.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&at.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&at.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&at.instancingMorph===!1&&ee.morphTexture!==null||at.envMap!==dt||ie.fog===!0&&at.fog!==Ge||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==V.numPlanes||at.numIntersection!==V.numIntersection)||at.vertexAlphas!==xt||at.vertexTangents!==Ct||at.morphTargets!==tt||at.morphNormals!==Nt||at.morphColors!==Kt||at.morphTargetsCount!==Jt||at.numLightProbeGrids!==We(R.state.lightProbeGridArray)?jr=!0:(at.outputColorSpace!==Xe||at.toneMapping!==Bt)&&(Yr=!0):(jr=!0,at.__version=ie.version);let gi=at.currentProgram;(jr===!0||Yr===!0)&&(gi=Yr===!0?Tt(ie,k,ee,Xe,Bt):ht(ie,k,ee),L&&ie.isNodeMaterial&&L.onUpdateProgram(ie,gi,at));let _s=!1,Cr=!1,Zr=!1,Lt=gi.getUniforms(),ui=at.uniforms;if(Ce.useProgram(gi.program)&&(_s=!0,Cr=!0,Zr=!0),ie.id!==te&&(te=ie.id,Cr=!0),_s||J!==T){Ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Lt.setValue(D,"projectionMatrix",T.projectionMatrix),Lt.setValue(D,"viewMatrix",T.matrixWorldInverse);let Gt=Lt.map.cameraPosition;Gt!==void 0&&Gt.setValue(D,qe.setFromMatrixPosition(T.matrixWorld)),Re.logarithmicDepthBuffer&&Lt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Lt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),J!==T&&(J=T,Cr=!0,Zr=!0)}if(at.needsLights&&(yi.state.sunShadowMap.length>0&&Lt.setValue(D,"sunShadowMap",yi.state.sunShadowMap,it),yi.state.directionalShadowMap.length>0&&Lt.setValue(D,"directionalShadowMap",yi.state.directionalShadowMap,it),yi.state.spotShadowMap.length>0&&Lt.setValue(D,"spotShadowMap",yi.state.spotShadowMap,it),yi.state.pointShadowMap.length>0&&Lt.setValue(D,"pointShadowMap",yi.state.pointShadowMap,it)),ee.isSkinnedMesh){Lt.setOptional(D,ee,"bindMatrix"),Lt.setOptional(D,ee,"bindMatrixInverse");let Gt=ee.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),Lt.setValue(D,"boneTexture",Gt.boneTexture,it))}ee.isBatchedMesh&&(Lt.setOptional(D,ee,"batchingTexture"),Lt.setValue(D,"batchingTexture",ee._matricesTexture,it),Lt.setOptional(D,ee,"batchingIdTexture"),Lt.setValue(D,"batchingIdTexture",ee._indirectTexture,it),Lt.setOptional(D,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Lt.setValue(D,"batchingColorTexture",ee._colorsTexture,it));let ki=ue.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&W.update(ee,ue,gi),(Cr||at.receiveShadow!==ee.receiveShadow)&&(at.receiveShadow=ee.receiveShadow,Lt.setValue(D,"receiveShadow",ee.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&k.environment!==null&&(ui.envMapIntensity.value=k.environmentIntensity),ui.dfgLUT!==void 0&&(ui.dfgLUT.value=Wv()),Cr){if(Lt.setValue(D,"toneMappingExposure",I.toneMappingExposure),at.needsLights&&ir(ui,Zr),Ge&&ie.fog===!0&&me.refreshFogUniforms(ui,Ge),me.refreshMaterialUniforms(ui,ie,Ye,oe,R.state.transmissionRenderTarget[T.id]),at.needsLights&&at.numLightProbeGrids>0){let Gt=A,vi=0;for(let rr of R.state.lightProbeGridArray)rr.texture!==null&&(Gt.textures[vi]=rr.texture,Gt.min[vi]=rr.boundingBox.min,Gt.max[vi]=rr.boundingBox.max,Gt.resolution[vi]=rr.resolution,Gt.intensity[vi]=rr.intensity,vi++);for(let rr in Gt)Gt[rr].length=vi;ui.probesSH.value=Gt.textures,ui.probesMin.value=Gt.min,ui.probesMax.value=Gt.max,ui.probesResolution.value=Gt.resolution,ui.probesIntensity.value=Gt.intensity}ns.upload(D,Ot(at),ui,it)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(ns.upload(D,Ot(at),ui,it),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Lt.setValue(D,"center",ee.center),Lt.setValue(D,"modelViewMatrix",ee.modelViewMatrix),Lt.setValue(D,"normalMatrix",ee.normalMatrix),Lt.setValue(D,"modelMatrix",ee.matrixWorld),ie.uniformsGroups!==void 0){let Gt=ie.uniformsGroups;for(let vi=0,rr=Gt.length;vi<rr;vi++){let Qh=Gt[vi];ke.update(Qh,gi),ke.bind(Qh,gi)}}return gi}function ir(T,k){T.ambientLightColor.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function gl(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,k,ue){let ie=et.get(T);ie.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),et.get(T.texture).__webglTexture=k,et.get(T.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ue,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let ue=et.get(T);ue.__webglFramebuffer=k,ue.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,ue=0){U=T,H=k,X=ue;let ie=null,ee=!1,Ge=!1;if(T){let Ze=et.get(T);if(Ze.__useDefaultFramebuffer!==void 0){Ce.bindFramebuffer(D.FRAMEBUFFER,Ze.__webglFramebuffer),Q.copy(T.viewport),de.copy(T.scissor),ce=T.scissorTest,Ce.viewport(Q),Ce.scissor(de),Ce.setScissorTest(ce),te=-1;return}else if(Ze.__webglFramebuffer===void 0)it.setupRenderTarget(T);else if(Ze.__hasExternalTextures)it.rebindTextures(T,et.get(T.texture).__webglTexture,et.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let dt=T.depthTexture;if(Ze.__boundDepthTexture!==dt){if(dt!==null&&et.has(dt)&&(T.width!==dt.image.width||T.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(T)}}let Xe=T.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ge=!0);let Qe=et.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qe[k])?ie=Qe[k][ue]:ie=Qe[k],ee=!0):T.samples>0&&it.useMultisampledRTT(T)===!1?ie=et.get(T).__webglMultisampledFramebuffer:Array.isArray(Qe)?ie=Qe[ue]:ie=Qe,Q.copy(T.viewport),de.copy(T.scissor),ce=T.scissorTest}else Q.copy(ye).multiplyScalar(Ye).round(),de.copy(ve).multiplyScalar(Ye).round(),ce=$e;if(ue!==0&&(ie=B),Ce.bindFramebuffer(D.FRAMEBUFFER,ie)&&Ce.drawBuffers(T,ie),Ce.viewport(Q),Ce.scissor(de),Ce.setScissorTest(ce),ee){let Ze=et.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ze.__webglTexture,ue)}else if(Ge){let Ze=k;for(let Xe=0;Xe<T.textures.length;Xe++){let Qe=et.get(T.textures[Xe]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Xe,Qe.__webglTexture,ue,Ze)}}else if(T!==null&&ue!==0){let Ze=et.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ze.__webglTexture,ue)}te=-1};function Rr(T){let k=et.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=Re.textureFormatReadable(T.format),k.__typeReadable=Re.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,ue,ie,ee,Ge,Ze,Xe=0){if(!(T&&T.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ze!==void 0&&(Qe=Qe[Ze]),Array.isArray(Qe)&&(Qe=Qe[0]),Qe){let dt=Ce.getBoundFramebuffer(D.READ_FRAMEBUFFER);Ce.bindFramebuffer(D.READ_FRAMEBUFFER,Qe);try{let xt=T.textures[Xe],Ct=xt.format,tt=xt.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xe);let Nt=Rr(xt);if(Nt.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-ie&&ue>=0&&ue<=T.height-ee&&D.readPixels(k,ue,ie,ee,le.convert(Ct),le.convert(tt),Ge)}finally{Ce.bindFramebuffer(D.READ_FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(T,k,ue,ie,ee,Ge,Ze,Xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=et.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ze!==void 0&&(Qe=Qe[Ze]),Array.isArray(Qe)&&(Qe=Qe[0]),Qe)if(k>=0&&k<=T.width-ie&&ue>=0&&ue<=T.height-ee){let dt=Ce.getBoundFramebuffer(D.READ_FRAMEBUFFER);Ce.bindFramebuffer(D.READ_FRAMEBUFFER,Qe);let xt=T.textures[Xe],Ct=xt.format,tt=xt.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xe);let Nt=Rr(xt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.bufferData(D.PIXEL_PACK_BUFFER,Ge.byteLength,D.STREAM_READ),D.readPixels(k,ue,ie,ee,le.convert(Ct),le.convert(tt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),Ce.bindFramebuffer(D.READ_FRAMEBUFFER,dt);let Bt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await id(D,Bt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Kt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ge),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Kt),D.deleteSync(Bt),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,ue=0){let ie=Math.pow(2,-ue),ee=Math.floor(T.image.width*ie),Ge=Math.floor(T.image.height*ie),Ze=k!==null?k.x:0,Xe=k!==null?k.y:0;it.setTexture2D(T,0),Ce.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,ue,0,0,Ze,Xe,ee,Ge),Ce.unbindTexture()},this.copyTextureToTexture=function(T,k,ue=null,ie=null,ee=0,Ge=0){let Ze,Xe,Qe,dt,xt,Ct,tt,Nt,Kt,Bt=T.isCompressedTexture?T.mipmaps[Ge]:T.image;if(ue!==null)Ze=ue.max.x-ue.min.x,Xe=ue.max.y-ue.min.y,Qe=ue.isBox3?ue.max.z-ue.min.z:1,dt=ue.min.x,xt=ue.min.y,Ct=ue.isBox3?ue.min.z:0;else{let Lt=Math.pow(2,-ee);Ze=Math.floor(T.width*Lt),Xe=Math.floor(T.height*Lt),T.isDataArrayTexture?Qe=Bt.depth:T.isData3DTexture?Qe=Math.floor(Bt.depth*Lt):Qe=1,dt=0,xt=0,Ct=0}ie!==null?(tt=ie.x,Nt=ie.y,Kt=ie.z):(tt=0,Nt=0,Kt=0);let Vt=le.convert(k.format),Jt=le.convert(k.type),at;k.isData3DTexture?(it.setTexture3D(k,0),at=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(it.setTexture2DArray(k,0),at=D.TEXTURE_2D_ARRAY):(it.setTexture2D(k,0),at=D.TEXTURE_2D),Ce.activeTexture(D.TEXTURE0),Ce.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),Ce.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Ce.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let yi=Ce.getParameter(D.UNPACK_ROW_LENGTH),jr=Ce.getParameter(D.UNPACK_IMAGE_HEIGHT),Yr=Ce.getParameter(D.UNPACK_SKIP_PIXELS),gi=Ce.getParameter(D.UNPACK_SKIP_ROWS),_s=Ce.getParameter(D.UNPACK_SKIP_IMAGES);Ce.pixelStorei(D.UNPACK_ROW_LENGTH,Bt.width),Ce.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Bt.height),Ce.pixelStorei(D.UNPACK_SKIP_PIXELS,dt),Ce.pixelStorei(D.UNPACK_SKIP_ROWS,xt),Ce.pixelStorei(D.UNPACK_SKIP_IMAGES,Ct);let Cr=T.isDataArrayTexture||T.isData3DTexture,Zr=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Lt=et.get(T),ui=et.get(k),ki=et.get(Lt.__renderTarget),Gt=et.get(ui.__renderTarget);Ce.bindFramebuffer(D.READ_FRAMEBUFFER,ki.__webglFramebuffer),Ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let vi=0;vi<Qe;vi++)Cr&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,et.get(T).__webglTexture,ee,Ct+vi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,et.get(k).__webglTexture,Ge,Kt+vi)),D.blitFramebuffer(dt,xt,dt+Ze,xt+Xe,tt,Nt,tt+Ze,Nt+Xe,D.DEPTH_BUFFER_BIT,D.NEAREST);Ce.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ee!==0||T.isRenderTargetTexture||et.has(T)){let Lt=et.get(T),ui=et.get(k);Ce.bindFramebuffer(D.READ_FRAMEBUFFER,F),Ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,G);for(let ki=0;ki<Qe;ki++)Cr?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.__webglTexture,ee,Ct+ki):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,ee),Zr?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ui.__webglTexture,Ge,Kt+ki):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ui.__webglTexture,Ge),ee!==0?D.blitFramebuffer(dt,xt,dt+Ze,xt+Xe,tt,Nt,tt+Ze,Nt+Xe,D.COLOR_BUFFER_BIT,D.NEAREST):Zr?D.copyTexSubImage3D(at,Ge,tt,Nt,Kt+ki,dt,xt,Ze,Xe):D.copyTexSubImage2D(at,Ge,tt,Nt,dt,xt,Ze,Xe);Ce.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Zr?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(at,Ge,tt,Nt,Kt,Ze,Xe,Qe,Vt,Jt,Bt.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(at,Ge,tt,Nt,Kt,Bt.width,Bt.height,Qe,Vt,Bt.data):D.texSubImage3D(at,Ge,tt,Nt,Kt,Ze,Xe,Qe,Vt,Jt,Bt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ge,tt,Nt,Ze,Xe,Vt,Jt,Bt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ge,tt,Nt,Bt.width,Bt.height,Vt,Bt.data):D.texSubImage2D(D.TEXTURE_2D,Ge,tt,Nt,Ze,Xe,Vt,Jt,Bt);Ce.pixelStorei(D.UNPACK_ROW_LENGTH,yi),Ce.pixelStorei(D.UNPACK_IMAGE_HEIGHT,jr),Ce.pixelStorei(D.UNPACK_SKIP_PIXELS,Yr),Ce.pixelStorei(D.UNPACK_SKIP_ROWS,gi),Ce.pixelStorei(D.UNPACK_SKIP_IMAGES,_s),Ge===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&D.generateMipmap(at),Ce.unbindTexture()},this.initRenderTarget=function(T){et.get(T).__webglFramebuffer===void 0&&it.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?it.setTextureCube(T,0):T.isData3DTexture?it.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?it.setTexture2DArray(T,0):it.setTexture2D(T,0),Ce.unbindTexture()},this.resetState=function(){H=0,X=0,U=null,Ce.reset(),be.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}},li=11.9,ii=10.6,Aa=13.1,os=4.2,bt=Math.PI,kh=[{top:"#1d2c5e",mid:"#6d6a9c",hor:"#f0a78a",sun:[-.75,.16,-.6],sc:"#ffc9a4",si:1.5,hi:.75,hs:"#8e9cd8",hg:"#c9b8a8",lamp:.9,ex:1,star:.35},{top:"#2f78c0",mid:"#7fb6e2",hor:"#e6eef2",sun:[-.62,.62,.45],sc:"#fff0d6",si:3.6,hi:.62,hs:"#bfdcf5",hg:"#d9cdb8",lamp:0,ex:.92,star:0},{top:"#1f6dbb",mid:"#6caee3",hor:"#dfeaf1",sun:[.62,.7,.4],sc:"#fff3de",si:3.7,hi:.62,hs:"#c5e0f8",hg:"#ddd2be",lamp:0,ex:.88,star:0},{top:"#2b70b4",mid:"#86b5da",hor:"#f5dfba",sun:[.72,.46,.4],sc:"#ffdfae",si:3.9,hi:.55,hs:"#bcd6ee",hg:"#dcc7a4",lamp:0,ex:.92,star:0},{top:"#2a2f6b",mid:"#a3608a",hor:"#ff9e5c",sun:[.85,.14,-.45],sc:"#ff9d5e",si:2.6,hi:.7,hs:"#a58fc9",hg:"#d2ab8f",lamp:.75,ex:1,star:.1},{top:"#050b1f",mid:"#0e1b3d",hor:"#2c3a63",sun:[-.4,.8,.45],sc:"#fff4e0",si:2.1,hi:.72,hs:"#dfe8ff",hg:"#f1e6d2",lamp:1,ex:1,star:1}],ul=7,Et=(e=1,t=0)=>(ul=ul*16807%2147483647,t+(e-t)*(ul/2147483647)),oi=(e,t,i)=>{let r=document.createElement("canvas");return r.width=e,r.height=t,i(r.getContext("2d"),e,t),r},ri=(e,t=!0)=>{let i=new Pd(e);return t&&(i.colorSpace=Ti),i.anisotropy=8,i},Ra={value:0},nn={value:new j(0,1e4,0)};function Hh(e){let t=Math.round(e*78),i=Math.round(Aa*78),r=o=>(Aa-o)*78,a=(o,u)=>{let h=u?"#fff":(()=>{let m=o.createLinearGradient(0,0,t,i);return["#c99a3e","#f2d183","#b98a33","#e9c56f","#c1923a"].forEach((p,y)=>m.addColorStop(y/4,p)),m})();o.strokeStyle=o.fillStyle=h;let d=r(9.95),c=r(8.75),f=c-d;o.globalAlpha=1,o.fillRect(0,d-7,t,4),o.fillRect(0,c+3,t,4),o.globalAlpha=u?.75:.9,o.fillRect(0,d-1,t,2),o.fillRect(0,c-1,t,2);let _=4,v=t/_;o.lineWidth=2.2;for(let m=0;m<_;m++){let p=m*v+12,y=(m+1)*v-12,A=(d+c)/2;o.globalAlpha=1,o.beginPath(),o.moveTo(p+18,d+9),o.lineTo(y-18,d+9),o.quadraticCurveTo(y-14,A,y,A),o.quadraticCurveTo(y-14,A,y-18,c-9),o.lineTo(p+18,c-9),o.quadraticCurveTo(p+14,A,p,A),o.quadraticCurveTo(p+14,A,p+18,d+9),o.stroke();for(let M=0;M<3;M++)for(let R of[1,-1]){o.beginPath();for(let w=p+24;w<=y-24;w+=3){let g=A+R*Math.sin((w-p)/(y-p)*bt*8+M*1.05)*(f*.3-M*5);w===p+24?o.moveTo(w,g):o.lineTo(w,g)}o.lineWidth=M?1.6:3.4,o.stroke()}for(let M=p+34;M<y-24;M+=21)o.beginPath(),o.arc(M,A,3.4,0,7),o.fill();o.lineWidth=2.2}for(let m=0;m<_;m++){let p=(m+.5)*v,y=r(7.75),A=26;o.globalAlpha=.95,o.save(),o.translate(p,y);for(let M of[0,bt/4])o.save(),o.rotate(M),o.strokeRect(-A/1.3,-A/1.3,A*1.54,A*1.54),o.restore();if(o.beginPath(),o.arc(0,0,9,0,7),o.fill(),o.restore(),m<_-1){let M=(m+1)*v;o.beginPath(),o.moveTo(M,r(8.6)),o.lineTo(M,y-14),o.stroke(),o.beginPath(),o.moveTo(M,y-16),o.quadraticCurveTo(M+17,y,M,y+20),o.quadraticCurveTo(M-17,y,M,y-16),o.fill()}}o.globalAlpha=1},n=oi(t,i,o=>{o.fillStyle="#141417",o.fillRect(0,0,t,i),o.strokeStyle="#2b2b32",o.lineWidth=2.4;for(let u=-20;u<i+40;u+=22){o.beginPath();for(let h=0;h<=t+22;h+=22)o.lineTo(h,u+(h/22%2?13:0));o.stroke()}a(o)}),s=oi(t,i,o=>{o.fillStyle="#000",o.fillRect(0,0,t,i),a(o,1);let u=o.getImageData(0,0,t,i),h=u.data;for(let d=0;d<h.length;d+=4){let c=h[d];h[d]=0,h[d+1]=214-c*.46,h[d+2]=c*.86}o.putImageData(u,0,0)}),l=oi(256,256,o=>{for(let u=0;u<256;u++){let h=128+Math.sin(u*.13)*26+Math.sin(u*.31+1)*18+Math.sin(u*.057+2)*30;o.fillStyle=`rgb(${h},${h},${h})`,o.fillRect(u,0,1,256)}});return new ot({map:ri(n),roughnessMap:ri(s,0),metalnessMap:ri(s,0),roughness:1,metalness:1,bumpMap:ri(l,0),bumpScale:2.2,envMapIntensity:1})}function qv(){let e=new hi,t=Hh(li),i=Hh(ii),r=new ot({color:"#e9e4da",roughness:.35}),a=new ot({color:"#e2b558",metalness:1,roughness:.3}),n=new ot({color:"#d8d3c8",roughness:.6}),s=new nt(new At(li,Aa,ii),[i,i,n,n,t,t]);s.position.y=Aa/2+.3,e.add(s);for(let[f,_,v,m]of[[0,ii/2,li+.3,.35],[0,-ii/2,li+.3,.35],[li/2,0,.35,ii+.3],[-li/2,0,.35,ii+.3]]){let p=new nt(new At(v,.5,m),t.clone());p.material=new ot({color:"#101012",roughness:.8}),p.position.set(f,Aa+.4,_),e.add(p)}let l=new kr;l.moveTo(0,0),l.lineTo(.75,0),l.lineTo(.12,.75),l.lineTo(0,.75);for(let[f,_,v]of[[1,li,0],[-1,li,bt],[1,ii,bt/2],[-1,ii,-bt/2]]){let m=new nt(new _a(l,{depth:_+.9,bevelEnabled:!1}),r);m.geometry.translate(0,0,-(_+.9)/2),m.geometry.rotateY(-bt/2);let p=new hi;p.add(m),m.position.z=(_===li?ii:li)/2,p.rotation.y=v,e.add(p)}let o=oi(380,620,(f,_,v)=>{let m=f.createLinearGradient(0,0,_,v);["#d9aa4c","#ffe6a2","#c8963a","#f0cb77","#b88732"].forEach((p,y)=>m.addColorStop(y/4,p)),f.fillStyle=m,f.fillRect(0,0,_,v),f.strokeStyle="#7d5a1c",f.lineWidth=5,f.strokeRect(12,12,_-24,v-24),f.fillStyle="#7d5a1c",f.fillRect(_/2-2,14,4,v-28);for(let p of[104,276])for(let y of[90,230,370,510]){f.lineWidth=4,f.strokeRect(p-62,y-54,124,108);for(let A=0;A<8;A++)f.save(),f.translate(p,y),f.rotate(A*bt/4),f.lineWidth=2.5,f.beginPath(),f.ellipse(0,-22,9,21,0,0,7),f.stroke(),f.restore();f.beginPath(),f.arc(p,y,9,0,7),f.fill()}}),u=new nt(new At(1.95,3.15,.18),new ot({map:ri(o),metalness:.85,roughness:.32,emissive:"#4a3208",emissiveIntensity:.35}));u.position.set(-2.4,2.25+1.6+.3,ii/2+.1),e.add(u);for(let[f,_,v,m]of[[0,1.75,2.5,.3],[0,-1.7,2.5,.24],[-1.12,0,.26,3.5],[1.12,0,.26,3.5]]){let p=new nt(new At(v,m,.3),a);p.position.set(-2.4+f,4.15+_,ii/2+.12),e.add(p)}let h=new nt(new Ri(.42,20,14),new ot({color:"#dfe3e8",metalness:1,roughness:.25}));h.position.set(-li/2,1.45,ii/2),e.add(h);let d=new nt(new Ri(.2,14,10),new ot({color:"#0b0708",roughness:.15}));d.position.set(-li/2-.24,1.45,ii/2+.24),e.add(d);let c=new nt(new At(1.7,.24,.3),a);return c.position.set(li/2+.7,Aa+.1,0),e.add(c),e.traverse(f=>{f.isMesh&&(f.castShadow=f.receiveShadow=!0)}),e}function jv(){let e=new hi,t=new kr,i=6.4;t.absarc(0,0,i,-bt/2,bt/2,!1),t.absarc(0,0,i-1.4,bt/2,-bt/2,!0);let a=new nt(new _a(t,{depth:1.31,bevelEnabled:!0,bevelSize:.08,bevelThickness:.08,bevelSegments:2,curveSegments:40}),new ot({color:"#efebe2",roughness:.28}));a.rotation.x=-bt/2,a.position.set(li/2+2.3,0,0),a.scale.set(.96,.84,1),a.castShadow=a.receiveShadow=!0,e.add(a);let n=new ot({color:"#e8bd60",metalness:1,roughness:.28}),s=new ot({color:"#d8c48a",roughness:.1,metalness:.4,emissive:"#6b4d12",emissiveIntensity:.5}),l=new hi;for(let[h,d,c,f,_]of[[1.05,1.05,.7,.35,new ot({color:"#4a4f4a",roughness:.4})],[.72,.78,1.5,1.45,s],[.86,.86,.12,2.25,n]]){let v=new nt(new Xt(h,d,c,8),_);v.position.y=f,l.add(v)}let o=new nt(new Ri(.74,16,10,0,7,0,bt/2),n);o.position.y=2.3,l.add(o);let u=new nt(new Xt(.03,.05,.7,6),n);return u.position.y=3.3,l.add(u),l.position.set(-.6,0,ii/2+12.6),l.traverse(h=>h.castShadow=!0),e.add(l),e.userData.maqam=l,e}var Wh=`attribute vec4 iA;attribute vec4 iB;uniform float uT;uniform vec3 uE;
vec3 where_(out float yaw){float k=iA.x;vec2 p;vec2 v;
 if(k<.5){float a=12.8+iA.z,b=9.7+iA.z,w=iA.w/((a+b)*.5),t=iA.y-w*uT;float wob=sin(uT*.21+iB.w*7.)*.35;a+=wob;b+=wob;p=vec2(${os.toFixed(1)}+a*cos(t),b*sin(t));v=vec2(a*sin(t),-b*cos(t));}
 else if(k<1.5){float L=26.,s=uT*iA.w/L+iB.w*2.,f=fract(s*.5)*2.;float u=f<1.?f:2.-f;float dir=f<1.?1.:-1.;vec2 c=vec2(cos(iA.y),sin(iA.y)),n=vec2(-c.y,c.x);p=c*iA.z+n*(u-.5)*L+vec2(${os.toFixed(1)},0.);v=n*dir;}
 else if(k>2.5){float an=fract(k)*6.28319;vec2 d=vec2(sin(an),cos(an));p=iA.yz;v=d;if(k<3.9999){float L=22.+iB.w*20.,f=fract(uT*iA.w/L*.5+iB.w)*2.;float u=f<1.?f:2.-f;p+=d*(u-.5)*L;v=d*(f<1.?1.:-1.);}}
 else{vec2 c=vec2(cos(iA.y),sin(iA.y));p=c*iA.z+vec2(${os.toFixed(1)}*.5,0.);v=-c;}
 yaw=atan(v.x,v.y);return vec3(p.x,0.,p.y);}`;function Wr(e,t,i,r,a=[]){let n=r?9:6,s=[[0,.02],[.19,.02],[.21,.3],[.2,.62],[.21,.95],[.235,1.22],[.215,1.36],[.12,1.44],[.065,1.5],[0,1.52]].map(X=>new Fe(...X)),l=new xa(r?s:s.filter((X,U)=>[0,1,4,6,8].includes(U)),n),o=new Ri(.112,r?9:6,r?6:4);l.scale(1.04,1,.74),o.scale(.93,1.16,1.02),o.translate(0,1.635,.02);{let X=Z=>{let he=new Xt(.075,.058,.62,r?6:3,1,!0);return he.rotateX(-.42),he.rotateZ(Z*.12),he.translate(Z*.255,1.06,.1),he},U=[l,X(1),X(-1)].map(Z=>(Z.index,Z)),te=[],J=[],Q=[],de=0;for(let Z of U){te.push(...Z.attributes.position.array),J.push(...Z.attributes.normal.array);for(let he of Z.index.array)Q.push(he+de);de+=Z.attributes.position.count}let ce=new fi;ce.setAttribute("position",new ci(new Float32Array(te),3)),ce.setAttribute("normal",new ci(new Float32Array(J),3)),ce.setIndex(Q),l.copy(ce)}let u=new sh,h=l.attributes.position.count,d=o.attributes.position.count,c=new Float32Array((h+d)*3),f=new Float32Array((h+d)*3),_=new Float32Array(h+d);c.set(l.attributes.position.array),c.set(o.attributes.position.array,h*3),f.set(l.attributes.normal.array),f.set(o.attributes.normal.array,h*3),_.fill(1,h),u.setAttribute("position",new ci(c,3)),u.setAttribute("normal",new ci(f,3)),u.setAttribute("part",new ci(_,1)),u.setIndex([...l.index.array,...[...o.index.array].map(X=>X+h)]);let v=e+t+i,m=v+a.length,p=new Float32Array(m*4),y=new Float32Array(m*4),A=new Float32Array(m*3),M=new Float32Array(m*4),R=new gt,w=new gt,g=["#101114","#15161b","#1b1a22","#22252f","#2b2430","#3a4a63","#5a4a3b","#6d7f8a","#7c6a78","#47574a"],b=["#c99a76","#a87451","#8a5b3d","#dcb08c","#6b4430"],I=[...Array(m).keys()];for(let X=m-1;X>0;X--){let U=Math.floor(Et(X+1));[I[X],I[U]]=[I[U],I[X]]}I.forEach((X,U)=>{let te=X<e?0:X<e+t?1:2,J=Et()<(te===0?.62:.5),Q,de=Et(2*bt),ce=Et(1.5,1);if(te===0)Q=Math.pow(Et(),1.35)*25,ce=1.55-Q*.012+Et(.22,-.12);else if(te===1)Q=Et(54,41);else{let he=Math.floor(Et(5));Q=43+he*2.1,de=Math.round(de*Q/.85)*.85/Q,Math.sin(de*9+he)>.35&&(de+=.4)}let Z=X<v?null:a[X-v];p.set(Z?[Z[0]+Math.min(.999,(Z[1]%(2*bt)+2*bt)%(2*bt)/(2*bt)),Z[2],Z[3],Et(1.35,.8)]:[te,de,Q,ce],U*4),y.set([J?1:0,J?Et(1.08,.96):Et(1,.88),Z?Z[4]||1:te===2&&Et()<.7?.62:1,Et()],U*4),R.set(J?Et()<.82?"#f7f5f0":["#e8dfcf","#cfd6dd","#d9cdb9"][Math.floor(Et(3))]:g[Math.floor(Math.pow(Et(),1.7)*g.length)]),A.set([R.r,R.g,R.b],U*3),w.set(J?b[Math.floor(Et(5))]:Et()<.75?"#121216":"#cfc8be"),M.set([w.r,w.g,w.b,Et()<.45?1:0],U*4)}),u.setAttribute("iA",new fa(p,4)),u.setAttribute("iB",new fa(y,4)),u.setAttribute("iC",new fa(A,3)),u.setAttribute("iS",new fa(M,4)),u.instanceCount=m;let z=new ot({roughness:.85});z.onBeforeCompile=X=>{X.uniforms.uT=Ra,X.uniforms.uE=nn,X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
`+Wh+`
attribute vec3 iC;attribute vec4 iS;attribute float part;varying vec3 vP;`).replace("#include <beginnormal_vertex>","float yw;vec3 wp=where_(yw);float cy=cos(yw),sy=sin(yw);mat3 rm=mat3(cy,0.,-sy,0.,1.,0.,sy,0.,cy);vec3 objectNormal=rm*normal;").replace("#include <begin_vertex>","float mv=step(iA.x,1.5)+step(2.99,iA.x)*step(iA.x,3.9999);float st=uT*iA.w*4.1+iB.w*6.283;vec3 q=position;float low=1.-smoothstep(0.,.95,q.y);q.z+=mv*low*sin(st)*.17*sign(q.x+.0001);q.x+=mv*sin(st)*.028*q.y;q.y=q.y*iB.y*iB.z+mv*abs(cos(st))*.045;q.xz*=mix(1.,1.18,step(iB.z,.9));float nr=smoothstep(1.1,2.4,distance(wp.xz,uE.xz)+step(4.,uE.y)*9.);wp.y+=iB.z<0.?0.:0.;vec3 transformed=rm*(q*nr)+wp;float bare=iB.x*iS.w*step(1.12,position.y)*step(.03,position.x);vP=mix(iC,iS.rgb,max(part,bare));if(part>.5){if(iB.x>.5){vP=mix(vP,vec3(.045,.035,.03)*(iB.w>.8?9.:1.),smoothstep(.0,.035,max(position.y-1.675,.0-position.z)));}else{vP=mix(vP,vec3(.62,.42,.31),step(.085,position.z)*step(1.57,position.y)*step(position.y,1.7)*step(abs(position.x),.075));}}vP*=.72+.28*smoothstep(0.,1.1,position.y);"),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;`).replace("#include <color_fragment>","diffuseColor.rgb*=vP;")};let L=new nt(u,z);L.frustumCulled=!1;let B=new sh,F=new Ji(1,1);F.rotateX(-bt/2),B.index=F.index,B.setAttribute("position",F.attributes.position);for(let X of["iA","iB"])B.setAttribute(X,u.attributes[X]);B.instanceCount=m;let G=new mr({transparent:!0,depthWrite:!1,uniforms:{uT:Ra,uE:nn,uL:{value:new Fe(1,0)},uS:{value:1},uO:{value:.4}},vertexShader:Wh+"uniform vec2 uL;uniform float uS;varying vec2 vQ;void main(){float y;vec3 w=where_(y);vQ=position.xz*2.;float l=uS*iB.z*.85;vec2 a=uL*(position.z*(.55+l)+l*.5-.05),b=vec2(-uL.y,uL.x)*position.x*.72;vec3 p=vec3(w.x+a.x+b.x,.03,w.z+a.y+b.y);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"uniform float uO;varying vec2 vQ;void main(){float d=dot(vQ,vQ);gl_FragColor=vec4(.05,.05,.09,uO*(1.-smoothstep(.15,1.,d)));}"}),H=new nt(B,G);return H.frustumCulled=!1,H.renderOrder=2,{M:L,SM:H,n:m}}var Pt=70,kt=56;function Yv(e){let t=new hi,i=new ot({color:"#dccbb0",roughness:.72}),r=new ot({color:"#8d8473",roughness:.9,emissive:"#ffcf87",emissiveIntensity:0}),a=new ot({color:"#efe4cf",roughness:.55}),n=2*Pt*Math.tan(bt/kt)+.02,s=new Ut,l=new qi,o=new j(0,1,0),u=new j(1,1,1),h=(X,U,te,J,Q=kt,de=0,ce=!0)=>{let Z=new qn(X,U,Q);for(let he=0;he<Q;he++){let ze=(he+de)/Q*2*bt;l.setFromAxisAngle(o,-ze-bt/2),s.compose(new j(Math.cos(ze)*J,te,Math.sin(ze)*J),l,u),Z.setMatrixAt(he,s)}return Z.castShadow=ce,Z.receiveShadow=!0,Z.frustumCulled=!1,t.add(Z),Z},d=(X,U,te,J,Q)=>{let de=new kr;de.moveTo(-X/2,0),de.lineTo(X/2,0),de.lineTo(X/2,U),de.lineTo(-X/2,U),de.closePath();let ce=new Ya,Z=J*.6;ce.moveTo(-te/2,.02),ce.lineTo(-te/2,Z),ce.bezierCurveTo(-te/2,Z+(J-Z)*.62,-te*.2,J*.97,0,J),ce.bezierCurveTo(te*.2,J*.97,te/2,Z+(J-Z)*.62,te/2,Z),ce.lineTo(te/2,.02),ce.closePath(),de.holes.push(ce);let he=new _a(de,{depth:Q,bevelEnabled:!0,bevelSize:.09,bevelThickness:.12,bevelSegments:1,curveSegments:7});return he.translate(0,0,-Q),he},c=9.2,f=7.4;h(d(n,c,n*.66,7.6,1.5),i,0,Pt),h(d(n,f,n*.6,5.9,1.3),i,c+.7,Pt+.4);for(let[X,U,te,J]of[[0,n*.66,7.6,Pt-.16],[c+.7,n*.6,5.9,Pt+.24]]){let Q=d(U+.9,te+.75,U,te,.22);h(Q,a,X,J,kt,0,!1)}for(let[X,U,te,J]of[[c,.7,2.3,Pt-.2],[c+f+.7,.9,2.2,Pt+.1]])h(new At(n+.3,U,te),a,X+U/2,J);h(new At(n,.95,.18),a,c+1.15,Pt-.9,kt,0,!1);let _=new kr;_.moveTo(-.5,0),_.lineTo(.5,0),_.lineTo(.5,.55),_.quadraticCurveTo(.42,1.05,0,1.7),_.quadraticCurveTo(-.42,1.05,-.5,.55),h(new _a(_,{depth:.35,bevelEnabled:!1}),a,c+f+1.6,Pt+.6,kt*5,0,!1);let v=new nt(new Xt(Pt+9,Pt+9,c+f+1,kt,1,!0),new ot({color:"#8f7f66",roughness:.9,side:ai,emissive:"#ffc979",emissiveIntensity:0}));v.position.y=(c+f+1)/2,e||t.add(v);let m=h(new Xt(.42,.48,c,10),a,c/2,Pt+4.6,kt*2,0,!1);e&&(m.visible=!1);let p=new Ri(.42,10,8),y=new Zi({color:"#ffe2a8"}),A=h(p,y,6.1,Pt+2.4,kt,0,!1),M=h(p,y,c+5.1,Pt+2.4,kt,0,!1),R=new nt(new Xt(Pt+30,Pt+30,.6,kt),i),w=new kr;w.absarc(0,0,Pt+34,0,2*bt);let g=new Ya;g.absarc(0,0,Pt,0,2*bt,!0),w.holes.push(g);let b=new nt(new _a(w,{depth:.4,bevelEnabled:!1,curveSegments:56}),i);b.rotation.x=-bt/2,b.position.y=c+f+1.2,b.receiveShadow=!0,t.add(b);let I=[];for(let X=0;X<=10;X++){let U=X/10*bt/2;I.push(new Fe(3.1*Math.cos(U)*(1+.05*Math.sin(U*2)),3.5*Math.sin(U)))}h(new xa(I,20),new ot({color:"#dfe0da",roughness:.4,metalness:.15}),c+f+2.8,Pt+11,28),h(new Xt(3.2,3.3,1.5,20),a,c+f+2.1,Pt+11,28);let z=new ot({color:"#e6b953",metalness:1,roughness:.3}),L=[[4,0],[4,20],[4.7,20.6],[4.9,22],[3.3,22.2],[3.2,38],[4,39],[4.2,40.4],[2.8,40.6],[2.7,54],[3.5,55],[3.6,56.2],[2.2,56.4],[2.1,63],[2.7,63.8],[2.7,64.6],[1.5,64.8],[1.75,67.5],[1.35,70.5],[.5,73.2],[.12,74.4]].map(X=>new Fe(...X)),B=new xa(L,16),F=new At(.75,3.2,.5),G=new ot({color:"#6b6353",roughness:.9,emissive:"#ffc26b",emissiveIntensity:0}),H=new ot({color:"#d6f5e4",emissive:"#6ff0b8",emissiveIntensity:0,transparent:!0,opacity:.95});for(let X of[-2.02,-1.76,-1.36,-1.1,-.2,-2.95,.9,2.25]){let U=new hi,te=new nt(B,a);U.add(te);for(let ce of[27,33,46,51,60])for(let Z=0;Z<8;Z++){let he=new nt(F,G),ze=ce<39?3.15:ce<55?2.66:2.05;he.position.set(Math.cos(Z*bt/4)*ze,ce,Math.sin(Z*bt/4)*ze),he.rotation.y=-Z*bt/4+bt/2,he.scale.setScalar(ce>55?.6:1),U.add(he)}for(let[ce,Z]of[[23,3.6],[41.4,3.1],[57,2.5]]){let he=new nt(new Ma(Z,.16,6,24),H);he.rotation.x=bt/2,he.position.y=ce,U.add(he)}let J=new nt(new Xt(.09,.16,4,8),z);J.position.y=76,U.add(J);for(let[ce,Z]of[[74.8,.55],[76.2,.4]]){let he=new nt(new Ri(Z,12,8),z);he.position.y=ce,U.add(he)}let Q=new nt(new Ma(.85,.17,8,24,bt*1.55),z);Q.position.y=78.9,Q.rotation.z=bt*.72+bt,U.add(Q);let de=Pt+(Math.abs(X)<1||X>0||X<-2.5?24:21);U.position.set(Math.cos(X)*de,c,Math.sin(X)*de),t.add(U)}return t.userData={ring:h,arch:d,bw:n,h1:c,h2:f,stone:i,trim:a,dark:r,back:v.material,wm:G,ml:H,lampM:y,lamps:A,lamps2:M},t}function hl(e,t={}){let i=t.low,r=new Xv({canvas:e,antialias:!0,powerPreference:"low-power"});if(!r.capabilities.isWebGL2)throw 0;r.debug.checkShaderErrors=!1,r.toneMapping=Rs,r.shadowMap.enabled=!0,r.shadowMap.type=Pa,r.shadowMap.autoUpdate=!1;let a=new du,n=new Vi(46,1,1,900),s=new mr({side:ai,depthWrite:!1,uniforms:{a:{value:new gt},b:{value:new gt},c:{value:new gt},s:{value:new j},sc:{value:new gt},st:{value:0},cl:{value:1},uT:Ra},vertexShader:"varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 a,b,c,s,sc;uniform float st,cl,uT;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float f(vec2 p){return n(p)*.5+n(p*2.1+3.)*.27+n(p*4.3+7.)*.15+n(p*8.7)*.08;}
 void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 k=mix(c,b,smoothstep(0.,.28,y));k=mix(k,a,smoothstep(.2,.85,y));float g=max(dot(d,normalize(s)),0.);k+=sc*(pow(g,6.)*.16+pow(g,60.)*.3)*(1.-st);
 vec2 p=d.xz/(d.y+.16);float w=smoothstep(.5,.82,f(p*1.5+uT*.004))*smoothstep(.02,.22,y);k=mix(k,mix(c,vec3(1.),.55),w*.62*cl);
 vec2 q=p*46.;float z=h(floor(q));float r=length(fract(q)-.5);k+=st*step(.982,z)*smoothstep(.32,0.,r)*(.55+.45*sin(uT*1.5+z*90.))*smoothstep(.06,.3,y);gl_FragColor=vec4(k,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`}),l=new nt(new Ri(600,32,20),s);l.frustumCulled=!1,l.renderOrder=-5,a.add(l);let o=new Op("#fff",3),u=new Ip("#fff","#ddd",1);o.castShadow=!0,o.shadow.mapSize.set(i?1024:2048,i?1024:2048);let h=o.shadow.camera,d=t.SR||(t.tour?112:62);h.left=h.bottom=-d,h.right=h.top=d,h.near=10,h.far=330,o.shadow.bias=-6e-4,o.shadow.normalBias=.12,o.shadow.radius=2.5,a.add(o,o.target,u);function c(){let ye=new nl(r),ve=new du,$e=new nt(new Ri(50,24,16),s);ve.add($e);let ge=new nt(new Xt(40,40,14,24,1,!0),new Zi({color:"#d9cfbd",side:_i}));return ge.position.y=2,ve.add(ge),{pm:ye,es:ve,wl:ge}}function f(){let{pm:ye,es:ve,wl:$e}=c(),ge=null,we=-1,Ee={rn:r,sc:a,cam:n,canvas:e,tm:Ra,eye:nn,low:i,sun:o,pp:null,on:[]};return Ee.phase=Le=>{if(Le=Math.max(0,Math.min(5,Le|0)),Le===we)return;we=Le;let Oe=kh[Le],qe=s.uniforms;if(qe.a.value.set(Oe.top),qe.b.value.set(Oe.mid),qe.c.value.set(Oe.hor),qe.s.value.set(...Oe.sun),qe.sc.value.set(Oe.sc),qe.st.value=Oe.star,qe.cl.value=Le===5?.12:1,o.color.set(Oe.sc),o.intensity=Le===5?1.15:Oe.si,o.position.set(...Oe.sun).normalize().multiplyScalar(170),u.color.set(Oe.hs),u.groundColor.set(Oe.hg),u.intensity=Le===5?.62:Oe.hi,r.toneMappingExposure=Oe.ex,u.color.lerp(new gt("#fff1dc"),.55),Le>0&&Le<4&&(u.intensity=1.05),Ee.on.forEach(Ve=>Ve(Oe,Le)),Ee.pp){let Ve=new Fe(-Oe.sun[0],-Oe.sun[2]).normalize(),st=Math.max(.2,Oe.sun[1]),re=Ee.pp.SM.material.uniforms;re.uL.value.copy(Ve),re.uS.value=Math.min(2.6,Math.sqrt(1-Math.min(.98,st*st))/st*.9),re.uO.value=Le===5?.3:Le===0||Le===4?.34:.62}$e.material.color.set(Le===5?"#6a6458":"#d9cfbd"),ge&&ge.dispose(),ge=ye.fromScene(ve,.02,.1,200),a.environment=ge.texture,a.environmentIntensity=Le===5?.4:.3,r.shadowMap.needsUpdate=!0},t.scene(Ee)}if(t.scene)return f();let _=new ot({color:"#c4beb2",roughness:.24,metalness:0,transparent:!0,opacity:.86,envMapIntensity:.55});_.onBeforeCompile=ye=>{ye.vertexShader=ye.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),ye.fragmentShader=ye.fragmentShader.replace("#include <common>",`#include <common>
 varying vec3 vW;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5453);}float ln(float x,float w){float d=abs(fract(x-.5)-.5),f=fwidth(x);return (1.-smoothstep(w,w+f*1.2,d))*(1.-smoothstep(.25,.7,f));}`).replace("#include <color_fragment>",`vec2 pp=vW.xz-vec2(${os.toFixed(1)}*.5,0.);float rr=length(pp),an=atan(pp.y,pp.x);float ring=rr/1.25;float seg=floor(ring)*6.;float tile=hh(vec2(floor(ring),floor(an/6.28318*seg)));diffuseColor.rgb*=.965+.05*tile;float g1=ln(ring,.018),g2=ln(an/6.28318*seg,.018);diffuseColor.rgb*=1.-.26*max(g1,g2);float bd=step(.5,fract(ring/7.+.07))*step(fract(ring/7.+.07),.5+1./7.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.66,.6,.52),bd*.55);diffuseColor.rgb*=1.-.1*smoothstep(48.,72.,rr);`)};let v=new nt(new Lu(Pt+12,72),_);v.rotation.x=-bt/2,v.receiveShadow=!0,v.renderOrder=1,a.add(v);let m=new nt(new Lu(Pt+14,48),new Zi({color:"#b9b6ae"}));m.rotation.x=-bt/2,m.position.y=-40,a.add(m);let p=qv();a.add(p);let y=p.clone();y.scale.y=-1,y.traverse(ye=>{ye.castShadow=ye.receiveShadow=!1}),a.add(y);let A=jv();a.add(A);let M=Yv(t.tour);a.add(M);let R=t.tour?Wr(i?1e3:1500,i?120:200,i?200:360,1,t.cus):i?Wr(1e3,140,200):Wr(2300,280,420);a.add(R.SM,R.M);let{pm:w,es:g,wl:b}=c(),I=null,z=-1,L=ye=>{if(ye=Math.max(0,Math.min(5,ye|0)),ye===z)return;z=ye;let ve=kh[ye],$e=s.uniforms;$e.a.value.set(ve.top),$e.b.value.set(ve.mid),$e.c.value.set(ve.hor),$e.s.value.set(...ve.sun),$e.sc.value.set(ve.sc),$e.st.value=ve.star,$e.cl.value=ye===5?.12:1,o.color.set(ve.sc),o.intensity=ve.si,o.position.set(...ve.sun).normalize().multiplyScalar(170),u.color.set(ve.hs),u.groundColor.set(ve.hg),u.intensity=ve.hi,r.toneMappingExposure=ve.ex;let ge=M.userData;ge.back.emissiveIntensity=ve.lamp*.55,t.onPhase&&t.onPhase(ve,ye),ge.wm.emissiveIntensity=ve.lamp*1.3,ge.ml.emissiveIntensity=ve.lamp*1.5,ge.lamps.visible=ge.lamps2.visible=ve.lamp>.1,m.material.color.set(ye===5?"#8a8d96":ye===0||ye===4?"#a08f8f":"#c4c1b8");let we=new Fe(-ve.sun[0],-ve.sun[2]).normalize(),Ee=Math.max(.2,ve.sun[1]);R.SM.material.uniforms.uL.value.copy(we),R.SM.material.uniforms.uS.value=Math.min(2.6,Math.sqrt(1-Math.min(.98,Ee*Ee))/Ee*.9),R.SM.material.uniforms.uO.value=ye===5?.3:ye===0||ye===4?.34:.62,b.material.color.set(ye===5?"#6a6458":"#d9cfbd"),I&&I.dispose(),I=w.fromScene(g,.02,.1,200),a.environment=I.texture,a.environmentIntensity=ye===5?.4:.3,r.shadowMap.needsUpdate=!0};if(t.tour)return L(t.phase==null?2:t.phase),t.tour({rn:r,sc:a,cam:n,phase:L,pp:R,ms:M,canvas:e,tm:Ra,eye:nn,low:i,fl:_,sun:o});let B=0,F=0,G=Math.min(i?1.2:1.7,window.devicePixelRatio||1),H=()=>{let ye=e.clientWidth,ve=e.clientHeight;if(!ye||ye===B&&ve===F)return;B=ye,F=ve,r.setPixelRatio(G),r.setSize(ye,ve,!1),n.aspect=ye/ve;let $e=ye/ve;n.fov=$e<1?48:34,n.updateProjectionMatrix()},X=0,U=0,te=null,J=0,Q=t.touch;if(Q){Q.addEventListener("pointerdown",ye=>te=ye.clientX),addEventListener("pointermove",ye=>{if(te==null)return;let ve=ye.clientX-te;te=ye.clientX,U=-ve*.0042,J+=U},{passive:!0});for(let ye of["pointerup","pointercancel"])addEventListener(ye,()=>te=null)}let de=ye=>{te==null&&(J+=U,U*=.94),J=Math.max(-.95,Math.min(.95,J));let ve=bt/2-.32+Math.sin(ye*.045)*.34+J,$e=B/F>1,ge=($e?64:57)+Math.sin(ye*.07)*3,we=($e?25:28)+Math.sin(ye*.052+1)*3;n.position.set(Math.cos(ve)*ge+1,we,Math.sin(ve)*ge),n.lookAt(1.4,$e?11:17.8,0)},ce=!1,Z=0,he=0,ze=t.t0||0,oe=0,Ye=0,Te=ye=>{Z=ce?requestAnimationFrame(Te):0;let ve=ye-he;if(!(ve<30)){if(he=ye,ze+=Math.min(.1,ve/1e3),Ye++,Ye>20){if(oe=ve>58?oe+1:Math.max(0,oe-1),oe>25&&G>1)oe=0,G=Math.max(1,G-.35),B=0;else if(oe>40&&R.M.geometry.instanceCount>900){oe=0;let $e=Math.round(R.M.geometry.instanceCount*.65);R.M.geometry.instanceCount=R.SM.geometry.instanceCount=$e}}Ke()}},Ke=()=>{H(),B&&(Ra.value=ze,nn.value.y=1e4,de(ze),r.render(a,n))};return L(t.phase==null?2:t.phase),{phase(ye){L(ye),ce||Ke()},play(ye){ye!==ce&&(ce=ye,ye?(he=performance.now(),Z=requestAnimationFrame(Te)):cancelAnimationFrame(Z))},shot(ye,ve){ze=ye,ve!=null&&(J=ve),Ke()},dispose(){ce=!1,cancelAnimationFrame(Z),r.dispose()},canvas:e,info:()=>r.info.render}}var lt=Math.PI,Ci=104,Li=9.9,Ni=18.25,Zt=[95.4,100.4],Ht=2.25,ls=(e,t,i)=>Math.max(t,Math.min(i,e)),mi=e=>(e=(e+lt)%(2*lt),(e<0?e+2*lt:e)-lt),Tr=[["باب الملك عبدالعزيز","1",-2.36],["باب الصفا","11",2.95],["باب الفتح","45",1.02],["باب الملك عبدالله","100",.5],["باب العمرة","62",-.12],["باب الملك فهد","79",-.92]],gr=.21,Xr=[];for(let e of[.76,-.52,-1.62,2.2])Xr.push({a:e-gr-.02,y:0,t:Li},{a:e+.02,y:Li,t:Ni});var us=[-142,72],hs=[185,255],wr=[21.5,163.5],qr=Math.atan2(hs[1]-us[1],hs[0]-us[0]),$t=Math.hypot(hs[1]-us[1],hs[0]-us[0]),Xh=(e,t)=>{let i=Math.cos(qr),r=Math.sin(qr),a=e-wr[0],n=t-wr[1];return[a*i+n*r,-a*r+n*i]},vr=[.24,-1.2,-2.75,1.62],Mi=90.5,Zv=e=>String(e).replace(/\d/g,t=>"٠١٢٣٤٥٦٧٨٩"[t]);function qh(e,t){return ri(oi(1024,224,(i,r,a)=>{i.fillStyle="#0f4a3c",i.fillRect(0,0,r,a),i.strokeStyle="#e8c46a",i.lineWidth=10,i.strokeRect(14,14,r-28,a-28),i.fillStyle="#fff6dd",i.textAlign="center",i.textBaseline="middle",i.direction="rtl",i.font='700 104px "El Messiri","Readex Pro",sans-serif',i.fillText(e+(t?"  "+Zv(t):""),r/2,a/2+6)}))}function Kv(e,t,i={}){let r;{let a=Math.cos(qr),n=Math.sin(qr),s=i.low?90:190;i.cus=[...Array(s)].map((l,o)=>{let u=(o/s-.5)*($t-50),h=(o%2?1:-1)*(2.2+o*37%60/10);return[3,Math.atan2(a,n)+(o%2?0:lt),wr[0]+a*u-n*h,wr[1]+n*u+a*h]})}return hl(e,{low:i.low,cus:i.cus,onPhase:a=>{i.__q=a,i.__bm&&(i.__bm.emissiveIntensity=a.lamp*.55)},phase:i.phase,tour(a){let{rn:n,sc:s,cam:l,pp:o,ms:u,tm:h,eye:d}=a,c=u.userData,f=new hi;s.add(f),c.lamps.removeFromParent(),c.lamps2.removeFromParent();let _=.5/kt*2*lt,v=new ot({color:"#cfc7b8",roughness:.3,side:_i}),m=new ot({color:"#e8dcc6",roughness:.8,emissive:"#c9a469",emissiveIntensity:.22}),p=new ot({color:"#dccdb2",roughness:.6,emissive:"#8a6a3a",emissiveIntensity:.16}),y=new ot({color:"#e2b558",metalness:1,roughness:.3}),A=new Zi({color:"#ffe9b8"}),M=new ot({color:"#17523f",roughness:.9}),R=new ot({color:"#bfe3e6",roughness:.05,metalness:.2,transparent:!0,opacity:.28}),w=new ot({color:"#b9bec3",metalness:.9,roughness:.35}),g=(Y,fe,ae)=>Y>Zt[0]-.1&&Y<Zt[1]+.1&&Xr.some(pe=>pe.t===ae&&(()=>{let x=mi(fe-pe.a);return x>-.005&&x<gr-.012})()),b=(Y,fe,ae,pe=Pt-.6,x=Ci+.2)=>{let C=[pe,78,86,Zt[0],Zt[1],x],O=420,q=[],se=[];for(let _e=0;_e<O;_e++){let We=_e/O*2*lt,ht=(_e+1)/O*2*lt;for(let Tt=0;Tt<C.length-1;Tt++){if(g((C[Tt]+C[Tt+1])/2,mi((We+ht)/2),Y))continue;let Ot=[[C[Tt],We],[C[Tt+1],We],[C[Tt+1],ht],[C[Tt],ht]].map(([Rt,zt])=>[Math.cos(zt)*Rt,Y-(fe?.7:0),Math.sin(zt)*Rt]);for(let Rt of fe?[0,1,2,0,2,3]:[0,2,1,0,3,2])q.push(...Ot[Rt]),se.push(0,fe?-1:1,0)}}let Me=new fi;Me.setAttribute("position",new ci(new Float32Array(q),3)),Me.setAttribute("normal",new ci(new Float32Array(se),3));let Ue=new nt(Me,ae);Ue.receiveShadow=!0,Ue.castShadow=!fe,Ue.frustumCulled=!1,f.add(Ue)},I=a.fl.clone();I.onBeforeCompile=a.fl.onBeforeCompile,I.transparent=!1,I.opacity=1,I.color.set("#cdc4b3"),b(.03,0,I),b(Li,0,I),b(Li,1,m),b(Ni,0,I),b(Ni,1,m),u.children.forEach(Y=>{Y.geometry&&Y.geometry.type==="ExtrudeGeometry"&&Y.rotation.x&&(Y.visible=!1)});let z=new nt(new Xu(Ci,196,96),new ot({color:"#c3bbae",roughness:.6}));z.rotation.x=-lt/2,z.receiveShadow=!0,f.add(z);let L=new nt(new Xu(190,900,64),new ot({color:"#a8977c",roughness:1}));L.rotation.x=-lt/2,L.position.y=-.2,f.add(L);let B=new Ut,F=new qi,G=new j(0,1,0),H=new j,X=new j(1,1,1),U=(Y,fe,ae,pe)=>{let x=new qn(Y,fe,ae.length);return ae.forEach(([C,O,q,se,Me],Ue)=>{F.setFromAxisAngle(G,-O-lt/2+(Me||0)),B.compose(H.set(Math.cos(O)*C,q,Math.sin(O)*C),F,se?new j(...se):X),x.setMatrixAt(Ue,B)}),x.castShadow=!!pe,x.receiveShadow=!0,x.frustumCulled=!1,f.add(x),x},te=[76.5,83,89.5],J=[],Q=[],de=[],ce=[],Z=[],he=Y=>vr.some(fe=>Math.abs(mi(Y-fe))<.05);for(let[Y,fe]of[[0,Li-.7],[Li,Ni-Li-.7]])for(let ae of te)for(let pe=0;pe<kt;pe++){let x=(pe+.5)/kt*2*lt;J.push([ae,x,Y+fe/2,[1,fe,1]]),Q.push([ae,x,Y+fe-.45],[ae,x,Y+.3]);let C=pe/kt*2*lt;if(de.push([ae,C,Y+fe-.35,[ae*2*lt/kt,1,1]]),pe%2===0&&ae<85&&ce.push([ae+3.2,C,Y+fe-1.9]),Y===0&&ae<77&&pe%7===3)for(let O of[-.012,0,.012])Z.push([ae+1.1,x+O,.75])}U(new Xt(.46,.5,1,14),new ot({color:"#e9e2d6",roughness:.25}),J,1),U(new Xt(.82,.56,.7,8),y,Q),U(new At(1,.7,.8),p,de),U(new Ma(1.05,.09,6,20).rotateX(lt/2),y,ce),U(new Ma(.6,.07,6,16).rotateX(lt/2).translate(0,-.4,0),y,ce),U(new Xt(.03,.03,1.3,5).translate(0,.7,0),y,ce);{let Y=[];for(let[fe,ae,pe]of ce)for(let x=0;x<6;x++)Y.push([fe+Math.cos(x*lt/3)*1.05,ae+Math.sin(x*lt/3)*1.05/fe,pe+.17]);U(new Ri(.15,8,6),A,Y)}U(new Xt(.3,.33,1.05,12),new ot({color:"#e7d9b7",roughness:.5}),Z,1),U(new Xt(.33,.33,.14,12).translate(0,.6,0),new ot({color:"#2f7a55",roughness:.5}),Z);{let Y=ri(oi(256,512,(pe,x,C)=>{pe.fillStyle="#8c1f28",pe.fillRect(0,0,x,C),pe.strokeStyle="#e0b973",pe.lineWidth=7,pe.strokeRect(14,14,x-28,C-28),pe.lineWidth=4,pe.beginPath(),pe.moveTo(46,C-40),pe.lineTo(46,190),pe.quadraticCurveTo(56,96,x/2,62),pe.quadraticCurveTo(x-56,96,x-46,190),pe.lineTo(x-46,C-40),pe.stroke();for(let O=0;O<5;O++)pe.beginPath(),pe.arc(x/2,170+O*62,15-O,0,7),pe.stroke()})),fe=[];for(let pe of[0,Li])for(let x of[79.2,80.7,85.6,87.1])for(let C=0;C<kt*8;C++){let O=(C+.5)/(kt*8)*2*lt;C%8===0||C%8===7||Tr.some(q=>Math.abs(mi(O-q[2]))<.055)&&!pe||fe.push([x,O,pe+.06])}let ae=new Ji(.92,1.45);ae.rotateX(-lt/2),ae.rotateY(lt),U(ae,new ot({map:Y,roughness:1}),fe)}{let Y=[];for(let ae=0;ae<168;ae++){let pe=(ae+.5)/168*2*lt;if(Tr.some(x=>Math.abs(mi(pe-x[2]))<.052)){Y.push([Ci,pe,14.1,[1,.46,1]]);continue}Y.push([Ci,pe,9.6])}U(new At(Ci*2*lt/168+.05,19.2,1),p,Y,1);let fe=[];for(let ae=0;ae<168;ae+=2){let pe=(ae+.5)/168*2*lt;if(!Tr.some(x=>Math.abs(mi(pe-x[2]))<.07))for(let x of[0,Li])fe.push([Ci-.55,pe,x+3.6])}U(c.arch(4,5.6,2.9,5,.12),c.trim,fe);for(let[ae,pe,x]of Tr){let C=new hi,O=new nt(c.arch(16,17.5,8.6,8.7,2.4),c.trim);O.castShadow=!0,O.position.z=1,C.add(O);for(let q of[1,-1]){let se=new nt(new Ji(8.6,1.88),new ot({map:qh(ae,pe),roughness:.6,emissive:"#fff",emissiveMap:null,emissiveIntensity:0}));se.position.set(0,10.3,q>0?1.2:-1.55),q<0&&(se.rotation.y=lt),se.material.emissive.set("#2a2a20"),se.material.emissiveIntensity=.6,C.add(se)}for(let q of[-6.5,6.5]){let se=new nt(new Ri(.4,12,8),A);se.position.set(q,6,1.6),C.add(se)}C.position.set(Math.cos(x)*(Ci+.4),0,Math.sin(x)*(Ci+.4)),C.rotation.y=-x+lt/2,f.add(C)}}{let Y=[],fe=[];for(let C of Xr)for(let O=0;O<56;O++){let q=C.a+(O+.5)/56*gr,se=C.y+(O+1)/56*(C.t-C.y);if(Y.push([(Zt[0]+Zt[1])/2,q,se-.3,[1,1,1]]),O%4===0)for(let Me of[Zt[0]+.12,Zt[1]-.12])fe.push([Me,q,se+.45])}U(new At(Zt[1]*gr/56+.03,.6,Zt[1]-Zt[0]),v,Y,1),U(new At(.07,1,.07),y,fe);let ae=[];for(let C of Xr)for(let O=0;O<40;O++){let q=C.a+(O+.5)/40*gr;for(let se of[Zt[0]+.12,Zt[1]-.12])ae.push([se,q,C.y+(O+.5)/40*(C.t-C.y)+1.08]);for(let se of[Zt[0]-.05,Zt[1]+.05]);}U(new At(Zt[1]*gr/40+.05,.09,.1),y,ae);let pe=[];for(let C of Xr)for(let O=0;O<=20;O++)for(let q of[Zt[0]-.15,Zt[1]+.15])pe.push([q,C.a+O/20*gr,C.t+.5]);U(new At(1.06,1,.06),R,pe);let x=pe.map(C=>[C[0],C[1],C[2]+.52]);U(new At(1.06,.07,.1),y,x)}let ze=[];{let Y=[];for(let x of vr)for(let C of[-1.5,1.5])for(let O of[-1.5,1.5])Y.push([Mi+O,x+C/Mi,Ni/2+1.6]);U(new At(.16,Ni+3.2,.16),w,Y);let fe=[];for(let x of vr){fe.push([Mi+1.5,x,Ni/2+1.6]);for(let C of[1,-1])fe.push([Mi,x+C*1.5/Mi,Ni/2+1.6,,lt/2])}U(new At(3,Ni+3.2,.05),R,fe);for(let x of vr){let C=new hi,O=new nt(new At(2.8,.12,2.8),w),q=new nt(new At(2.8,.12,2.8),A);q.position.y=3,C.add(O,q),C.position.set(Math.cos(x)*Mi,.12,Math.sin(x)*Mi),C.rotation.y=-x-lt/2,f.add(C),ze.push(C)}let ae=ri(oi(512,160,(x,C,O)=>{x.fillStyle="#0f4a3c",x.fillRect(0,0,C,O),x.fillStyle="#fff6dd",x.font='700 92px "El Messiri","Readex Pro",sans-serif',x.textAlign="center",x.textBaseline="middle",x.fillText("أسانسير",C/2,O/2+6)})),pe=new ot({map:ae,side:_i,emissive:"#223",emissiveIntensity:.5});for(let x of vr)for(let C of[0,Li,Ni]){let O=new nt(new Ji(2.6,.8),pe);O.position.set(Math.cos(x)*(Mi-1.6),C+3.6,Math.sin(x)*(Mi-1.6)),O.rotation.y=-x-lt/2,f.add(O)}}{let Y=[],fe=[];for(let[ae,pe]of[[Li,Pt+1],[Ni,Pt+1.6]])for(let x=0;x<kt*3;x++)Y.push([pe,(x+.5)/(kt*3)*2*lt,ae+.55]),fe.push([pe,(x+.5)/(kt*3)*2*lt,ae+1.14]);U(new At(2.72,1.05,.06),R,Y),U(new At(2.74,.1,.16),y,fe)}{let Y=ri(oi(256,256,(pe,x,C)=>{pe.fillStyle="#cdbda1",pe.fillRect(0,0,x,C);for(let O=10;O<C;O+=32)for(let q=8;q<x;q+=32)pe.fillStyle=(q*7+O*3)%5<2?"#6f7f8c":"#4b5a68",pe.fillRect(q,O,17,20)}));Y.wrapS=Y.wrapT=1e3,Y.repeat.set(2,4);let fe=[];for(let pe=0;pe<46;pe++){let x=pe/46*2*lt;if(x>.72&&x<1.3||x>3.6&&x<4.2)continue;let C=pe*37%17/17,O=26+C*58;fe.push([222+pe*13%7*9,x,O/2,[20+C*12,O,20]])}U(new At(1,1,1),new ot({map:Y,roughness:.8}),fe);let ae=[];for(let pe=0;pe<30;pe++)ae.push([400+pe*29%60,pe/30*2*lt,20,[1,1+pe*11%6*.2,1]]);U(new Ri(75,10,7),new ot({color:"#8d7a60",roughness:1,flatShading:!0}),ae)}{let Y=new hi,fe=(We,ht,Tt,Ot,Rt,zt,ir,gl)=>{let Rr=new nt(new At(We,ht,Tt),Ot);return Rr.position.set(Rt,zt,ir),Rr.castShadow=!!gl,Rr.receiveShadow=!0,Y.add(Rr),Rr};Y.position.set(wr[0],0,wr[1]),Y.rotation.y=-qr,f.add(Y);let ae=new ot({color:"#d9d3c8",roughness:.28});fe($t+22,.1,22,ae,0,.03,0),fe($t+22,.6,23,m,0,8.6,0,1),fe($t+22,.7,24,c.stone,0,18,0,1),fe($t+22,.4,22,m,0,16.6,0);let pe=(We,ht,Tt,Ot)=>{let Rt=new qn(We,ht,Tt.length);Tt.forEach((zt,ir)=>{F.setFromAxisAngle(G,zt[3]||0),B.compose(H.set(zt[0],zt[1],zt[2]),F,X),Rt.setMatrixAt(ir,B)}),Rt.castShadow=!!Ot,Rt.receiveShadow=!0,Rt.frustumCulled=!1,Y.add(Rt)},x=[],C=[],O=[],q=[],se=[],Me=[],Ue=[];for(let We=-$t/2-6;We<$t/2+6;We+=12){for(let ht of[-10.6,10.6])x.push([We+6,0,ht]),C.push([We+6,8.9,ht]);if(O.push([We,4.4,0]),q.push([We,8,0],[We,.4,0]),Math.abs(We+6)<$t/2-14&&se.push([We+6,.55,0]),We+6>-112&&We+6<-54)for(let ht of[-10,-0,10])Me.push([We+6,7.9,ht]);for(let ht of[-5,5])Ue.push([We+6,8.2,ht])}pe(c.arch(12,8.6,8.4,7.2,.9),c.trim,x,1),pe(c.arch(12,8.6,8,6.6,.8),c.trim,C,1),pe(new Xt(.5,.5,8.6,12),new ot({color:"#e9e2d6",roughness:.25}),O),pe(new Xt(.85,.6,.7,8),y,q),pe(new At(12,1.1,.35),v,se),pe(new At(11,.35,.35),new Zi({color:"#35e07a"}),Me),pe(new At(5,.12,.6),A,Ue);let _e=new ot({color:"#6f6152",roughness:1,flatShading:!0});for(let[We,ht,Tt]of[[-1,"الصفا",3.4],[1,"المروة",2.6]]){let Ot=We*($t/2+3);for(let zt=0;zt<7;zt++){let ir=new nt(new Ri(2+zt*37%5*.35,6,4),_e);ir.scale.y=Tt/4,ir.position.set(Ot+We*(zt%3)*1.6,.2,-6+zt*2),ir.rotation.y=zt,Y.add(ir)}let Rt=new nt(new Ji(6,1.31),new ot({map:qh(ht,""),emissive:"#2a2a20",emissiveIntensity:.6}));Rt.position.set(We*($t/2-4),6.6,0),Rt.rotation.y=-We*lt/2,Y.add(Rt)}for(let We of[-112,-54]){let ht=new nt(new At(.3,.5,20),new Zi({color:"#35e07a"}));ht.position.set(We,7.7,0),Y.add(ht)}}{let Y=new hi,fe=new ot({color:"#cdb893",roughness:.7}),ae=ri(oi(128,256,(_e,We,ht)=>{_e.fillStyle="#cbb793",_e.fillRect(0,0,We,ht);for(let Tt=6;Tt<ht;Tt+=16)for(let Ot=6;Ot<We;Ot+=16)_e.fillStyle=(Ot*5+Tt*3)%7<3?"#7b8a95":"#56646f",_e.fillRect(Ot,Tt,8,9)}));ae.wrapS=ae.wrapT=1e3,ae.repeat.set(2,5);let pe=new ot({map:ae,emissiveMap:ae,emissive:"#ffcf87",emissiveIntensity:0,roughness:.7}),x=(_e,We,ht,Tt,Ot,Rt)=>{let zt=new nt(new At(_e,We,_e),Rt);zt.position.set(ht,Tt+We/2,Ot),Y.add(zt)};for(let[_e,We,ht]of[[-62,-14,240],[62,-14,240],[-48,40,230],[48,40,230],[-95,20,200],[95,20,200]])x(34,ht,_e,0,We,pe);x(230,60,0,-0,60,pe),x(54,380,0,0,20,pe),x(60,10,0,380,20,fe),x(48,58,0,390,20,fe),x(54,6,0,448,20,fe);let C=ri(oi(256,256,(_e,We)=>{_e.fillStyle="#0f5a43",_e.fillRect(0,0,We,We),_e.fillStyle="#f3efe2",_e.beginPath(),_e.arc(128,128,112,0,7),_e.fill(),_e.strokeStyle="#0f5a43",_e.lineWidth=8;for(let Ot=0;Ot<12;Ot++)_e.save(),_e.translate(128,128),_e.rotate(Ot*lt/6),_e.beginPath(),_e.moveTo(0,-104),_e.lineTo(0,-84),_e.stroke(),_e.restore();let ht=new Date,Tt=(Ot,Rt,zt)=>{_e.save(),_e.translate(128,128),_e.rotate(Ot),_e.lineWidth=zt,_e.lineCap="round",_e.beginPath(),_e.moveTo(0,14),_e.lineTo(0,-Rt),_e.stroke(),_e.restore()};Tt((ht.getHours()%12+ht.getMinutes()/60)*lt/6,56,14),Tt(ht.getMinutes()*lt/30,86,9)})),O=new Zi({map:C});for(let _e=0;_e<4;_e++){let We=new nt(new Ji(43,43),O);We.position.set(Math.sin(_e*lt/2)*24.4,419,20+Math.cos(_e*lt/2)*24.4),We.rotation.y=_e*lt/2,Y.add(We)}let q=new nt(new Xt(1,20,95,8),fe);q.position.set(0,500,20),Y.add(q);let se=new nt(new Ma(9,1.6,6,20,lt*1.55),y);se.position.set(0,558,20),se.rotation.z=lt*1.72,Y.add(se);let Me=-2.39,Ue=370;Y.position.set(Math.cos(Me)*Ue,0,Math.sin(Me)*Ue),Y.rotation.y=-Me-lt/2,f.add(Y),i.__bm=pe}n.shadowMap.needsUpdate=!0;let oe=new j(0,Ht,34),Ye=0,Te=0,Ke=.12,ye=0,ve=0,$e=0,ge=null,we=null,Ee=0,Le=i.t0||0,Oe=()=>[Math.hypot(oe.x,oe.z),Math.atan2(oe.z,oe.x)],qe=(Y,fe)=>{if(Y<Zt[0]||Y>Zt[1])return null;let ae=null;for(let pe of Xr){let x=mi(fe-pe.a)/gr;if(x>=0&&x<=1){let C=pe.y+x*(pe.t-pe.y);(ae==null||Math.abs(C-(oe.y-Ht))<Math.abs(ae-(oe.y-Ht)))&&(ae=C)}}return ae},Ve=[0,Li,Ni],st=(Y,fe)=>{if(oe.y-Ht<1){let[q,se]=Xh(Y,fe);if(Math.abs(se)<14&&Math.abs(q)<$t/2+12){let Me=Math.abs(se),Ue=Math.abs(q);if(Ue>$t/2-3)return null;if(Me>9.6&&Me<11.6){let _e=((q+$t/2+6)%12+12)%12;return _e>2.7&&_e<9.3?0:null}return Me<.95&&(Ue<$t/2-12||((q+$t/2+6)%12+12)%12<1.1||((q+$t/2+6)%12+12)%12>10.9)||Math.hypot(Y,fe)>176&&Me>11.6?null:0}}let ae=Math.hypot(Y,fe),pe=Math.atan2(fe,Y),x=oe.y-Ht,C=qe(ae,pe);if(C!=null&&Math.abs(C-x)<.95)return C;let O=Ve.reduce((q,se,Me)=>Math.abs(se-x)<Math.abs(Ve[q]-x)?Me:q,0);if(Math.abs(Ve[O]-x)>1||C!=null&&g(ae,pe,Ve[O]))return null;for(let q of Xr)if(q.y===Ve[O]&&ae>Zt[0]-.3&&ae<Zt[1]+.3){let se=mi(pe-q.a)/gr;if(se>.05&&se<1&&q.y+se*(q.t-q.y)-Ve[O]<Ht+.6)return null}for(let q of vr)if(Math.abs(ae-Mi)<1.9&&Math.abs(mi(pe-q))*Mi<1.9)return null;if(O===0){if(Math.abs(Y)<li/2+1.3&&Math.abs(fe)<ii/2+1.3)return null;let q=(Y-li/2-2.3)/.96,se=fe/.84,Me=Math.hypot(q,se);if(q>-.2&&Me>4.4&&Me<7.1||Math.hypot(Y+.6,fe-ii/2-12.6)<1.7)return null;if(ae>Pt-1.2&&ae<Pt+2){let Ue=(pe/(2*lt)*kt%1+1)%1;if(Math.min(Ue,1-Ue)>.29)return null}if(ae>Ci-1.6&&ae<Ci+3&&!Tr.some(Ue=>Math.abs(mi(pe-Ue[2]))*Ci<3.6)||ae>178)return null}else if(ae<Pt+(O===1?1.7:2.3)||ae>Ci-1.4)return null;if(O<2){for(let q of te)if(Math.abs(ae-q)<1){let se=((pe/(2*lt)*kt+.5)%1+1)%1,Me=Math.min(se,1-se)*2*lt/kt*q;if(Math.hypot(Me,ae-q)<.95)return null}}return Ve[O]},re=(Y,fe)=>{let ae=Math.max(1,Math.ceil(Math.hypot(Y,fe)/.3));for(let pe=0;pe<ae;pe++){let x=oe.x+Y/ae,C=oe.z+fe/ae,O=st(x,C);if(O!=null)oe.x=x,oe.z=C;else if((O=st(x,oe.z))!=null)oe.x=x;else if((O=st(oe.x,C))!=null)oe.z=C;else return;oe.y+=(O+Ht-oe.y)*(Math.abs(O+Ht-oe.y)>.5?.5:1)}},Se=Y=>{we||(ge=null,re(-Math.sin(Te)*Y,-Math.cos(Te)*Y))},D=(Y,fe,ae,pe,x=.03)=>({x:Math.cos(fe)*Y,z:Math.sin(fe)*Y,y:ae+Ht,look:pe,ph:x}),Pe=(Y,fe,ae,pe)=>Math.atan2(-(ae-Y),-(pe-fe)),Ne={kaaba:()=>({x:1.5,y:Ht+.5,z:29,tx:0,tz:0,ph:.17}),hajar:()=>({x:-10.2,y:Ht,z:10.4,tx:-5.9,tz:5.3,ph:-.02}),maqam:()=>({x:2.6,y:Ht,z:ii/2+17,tx:-.6,tz:ii/2+12.6,ph:-.02}),hijr:()=>({x:19.5,y:Ht+.4,z:4.2,tx:6,tz:0,ph:.13}),hall:()=>({...D(80.4,lt/2,0),tx:0,tz:0,ph:.05}),l1:()=>({...D(72.2,lt/2-4*lt/kt,Li),tx:0,tz:0,ph:-.09}),roof:()=>({...D(73.6,lt/2+.3,Ni+.5),tx:0,tz:0,ph:-.13}),safa:()=>Re(-$t/2+22,5,1),marwa:()=>Re($t/2-22,-5,-1),clock:()=>({x:-34,y:Ht,z:-36,tx:-270,tz:-252,ph:.34}),sky:()=>({x:26,y:74,z:88,tx:0,tz:0,ph:-.62,fly:1})};Tr.forEach((Y,fe)=>Ne["g"+fe]=()=>({...D(124,Y[2],0),tx:0,tz:0,ph:.1}));let Re=(Y,fe,ae)=>{let pe=Math.cos(qr),x=Math.sin(qr),C=wr[0]+pe*Y-x*fe,O=wr[1]+x*Y+pe*fe;return{x:C,z:O,y:Ht,tx:C-pe*30*ae,tz:O-x*30*ae,ph:.02}},Ce=(Y,fe)=>{let ae=Ne[Y]();we=null;let pe=Pe(ae.x,ae.z,ae.tx,ae.tz);if(fe){oe.set(ae.x,ae.y,ae.z),Te=pe,Ke=ae.ph;return}let x={x:oe.x,y:oe.y,z:oe.z,yaw:Te,pit:Ke},C=Math.hypot(ae.x-x.x,ae.z-x.z,ae.y-x.y),O=0,q=ls(1.6+C/55,1.8,4),se=C>14?ls(C*.42,9,46):0,Me=mi(pe-x.yaw);ge=Ue=>{O=Math.min(1,O+Ue/q);let _e=O*O*(3-2*O),We=Math.sin(lt*O);oe.set(x.x+(ae.x-x.x)*_e,x.y+(ae.y-x.y)*_e+se*We,x.z+(ae.z-x.z)*_e),Te=x.yaw+Me*_e,Ke=x.pit+(ae.ph-x.pit)*_e-(se>9?.35*We:0),O>=1&&(ge=null)}},yt=Y=>{let fe=Ve.reduce((q,se,Me)=>Math.abs(se+Ht-oe.y)<Math.abs(Ve[q]+Ht-oe.y)?Me:q,0);if(we||Y===fe&&oe.y<30)return;let ae=Oe()[1],pe=0;vr.forEach((q,se)=>{Math.abs(mi(q-ae))<Math.abs(mi(vr[pe]-ae))&&(pe=se)});let x=ze[pe],C=vr[pe];ge=null;let O=oe.y>30?0:fe;oe.set(Math.cos(C)*(Mi+.2),Ve[O]+Ht,Math.sin(C)*(Mi+.2)),Te=Pe(oe.x,oe.z,0,0),Ke=0,we={g:x,c:C,y:Ve[O],to:Ve[Y],w:.7},x.position.y=Ve[O]+.12,t.say("الأسانسير: "+et[Y])},et=["الدور الأرضي","الدور الأول","السطح"],it=()=>{let[Y,fe]=Oe(),ae=oe.y-Ht;if(oe.y>30)return"الحرم من فوق";{let[O,q]=Xh(oe.x,oe.z);if(ae<1&&Math.abs(q)<11.6&&Math.abs(O)<$t/2+8)return O<-$t/2+26?"المسعى، عند الصفا":O>$t/2-26?"المسعى، عند المروة":O>-112&&O<-54?"المسعى، بين العلمين الأخضرين":"المسعى، بين الصفا والمروة"}let pe=Ve.reduce((O,q,se)=>Math.abs(q-ae)<Math.abs(Ve[O]-ae)?se:O,0);if(Math.abs(Ve[pe]-ae)>.8)return we?"في الأسانسير":"على السلم";let x=Tr.reduce((O,q)=>Math.abs(mi(q[2]-fe))<Math.abs(mi(O[2]-fe))?q:O),C=Math.abs(mi(x[2]-fe))<.3;return pe===2?"السطح":pe===1?"الدور الأول"+(C?"، ناحية "+x[0]:""):Y>Ci?"الساحة الخارجية"+(C?"، "+x[0]+" رقم "+x[1]:""):Y>Pt?"الرواق"+(C?"، ناحية "+x[0]+" رقم "+x[1]:""):Math.hypot(oe.x+.6,oe.z-ii/2-12.6)<7?"عند مقام إبراهيم":Math.hypot(oe.x+li/2,oe.z-ii/2)<8?"عند الحجر الأسود":oe.x>li/2&&oe.x<24&&Math.abs(oe.z)<9?"عند الحِجر":"صحن المطاف"},pt=new Map,N=0,S=0,K=0,Ae=Y=>{if(e.setPointerCapture&&e.setPointerCapture(Y.pointerId),pt.set(Y.pointerId,[Y.clientX,Y.clientY]),K=0,ye=ve=0,pt.size===2){let[fe,ae]=[...pt.values()];N=Math.hypot(fe[0]-ae[0],fe[1]-ae[1])}},me=Y=>{let fe=pt.get(Y.pointerId);if(!fe)return;let ae=Y.clientX-fe[0],pe=Y.clientY-fe[1];if(pt.set(Y.pointerId,[Y.clientX,Y.clientY]),K+=Math.abs(ae)+Math.abs(pe),pt.size===1)ye=ae*.0046,ve=pe*.0046,Te+=ye,Ke=ls(Ke+ve,-1.45,1.45),ge&&(ge=null);else if(pt.size===2){let[x,C]=[...pt.values()],O=Math.hypot(x[0]-C[0],x[1]-C[1]);oe.y>30?Be((O-N)*.25):Se((O-N)*.075),N=O}},Ie=Y=>{if(pt.has(Y.pointerId)&&(pt.delete(Y.pointerId),K<8&&!pt.size)){let fe=performance.now();if(fe-S<330){let ae=0,pe=()=>{ae++<34&&!pt.size&&(Se(.24),setTimeout(pe,16))};oe.y>30?Be(16):pe(),S=0}else S=fe}},Be=Y=>{let fe=Math.cos(Ke);oe.x-=Math.sin(Te)*fe*Y,oe.z-=Math.cos(Te)*fe*Y,oe.y=Math.max(31,oe.y+Math.sin(Ke)*Y);let ae=Math.hypot(oe.x,oe.z);ae>170&&(oe.x*=170/ae,oe.z*=170/ae),oe.y>120&&(oe.y=120),oe.y<=31.5&&Y>0&&Ce(Math.hypot(oe.x,oe.z)<Pt?"kaaba":"roof")},V=Y=>{Y.preventDefault();let fe=-Y.deltaY*.012;oe.y>30?Be(fe*4):Se(fe)},xe=new Set,P=Y=>{xe.add(Y.key)},W=Y=>xe.delete(Y.key);e.addEventListener("pointerdown",Ae),e.addEventListener("pointermove",me),e.addEventListener("pointerup",Ie),e.addEventListener("pointercancel",Ie),e.addEventListener("wheel",V,{passive:!1}),addEventListener("keydown",P),addEventListener("keyup",W);let E=0,$=0,le=Math.min(a.low?1.3:1.9,devicePixelRatio||1),be=0,ke=0,De=!0,ne=0,Je="",mt=()=>{let Y=e.clientWidth,fe=e.clientHeight;!Y||Y===E&&fe===$||(E=Y,$=fe,n.setPixelRatio(le),n.setSize(Y,fe,!1),l.aspect=Y/fe,l.fov=Y<fe?68:52,l.near=.25,l.far=1300,l.updateProjectionMatrix())},rt=Y=>{if(Le+=Y,ge)ge(Y);else if(we){let ae=we;if(ae.w>0)ae.w-=Y;else{let pe=Math.sign(ae.to-ae.y),x=Math.min(Math.abs(ae.to-ae.y),Y*3.4);if(ae.y+=pe*x,oe.y=ae.y+Ht,ae.g.position.y=ae.y+.12,Math.abs(ae.to-ae.y)<.001){let C=ae.c;oe.set(Math.cos(C)*(Mi-3),ae.to+Ht,Math.sin(C)*(Mi-3)),we=null,t.say(et[Ve.indexOf(ae.to)])}}}else{pt.size||(Te+=ye,Ke=ls(Ke+ve,-1.45,1.45),ye*=.9,ve*=.88);let ae=Ee;(xe.has("ArrowUp")||xe.has("w"))&&(ae=1),(xe.has("ArrowDown")||xe.has("s"))&&(ae=-1),xe.has("ArrowLeft")&&(Te+=Y*1.4),xe.has("ArrowRight")&&(Te-=Y*1.4),$e+=(ae-$e)*Math.min(1,Y*7),Math.abs($e)>.02&&(oe.y>30?Be($e*Y*22):Se($e*Y*7.5))}let fe=it();fe!==Je&&(Je=fe,t.where(fe))},He=()=>{mt(),E&&(h.value=Le,d.value.copy(oe),oe.y>Ht+6&&(d.value.y=1e4),l.position.copy(oe),Math.abs($e)>.05&&!ge&&!we&&oe.y<30&&(l.position.y+=Math.sin(Le*9)*.035),l.rotation.set(Ke,Te,0,"YXZ"),n.render(s,l))},ft=Y=>{be=De?requestAnimationFrame(ft):0;let fe=Y-ke;fe<24||(ke=Y,rt(Math.min(.08,fe/1e3)),fe>62&&++ne>30&&le>.9?(ne=0,le=Math.max(.9,le-.3),E=0):ne>45&&o.M.geometry.instanceCount>1e3&&(ne=0,o.M.geometry.instanceCount=o.SM.geometry.instanceCount=Math.round(o.M.geometry.instanceCount*.6)),He())};if(Ce("kaaba",1),!i.still){mt(),De=!1;let Y=0,fe=()=>{Y||r&&r.dead||(Y=1,De=!document.hidden,He(),t.ready&&t.ready(),ke=performance.now(),be=requestAnimationFrame(ft))};n.compileAsync(s,l).then(fe,fe),setTimeout(fe,6e3)}i.__q&&(i.__bm.emissiveIntensity=i.__q.lamp*.55),r={go:Ce,lift:yt,phase:a.phase,lifts:1,hold:Y=>Ee=Y,look(Y,fe){Te=Y,Ke=fe},step:Y=>{rt(Y),He()},pos:()=>[+oe.x.toFixed(1),+(oe.y-Ht).toFixed(1),+oe.z.toFixed(1),it()],set(Y,fe,ae,pe){oe.set(Y,fe+Ht,ae),Te=pe},walk:Se,play(Y){Y!==De&&(De=Y,Y&&(ke=performance.now(),be=requestAnimationFrame(ft)))},close(){r.dead=1,De=!1,cancelAnimationFrame(be),removeEventListener("keydown",P),removeEventListener("keyup",W),s.traverse(Y=>{Y.geometry&&Y.geometry.dispose();for(let fe of[].concat(Y.material||[])){for(let ae of["map","bumpMap","roughnessMap","metalnessMap"])fe[ae]&&fe[ae].dispose();fe.dispose()}}),n.dispose(),n.forceContextLoss()},gates:Tr.map((Y,fe)=>["g"+fe,Y[0]+" "+Y[1]]),info:()=>n.info.render}}}),r}var Ar=2.05,sn=Math.PI,on=(e,t,i)=>Math.max(t,Math.min(i,e)),Jv=e=>(e=(e+sn)%(2*sn),(e<0?e+2*sn:e)-sn);function jh(e,t,i,r){let a;return hl(e,{low:i.low,phase:i.phase,SR:i.SR||110,scene(n){let s=r(n),{rn:l,sc:o,cam:u,tm:h,eye:d}=n;n.phase(i.phase==null?2:i.phase),l.shadowMap.needsUpdate=!0;let c=new Map,f=6,_=(re,Se)=>{for(let D=Math.floor((re[0]-1)/f);D<=Math.floor((re[2]+1)/f);D++)for(let Pe=Math.floor((re[1]-1)/f);Pe<=Math.floor((re[3]+1)/f);Pe++){let Ne=D*4096+Pe;(c.get(Ne)||c.set(Ne,[]).get(Ne)).push(re)}};s.boxes.forEach(_),(s.cols||[]).forEach(re=>_([re[0]-re[2],re[1]-re[2],re[0]+re[2],re[1]+re[2],re[3]||0,re[4]||9,re[2]]));let v=new j,m=s.fly||45,p=0,y=0,A=0,M=0,R=0,w=null,g=0,b=i.t0||0,I=.55,z=(re,Se,D)=>{let Pe=null;for(let Ne of s.floors){if(re<Ne[0]||Se<Ne[1]||re>Ne[2]||Se>Ne[3])continue;let Re=typeof Ne[4]=="function"?Ne[4](re,Se):Ne[4];Re!=null&&Math.abs(Re-D)<.75&&(Pe==null||Re>Pe)&&(Pe=Re)}return Pe},L=(re,Se)=>{let D=v.y-Ar,Pe=z(re,Se,D);if(Pe==null)return null;let Ne=c.get(Math.floor(re/f)*4096+Math.floor(Se/f));if(Ne){for(let Re of Ne)if(!(Re[4]>=Pe+1.7||Re[5]<=Pe+.6)){if(Re[6]!=null){let Ce=(Re[0]+Re[2])/2,yt=(Re[1]+Re[3])/2;if(Math.hypot(re-Ce,Se-yt)<Re[6]+I)return null}else if(re>Re[0]-I&&re<Re[2]+I&&Se>Re[1]-I&&Se<Re[3]+I)return null}}return Pe},B=(re,Se)=>{let D=Math.max(1,Math.ceil(Math.hypot(re,Se)/.25));for(let Pe=0;Pe<D;Pe++){let Ne=v.x+re/D,Re=v.z+Se/D,Ce=L(Ne,Re);if(Ce!=null)v.x=Ne,v.z=Re;else if((Ce=L(Ne,v.z))!=null)v.x=Ne;else if((Ce=L(v.x,Re))!=null)v.z=Re;else return;v.y=Ce+Ar}},F=re=>{w||B(-Math.sin(p)*re,-Math.cos(p)*re)},G=(re,Se,D,Pe)=>Math.atan2(-(D-re),-(Pe-Se)),H=(re,Se)=>{let D=s.places[re];if(!D)return;let Pe=D.fly?D.y:D.y+Ar,Ne=G(D.x,D.z,D.tx,D.tz);if(Se){v.set(D.x,Pe,D.z),p=Ne,y=D.ph||0;return}let Re={x:v.x,y:v.y,z:v.z,yaw:p,pit:y},Ce=Math.hypot(D.x-Re.x,D.z-Re.z,Pe-Re.y),yt=on(1.6+Ce/60,1.8,4),et=Ce>14?on(Ce*.4,s.hop||22,60):0,it=Jv(Ne-Re.yaw),pt=0;w=N=>{pt=Math.min(1,pt+N/yt);let S=pt*pt*(3-2*pt),K=Math.sin(sn*pt);v.set(Re.x+(D.x-Re.x)*S,Re.y+(Pe-Re.y)*S+et*K,Re.z+(D.z-Re.z)*S),p=Re.yaw+it*S,y=Re.pit+((D.ph||0)-Re.pit)*S-(et?.35*K:0),pt>=1&&(w=null)}},X=re=>{let Se=Math.cos(y);v.x-=Math.sin(p)*Se*re,v.z-=Math.cos(p)*Se*re,v.y=on(v.y+Math.sin(y)*re,m,170);let D=Math.hypot(v.x,v.z),Pe=s.max||230;D>Pe&&(v.x*=Pe/D,v.z*=Pe/D),v.y<=m+.5&&re>0&&H(s.land||s.first)},U=()=>v.y>m-1&&!w,te=new Map,J=0,Q=0,de=0,ce=re=>{try{e.setPointerCapture(re.pointerId)}catch(Se){}if(te.set(re.pointerId,[re.clientX,re.clientY]),de=0,A=M=0,te.size===2){let[Se,D]=[...te.values()];J=Math.hypot(Se[0]-D[0],Se[1]-D[1])}},Z=re=>{let Se=te.get(re.pointerId);if(!Se)return;let D=re.clientX-Se[0],Pe=re.clientY-Se[1];if(te.set(re.pointerId,[re.clientX,re.clientY]),de+=Math.abs(D)+Math.abs(Pe),te.size===1)A=D*.0046,M=Pe*.0046,p+=A,y=on(y+M,-1.45,1.45);else if(te.size===2){let[Ne,Re]=[...te.values()],Ce=Math.hypot(Ne[0]-Re[0],Ne[1]-Re[1]);U()?X((Ce-J)*.25):F((Ce-J)*.075),J=Ce}},he=re=>{if(te.has(re.pointerId)&&(te.delete(re.pointerId),de<8&&!te.size)){let Se=performance.now();if(Se-Q<330){let D=0,Pe=()=>{D++<34&&!te.size&&(F(.24),setTimeout(Pe,16))};U()?X(16):Pe(),Q=0}else Q=Se}},ze=re=>{re.preventDefault();let Se=-re.deltaY*.012;U()?X(Se*4):F(Se)},oe=new Set,Ye=re=>{oe.add(re.key)},Te=re=>oe.delete(re.key);e.addEventListener("pointerdown",ce),e.addEventListener("pointermove",Z),e.addEventListener("pointerup",he),e.addEventListener("pointercancel",he),e.addEventListener("wheel",ze,{passive:!1}),addEventListener("keydown",Ye),addEventListener("keyup",Te);let Ke=0,ye=0,ve=Math.min(n.low?1.15:1.6,devicePixelRatio||1),$e=0,ge=0,we=!0,Ee=0,Le="",Oe=()=>{let re=e.clientWidth,Se=e.clientHeight;!re||re===Ke&&Se===ye||(Ke=re,ye=Se,l.setPixelRatio(ve),l.setSize(re,Se,!1),u.aspect=re/Se,u.fov=re<Se?68:52,u.near=.2,u.far=1200,u.updateProjectionMatrix())},qe=re=>{if(b+=re,w)w(re);else{te.size||(p+=A,y=on(y+M,-1.45,1.45),A*=.9,M*=.88);let D=g;(oe.has("ArrowUp")||oe.has("w"))&&(D=1),(oe.has("ArrowDown")||oe.has("s"))&&(D=-1),oe.has("ArrowLeft")&&(p+=re*1.4),oe.has("ArrowRight")&&(p-=re*1.4),R+=(D-R)*Math.min(1,re*7),Math.abs(R)>.02&&(U()?X(R*re*24):F(R*re*7.5))}let Se=U()?s.sky:s.where(v.x,v.z,v.y-Ar);Se!==Le&&(Le=Se,t.where(Se))},Ve=()=>{Oe(),Ke&&(h.value=b,d.value.copy(v),v.y>Ar+(s.eyeY||6)&&(d.value.y=1e4),u.position.copy(v),Math.abs(R)>.05&&!w&&!U()&&(u.position.y+=Math.sin(b*9)*.03),u.rotation.set(y,p,0,"YXZ"),l.render(o,u))},st=re=>{$e=we?requestAnimationFrame(st):0;let Se=re-ge;if(Se<30)return;ge=re,qe(Math.min(.08,Se/1e3));let D=n.pp&&n.pp.M.geometry;Se>62&&++Ee>25&&ve>.85?(Ee=0,ve=Math.max(.85,ve-.3),Ke=0):Ee>40&&D&&D.instanceCount>250&&(Ee=0,D.instanceCount=n.pp.SM.geometry.instanceCount=Math.round(D.instanceCount*.55)),Ve()};if(H(s.first,1),!i.still){Oe(),we=!1;let re=0,Se=()=>{re||a&&a.dead||(re=1,we=!document.hidden,Ve(),t.ready&&t.ready(),ge=performance.now(),$e=requestAnimationFrame(st))};l.compileAsync(o,u).then(Se,Se),setTimeout(Se,6e3)}a={go:H,lift(){},phase:n.phase,hold:re=>g=re,look(re,Se){p=re,y=Se},step:re=>{qe(re),Ve()},pos:()=>[+v.x.toFixed(1),+(v.y-Ar).toFixed(1),+v.z.toFixed(1),s.where(v.x,v.z,v.y-Ar)],set(re,Se,D,Pe){v.set(re,Se+Ar,D),w=null,Pe!=null&&(p=Pe)},walk:F,ok:()=>L(v.x,v.z),play(re){re!==we&&(we=re,re&&(ge=performance.now(),$e=requestAnimationFrame(st)))},close(){a.dead=1,we=!1,cancelAnimationFrame($e),removeEventListener("keydown",Ye),removeEventListener("keyup",Te),o.traverse(re=>{re.geometry&&re.geometry.dispose();for(let Se of[].concat(re.material||[]))Se.map&&Se.map.dispose(),Se.dispose()}),l.dispose(),l.forceContextLoss()},gates:s.list,lifts:0,info:()=>l.info.render}}}),a}var cl={};_c(cl,{BackSide:()=>ai,BoxGeometry:()=>At,Color:()=>gt,ConeGeometry:()=>Id,CylinderGeometry:()=>Xt,DoubleSide:()=>_i,Group:()=>hi,LatheGeometry:()=>xa,Mesh:()=>nt,MeshBasicMaterial:()=>Zi,MeshLambertMaterial:()=>Yu,MeshStandardMaterial:()=>ot,PI:()=>ln,PlaneGeometry:()=>Ji,R:()=>Et,RepeatWrapping:()=>Pr,SphereGeometry:()=>Ri,TorusGeometry:()=>Ma,Vector2:()=>Fe,canv:()=>oi,carpet:()=>ds,crowd:()=>ps,kit:()=>e_,lam:()=>Qv,paving:()=>cs,people:()=>Wr,tex:()=>ri});var ln=Math.PI,$v=new j(0,1,0),Qv=(e,t,i,r)=>new Yu({color:e,emissive:t||"#000",emissiveIntensity:i||0,...r});function e_(e){let t=new hi,i=new Map,r=new At(1,1,1),a=[],n=[],s=[],l=new qi,o=new Ut,u=new j,h=new j;e.sc.add(t);let d={G:t,boxes:a,cols:n,floors:s,put(c,f,_,v,m,p=1,y=1,A=1,M=0,R=1){let w=i.get(c);w||i.set(c,w=new Map);let g=w.get(f);g||w.set(f,g={L:[],cast:R}),g.L.push([_,v,m,p,y,A,M])},box(c,f,_,v,m,p,y,A=1,M=1){d.put(r,c,(f+m)/2,(_+p)/2,(v+y)/2,m-f,p-_,y-v,0,M),A&&a.push([f,v,m,y,_,p])},col(c,f,_,v,m){n.push([c,f,_,v,m])},floor(c,f,_,v,m){s.push([c,f,_,v,m])},stair(c,f,_,v,m,p,y,A,M=24){let R=p==="x"?(w=>y+(w-f)/(v-f)*(A-y)):((w,g)=>y+(g-_)/(m-_)*(A-y));s.push([f,_,v,m,R]);for(let w=0;w<M;w++){let g=y+(w+(A>y?1:0))/M*(A-y);p==="x"?d.put(r,c,f+(w+.5)/M*(v-f),g-.25,(_+m)/2,(v-f)/M+.02,.5,m-_):d.put(r,c,(f+v)/2,g-.25,_+(w+.5)/M*(m-_),v-f,.5,(m-_)/M+.02)}},tiles(c,f,_,v,m){let p=[...new Set([c,_,...m.flatMap(M=>[M[0],M[2]])])].filter(M=>M>=c&&M<=_).sort((M,R)=>M-R),y=[...new Set([f,v,...m.flatMap(M=>[M[1],M[3]])])].filter(M=>M>=f&&M<=v).sort((M,R)=>M-R),A=[];for(let M=0;M<y.length-1;M++){let R=null;for(let w=0;w<p.length-1;w++){let g=(p[w]+p[w+1])/2,b=(y[M]+y[M+1])/2,I=!m.some(z=>g>z[0]&&g<z[2]&&b>z[1]&&b<z[3]);I&&(R?R[2]=p[w+1]:R=[p[w],y[M],p[w+1],y[M+1]]),(!I||w===p.length-2)&&R&&(A.push(R),R=null)}}return A},arch(c,f,_,v,m,p=.62){let y=new kr;y.moveTo(-c/2,0),y.lineTo(c/2,0),y.lineTo(c/2,f),y.lineTo(-c/2,f),y.closePath();let A=new Ya,M=v*p;A.moveTo(-_/2,.01),A.lineTo(-_/2,M),A.bezierCurveTo(-_/2,M+(v-M)*.62,-_*.2,v*.97,0,v),A.bezierCurveTo(_*.2,v*.97,_/2,M+(v-M)*.62,_/2,M),A.lineTo(_/2,.01),A.closePath(),y.holes.push(A);let R=new _a(y,{depth:m,bevelEnabled:!1,curveSegments:5});return R.translate(0,0,-m/2),R},vous(c,f,_,v,m,p=15){let y=f*_,A=(I,z,L,B,F)=>{let G=1-F;return G*G*G*I+3*G*G*F*z+3*G*F*F*L+F*F*F*B},M=[];for(let I=0;I<=p;I++){let z=I/p,L=z<=.5,B=L?z*2:2-z*2,F=-A(c/2,c/2,c*.2,0,B)*(L?1:-1),G=A(y,y+(f-y)*.62,f*.97,f,B);M.push([F,G])}let R=[],w=[],g=(...I)=>I.forEach(z=>R.push(...z));for(let I=0;I<p;I+=2){let[z,L]=[M[I],M[I+1]],B=H=>{let X=Math.hypot(H[0],H[1]-y*.8)||1;return[H[0]*(1+v/X),H[1]+(H[1]-y*.8)*v/X]},F=B(z),G=B(L);for(let H of[1,-1]){let X=H*m/2,U=[...z,X],te=[...L,X],J=[...F,X],Q=[...G,X];H>0?g(U,te,Q,U,Q,J):g(U,Q,te,U,J,Q);for(let de=0;de<6;de++)w.push(0,0,H)}}let b=new fi;return b.setAttribute("position",new ci(new Float32Array(R),3)),b.setAttribute("normal",new ci(new Float32Array(w),3)),b},dome(c,f,_,v,m,p={}){let y=p.g||(p.g=d.dg(p.k||1.05,p.n||18));d.put(y,c,f,_,v,m,m,m,0,1),p.au&&d.put(d.fin,p.au,f,_+m*(p.k||1.05),v,m*.16,m*.16,m*.16)},dg(c,f){let _=[];for(let v=0;v<=9;v++){let m=v/9*ln/2;_.push(new Fe(Math.cos(m)*(1+.05*Math.sin(m*2)),c*Math.sin(m)))}return new xa(_,f)},fin:(()=>{let c=[[0,0],[.35,.1],[.12,.5],[.42,1],[.1,1.5],[.28,1.9],[.05,2.3],[.05,3.2],[0,3.2]].map(f=>new Fe(...f));return new xa(c,8)})(),sign(c,f,_,v,m,p,y="#0f4a3c"){let A=new Zi({map:ri(oi(1024,224,(R,w,g)=>{R.fillStyle=y,R.fillRect(0,0,w,g),R.strokeStyle="#e8c46a",R.lineWidth=10,R.strokeRect(14,14,w-28,g-28),R.fillStyle="#fff6dd",R.textAlign="center",R.textBaseline="middle",R.direction="rtl",R.font='700 104px "El Messiri","Readex Pro",sans-serif',R.fillText(c,w/2,g/2+6)}))}),M=new nt(new Ji(m,m*.219),A);return M.position.set(f,_,v),M.rotation.y=p,t.add(M),d.signs.push(A),M},signs:[],flush(){for(let[c,f]of i)for(let[_,v]of f){let m=new qn(c,_,v.L.length);v.L.forEach((p,y)=>{l.setFromAxisAngle($v,p[6]),o.compose(u.set(p[0],p[1],p[2]),l,h.set(p[3],p[4],p[5])),m.setMatrixAt(y,o)}),m.castShadow=!!v.cast&&!_.transparent,m.receiveShadow=!_.isMeshBasicMaterial,m.frustumCulled=!1,v.im=m,t.add(m)}e.on.push((c,f)=>d.signs.forEach(_=>_.color.set(f===5||f===0?"#d8d2c0":"#ffffff")))},mesh:(c,f)=>i.get(c).get(f).im,cube:r};return d}var cs=(e,t,i=8)=>{let r=ri(oi(256,256,(a,n)=>{a.fillStyle=e,a.fillRect(0,0,n,n);let s=n/i;for(let l=0;l<i;l++)for(let o=0;o<i;o++)a.fillStyle=`rgba(${(l*7+o*13)%5<2?"255,255,255":"60,45,25"},${.03+(l*31+o*17)%7*.012})`,a.fillRect(l*s,o*s,s,s);a.strokeStyle=t,a.lineWidth=1.6;for(let l=0;l<=i;l++)a.beginPath(),a.moveTo(l*s,0),a.lineTo(l*s,n),a.moveTo(0,l*s),a.lineTo(n,l*s),a.stroke()}));return r.wrapS=r.wrapT=Pr,r},ds=(e,t)=>{let i=ri(oi(128,256,(r,a,n)=>{r.fillStyle=e,r.fillRect(0,0,a,n),r.strokeStyle=t,r.lineWidth=4,r.strokeRect(6,6,a-12,n-12),r.lineWidth=2.5,r.beginPath(),r.moveTo(24,n-20),r.lineTo(24,92),r.quadraticCurveTo(28,46,a/2,30),r.quadraticCurveTo(a-28,46,a-24,92),r.lineTo(a-24,n-20),r.stroke();for(let s=0;s<4;s++)r.beginPath(),r.arc(a/2,90+s*36,9-s,0,7),r.stroke()}));return i.wrapS=i.wrapT=Pr,i},ps=e=>{let t=[];for(let[i,r,a,n,s,l,o]of e){let u=0,h=0;for(;u<r&&h++<r*6;){let d=a+Et()*(s-a),c=n+Et()*(l-n);o&&o(d,c)||(u++,i==="w"?t.push([3,(Et()<.5?0:ln/2)+(Et()-.5)*.12,d,c]):i==="x"?t.push([3,ln/2,d,c]):i==="z"?t.push([3,0,d,c]):t.push([4,ln+(Et()-.5)*.1,Math.round(d/.9)*.9,Math.round(c/1.5)*1.5,Et()<.7?.62:1]))}}return t},{PI:Qt,lam:ei,kit:t_,Mesh:dl,CylinderGeometry:un,SphereGeometry:Yh,PlaneGeometry:pl,LatheGeometry:i_,Vector2:r_,TorusGeometry:Zh,MeshBasicMaterial:a_,ConeGeometry:fl}=cl,n_=(e,t,i={})=>jh(e,t,i,r=>{let a=t_(r),{box:n,put:s,col:l,floor:o}=a,u=ei("#cdb9ac"),h=ei("#b59d90"),d=ei("#f0ebe2"),c=ei("#3a3a3d"),f=ei("#e9e0d2","#c9a469",.25),_=ei("#ece7de"),v=new ot({color:"#d9ab4e",metalness:1,roughness:.32}),m=new a_({color:"#ffe9b8"}),p=ei("#1f7a4d"),y=ei("#8f979c"),A=ei("#a5503c"),M=new ot({color:"#e6b953",metalness:1,roughness:.3}),R=ei("#e8e2d6"),w=ei("#6b4324"),g=ei("#5c5a58","#ffc878",0),b=ei("#d9cbb4"),I=new un(1,1,1,8),z=new un(1,1,1,10),L=12.5,B=13.2,F=104,G=84,H=-60,X=-100,U=45,te=cs("#d8d1c5","#b9ad9c");te.repeat.set(46,46);let J=new dl(new pl(460,460),ei("#ffffff",0,0,{map:te}));J.rotation.x=-Qt/2,J.receiveShadow=!0,a.G.add(J);let Q=new dl(new pl(2400,2400),ei("#b7a488"));Q.rotation.x=-Qt/2,Q.position.y=-.3,a.G.add(Q),o(-185,-165,185,185,0);let de=[[-27,-22,27,4],[-27,16,27,42]],ce=[[82,-40,90,-8],[-90,-40,-82,-8]],Z=[...de,...ce],he=a.tiles(-F,H,F,G,Z),ze=[[-U,X,U,H]];for(let P of[...he,...ze])n(f,P[0],L,P[1],P[2],L+.35,P[3],0,1),n(R,P[0],L+.35,P[1],P[2],B,P[3],0,0),o(...P,B);for(let P of ce){a.stair(b,P[0],P[1],P[2],P[3],"z",0,B,56);for(let W of[P[0]-.15,P[2]+.15])n(u,W-.12,0,P[1],W+.12,B+1,P[3]+.1,1,0);n(u,P[0],B,P[1]-.2,P[2],B+1,P[1],1,0)}for(let P of de)for(let[W,E,$,le]of[[P[0]-.2,P[1]-.2,P[2]+.2,P[1]],[P[0]-.2,P[3],P[2]+.2,P[3]+.2],[P[0]-.2,P[1],P[0],P[3]],[P[2],P[1],P[2]+.2,P[3]]])n(d,W,B,E,$,B+1.1,le,1,0);let oe=[["باب الملك فهد",0,G,0,13],["باب السلام",U,-95,1,5],["باب الرحمة",U,-68,1,5],["باب البقيع",-U,-95,1,5],["باب جبريل",-U,-80,1,5],["باب النساء",-U,-68,1,5],["باب الملك سعود",F,30,1,9],["باب الملك عبدالعزيز",-F,30,1,9]],Ye=(P,W,E,$,le=1.2)=>{let be=oe.filter(ne=>(ne[3]?1:0)==(P==="z"?1:0)&&Math.abs((P==="z"?ne[1]:ne[2])-W)<.1&&(P==="z"?ne[2]:ne[1])>E&&(P==="z"?ne[2]:ne[1])<$).map(ne=>[(P==="z"?ne[2]:ne[1])-ne[4]/2,(P==="z"?ne[2]:ne[1])+ne[4]/2]).sort((ne,Je)=>ne[0]-Je[0]),ke=E,De=(ne,Je,mt)=>P==="z"?n(u,W-le/2,mt,ne,W+le/2,B+1.3,Je):n(u,ne,mt,W-le/2,Je,B+1.3,W+le/2);for(let[ne,Je]of be)De(ke,ne,0),De(ne,Je,8.2),ke=Je;De(ke,$,0);for(let ne=E+4;ne<$-2;ne+=6)if(!be.some(Je=>ne>Je[0]-3&&ne<Je[1]+3))for(let Je of[1,-1])P==="z"?s(a.cube,g,W+Je*le*.51,7,ne,.12,5,1.7,0,0):s(a.cube,g,ne,7,W+Je*le*.51,1.7,5,.12,0,0);for(let ne=E+.8;ne<$;ne+=1.6)s(Te,d,P==="z"?W:ne,B+1.3,P==="z"?ne:W,1,1,1,0,0)},Te=new fl(.5,1.2,4);Te.translate(0,.6,0),Ye("x",G,-F,F),Ye("z",F,H,G),Ye("z",-F,H,G),Ye("x",H,-F,-U),Ye("x",H,U,F),Ye("z",U,X,H),Ye("z",-U,X,H),Ye("x",X,-U,U);let Ke=new Map;for(let P of oe){let W=P[4]+3.4,E=P[4];Ke.has(E)||Ke.set(E,[a.arch(W,11.4,E-.2,8.4,2.2),a.arch(E+1.2,9.2,E-.2,8.4,2.5)]);let[$,le]=Ke.get(E);s($,d,P[1],0,P[2],1,1,1,P[3]?Qt/2:0),s(le,h,P[1],0,P[2],1,1,1,P[3]?Qt/2:0);let be=P[2]===G?1:Math.sign(P[1]),ke=10.2;for(let De of[1,-1])a.sign(P[0],P[1]+(P[3]?De*be*1.3:0),ke,P[2]+(P[3]?0:De*1.3),Math.min(6.5,E+1.6),P[3]?De*be>0?Qt/2:-Qt/2:De>0?0:Qt)}let ye=10.4,ve=[],$e=(P,W)=>Z.some(E=>P>E[0]-1&&P<E[2]+1&&W>E[1]-1&&W<E[3]+1),ge=a.arch(ye,L-5.2,ye-1.5,5.2,.9,.25),we=a.vous(ye-1.5,5.2,.25,1,.96);for(let P=-9;P<=9;P++)for(let W=0;W<=12;W++){let E=P*ye,$=H+6+W*ye*1.05;if(!($>G-4||$e(E,$))&&(ve.push([E,$]),s(z,_,E,3.2,$,.62,6.4,.62),s(I,v,E,6.1,$,.95,.8,.95,0,0),s(I,v,E,.35,$,.8,.7,.8,0,0),l(E,$,.65,0,7),P<9&&!$e(E+ye/2,$)&&!$e(E+ye,$)&&(s(ge,d,E+ye/2,5.2,$,1,1,1,0,0),s(we,c,E+ye/2,5.2,$,1,1,1,0,0)),(P+W)%2===0&&P<9&&!$e(E+ye/2,$+5))){let le=E+ye/2,be=$+5.4;be<G-3&&!$e(le,be)&&(s(ml,v,le,7.6,be,1,1,1,0,0),s(Kh,m,le,7.75,be,1,1,1,0,0),s(I,v,le,10,be,.04,4.8,.04,0,0))}}for(let P=-7;P<=7;P++)for(let W=0;W<=5;W++){let E=P*6,$=X+4+W*6.4;if(E>-43&&E<-26&&$>-92&&$<-75||E>-27&&E<-3&&$>-92&&$<-75&&(P+W)%2||W===0&&P%2)continue;let le=E>-27&&E<-3&&$<-75;s(z,le?d:A,E,2.8,$,.42,5.6,.42),s(I,v,E,5.5,$,.7,.7,.7,0,0),s(I,v,E,.3,$,.56,.6,.56,0,0),s(a.cube,d,E,9.2,$,.9,6.6,.9,0,0),l(E,$,.45,0,6),(P+W)%2===0&&(s(ml,v,E+3,6.6,$+3.2,.7,.7,.7,0,0),s(Kh,m,E+3,6.7,$+3.2,.7,.7,.7,0,0))}let Ee=(P,W,E,$,le,be,ke)=>{let De=ds(P,W);De.repeat.set((le-E)/1.1,(be-$)/1.7);let ne=new dl(new pl(le-E,be-$),ei("#ffffff",P,.12,{map:De}));ne.rotation.x=-Qt/2,ne.position.set((E+le)/2,ke,($+be)/2),ne.receiveShadow=!0,a.G.add(ne)};for(let P of a.tiles(-F+2,H,F-2,G-6,[...de,...ce.map(W=>[W[0]-3,W[1]-4,W[2]+3,W[3]+4]),[-4,42,4,G-6],[-F+2,27,F-2,33]]))Ee("#8f1f2b","#dcb56e",...P,.05);Ee("#8f1f2b","#dcb56e",-U+2,-75,U-2,H,.05),Ee("#8f1f2b","#dcb56e",-3,-91,U-2,-75,.05),Ee("#17603f","#e2c26f",-26,-91,-4,-75,.06);let Le=ri(oi(256,256,(P,W)=>{P.fillStyle="#0f4d35",P.fillRect(0,0,W,W),P.strokeStyle="#d8b25a",P.lineWidth=5;for(let E=-W;E<W*2;E+=32)P.beginPath(),P.moveTo(E,0),P.lineTo(E+W,W),P.moveTo(E,W),P.lineTo(E+W,0),P.stroke();P.fillStyle="#d8b25a";for(let E=0;E<W;E+=32)for(let $=0;$<W;$+=32)P.beginPath(),P.arc(E+16,$+16,4,0,7),P.fill()})),Oe=ei("#ffffff","#0f4d35",.25,{map:Le});Le.wrapS=Le.wrapT=Pr,Le.repeat.set(5,2),n(Oe,-42,.4,-91,-27,6,-76),n(v,-42.2,0,-91.2,-26.8,.45,-75.8,0,0),n(v,-42.2,6,-91.2,-26.8,6.4,-75.8,0,0);for(let P of[-42,-38.2,-34.5,-30.8,-27])for(let W of[-91,-76])n(v,P-.2,0,W-.25,P+.2,6.2,W+.25,0,0);{let P=a.arch(3.6,6,1.9,4.2,1);s(P,d,-14,0,-91.2),n(p,-15,0,-91.9,-13,4.3,-91.7,0,0),n(d,-15.9,0,-91.8,-12.1,.2,-90.6,0,0),a.boxes.push([-15.8,-92,-12.2,-90.7,0,6]),n(d,-5,0,-90,-3.6,.35,-84,0,0);for(let E=0;E<10;E++)n(d,-5,E*.35,-85-E*.5,-3.6,(E+1)*.35,-84.4-E*.5,0,0);n(d,-5.2,0,-91.4,-3.4,3.7,-89.4,0,0);for(let E of[-5.1,-3.5])for(let $ of[-91.3,-89.5])n(M,E-.07,3.7,$-.07,E+.07,6.4,$+.07,0,0);s(new fl(1.3,3,8),M,-4.3,7.9,-90.4),a.boxes.push([-5.3,-91.5,-3.3,-84.2,0,5]);let W=a.arch(5,7.4,2.6,5.4,1);s(W,d,0,0,X+1),n(p,-1.4,0,X+.6,1.4,5.5,X+.75,0,0)}a.sign("الروضة الشريفة",-15,7.2,-75.4,7,0,"#17603f"),a.sign("المواجهة الشريفة",-34.5,7.5,-91.6,7,Qt,"#17603f");let qe=a.dg(1.12,24),Ve=a.dg(.95,12);s(z,p,-34.5,B+2.4,-83.5,6.6,4.8,6.6),s(new un(1,1,1,24),p,-34.5,B+5.6,-83.5,6.3,2.4,6.3);for(let P=0;P<12;P++)s(a.cube,g,-34.5+Math.cos(P*Qt/6)*6.3,B+5.6,-83.5+Math.sin(P*Qt/6)*6.3,.3,1.5,.8,-P*Qt/6,0);s(qe,p,-34.5,B+6.8,-83.5,6.7,6.9,6.7),s(a.fin,M,-34.5,B+14.5,-83.5,.9,1.1,.9),s(z,d,-14,B+1.5,-88,4,3,4),s(qe,y,-14,B+3,-88,4.1,4,4.1),s(a.fin,M,-14,B+7.4,-88,.5,.6,.5);for(let P=-6;P<=6;P++)for(let W=0;W<=5;W++){let E=P*6.4,$=X+3.6+W*6.6;Math.hypot(E+34.5,$+83.5)<11||Math.hypot(E+14,$+88)<7||s(Ve,y,E,B+.2,$,2.3,2.2,2.3)}let st=[];for(let P of[-88,-70,-52,52,70,88])for(let W of[-50,2,28,54])st.push([P,W]);for(let P of[-14,0,14])st.push([P,62]);for(let[P,W]of st)Math.abs(P)>76&&W<0&&W>-46||(s(z,d,P,B+1.1,W,7.2,2.2,7.2),s(qe,b,P,B+2.2,W,7,6,7),s(a.fin,M,P,B+8.8,W,.5,.6,.5),l(P,W,7.3,B,B+9),n(f,P-5,L-.1,W-5,P+5,L+.02,W+5,0,0),s(qe,v,P,L-.02,W,4,.01,4,0,0));let re=(P,W,E)=>{let $=E?[[2.8,0],[2.8,22],[3.4,23],[3.4,24.2],[2.2,24.5],[2.1,36],[2.8,37],[2.8,38],[1.6,38.3],[1.5,46],[1.9,46.6],[1.5,47],[.9,50],[.12,54]]:[[3.7,0],[3.7,27],[4.7,28.6],[4.7,30],[3.2,30.2],[3.1,48],[4.1,49.4],[4.1,50.8],[2.5,51],[2.4,68],[3.3,69.2],[3.3,70.4],[1.8,70.6],[1.7,78],[2.3,79],[2,80],[1.3,84],[.15,88]];return new i_($.map(le=>new r_(...le)),E?10:12)},Se=re(1,1,0),D=re(1,1,1),Pe=new Zh(1,.05,5,20);Pe.rotateX(Qt/2);let Ne=ei("#e9f7ee","#8ff0c4",0);for(let[P,W]of[[-F,G],[F,G],[-17,G],[17,G],[-F,H],[F,H],[-F,14],[F,14]]){n(d,P-4,0,W-4,P+4,19,W+4),s(Se,d,P,15,W);for(let[E,$]of[[45,4.7],[65.6,4.1],[85.3,3.3]])s(Pe,Ne,P,E+.4,W,$,3,$,0,0);s(a.fin,M,P,102.6,W,1,1.3,1);for(let E of[52,58,72,78])for(let $=0;$<4;$++)s(a.cube,g,P+Math.cos($*Qt/2)*(E<65?3.15:2.42),E,W+Math.sin($*Qt/2)*(E<65?3.15:2.42),.3,3,.9,-$*Qt/2,0)}for(let[P,W]of[[-U+1,X+1],[U-1,X+1]]){n(d,P-3,0,W-3,P+3,17,W+3),s(D,d,P,13,W);for(let[E,$]of[[36.4,3.4],[50.2,2.8]])s(Pe,Ne,P,E+.6,W,$,3,$,0,0);s(a.fin,M,P,66.8,W,.8,1,.8)}let Re=new fl(1,1,4,1,!0);Re.rotateX(Qt),Re.rotateY(Qt/4);let Ce=ei("#f3ecdd","#e9d9b4",.38,{side:_i}),yt=new un(.9,.5,1,8),et=ei("#efe6d4"),it=[],pt=(P,W,E,$)=>{s(Re,Ce,P,$-1.4,W,E*.7071,3.2,E*.7071,0,1),s(yt,et,P,$-3.4,W,1,6.5,1,0,0),s(I,b,P,$/2-.8,W,.45,$-1,.45),s(I,v,P,3.6,W,.6,.5,.6,0,0),s(s_,m,P,4.6,W,1,1,1,0,0),n(h,P-.8,0,W-.8,P+.8,1.4,W+.8),it.push([P,W])};for(let P of de)for(let W=0;W<3;W++)for(let E=0;E<2;E++)pt(P[0]+9+W*18,P[1]+6.5+E*13,16.5,11.5);for(let P=-168;P<=168;P+=28)for(let W=-140;W<=170;W+=28)Math.abs(P)<F+17&&W>H-14&&W<G+16||Math.abs(P)<U+18&&W<H&&W>X-14||Math.abs(P)<8&&W>G||pt(P,W,26,14.5);for(let P=0;P<64;P++){let W=P/64*2*Qt,E=262+P*37%5*13,$=24+P*29%7*8;s(a.cube,P%3?b:u,Math.cos(W)*E,$/2,Math.sin(W)*E,24,$,22,-W,0)}let N=new Yh(1,9,6),S=ei("#8a7864",0,0,{flatShading:!0});for(let P=0;P<16;P++){let W=P/16*2*Qt;s(N,S,Math.cos(W)*560,0,Math.sin(W)*560,120,48+P*31%4*18,90,-W,0)}a.flush();let K=a.mesh(Re,Ce),Ae=a.mesh(yt,et);r.on.push((P,W)=>{let E=W>0&&W<4;K.visible=E,Ae.visible=!E,g.emissiveIntensity=P.lamp*1.2,Ne.emissiveIntensity=P.lamp*1.3,f.emissiveIntensity=.22+P.lamp*.18,p.emissive.set("#0d5a35"),p.emissiveIntensity=P.lamp*.5,d.emissive.set("#c8b890"),d.emissiveIntensity=P.lamp*.24,u.emissive.set("#a08060"),u.emissiveIntensity=P.lamp*.2});let me=r.low?.6:1,Ie=P=>Math.round(P*me),Be=(P,W)=>Z.some(E=>P>E[0]&&P<E[2]&&W>E[1]&&W<E[3])||P>-43&&P<-26&&W>-92&&W<-75;r.pp=Wr(0,0,0,1,ps([["x",Ie(70),-38,-98.5,38,-94],["r",Ie(90),-25,-90,-6,-76],["r",Ie(170),-1,-90,42,-62],["r",Ie(260),-95,-56,95,20,Be],["w",Ie(120),-60,44,60,80],["w",Ie(200),-170,90,170,175],["w",Ie(90),108,-130,175,90],["w",Ie(90),-175,-130,-108,90],["w",Ie(70),-100,-150,100,-108],["w",Ie(40),-25,-20,25,2],["w",Ie(40),-25,18,25,40]])),r.sc.add(r.pp.SM,r.pp.M);let V=(P,W,E,$,le=0,be=0)=>({x:P,z:W,tx:E,tz:$,ph:le,y:be}),xe={out:V(14,150,-6,-60,.1),dome:V(-70,-131,-34.5,-83.5,.24),raw:V(-15,-74,-14,-92,-.02),muw:V(-22.5,-97.6,-33,-90.5,.03),yard:V(4.5,14.5,0,40,.12),hall:V(-62,40,-20,-60,.03),roof:V(-12,-64,-34.5,-83.5,.12,B),sky:{x:-150,y:86,z:-190,tx:-10,tz:-20,ph:-.42,fly:1}};return oe.forEach((P,W)=>{let E=P[3]?Math.sign(P[1]):0;xe["g"+W]=V(P[1]+E*17,P[2]+(P[3]?0:26),P[1],P[2],.12)}),{boxes:a.boxes,cols:a.cols,floors:a.floors,places:xe,first:"out",land:"out",fly:112,hop:34,max:300,eyeY:3,sky:"المسجد النبوي من فوق",list:oe.map((P,W)=>["g"+W,P[0]]),where(P,W,E){if(E>B-.6)return"السطح";if(E>.6)return"على السلم";if(Math.abs(P)<U&&W>X&&W<H)return W<-91.4&&P<-22?"المواجهة الشريفة":P>-26.5&&P<-3&&W<-74?"الروضة الشريفة":W<-91.4?"قدام القبلة":"المسجد القديم";if(Math.abs(P)<F&&W>H&&W<G)return de.some(le=>P>le[0]&&P<le[2]&&W>le[1]&&W<le[3])?"الحصوة تحت المظلات":"جوه المسجد النبوي";let $=oe.reduce((le,be)=>Math.hypot(be[1]-P,be[2]-W)<Math.hypot(le[1]-P,le[2]-W)?be:le);return"ساحة المسجد النبوي"+(Math.hypot($[1]-P,$[2]-W)<36?"، "+$[0]:"")}}}),ml=new Zh(1.5,.12,5,18);ml.rotateX(Qt/2);var Kh=new un(1.35,1.1,.25,12),s_=new Yh(.38,8,6),{PI:vt,lam:Ft,kit:o_,Mesh:Ei,CylinderGeometry:Ca,SphereGeometry:hn,PlaneGeometry:l_,LatheGeometry:fs,Vector2:cn,TorusGeometry:ms,MeshBasicMaterial:u_,ConeGeometry:h_}=cl,c_=(e,t,i={})=>jh(e,t,i,r=>{let a=o_(r),{box:n,put:s,col:l,floor:o}=a,u=Ft("#d9c9a6"),h=Ft("#c8b48c"),d=Ft("#ebe2cd"),c=Ft("#efeae0"),f=new ot({color:"#8c9499",metalness:.55,roughness:.5}),_=new ot({color:"#f0b73c",metalness:.95,roughness:.27,emissive:"#6b4408",emissiveIntensity:.25}),v=new ot({color:"#d9ab4e",metalness:1,roughness:.32}),m=Ft("#5b3a20"),p=Ft("#4b4a46","#ffc878",0),y=Ft("#1f6b45"),A=new u_({color:"#ffe9b8"}),M=Ft("#d9c39a","#b98a45",.3),R=new Ca(1,1,1,8),w=new Ca(1,1,1,10),g=125,b=-165,I=250,z=-225,L=4,B=cs("#d9cdb2","#b7a480",8),F=(x,C,O,q,se,Me)=>{let Ue=new Ei(new l_(O-x,q-C),Me);return Ue.rotation.x=-vt/2,Ue.position.set((x+O)/2,se,(C+q)/2),Ue.receiveShadow=!0,a.G.add(Ue),Ue};B.repeat.set(30,48),F(b,z,g,I,0,Ft("#ffffff",0,0,{map:B})),F(-1200,-1200,1200,1200,-.3,Ft("#a99a78"));let G=[-75,-60,80,95],H=cs("#e6ddc9","#c2b496",8);H.repeat.set(17,17),n(d,G[0],0,G[1],G[2],L-.02,G[3]),F(...G,L,Ft("#ffffff",0,0,{map:H})),o(...G,L);let X=[["z",2,-60,-1],["z",-48,-60,-1],["z",30,95,1],["z",-38,95,1],["x",80,-28,1],["x",80,18,1],["x",80,66,1],["x",-75,14,-1]],U=11,te=15,J=a.arch(4.4,6.6,3.3,5,1),Q=[G];for(let[x,C,O,q]of X){let se=x==="z"?[C-te/2,q>0?O:O-U,C+te/2,q>0?O+U:O]:[q>0?C:C-U,O-te/2,q>0?C+U:C,O+te/2];Q.push(se),a.stair(d,...se,x,q>0?L:0,q>0?0:L,20);for(let Me=0;Me<4;Me++){let Ue=(Me-1.5)*4.4;x==="z"?s(J,d,C+Ue,L,O-q*1,1,1,1):s(J,d,C-q*1,L,O+Ue,1,1,1,vt/2)}for(let Me=0;Me<5;Me++){let Ue=(Me-2)*4.4;x==="z"?(l(C+Ue,O-q*1,.35,L,L+6),s(R,c,C+Ue,L+1.6,O-q*1,.4,3.2,.62)):(l(C-q*1,O+Ue,.35,L,L+6),s(R,c,C-q*1,L+1.6,O+Ue,.62,3.2,.4))}}for(let x of a.tiles(b+.8,z+.8,g-.8,I-.8,Q))o(...x,0);let de=0,ce=12,Z=24.9,he=20.63,ze=(x,C)=>{let O=Math.abs(x),q=Math.abs(C);return Math.max(O,q,(O+q)*.70711)},oe=ri(oi(1024,512,(x,C,O)=>{x.fillStyle="#1c5aa6",x.fillRect(0,0,C,O);let q=(se,Me,Ue)=>{x.fillStyle=Ue,x.fillRect(0,se,C,Me)};q(0,14,"#e7c35c"),q(14,60,"#123f86"),q(74,8,"#e7c35c"),q(O-26,26,"#e9efe9"),x.fillStyle="#e7c35c";for(let se=16;se<C;se+=32)x.beginPath(),x.arc(se,44,8,0,7),x.fill(),x.fillStyle="#e9efe9",x.beginPath(),x.arc(se+16,44,5,0,7),x.fill(),x.fillStyle="#e7c35c";for(let se=0;se<7;se++){let Me=se*C/7+12,Ue=C/7-24;x.fillStyle="#e9efe9",x.beginPath(),x.moveTo(Me,O-26),x.lineTo(Me,190),x.arc(Me+Ue/2,190,Ue/2,vt,0),x.lineTo(Me+Ue,O-26),x.fill(),x.fillStyle="#2a86b8",x.beginPath(),x.moveTo(Me+9,O-26),x.lineTo(Me+9,190),x.arc(Me+Ue/2,190,Ue/2-9,vt,0),x.lineTo(Me+Ue-9,O-26),x.fill();for(let _e=150;_e<O-40;_e+=26)for(let We=Me+22;We<Me+Ue-14;We+=24)x.save(),x.translate(We,_e+(Math.round((We-Me)/24)%2?13:0)),x.rotate(vt/4),x.fillStyle=(We+_e)%3<1.5?"#f2f5ee":"#e7c35c",x.fillRect(-5,-5,10,10),x.fillStyle="#123f86",x.fillRect(-2,-2,4,4),x.restore()}})),Ye=Ft("#ffffff","#ffffff",0,{map:oe}),Te=ri(oi(512,256,(x,C,O)=>{x.fillStyle="#efece4",x.fillRect(0,0,C,O);for(let q=0;q<7;q++){let se=q*C/7;x.strokeStyle="#b9b3a6",x.lineWidth=3,x.strokeRect(se+6,10,C/7-12,O-20),x.fillStyle=q%2?"#d9d2c4":"#e2dbd0",x.fillRect(se+12,18,C/7-24,O-36),x.strokeStyle="rgba(120,112,100,.35)";for(let Me=0;Me<5;Me++)x.beginPath(),x.moveTo(se+14,30+Me*42),x.quadraticCurveTo(se+C/14,20+Me*42+(q%2?24:-4),se+C/7-14,34+Me*42),x.stroke()}})),Ke=Ft("#ffffff",0,0,{map:Te});for(let x=0;x<8;x++){let C=x*vt/4,O=de+Math.sin(C)*Z,q=ce+Math.cos(C)*Z,se=x%2===0,Me=(Ue,_e,We,ht,Tt=0,Ot=.9)=>{let Rt=new Ei(new At(Ue,_e,Ot),ht);Rt.position.set(O+Math.cos(C)*Tt,L+We+_e/2,q-Math.sin(C)*Tt),Rt.rotation.y=C,Rt.castShadow=Rt.receiveShadow=!0,a.G.add(Rt)};if(se?(Me(8.3,5.5,0,Ke,-6.15),Me(8.3,5.5,0,Ke,6.15),Me(4,1.3,4.2,c)):Me(he,5.5,0,Ke),Me(he,6.4,5.5,Ye),Me(he+.1,.5,11.9,c,0,1.1),se){let Ue=Z+2.2;for(let Tt of[-1,1])for(let Ot of[2.4,4.6]){let Rt=de+Math.sin(C)*Ue+Math.cos(C)*Tt*Ot,zt=ce+Math.cos(C)*Ue-Math.sin(C)*Tt*Ot;s(w,c,Rt,L+2,zt,.32,4,.32),s(R,v,Rt,L+4,zt,.48,.5,.48,0,0),l(Rt,zt,.35,L,L+5)}let _e=new Ei(new At(10.6,.7,3.6),c);_e.position.set(de+Math.sin(C)*(Z+1.6),L+4.6,ce+Math.cos(C)*(Z+1.6)),_e.rotation.y=C,_e.castShadow=!0,a.G.add(_e);let We=new Ca(2.2,2.2,3.4,16,1,!1,vt/2,vt);We.rotateX(vt/2);let ht=new Ei(We,f);ht.position.set(de+Math.sin(C)*(Z+1.7),L+4.9,ce+Math.cos(C)*(Z+1.7)),ht.rotation.y=C,a.G.add(ht)}}((x,C,O,q,se)=>{let Me=new Ca(x,C,O,8,1,!1);Me.rotateY(vt/8);let Ue=new Ei(Me,q);return Ue.position.set(de,se,ce),Ue.receiveShadow=!0,a.G.add(Ue),Ue})(11/.924,24.6/.924,2.6,f,L+13),new Xt(26.406926406926406,26.406926406926406,.1,8,1).rotateY(vt/8);let ye=ri(oi(1024,256,(x,C,O)=>{x.fillStyle="#1f63ab",x.fillRect(0,0,C,O),x.fillStyle="#e7c35c",x.fillRect(0,0,C,12),x.fillRect(0,O-14,C,14),x.fillRect(0,58,C,6);for(let q=0;q<32;q++){let se=q*32;x.fillStyle=q%2?"#e9efe9":"#e7c35c",x.save(),x.translate(se+16,36),x.rotate(vt/4),x.fillRect(-8,-8,16,16),x.restore()}for(let q=0;q<16;q++){let se=q*64+12;x.fillStyle="#e9efe9",x.beginPath(),x.moveTo(se-5,O-20),x.lineTo(se-5,125),x.arc(se+20,125,25,vt,0),x.lineTo(se+45,O-20),x.fill(),x.fillStyle=q%4?"#2e90bb":"#22364f",x.beginPath(),x.moveTo(se,O-20),x.lineTo(se,125),x.arc(se+20,125,20,vt,0),x.lineTo(se+40,O-20),x.fill()}})),ve=Ft("#ffffff","#ffffff",0,{map:ye}),$e=new Ei(new Ca(10.7,10.7,7.4,40,1,!0),ve);$e.position.set(de,L+17,ce),$e.castShadow=!0,a.G.add($e);let ge=[[10.7,0],[11,.5],[10.75,.9],[10.95,2.6],[10.7,4.9],[9.9,7],[8.4,8.9],[6.2,10.5],[3.4,11.6],[1,12.15],[0,12.3]].map(x=>new cn(...x)),we=new Ei(new fs(ge,48),_);we.position.set(de,L+20.7,ce),we.castShadow=!0,a.G.add(we),s(a.fin,v,de,L+32.8,ce,1.3,1.3,1.3);let Ee=ri(oi(1024,512,(x,C,O)=>{x.fillStyle="#7d1f1b",x.fillRect(0,0,C,O),x.strokeStyle="#eac25d",x.fillStyle="#eac25d";for(let q=0;q<7;q++){let se=30+q*70;x.lineWidth=4,x.beginPath(),x.moveTo(0,se-28),x.lineTo(C,se-28),x.stroke();for(let Me=0;Me<32;Me++){let Ue=Me*32+16;x.lineWidth=3,x.beginPath(),x.arc(Ue,se,12,0,7),x.stroke(),x.beginPath(),x.arc(Ue,se,4,0,7),x.fill(),x.beginPath(),x.moveTo(Ue-16,se+34),x.quadraticCurveTo(Ue,se+12,Ue+16,se+34),x.stroke()}}})),Le=new Ei(new hn(10.3,32,12,0,2*vt,0,vt/2),Ft("#ffffff","#ffffff",.42,{map:Ee,emissiveMap:Ee,side:ai}));Le.scale.y=1.05,Le.position.set(de,L+20.5,ce),a.G.add(Le);let Oe=new Ei(new Ca(10.3,10.3,13.6,32,1,!0),Ft("#ffffff","#ffffff",.35,{map:ye,emissiveMap:ye,side:ai}));Oe.position.set(de,L+13.7,ce),a.G.add(Oe);let qe=new Xt(1,1,.1,8,1);{let x=new Ei((()=>{let C=new fs([new cn(10.4,0),new cn(26.6,0)],8);return C.rotateY(vt/8),C})(),Ft("#c9a35a","#a8762e",.4,{side:_i}));x.position.set(de,L+11.4,ce),a.G.add(x)}let Ve=ds("#8f1f2b","#dcb56e");Ve.repeat.set(40,26);{let x=new Xt(26.406926406926406,26.406926406926406,.06,8,1);x.rotateY(vt/8);let C=new Ei(x,Ft("#ffffff","#5a1218",.15,{map:Ve}));C.position.set(de,L+.03,ce),C.receiveShadow=!0,a.G.add(C)}for(let x=0;x<16;x++){let C=x*vt/8,O=de+Math.cos(C)*10.4,q=ce+Math.sin(C)*10.4;x%4===0?(s(a.cube,c,O,L+4,q,2.2,8,1.5,-C+vt/2),l(O,q,1.1,L,L+8)):(s(w,x%2?Jh:c,O,L+2.7,q,.36,5.4,.36),s(R,v,O,L+5.7,q,.6,.8,.6,0,0),l(O,q,.42,L,L+8))}let st=a.arch(4.15,3.6,3.1,2.3,.8,.1);for(let x=0;x<16;x++){let C=(x+.5)*vt/8;s(st,c,de+Math.cos(C)*10.25,L+5.9,ce+Math.sin(C)*10.25,1,1,1,-C+vt/2)}for(let x=0;x<8;x++){let C=(x+.5)*vt/4,O=17.8/.924,q=de+Math.sin(C)*O,se=ce+Math.cos(C)*O;s(a.cube,c,q,L+4,se,1.8,8,1.8,C),l(q,se,1.2,L,L+8);let Me=x*vt/4,Ue=de+Math.sin(Me)*17.8,_e=ce+Math.cos(Me)*17.8;for(let We of[-1,1]){let ht=Ue+Math.cos(Me)*We*2.5,Tt=_e-Math.sin(Me)*We*2.5;s(w,Jh,ht,L+2.7,Tt,.34,5.4,.34),s(R,v,ht,L+5.7,Tt,.55,.8,.55,0,0),l(ht,Tt,.4,L,L+8)}s(a.cube,v,Ue,L+6.6,_e,14.7,1,.8,Me),s(a.cube,M,Ue,L+9.2,_e,14.7,4.4,.7,Me,0)}{let x=new hn(6.2,14,8),C=x.attributes.position;for(let se=0;se<C.count;se++){let Me=C.getX(se),Ue=C.getY(se),_e=C.getZ(se),We=1+.09*Math.sin(Me*1.7+_e)+.08*Math.cos(_e*2.1);C.setXYZ(se,Me*We*1.1,Math.max(-.2,Ue*.24*We+.2),_e*We*1.25)}x.computeVertexNormals();let O=new Ei(x,Ft("#9c8b70",0,0,{flatShading:!0}));O.position.set(de,L+.2,ce),O.receiveShadow=!0,a.G.add(O);for(let se=0;se<48;se++){let Me=se*vt/24;s(R,m,de+Math.cos(Me)*8.8,L+.7,ce+Math.sin(Me)*8.8,.07,1.4,.07,0,0)}let q=new ms(8.8,.09,5,48);q.rotateX(vt/2),s(q,m,de,L+1.4,ce),s(q,m,de,L+.7,ce,1,1,1,0,0),l(de,ce,8.9,L,L+3)}for(let x=0;x<8;x++){let C=(x+.5)*vt/4;s(vs,A,de+Math.sin(C)*14,L+7.6,ce+Math.cos(C)*14,1,1,1,0,0),s(vs,A,de+Math.sin(C)*21.4,L+7.2,ce+Math.cos(C)*21.4,1,1,1,0,0)}a.sign("قبة الصخرة",de,L+6.4,ce-Z-3.45,4.6,vt,"#123f86");let re=(x,C,O,q,se,Me,Ue)=>{for(let _e=0;_e<Me;_e++){let We=(_e+.5)/Me*2*vt;s(R,c,x+Math.cos(We)*O*.9,se+q/2,C+Math.sin(We)*O*.9,.22,q,.22),l(x+Math.cos(We)*O*.9,C+Math.sin(We)*O*.9,.25,se,se+q)}s(R,d,x,se+q+.5,C,O*1.08,1,O*1.08),s(gs,Ue,x,se+q+1,C,O*.95,O*.95,O*.95),s(a.fin,v,x,se+q+1+O*.98,C,.35,.4,.35)};re(-40,12,5,4.6,L,11,f),re(-40,12,2.6,7,L,6,f),re(30,42,3.1,4.2,L,8,f),re(14,50,2.4,3.6,L,8,f),re(62,-48,3,4,L,8,f),re(-55,72,2.4,3.6,L,6,f),re(96,20,2.6,5,0,6,h);{n(d,94,0,8,100,5,12),s(gs,h,98,5,10,2.2,3.2,2.2),s(w,c,0,.6,-95,4.6,1.2,4.6),s(w,d,0,1.3,-95,1.2,2.6,1.2),s(gs,c,0,2.6,-95,1.5,.6,1.5),l(0,-95,4.8,0,3);let x=new ms(5.6,.12,5,28);x.rotateX(vt/2),s(x,y,0,1.3,-95)}let Se=-27,D=29,Pe=-222,Ne=-146,Re=1,Ce=11,yt=a.arch(8,9.4,5.4,7.2,1.6),et=a.arch(8,9.4,5.4,7.2,1.2);n(u,Se-.6,0,Pe-1,D+.6,Ce+1,Pe);for(let x of[Se,D])n(u,x-.6,0,Pe,x+.6,Ce+1,Ne);for(let x=0;x<7;x++){let C=Re+(x-3)*8,O=x===3;s(et,u,C,0,Ne+7,O?1.02:1,O?1.18:1,1),s(yt,h,C,0,Ne,1,1,1);for(let q of[-1,1])a.boxes.push([C+q*3.35-.7,Ne-.8,C+q*3.35+.7,Ne+.8,0,9],[C+q*3.35-.7,Ne+6.4,C+q*3.35+.7,Ne+7.6,0,9])}n(u,Se-.6,9.4,Ne-.8,D+.6,Ce+1,Ne+.8,0),n(u,Se-.6,9.4,Ne+6.4,D+.6,Ce,Ne+7.6,0),n(d,Se-.6,9.2,Ne,D+.6,9.6,Ne+7.6,0);for(let x=Se;x<=D;x+=1.6)s(a.cube,u,x,Ce+.5,Ne+7,.8,1,1,0,0);n(M,Se,9.6,Pe,Re-5,10,Ne,0),n(M,Re+5,9.6,Pe,D,10,Ne,0),n(M,Re-5,14,Pe+18,Re+5,14.4,Ne,0);for(let x of[-1,1])n(d,Re+x*5-.4,9.4,Pe,Re+x*5+.4,14.4,Ne,0);{let x=new Xt(6.6,6.6,60,3,1);x.rotateX(-vt/2);let C=new Ei(x,f);C.scale.set(1,.45,1),C.position.set(Re,15.95,Pe+48),C.castShadow=!0,a.G.add(C)}n(h,Se,10,Pe,Re-5.4,10.5,Ne,0),n(h,Re+5.4,10,Pe,D,10.5,Ne,0),s(w,h,Re,13,Pe+11,7.4,7,7.4);let it=new Ei(a.dg(1.1,28),f);it.scale.setScalar(7.6),it.position.set(Re,16.5,Pe+11),it.castShadow=!0,a.G.add(it),s(a.fin,v,Re,24.8,Pe+11,1,1.1,1);let pt=a.arch(8,4,6.6,3,.7,.1);for(let x of[-23,-15.5,-8,-4+Re,4+Re,10,17.5,25].map((C,O)=>[Re-21,Re-14,Re-9.5,Re-4.9,Re+4.9,Re+9.5,Re+14,Re+21][O]))for(let C=0;C<9;C++){let O=Pe+6+C*8;Math.abs(x-Re)<6&&C===0||(s(w,C%2?c:d,x,2.8,O,.52,5.6,.52),s(R,v,x,5.6,O,.8,.8,.8,0,0),l(x,O,.55,0,7),C<8&&s(pt,d,x,5.8,O+4,1,1,1,vt/2,0))}for(let x=0;x<5;x++){s($h,v,Re,8.4,Pe+22+x*11,1,1,1,0,0),s(vs,A,Re,8.6,Pe+22+x*11,1.4,1,1.4,0,0);for(let C of[-18,-12,14,20])s(vs,A,C,7.4,Pe+10+x*14,.7,1,.7,0,0)}let N=ds("#8f1f2b","#dcb56e");N.repeat.set(50,44),F(Se+.6,Pe,D-.6,Ne-1,.05,Ft("#ffffff","#5a1218",.2,{map:N}));{let x=a.arch(4.6,7,2.2,4.8,1);s(x,c,Re,0,Pe+.8),n(d_(),Re-1.2,0,Pe+.3,Re+1.2,5,Pe+.45,0,0);for(let C=0;C<9;C++)n(m,Re+3.6,C*.38,Pe+6.2-C*.5,Re+4.9,(C+1)*.38,Pe+6.8-C*.5,0,0);n(m,Re+3.4,0,Pe+.6,Re+5.1,3.6,Pe+2.4,0,0);for(let C of[Re+3.5,Re+5])for(let O of[Pe+.7,Pe+2.3])n(m,C-.09,3.6,O-.09,C+.09,6.4,O+.09,0,0);n(m,Re+3.2,6.4,Pe+.4,Re+5.3,7,Pe+2.6,0,0),a.boxes.push([Re+3.3,Pe,Re+5.2,Pe+7,0,5])}a.sign("الجامع القبلي",Re,10.6,Ne+7.75,6,0,"#17523f"),n(u,D+.6,0,Pe,62,7,Pe+14),n(u,-70,0,Pe,Se-.6,6,Pe+12);let S=[["باب الأسباط",-150,I,0],["باب حطة",-52,I,0],["باب الملك فيصل",-8,I,0],["باب الغوانمة",g,226,1],["باب الناظر",g,150,1],["باب الحديد",g,104,1],["باب القطانين",g,66,1],["باب المطهرة",g,48,1],["باب السلسلة",g,-26,1],["باب المغاربة",g,-140,1],["باب الرحمة",b,70,1]],K=9,Ae=(x,C,O,q)=>{let se=S.filter(_e=>_e[3]===1==(x==="z")&&(x==="z"?_e[1]:_e[2])===C).map(_e=>x==="z"?_e[2]:_e[1]).sort((_e,We)=>_e-We),Me=O,Ue=(_e,We,ht)=>x==="z"?n(u,C-1,ht,_e,C+1,K,We,1):n(u,_e,ht,C-1,We,K,C+1,1);for(let _e of se)Ue(Me,_e-2,0),Ue(_e-2,_e+2,5.6),Me=_e+2;Ue(Me,q,0);for(let _e=O+1;_e<q;_e+=2.6)x==="z"?s(a.cube,u,C,K+.6,_e,1.6,1.2,1.4,0,0):s(a.cube,u,_e,K+.6,C,1.4,1.2,1.6,0,0)};Ae("x",I,b,g),Ae("x",z,b,g),Ae("z",g,z,I),Ae("z",b,z,I);let me=a.arch(6.4,8.4,3.8,5.5,1.4);for(let[x,C,O,q]of S){let se=q?Math.sign(C):1,Me=q?C-se*1.6:C,Ue=q?O:O-1.6;s(me,d,Me,0,Ue,1,1,1,q?vt/2:0),q?n(m,C-.2,0,O-2,C+.2,5.6,O+2):n(m,C-2,0,O-.2,C+2,5.6,O+.2),a.sign(x,q?C-se*2.4:C,6.7,q?O:O-2.4,4.6,q?se>0?-vt/2:vt/2:vt,"#17523f")}let Ie=a.arch(5,6,3.6,4.8,1),Be=(x,C)=>S.some(O=>O[3]===C&&Math.abs((C?O[2]:O[1])-x)<5.5),V=(x,C,O,q)=>{for(let se=C;se<O;se+=5)if(!Be(se+2.5,x?1:0))if(x){s(Ie,u,q-9,0,se+2.5,1,1,1,vt/2),n(h,q-9.5,6,se,q,6.5,se+5,0,1);for(let Me of[se,se+5])s(a.cube,u,q-9,2.4,Me,1.2,4.8,1.5,0,0),a.boxes.push([q-9.6,Me-.75,q-8.4,Me+.75,0,6])}else{s(Ie,u,se+2.5,0,q-9),n(h,se,6,q-9.5,se+5,6.5,q,0,1);for(let Me of[se,se+5])a.boxes.push([Me-.75,q-9.6,Me+.75,q-8.4,0,6])}};V(1,-100,210,g),V(0,-125,90,I);let xe=(x,C,O,q,se)=>{let Me=new fs([[1.25,0],[1.25,.5],[1.5,.52],[1.5,.56],[.95,.57],[.95,.78],[1.25,.8],[1.25,.83],[.7,.84],[.7,.9],[.75,.92],[.6,.97],[.1,1]].map(_e=>new cn(_e[0]*q,_e[1]*O)),se);s(Me,u,x,K-2,C),n(u,x-q*1.4,0,C-q*1.4,x+q*1.4,K+3,C+q*1.4),s(a.fin,v,x,K-2+O,C,.8,.8,.8);let Ue=new ms(q*1.5,.12,5,20);Ue.rotateX(vt/2),s(Ue,P,x,K-2+O*.58,C,1,1,1,0,0);for(let _e=0;_e<4;_e++)s(a.cube,p,x+Math.cos(_e*vt/2)*q*.95,K-2+O*.68,C+Math.sin(_e*vt/2)*q*.95,.2,2.6,1,-_e*vt/2,0)},P=Ft("#e9f7ee","#8ff0c4",0);xe(g-5,-212,28,2.6,4),xe(g-4,-52,33,2.6,4),xe(g-6,242,37,2.8,4),xe(-86,I-4,31,2.2,16);let W=new hn(1,7,5),E=Ft("#5f7443",0,0,{flatShading:!0}),$=Ft("#4c6238",0,0,{flatShading:!0}),le=new h_(1,1,7),be=Ft("#2f4a2c"),ke=(x,C)=>{let O=2.2+Et()*1.3;s(R,m,x,1.5,C,.3,3,.3),s(W,Et()<.5?E:$,x,3.2+O*.7,C,O,O*.8,O),s(W,E,x+O*.5,3+O*.9,C+O*.3,O*.7,O*.55,O*.7,0,0),l(x,C,.4,0,4)},De=(x,C)=>x>G[0]-14&&x<G[2]+14&&C>G[1]-14&&C<G[3]+14||x>-26&&x<38&&C<0||x>Se-6&&x<65&&C<Ne+14||x<Se&&x>-74&&C<Pe+16||x>g-14||C>I-14||Math.hypot(x,C+95)<11||S.some(O=>Math.hypot(O[1]-x,O[2]-C)<16),ne=0;for(let x=0;x<900&&ne<(r.low?90:150);x++){let C=b+6+Et()*(g-b-12),O=z+6+Et()*(I-z-12);if(!(De(C,O)||C>-60&&C<100&&Et()<.5))if(ne++,Et()<.22){let q=9+Et()*5;s(R,m,C,.8,O,.25,1.6,.25,0,0),s(le,be,C,q/2+1,O,1.5,q,1.5),l(C,O,.6,0,5)}else ke(C,O)}let Je=[u,h,d];for(let x=0;x<330;x++){let C=x%4,O=Et(),q=18+Et()*150,se=C===0?g+q:C===1?b-40-q:b-40+O*(g-b+80),Me=C===2?I+q:C===3?z-60-q:z+O*(I-z),Ue=9+Et()*9,_e=(C===0||C===2?7:3)+Et()*8;s(a.cube,Je[x%3],se,_e/2,Me,Ue,_e,Ue*(.8+Et()*.4),(Et()-.5)*.3,0),s(a.cube,p,se,_e*.6,Me,Ue+.1,1.2,1.4,0,0),x%5===0&&s(gs,d,se,_e,Me,Ue*.3,Ue*.26,Ue*.3,0,0)}let mt=Ft("#8d8a5c",0,0,{flatShading:!0}),rt=new hn(1,10,6);for(let x=0;x<14;x++){let C=x/14*2*vt;s(rt,mt,Math.cos(C)*560,-8,Math.sin(C)*620,190,55+x*31%4*13,150,-C,0)}a.flush(),r.on.push((x,C)=>{let O=x.lamp;p.emissiveIntensity=O*1.1,P.emissiveIntensity=O*1.4,_.emissiveIntensity=.25+O*1.1,Ye.emissiveMap=oe,Ye.emissiveIntensity=O*.42,ve.emissiveMap=ye,ve.emissiveIntensity=O*.42,Ye.needsUpdate=ve.needsUpdate=!0,u.emissive.set("#8a6636"),u.emissiveIntensity=O*.28,d.emissive.set("#8a6636"),d.emissiveIntensity=O*.22,M.emissiveIntensity=.3+O*.15});let He=r.low?.55:1,ft=x=>Math.round(x*He),Y=(x,C)=>De(x,C);r.pp=Wr(0,0,0,1,ps([["r",ft(150),Se+3,Pe+4,D-3,Pe+44],["w",ft(60),-20,-140,20,-104],["w",ft(130),b+8,-140,g-18,-80,(x,C)=>Math.hypot(x,C+95)<11],["w",ft(110),98,-20,g-14,200],["w",ft(80),-120,112,90,232]])),r.sc.add(r.pp.SM,r.pp.M);let fe=Wr(0,0,0,1,ps([["w",ft(120),-60,-44,64,84,(x,C)=>ze(x-de,C-ce)<44||x<-30&&C<30],["r",ft(26),-15,ce-21,15,ce-19]]));fe.M.position.y=fe.SM.position.y=L,fe.SM.material.uniforms=r.pp.SM.material.uniforms,r.sc.add(fe.SM,fe.M);let ae=(x,C,O,q,se=0,Me=0)=>({x,z:C,tx:O,tz:q,ph:se,y:Me}),pe={dome:ae(6,-50,0,12,.15,L),rock:ae(6,-6.5,-4,30,.12,L),cha:ae(-22,-30,-40,12,.06,L),qib:ae(14,-104,Re,Ne,.09),qin:ae(Re,-160,Re,Pe,.05),ka:ae(12,-82,0,-95,-.06),plat:ae(-36,-92,0,12,.14),sky:{x:-150,y:92,z:-225,tx:0,tz:-10,ph:-.42,fly:1}};return S.forEach((x,C)=>{let O=x[3]?Math.sign(x[1]):1;pe["g"+C]=ae(x[3]?x[1]-O*16:x[1],x[3]?x[2]:x[2]-20,x[1],x[2],.13)}),{boxes:a.boxes,cols:a.cols,floors:a.floors.map(x=>x[0]===G[0]&&x[4]===L?[...G,(C,O)=>{let q=C-de,se=O-ce,Me=ze(q,se);return Me>23.7&&Me<26&&Math.min(Math.abs(q),Math.abs(se))>1.5?null:L}]:x),places:pe,first:"dome",land:"dome",fly:52,hop:42,max:290,eyeY:4.5,sky:"المسجد الأقصى من فوق",list:S.map((x,C)=>["g"+C,x[0]]),where(x,C,O){let q=ze(x-de,C-ce);if(q<10.6)return"عند الصخرة المشرّفة";if(q<24.9)return"جوه قبة الصخرة";if(O>3)return Math.hypot(x+40,C-12)<9?"عند قبة السلسلة":q<44?"قدام قبة الصخرة":"صحن قبة الصخرة";if(O>.3)return"على السلم والبوايك";if(x>Se&&x<D&&C<Ne)return"جوه الجامع القبلي";if(x>Se&&x<D&&C<Ne+14)return"رواق الجامع القبلي";if(Math.hypot(x,C+95)<14)return"عند ميضأة الكأس";let se=S.reduce((Me,Ue)=>Math.hypot(Ue[1]-x,Ue[2]-C)<Math.hypot(Me[1]-x,Me[2]-C)?Ue:Me);return Math.hypot(se[1]-x,se[2]-C)<30?"ناحية "+se[0]:"ساحات المسجد الأقصى"}}}),Jh=Ft("#7f8f86"),d_=()=>Ft("#2a7a86"),gs=(()=>{let e=[];for(let t=0;t<=7;t++){let i=t/7*vt/2;e.push(new cn(Math.cos(i)*(1+.05*Math.sin(i*2)),1.05*Math.sin(i)))}return new fs(e,14)})(),$h=new ms(1.5,.12,5,18),vs=new hn(.42,8,6);$h.rotateX(vt/2),window.Haram={mount:hl,tour:Kv,nabawi:n_,aqsa:c_}})();

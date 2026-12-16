var oh="180";var lh=0,Do=1,ch=2;var No=1,hh=2,Sn=3,cs=0,We=1,Mn=2,jn=0,$s=1,Fo=2,Oo=3,Bo=4,uh=5,hs=100,fh=101,dh=102,ph=103,mh=104,gh=200,_h=201,xh=202,yh=203,vh=204,Sh=205,Mh=206,bh=207,Eh=208,Th=209,wh=210,Ah=211,Rh=212,Ch=213,Ih=214,aa=0,oa=1,la=2,Js=3,ca=4,ha=5,ua=6,fa=7,Ph=0,Lh=1,Uh=2,Bn=0,Dh=1,Nh=2,Fh=3,da=4,Oh=5,Bh=6,zh=7;var us=301,vi=302,pa=303,ma=304,Ks=306,ga=1000,kh=1001,Hh=1002,ti=1003,Gh=1004;var Qs=1005;var zn=1006,_a=1007;var fs=1008;var ei=1009,Wh=1010,Vh=1011,js=1012,zo=1013,ds=1014,ni=1015,tr=1016,ko=1017,Ho=1018,ps=1020,Xh=35902,qh=35899,Yh=1021,Zh=1022,bn=1023,xa=1026,er=1027,$h=1028,Go=1029,Jh=1030,Wo=1031;var Vo=1033,ya=33776,va=33777,Sa=33778,Ma=33779,Xo=35840,qo=35841,Yo=35842,Zo=35843,$o=36196,Jo=37492,Ko=37496,Qo=37808,jo=37809,tl=37810,el=37811,nl=37812,il=37813,sl=37814,rl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,fl=36492,dl=36494,pl=36495,ml=36283,gl=36284,_l=36285,xl=36286;var Kh=3201;var Qh=0,jh=1,Si="",En="srgb",nr="srgb-linear",yl="linear",pe="srgb";var tu=512,eu=513,nu=514,vl=515,iu=516,su=517,ru=518,au=519;var Sl="300 es",Ml=2000;class ii{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lc=1234567,ks=Math.PI/180,as=180/Math.PI;function vn(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[t&255]+Oe[t>>8&255]+Oe[t>>16&255]+Oe[t>>24&255]+"-"+Oe[e&255]+Oe[e>>8&255]+"-"+Oe[e>>16&15|64]+Oe[e>>24&255]+"-"+Oe[n&63|128]+Oe[n>>8&255]+"-"+Oe[n>>16&255]+Oe[n>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function Jt(t,e,n){return Math.max(e,Math.min(n,t))}function bl(t,e){return(t%e+e)%e}function Ff(t,e,n,i,s){return i+(t-e)*(s-i)/(n-e)}function Of(t,e,n){if(t!==e)return(n-t)/(e-t);else return 0}function Hs(t,e,n){return(1-n)*t+n*e}function Bf(t,e,n,i){return Hs(t,e,1-Math.exp(-n*i))}function zf(t,e=1){return e-Math.abs(bl(t,e*2)-e)}function kf(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*(3-2*t)}function Hf(t,e,n){if(t<=e)return 0;if(t>=n)return 1;return t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10)}function Gf(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Wf(t,e){return t+Math.random()*(e-t)}function Vf(t){return t*(0.5-Math.random())}function Xf(t){if(t!==void 0)Lc=t;let e=Lc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qf(t){return t*ks}function Yf(t){return t*as}function Zf(t){return(t&t-1)===0&&t!==0}function $f(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Jf(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Kf(t,e,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),c=a(n/2),h=r((e+i)/2),l=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),m=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":t.set(o*l,c*u,c*f,o*h);break;case"YZY":t.set(c*f,o*l,c*u,o*h);break;case"ZXZ":t.set(c*u,c*f,o*l,o*h);break;case"XZX":t.set(o*l,c*g,c*m,o*h);break;case"YXY":t.set(c*m,o*l,c*g,o*h);break;case"ZYZ":t.set(c*g,c*m,o*l,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hn(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw Error("Invalid component type.")}}function oe(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw Error("Invalid component type.")}}var Ae={DEG2RAD:ks,RAD2DEG:as,generateUUID:vn,clamp:Jt,euclideanModulo:bl,mapLinear:Ff,inverseLerp:Of,lerp:Hs,damp:Bf,pingpong:zf,smoothstep:kf,smootherstep:Hf,randInt:Gf,randFloat:Wf,randFloatSpread:Vf,seededRandom:Xf,degToRad:qf,radToDeg:Yf,isPowerOfTwo:Zf,ceilPowerOfTwo:$f,floorPowerOfTwo:Jf,setQuaternionFromProperEuler:Kf,normalize:oe,denormalize:hn};class lt{constructor(t=0,e=0){lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],c=n[i+1],h=n[i+2],l=n[i+3],u=s[r+0],f=s[r+1],m=s[r+2],g=s[r+3];if(a===0){t[e+0]=o,t[e+1]=c,t[e+2]=h,t[e+3]=l;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=m,t[e+3]=g;return}if(l!==g||o!==u||c!==f||h!==m){let x=1-a,p=o*u+c*f+h*m+l*g,d=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let M=Math.sqrt(E),I=Math.atan2(M,p*d);x=Math.sin(x*I)/M,a=Math.sin(a*I)/M}let _=a*d;if(o=o*x+u*_,c=c*x+f*_,h=h*x+m*_,l=l*x+g*_,x===1-a){let M=1/Math.sqrt(o*o+c*c+h*h+l*l);o*=M,c*=M,h*=M,l*=M}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=l}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],h=n[i+3],l=s[r],u=s[r+1],f=s[r+2],m=s[r+3];return t[e]=a*m+h*l+o*f-c*u,t[e+1]=o*m+h*u+c*l-a*f,t[e+2]=c*m+h*f+a*u-o*l,t[e+3]=h*m-a*l-o*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:a,sin:o}=Math,c=a(n/2),h=a(i/2),l=a(s/2),u=o(n/2),f=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=u*h*l+c*f*m,this._y=c*f*l-u*h*m,this._z=c*h*m+u*f*l,this._w=c*h*l-u*f*m;break;case"YXZ":this._x=u*h*l+c*f*m,this._y=c*f*l-u*h*m,this._z=c*h*m-u*f*l,this._w=c*h*l+u*f*m;break;case"ZXY":this._x=u*h*l-c*f*m,this._y=c*f*l+u*h*m,this._z=c*h*m+u*f*l,this._w=c*h*l-u*f*m;break;case"ZYX":this._x=u*h*l-c*f*m,this._y=c*f*l+u*h*m,this._z=c*h*m-u*f*l,this._w=c*h*l+u*f*m;break;case"YZX":this._x=u*h*l+c*f*m,this._y=c*f*l+u*h*m,this._z=c*h*m-u*f*l,this._w=c*h*l-u*f*m;break;case"XZY":this._x=u*h*l-c*f*m,this._y=c*f*l-u*h*m,this._z=c*h*m+u*f*l,this._w=c*h*l+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],h=e[6],l=e[10],u=n+a+l;if(u>0){let f=0.5/Math.sqrt(u+1);this._w=0.25/f,this._x=(h-o)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>l){let f=2*Math.sqrt(1+n-a-l);this._w=(h-o)/f,this._x=0.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>l){let f=2*Math.sqrt(1+a-n-l);this._w=(s-c)/f,this._x=(i+r)/f,this._y=0.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+l-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(o+h)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<0.00000001)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:a,_y:o,_z:c,_w:h}=e;return this._x=n*h+r*a+i*c-s*o,this._y=i*h+r*o+s*a-n*c,this._z=s*h+r*c+n*o-i*a,this._w=r*h-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*t._w+n*t._x+i*t._y+s*t._z;if(a<0)this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a;else this.copy(t);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(o),h=Math.atan2(c,a),l=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*l+this._w*u,this._x=n*l+this._x*u,this._y=i*l+this._y*u,this._z=s*l+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(t=0,e=0,n=0){C.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=t,c=2*(r*i-a*n),h=2*(a*e-s*i),l=2*(s*n-r*e);return this.x=e+o*c+r*l-a*h,this.y=n+o*h+a*c-s*l,this.z=i+o*l+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:a,z:o}=e;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return so.copy(this).projectOnVector(t),this.sub(so)}reflect(t){return this.sub(so.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var so=new C,Uc=new Tn;class Ht{constructor(t,e,n,i,s,r,a,o,c){if(Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,c)}set(t,e,n,i,s,r,a,o,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],h=n[4],l=n[7],u=n[2],f=n[5],m=n[8],g=i[0],x=i[3],p=i[6],d=i[1],E=i[4],_=i[7],M=i[2],I=i[5],A=i[8];return s[0]=r*g+a*d+o*M,s[3]=r*x+a*E+o*I,s[6]=r*p+a*_+o*A,s[1]=c*g+h*d+l*M,s[4]=c*x+h*E+l*I,s[7]=c*p+h*_+l*A,s[2]=u*g+f*d+m*M,s[5]=u*x+f*E+m*I,s[8]=u*p+f*_+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*s*h+n*a*o+i*s*c-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],h=t[8],l=h*r-a*c,u=a*o-h*s,f=c*s-r*o,m=e*l+n*u+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=l*g,t[1]=(i*c-h*n)*g,t[2]=(a*n-i*r)*g,t[3]=u*g,t[4]=(h*e-i*o)*g,t[5]=(i*s-a*e)*g,t[6]=f*g,t[7]=(n*o-c*e)*g,t[8]=(r*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+t,-i*c,i*o,-i*(-c*r+o*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ro.makeScale(t,e)),this}rotate(t){return this.premultiply(ro.makeRotation(-t)),this}translate(t,e){return this.premultiply(ro.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var ro=new Ht;function El(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Vs(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function ou(){let t=Vs("canvas");return t.style.display="block",t}var Dc={};function os(t){if(t in Dc)return;Dc[t]=!0,console.warn(t)}function lu(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Nc=new Ht().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Fc=new Ht().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Qf(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=On(s.r),s.g=On(s.g),s.b=On(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(s,r)}},e=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Nc,fromXYZ:Fc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Nc,fromXYZ:Fc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var ee=Qf();function On(t){return t<0.04045?t*0.0773993808:Math.pow(t*0.9478672986+0.0521327014,2.4)}function rs(t){return t<0.0031308?t*12.92:1.055*Math.pow(t,0.41666)-0.055}var Gi;class Tl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Gi===void 0)Gi=Vs("canvas");Gi.width=t.width,Gi.height=t.height;let i=Gi.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Gi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=On(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(On(e[n]/255)*255);else e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var jf=0;class ir{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(e instanceof VideoFrame)t.set(e.displayHeight,e.displayWidth,0);else if(e!==null)t.set(e.width,e.height,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(ao(i[r].image));else s.push(ao(i[r]))}else s=ao(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function ao(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Tl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var td=0,oo=new C;class Fe extends ii{constructor(t=Fe.DEFAULT_IMAGE,e=Fe.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,c=Fe.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=vn(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(oo).x}get height(){return this.source.getSize(oo).y}get depth(){return this.source.getSize(oo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1000:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1000:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=300;Fe.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,n=0,i=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);if(e<0.0001)this.x=1,this.y=0,this.z=0;else this.x=t.x/e,this.y=t.y/e,this.z=t.z/e;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=0.01,a=0.1,o=t.elements,c=o[0],h=o[4],l=o[8],u=o[1],f=o[5],m=o[9],g=o[2],x=o[6],p=o[10];if(Math.abs(h-u)<0.01&&Math.abs(l-g)<0.01&&Math.abs(m-x)<0.01){if(Math.abs(h+u)<0.1&&Math.abs(l+g)<0.1&&Math.abs(m+x)<0.1&&Math.abs(c+f+p-3)<0.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,_=(f+1)/2,M=(p+1)/2,I=(h+u)/4,A=(l+g)/4,R=(m+x)/4;if(E>_&&E>M)if(E<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(E),i=I/n,s=A/n;else if(_>M)if(_<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(_),n=I/i,s=R/i;else if(M<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(M),n=A/s,i=R/s;return this.set(n,i,s,e),this}let d=Math.sqrt((x-m)*(x-m)+(l-g)*(l-g)+(u-h)*(u-h));if(Math.abs(d)<0.001)d=1;return this.x=(x-m)/d,this.y=(l-g)/d,this.z=(u-h)/d,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wl extends ii{constructor(t=1,e=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);let i={width:t,height:e,depth:n.depth},s=new Fe(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(t!==null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null)this.depthTexture=t.depthTexture.clone();return this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class kn extends wl{constructor(t=1,e=1,n={}){super(t,e,n);this.isWebGLRenderTarget=!0}}class ba extends Fe{constructor(t=null,e=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Al extends Fe{constructor(t=null,e=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hn{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=on.copy(e).multiplyScalar(0.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,on);else on.fromBufferAttribute(s,r);on.applyMatrix4(t.matrixWorld),this.expandByPoint(on)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Ur.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ur.copy(n.boundingBox)}Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cs),Dr.subVectors(this.max,Cs),Wi.subVectors(t.a,Cs),Vi.subVectors(t.b,Cs),Xi.subVectors(t.c,Cs),qn.subVectors(Vi,Wi),Yn.subVectors(Xi,Vi),mi.subVectors(Wi,Xi);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-mi.z,mi.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,mi.z,0,-mi.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-mi.y,mi.x,0];if(!lo(e,Wi,Vi,Xi,Dr))return!1;if(e=[1,0,0,0,1,0,0,0,1],!lo(e,Wi,Vi,Xi,Dr))return!1;return Nr.crossVectors(qn,Yn),e=[Nr.x,Nr.y,Nr.z],lo(e,Wi,Vi,Xi,Dr)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(on).length()*0.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Pn=[new C,new C,new C,new C,new C,new C,new C,new C],on=new C,Ur=new Hn,Wi=new C,Vi=new C,Xi=new C,qn=new C,Yn=new C,mi=new C,Cs=new C,Dr=new C,Nr=new C,gi=new C;function lo(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){gi.fromArray(t,r);let o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=e.dot(gi),h=n.dot(gi),l=i.dot(gi);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>o)return!1}return!0}var ed=new Hn,Is=new C,co=new C;class Mi{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else ed.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);let e=Is.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*0.5;this.center.addScaledVector(Is,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(co)),this.expandByPoint(Is.copy(t.center).sub(co));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var Ln=new C,ho=new C,Fr=new C,Zn=new C,uo=new C,Or=new C,fo=new C;class Rl{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ln)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ln.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Ln.copy(this.origin).addScaledVector(this.direction,e),Ln.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){ho.copy(t).add(e).multiplyScalar(0.5),Fr.copy(e).sub(t).normalize(),Zn.copy(this.origin).sub(ho);let s=t.distanceTo(e)*0.5,r=-this.direction.dot(Fr),a=Zn.dot(this.direction),o=-Zn.dot(Fr),c=Zn.lengthSq(),h=Math.abs(1-r*r),l,u,f,m;if(h>0)if(l=r*o-a,u=r*a-o,m=s*h,l>=0)if(u>=-m)if(u<=m){let g=1/h;l*=g,u*=g,f=l*(l+r*u+2*a)+u*(r*l+u+2*o)+c}else u=s,l=Math.max(0,-(r*u+a)),f=-l*l+u*(u+2*o)+c;else u=-s,l=Math.max(0,-(r*u+a)),f=-l*l+u*(u+2*o)+c;else if(u<=-m)l=Math.max(0,-(-r*s+a)),u=l>0?-s:Math.min(Math.max(-s,-o),s),f=-l*l+u*(u+2*o)+c;else if(u<=m)l=0,u=Math.min(Math.max(-s,-o),s),f=u*(u+2*o)+c;else l=Math.max(0,-(r*s+a)),u=l>0?s:Math.min(Math.max(-s,-o),s),f=-l*l+u*(u+2*o)+c;else u=r>0?-s:s,l=Math.max(0,-(r*u+a)),f=-l*l+u*(u+2*o)+c;if(n)n.copy(this.origin).addScaledVector(this.direction,l);if(i)i.copy(ho).addScaledVector(Fr,u);return f}intersectSphere(t,e){Ln.subVectors(t.center,this.origin);let n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,c=1/this.direction.x,h=1/this.direction.y,l=1/this.direction.z,u=this.origin;if(c>=0)n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c;else n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c;if(h>=0)s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h;else s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(l>=0)a=(t.min.z-u.z)*l,o=(t.max.z-u.z)*l;else a=(t.max.z-u.z)*l,o=(t.min.z-u.z)*l;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ln)!==null}intersectTriangle(t,e,n,i,s){uo.subVectors(e,t),Or.subVectors(n,t),fo.crossVectors(uo,Or);let r=this.direction.dot(fo),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Zn.subVectors(this.origin,t);let o=a*this.direction.dot(Or.crossVectors(Zn,Or));if(o<0)return null;let c=a*this.direction.dot(uo.cross(Zn));if(c<0)return null;if(o+c>r)return null;let h=-a*Zn.dot(fo);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,i,s,r,a,o,c,h,l,u,f,m,g,x){if(re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,c,h,l,u,f,m,g,x)}set(t,e,n,i,s,r,a,o,c,h,l,u,f,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=c,p[6]=h,p[10]=l,p[14]=u,p[3]=f,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/qi.setFromMatrixColumn(t,0).length(),s=1/qi.setFromMatrixColumn(t,1).length(),r=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(s),l=Math.sin(s);if(t.order==="XYZ"){let u=r*h,f=r*l,m=a*h,g=a*l;e[0]=o*h,e[4]=-o*l,e[8]=c,e[1]=f+m*c,e[5]=u-g*c,e[9]=-a*o,e[2]=g-u*c,e[6]=m+f*c,e[10]=r*o}else if(t.order==="YXZ"){let u=o*h,f=o*l,m=c*h,g=c*l;e[0]=u+g*a,e[4]=m*a-f,e[8]=r*c,e[1]=r*l,e[5]=r*h,e[9]=-a,e[2]=f*a-m,e[6]=g+u*a,e[10]=r*o}else if(t.order==="ZXY"){let u=o*h,f=o*l,m=c*h,g=c*l;e[0]=u-g*a,e[4]=-r*l,e[8]=m+f*a,e[1]=f+m*a,e[5]=r*h,e[9]=g-u*a,e[2]=-r*c,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let u=r*h,f=r*l,m=a*h,g=a*l;e[0]=o*h,e[4]=m*c-f,e[8]=u*c+g,e[1]=o*l,e[5]=g*c+u,e[9]=f*c-m,e[2]=-c,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let u=r*o,f=r*c,m=a*o,g=a*c;e[0]=o*h,e[4]=g-u*l,e[8]=m*l+f,e[1]=l,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*l+m,e[10]=u-g*l}else if(t.order==="XZY"){let u=r*o,f=r*c,m=a*o,g=a*c;e[0]=o*h,e[4]=-l,e[8]=c*h,e[1]=u*l+g,e[5]=r*h,e[9]=f*l-m,e[2]=m*l-f,e[6]=a*h,e[10]=g*l+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nd,t,id)}lookAt(t,e,n){let i=this.elements;if(Je.subVectors(t,e),Je.lengthSq()===0)Je.z=1;if(Je.normalize(),$n.crossVectors(n,Je),$n.lengthSq()===0){if(Math.abs(n.z)===1)Je.x+=0.0001;else Je.z+=0.0001;Je.normalize(),$n.crossVectors(n,Je)}return $n.normalize(),Br.crossVectors(Je,$n),i[0]=$n.x,i[4]=Br.x,i[8]=Je.x,i[1]=$n.y,i[5]=Br.y,i[9]=Je.y,i[2]=$n.z,i[6]=Br.z,i[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],h=n[1],l=n[5],u=n[9],f=n[13],m=n[2],g=n[6],x=n[10],p=n[14],d=n[3],E=n[7],_=n[11],M=n[15],I=i[0],A=i[4],R=i[8],F=i[12],b=i[1],v=i[5],P=i[9],k=i[13],L=i[2],B=i[6],V=i[10],z=i[14],q=i[3],H=i[7],dt=i[11],ht=i[15];return s[0]=r*I+a*b+o*L+c*q,s[4]=r*A+a*v+o*B+c*H,s[8]=r*R+a*P+o*V+c*dt,s[12]=r*F+a*k+o*z+c*ht,s[1]=h*I+l*b+u*L+f*q,s[5]=h*A+l*v+u*B+f*H,s[9]=h*R+l*P+u*V+f*dt,s[13]=h*F+l*k+u*z+f*ht,s[2]=m*I+g*b+x*L+p*q,s[6]=m*A+g*v+x*B+p*H,s[10]=m*R+g*P+x*V+p*dt,s[14]=m*F+g*k+x*z+p*ht,s[3]=d*I+E*b+_*L+M*q,s[7]=d*A+E*v+_*B+M*H,s[11]=d*R+E*P+_*V+M*dt,s[15]=d*F+E*k+_*z+M*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],c=t[13],h=t[2],l=t[6],u=t[10],f=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+s*o*l-i*c*l-s*a*u+n*c*u+i*a*f-n*o*f)+g*(+e*o*f-e*c*u+s*r*u-i*r*f+i*c*h-s*o*h)+x*(+e*c*l-e*a*f-s*r*l+n*r*f+s*a*h-n*c*h)+p*(-i*a*h-e*o*l+e*a*u+i*r*l-n*r*u+n*o*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],c=t[7],h=t[8],l=t[9],u=t[10],f=t[11],m=t[12],g=t[13],x=t[14],p=t[15],d=l*x*c-g*u*c+g*o*f-a*x*f-l*o*p+a*u*p,E=m*u*c-h*x*c-m*o*f+r*x*f+h*o*p-r*u*p,_=h*g*c-m*l*c+m*a*f-r*g*f-h*a*p+r*l*p,M=m*l*o-h*g*o-m*a*u+r*g*u+h*a*x-r*l*x,I=e*d+n*E+i*_+s*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/I;return t[0]=d*A,t[1]=(g*u*s-l*x*s-g*i*f+n*x*f+l*i*p-n*u*p)*A,t[2]=(a*x*s-g*o*s+g*i*c-n*x*c-a*i*p+n*o*p)*A,t[3]=(l*o*s-a*u*s-l*i*c+n*u*c+a*i*f-n*o*f)*A,t[4]=E*A,t[5]=(h*x*s-m*u*s+m*i*f-e*x*f-h*i*p+e*u*p)*A,t[6]=(m*o*s-r*x*s-m*i*c+e*x*c+r*i*p-e*o*p)*A,t[7]=(r*u*s-h*o*s+h*i*c-e*u*c-r*i*f+e*o*f)*A,t[8]=_*A,t[9]=(m*l*s-h*g*s-m*n*f+e*g*f+h*n*p-e*l*p)*A,t[10]=(r*g*s-m*a*s+m*n*c-e*g*c-r*n*p+e*a*p)*A,t[11]=(h*a*s-r*l*s-h*n*c+e*l*c+r*n*f-e*a*f)*A,t[12]=M*A,t[13]=(h*g*i-m*l*i+m*n*u-e*g*u-h*n*x+e*l*x)*A,t[14]=(m*a*i-r*g*i-m*n*o+e*g*o+r*n*x-e*a*x)*A,t[15]=(r*l*i-h*a*i+h*n*o-e*l*o-r*n*u+e*a*u)*A,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:a,z:o}=t,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,h*a+n,h*o-i*r,0,c*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=e,c=s+s,h=r+r,l=a+a,u=s*c,f=s*h,m=s*l,g=r*h,x=r*l,p=a*l,d=o*c,E=o*h,_=o*l,{x:M,y:I,z:A}=n;return i[0]=(1-(g+p))*M,i[1]=(f+_)*M,i[2]=(m-E)*M,i[3]=0,i[4]=(f-_)*I,i[5]=(1-(u+p))*I,i[6]=(x+d)*I,i[7]=0,i[8]=(m+E)*A,i[9]=(x-d)*A,i[10]=(1-(u+g))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=qi.set(i[0],i[1],i[2]).length(),r=qi.set(i[4],i[5],i[6]).length(),a=qi.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;t.x=i[12],t.y=i[13],t.z=i[14],ln.copy(this);let c=1/s,h=1/r,l=1/a;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=h,ln.elements[5]*=h,ln.elements[6]*=h,ln.elements[8]*=l,ln.elements[9]*=l,ln.elements[10]*=l,e.setFromRotationMatrix(ln),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,i,s,r,a=2000,o=!1){let c=this.elements,h=2*s/(e-t),l=2*s/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),m,g;if(o)m=s/(r-s),g=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2000,o=!1){let c=this.elements,h=2/(e-t),l=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),m,g;if(o)m=1/(r-s),g=r/(r-s);else if(a===2000)m=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=l,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var qi=new C,ln=new re,nd=new C(0,0,0),id=new C(1,1,1),$n=new C,Br=new C,Je=new C,Oc=new re,Bc=new Tn;class qe{constructor(t=0,e=0,n=0,i=qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],h=i[9],l=i[2],u=i[6],f=i[10];switch(e){case"XYZ":if(this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,f),this._z=Math.atan2(o,c);else this._y=Math.atan2(-l,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<0.9999999)this._y=Math.atan2(-l,f),this._z=Math.atan2(-r,c);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Jt(l,-1,1)),Math.abs(l)<0.9999999)this._x=Math.atan2(u,f),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,c);break;case"YZX":if(this._z=Math.asin(Jt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,c),this._y=Math.atan2(-l,s);else this._x=0,this._y=Math.atan2(a,f);break;case"XZY":if(this._z=Math.asin(-Jt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(u,c),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,f),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qe.DEFAULT_ORDER="XYZ";class Ea{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var sd=0,zc=new C,Yi=new Tn,Un=new re,zr=new C,Ps=new C,rd=new C,ad=new Tn,kc=new C(1,0,0),Hc=new C(0,1,0),Gc=new C(0,0,1),Wc={type:"added"},od={type:"removed"},Zi={type:"childadded",child:null},po={type:"childremoved",child:null};class we extends ii{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();let t=new C,e=new qe,n=new Tn,i=new C(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new re},normalMatrix:{value:new Ht}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(kc,t)}rotateY(t){return this.rotateOnAxis(Hc,t)}rotateZ(t){return this.rotateOnAxis(Gc,t)}translateOnAxis(t,e){return zc.copy(t).applyQuaternion(this.quaternion),this.position.add(zc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kc,t)}translateY(t){return this.translateOnAxis(Hc,t)}translateZ(t){return this.translateOnAxis(Gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)zr.copy(t);else zr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Un.lookAt(Ps,zr,this.up);else Un.lookAt(zr,Ps,this.up);if(this.quaternion.setFromRotationMatrix(Un),i)Un.extractRotation(i.matrixWorld),Yi.setFromRotationMatrix(Un),this.quaternion.premultiply(Yi.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wc),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(od),po.child=t,this.dispatchEvent(po),po.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld);return t.applyMatrix4(Un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wc),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,t,rd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,ad,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let l=o[c];s(t.shapes,l)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),c=r(t.textures),h=r(t.images),l=r(t.shapes),u=r(t.skeletons),f=r(t.animations),m=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(c.length>0)n.textures=c;if(h.length>0)n.images=h;if(l.length>0)n.shapes=l;if(u.length>0)n.skeletons=u;if(f.length>0)n.animations=f;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let c in a){let h=a[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}}we.DEFAULT_UP=new C(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=new C,Dn=new C,mo=new C,Nn=new C,$i=new C,Ji=new C,Vc=new C,go=new C,_o=new C,xo=new C,yo=new ce,vo=new ce,So=new ce;class Qe{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),cn.subVectors(t,e),i.cross(cn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){cn.subVectors(i,e),Dn.subVectors(n,e),mo.subVectors(t,e);let r=cn.dot(cn),a=cn.dot(Dn),o=cn.dot(mo),c=Dn.dot(Dn),h=Dn.dot(mo),l=r*c-a*a;if(l===0)return s.set(0,0,0),null;let u=1/l,f=(c*o-a*h)*u,m=(r*h-a*o)*u;return s.set(1-f-m,m,f)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Nn)===null)return!1;return Nn.x>=0&&Nn.y>=0&&Nn.x+Nn.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,Nn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Nn.x),o.addScaledVector(r,Nn.y),o.addScaledVector(a,Nn.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return yo.setScalar(0),vo.setScalar(0),So.setScalar(0),yo.fromBufferAttribute(t,e),vo.fromBufferAttribute(t,n),So.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(yo,s.x),r.addScaledVector(vo,s.y),r.addScaledVector(So,s.z),r}static isFrontFacing(t,e,n,i){return cn.subVectors(n,e),Dn.subVectors(t,e),cn.cross(Dn).dot(i)<0?!0:!1}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),cn.cross(Dn).length()*0.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(t){return Qe.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Qe.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Qe.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Qe.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Qe.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;$i.subVectors(i,n),Ji.subVectors(s,n),go.subVectors(t,n);let o=$i.dot(go),c=Ji.dot(go);if(o<=0&&c<=0)return e.copy(n);_o.subVectors(t,i);let h=$i.dot(_o),l=Ji.dot(_o);if(h>=0&&l<=h)return e.copy(i);let u=o*l-h*c;if(u<=0&&o>=0&&h<=0)return r=o/(o-h),e.copy(n).addScaledVector($i,r);xo.subVectors(t,s);let f=$i.dot(xo),m=Ji.dot(xo);if(m>=0&&f<=m)return e.copy(s);let g=f*c-o*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ji,a);let x=h*m-f*l;if(x<=0&&l-h>=0&&f-m>=0)return Vc.subVectors(s,i),a=(l-h)/(l-h+(f-m)),e.copy(i).addScaledVector(Vc,a);let p=1/(x+g+u);return r=g*p,a=u*p,e.copy(n).addScaledVector($i,r).addScaledVector(Ji,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}var cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Mo(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return t+(e-t)*6*n;if(n<0.5)return e;if(n<0.6666666666666666)return t+(e-t)*6*(0.6666666666666666-n);return t}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=bl(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Mo(r,s,t+0.3333333333333333),this.g=Mo(r,s,t),this.b=Mo(r,s,t-0.3333333333333333)}return ee.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=cu[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else console.warn("THREE.Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return ee.workingToColorSpace(Be.copy(this),t),Math.round(Jt(Be.r*255,0,255))*65536+Math.round(Jt(Be.g*255,0,255))*256+Math.round(Jt(Be.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Be.copy(this),e);let{r:n,g:i,b:s}=Be,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,h=(a+r)/2;if(a===r)o=0,c=0;else{let l=r-a;switch(c=h<=0.5?l/(r+a):l/(2-r-a),r){case n:o=(i-s)/l+(i<s?6:0);break;case i:o=(s-n)/l+2;break;case s:o=(n-i)/l+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t="srgb"){ee.workingToColorSpace(Be.copy(this),t);let{r:e,g:n,b:i}=Be;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Jn),this.setHSL(Jn.h+t,Jn.s+e,Jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Jn),t.getHSL(kr);let n=Hs(Jn.h,kr.h,e),i=Hs(Jn.s,kr.s,e),s=Hs(Jn.l,kr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Be=new Yt;Yt.NAMES=cu;var ld=0;class Gn extends ii{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}class be extends Gn{constructor(t){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Re=new C,Hr=new lt,cd=0;class Xe{constructor(t,e,n=!1){if(Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hr.fromBufferAttribute(this,e),Hr.applyMatrix3(t),this.setXY(e,Hr.x,Hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=hn(n,this.array);return n}setComponent(t,e,n){if(this.normalized)n=oe(n,this.array);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=hn(e,this.array);return e}setX(t,e){if(this.normalized)e=oe(e,this.array);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=hn(e,this.array);return e}setY(t,e){if(this.normalized)e=oe(e,this.array);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=hn(e,this.array);return e}setZ(t,e){if(this.normalized)e=oe(e,this.array);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=hn(e,this.array);return e}setW(t,e){if(this.normalized)e=oe(e,this.array);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=oe(e,this.array),n=oe(n,this.array);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),s=oe(s,this.array);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")t.name=this.name;if(this.usage!==35044)t.usage=this.usage;return t}}class Ta extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class wa extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ye extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}var hd=0,nn=new re,bo=new we,Ki=new C,Ke=new Hn,Ls=new Hn,De=new C;class Ce extends ii{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new((El(t))?wa:Ta)(t,1);else this.index=t;return this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Ht().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return bo.lookAt(t),bo.updateMatrix(),this.applyMatrix4(bo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Hn;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Ke.setFromBufferAttribute(s),this.morphTargetsRelative)De.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(De);else this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Mi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(Ls.setFromBufferAttribute(a),this.morphTargetsRelative)De.addVectors(Ke.min,Ls.min),Ke.expandByPoint(De),De.addVectors(Ke.max,Ls.max),Ke.expandByPoint(De);else Ke.expandByPoint(Ls.min),Ke.expandByPoint(Ls.max)}Ke.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)De.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(De));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++){if(De.fromBufferAttribute(a,c),o)Ki.fromBufferAttribute(t,c),De.add(Ki);i=Math.max(i,n.distanceToSquared(De))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new Xe(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let R=0;R<n.count;R++)a[R]=new C,o[R]=new C;let c=new C,h=new C,l=new C,u=new lt,f=new lt,m=new lt,g=new C,x=new C;function p(R,F,b){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,F),l.fromBufferAttribute(n,b),u.fromBufferAttribute(s,R),f.fromBufferAttribute(s,F),m.fromBufferAttribute(s,b),h.sub(c),l.sub(c),f.sub(u),m.sub(u);let v=1/(f.x*m.y-m.x*f.y);if(!isFinite(v))return;g.copy(h).multiplyScalar(m.y).addScaledVector(l,-f.y).multiplyScalar(v),x.copy(l).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(v),a[R].add(g),a[F].add(g),a[b].add(g),o[R].add(x),o[F].add(x),o[b].add(x)}let d=this.groups;if(d.length===0)d=[{start:0,count:t.count}];for(let R=0,F=d.length;R<F;++R){let b=d[R],{start:v,count:P}=b;for(let k=v,L=v+P;k<L;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let E=new C,_=new C,M=new C,I=new C;function A(R){M.fromBufferAttribute(i,R),I.copy(M);let F=a[R];E.copy(F),E.sub(M.multiplyScalar(M.dot(F))).normalize(),_.crossVectors(I,F);let v=_.dot(o[R])<0?-1:1;r.setXYZW(R,E.x,E.y,E.z,v)}for(let R=0,F=d.length;R<F;++R){let b=d[R],{start:v,count:P}=b;for(let k=v,L=v+P;k<L;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new C,s=new C,r=new C,a=new C,o=new C,c=new C,h=new C,l=new C;if(t)for(let u=0,f=t.count;u<f;u+=3){let m=t.getX(u+0),g=t.getX(u+1),x=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),h.subVectors(r,s),l.subVectors(i,s),h.cross(l),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(h),o.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,s),l.subVectors(i,s),h.cross(l),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,o){let{array:c,itemSize:h,normalized:l}=a,u=new c.constructor(o.length*h),f=0,m=0;for(let g=0,x=o.length;g<x;g++){if(a.isInterleavedBufferAttribute)f=o[g]*a.data.stride+a.offset;else f=o[g]*h;for(let p=0;p<h;p++)u[m++]=c[f++]}return new Xe(u,h,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Ce,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=t(o,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let h=0,l=c.length;h<l;h++){let u=c[h],f=t(u,n);o.push(f)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!=="")t.name=this.name;if(Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let c in o)if(o[c]!==void 0)t[c]=o[c];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let c=n[o];t.data.attributes[o]=c.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let l=0,u=c.length;l<u;l++){let f=c[l];h.push(f.toJSON(t.data))}if(h.length>0)i[o]=h,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],l=s[c];for(let u=0,f=l.length;u<f;u++)h.push(l[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let l=r[c];this.addGroup(l.start,l.count,l.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Xc=new re,_i=new Rl,Gr=new Mi,qc=new C,Wr=new C,Vr=new C,Xr=new C,Eo=new C,qr=new C,Yc=new C,Yr=new C;class Xt extends we{constructor(t=new Ce,e=new be){super();this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let a=this.morphTargetInfluences;if(s&&a){qr.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let h=a[o],l=s[o];if(h===0)continue;if(Eo.fromBufferAttribute(l,t),r)qr.addScaledVector(Eo,h);else qr.addScaledVector(Eo.sub(e),h)}e.add(qr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Gr.copy(n.boundingSphere),Gr.applyMatrix4(s),_i.copy(t.ray).recast(t.near),Gr.containsPoint(_i.origin)===!1){if(_i.intersectSphere(Gr,qc)===null)return;if(_i.origin.distanceToSquared(qc)>(t.far-t.near)**2)return}if(Xc.copy(s).invert(),_i.copy(t.ray).applyMatrix4(Xc),n.boundingBox!==null){if(_i.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,_i)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,l=s.attributes.normal,{groups:u,drawRange:f}=s;if(a!==null)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=r[x.materialIndex],d=Math.max(x.start,f.start),E=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let _=d,M=E;_<M;_+=3){let I=a.getX(_),A=a.getX(_+1),R=a.getX(_+2);if(i=Zr(this,p,t,n,c,h,l,I,A,R),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let d=a.getX(x),E=a.getX(x+1),_=a.getX(x+2);if(i=Zr(this,r,t,n,c,h,l,d,E,_),i)i.faceIndex=Math.floor(x/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,g=u.length;m<g;m++){let x=u[m],p=r[x.materialIndex],d=Math.max(x.start,f.start),E=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let _=d,M=E;_<M;_+=3){let I=_,A=_+1,R=_+2;if(i=Zr(this,p,t,n,c,h,l,I,A,R),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){let d=x,E=x+1,_=x+2;if(i=Zr(this,r,t,n,c,h,l,d,E,_),i)i.faceIndex=Math.floor(x/3),e.push(i)}}}}function ud(t,e,n,i,s,r,a,o){let c;if(e.side===1)c=i.intersectTriangle(a,r,s,!0,o);else c=i.intersectTriangle(s,r,a,e.side===0,o);if(c===null)return null;Yr.copy(o),Yr.applyMatrix4(t.matrixWorld);let h=n.ray.origin.distanceTo(Yr);if(h<n.near||h>n.far)return null;return{distance:h,point:Yr.clone(),object:t}}function Zr(t,e,n,i,s,r,a,o,c,h){t.getVertexPosition(o,Wr),t.getVertexPosition(c,Vr),t.getVertexPosition(h,Xr);let l=ud(t,e,n,i,Wr,Vr,Xr,Yc);if(l){let u=new C;if(Qe.getBarycoord(Yc,Wr,Vr,Xr,u),s)l.uv=Qe.getInterpolatedAttribute(s,o,c,h,u,new lt);if(r)l.uv1=Qe.getInterpolatedAttribute(r,o,c,h,u,new lt);if(a){if(l.normal=Qe.getInterpolatedAttribute(a,o,c,h,u,new C),l.normal.dot(i.direction)>0)l.normal.multiplyScalar(-1)}let f={a:o,b:c,c:h,normal:new C,materialIndex:0};Qe.getNormal(Wr,Vr,Xr,f.normal),l.face=f,l.barycoord=u}return l}class wn extends Ce{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],h=[],l=[],u=0,f=0;m("z","y","x",-1,-1,n,e,t,r,s,0),m("z","y","x",1,-1,n,e,-t,r,s,1),m("x","z","y",1,1,t,n,e,i,r,2),m("x","z","y",1,-1,t,n,-e,i,r,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(l,2));function m(g,x,p,d,E,_,M,I,A,R,F){let b=_/A,v=M/R,P=_/2,k=M/2,L=I/2,B=A+1,V=R+1,z=0,q=0,H=new C;for(let dt=0;dt<V;dt++){let ht=dt*v-k;for(let It=0;It<B;It++){let Dt=It*b-P;H[g]=Dt*d,H[x]=ht*E,H[p]=L,c.push(H.x,H.y,H.z),H[g]=0,H[x]=0,H[p]=I>0?1:-1,h.push(H.x,H.y,H.z),l.push(It/A),l.push(1-dt/R),z+=1}}for(let dt=0;dt<R;dt++)for(let ht=0;ht<A;ht++){let It=u+ht+B*dt,Dt=u+ht+B*(dt+1),te=u+(ht+1)+B*(dt+1),Gt=u+(ht+1)+B*dt;o.push(It,Dt,Gt),o.push(Dt,te,Gt),q+=6}a.addGroup(f,q,F),f+=q,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function bi(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))e[n][i]=s.slice();else e[n][i]=s}}return e}function ke(t){let e={};for(let n=0;n<t.length;n++){let i=bi(t[n]);for(let s in i)e[s]=i[s]}return e}function fd(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Cl(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return ee.workingColorSpace}var hu={clone:bi,merge:ke},dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class An extends Gn{constructor(t){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dd,this.fragmentShader=pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bi(t.uniforms),this.uniformsGroups=fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}}class Aa extends we{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var Kn=new C,Zc=new lt,$c=new lt;class ze extends Aa{constructor(t=50,e=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=0.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ks*0.5*this.fov);return 0.5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(ks*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,Zc,$c),e.subVectors($c,Zc)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ks*0.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:c}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}var Qi=-90,ji=1;class Il extends we{constructor(t,e,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ze(Qi,ji,t,e);i.layers=this.layers,this.add(i);let s=new ze(Qi,ji,t,e);s.layers=this.layers,this.add(s);let r=new ze(Qi,ji,t,e);r.layers=this.layers,this.add(r);let a=new ze(Qi,ji,t,e);a.layers=this.layers,this.add(a);let o=new ze(Qi,ji,t,e);o.layers=this.layers,this.add(o);let c=new ze(Qi,ji,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let c of e)this.remove(c);if(t===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,c,h]=this.children,l=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,o),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(l,u,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ra extends Fe{constructor(t=[],e=301,n,i,s,r,a,o,c,h){super(t,e,n,i,s,r,a,o,c,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pl extends kn{constructor(t=1,e={}){super(t,t,e);this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ra(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new wn(5,5,5),s=new An({name:"CubemapFromEquirect",uniforms:bi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=e;let r=new Xt(i,s),a=e.minFilter;if(e.minFilter===1008)e.minFilter=1006;return new Il(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class Te extends we{constructor(){super();this.isGroup=!0,this.type="Group"}}var md={type:"move"};class sr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(c,g);if(x!==null)p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius;p.visible=x!==null}let h=c.joints["index-finger-tip"],l=c.joints["thumb-tip"],u=h.position.distanceTo(l.position),f=0.02,m=0.005;if(c.inputState.pinching&&u>f+m)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!c.inputState.pinching&&u<=f-m)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(md)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(c!==null)c.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ms extends we{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){if(super.copy(t,e),t.background!==null)this.background=t.background.clone();if(t.environment!==null)this.environment=t.environment.clone();if(t.fog!==null)this.fog=t.fog.clone();if(this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null)this.overrideMaterial=t.overrideMaterial.clone();return this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)e.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)e.object.backgroundIntensity=this.backgroundIntensity;if(e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)e.object.environmentIntensity=this.environmentIntensity;return e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ll{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=vn()}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,s=this.stride;i<s;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=vn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){if(t.arrayBuffers===void 0)t.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=vn();if(t.arrayBuffers[this.array.buffer._uuid]===void 0)t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Ge=new C;class Xs{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];if(this.normalized)n=hn(n,this.array);return n}setComponent(t,e,n){if(this.normalized)n=oe(n,this.array);return this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){if(this.normalized)e=oe(e,this.array);return this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){if(this.normalized)e=oe(e,this.array);return this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){if(this.normalized)e=oe(e,this.array);return this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){if(this.normalized)e=oe(e,this.array);return this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];if(this.normalized)e=hn(e,this.array);return e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];if(this.normalized)e=hn(e,this.array);return e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];if(this.normalized)e=hn(e,this.array);return e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];if(this.normalized)e=hn(e,this.array);return e}setXY(t,e,n){if(t=t*this.data.stride+this.offset,this.normalized)e=oe(e,this.array),n=oe(n,this.array);return this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){if(t=t*this.data.stride+this.offset,this.normalized)e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t=t*this.data.stride+this.offset,this.normalized)e=oe(e,this.array),n=oe(n,this.array),i=oe(i,this.array),s=oe(s,this.array);return this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.clone(t);return new Xs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else{if(t.interleavedBuffers===void 0)t.interleavedBuffers={};if(t.interleavedBuffers[this.data.uuid]===void 0)t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class rr extends Gn{constructor(t){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}var ts,Us=new C,es=new C,ns=new C,is=new lt,Ds=new lt,uu=new re,$r=new C,Ns=new C,Jr=new C,Jc=new lt,To=new lt,Kc=new lt;class Ca extends we{constructor(t=new rr){super();if(this.isSprite=!0,this.type="Sprite",ts===void 0){ts=new Ce;let e=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new Ll(e,5);ts.setIndex([0,1,2,0,2,3]),ts.setAttribute("position",new Xs(n,3,0,!1)),ts.setAttribute("uv",new Xs(n,2,3,!1))}this.geometry=ts,this.material=t,this.center=new lt(0.5,0.5),this.count=1}raycast(t,e){if(t.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(es.setFromMatrixScale(this.matrixWorld),uu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ns.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)es.multiplyScalar(-ns.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;Kr($r.set(-0.5,-0.5,0),ns,r,es,i,s),Kr(Ns.set(0.5,-0.5,0),ns,r,es,i,s),Kr(Jr.set(0.5,0.5,0),ns,r,es,i,s),Jc.set(0,0),To.set(1,0),Kc.set(1,1);let a=t.ray.intersectTriangle($r,Ns,Jr,!1,Us);if(a===null){if(Kr(Ns.set(-0.5,0.5,0),ns,r,es,i,s),To.set(0,1),a=t.ray.intersectTriangle($r,Jr,Ns,!1,Us),a===null)return}let o=t.ray.origin.distanceTo(Us);if(o<t.near||o>t.far)return;e.push({distance:o,point:Us.clone(),uv:Qe.getInterpolation(Us,$r,Ns,Jr,Jc,To,Kc,new lt),face:null,object:this})}copy(t,e){if(super.copy(t,e),t.center!==void 0)this.center.copy(t.center);return this.material=t.material,this}}function Kr(t,e,n,i,s,r){if(is.subVectors(t,n).addScalar(0.5).multiply(i),s!==void 0)Ds.x=r*is.x-s*is.y,Ds.y=s*is.x+r*is.y;else Ds.copy(is);t.copy(e),t.x+=Ds.x,t.y+=Ds.y,t.applyMatrix4(uu)}class Ul extends Fe{constructor(t=null,e=1,n=1,i,s,r,a,o,c=1003,h=1003,l,u){super(null,r,a,o,c,h,i,s,l,u);this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sa extends Xe{constructor(t,e,n,i=1){super(t,e,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var ss=new re,Qc=new re,Qr=[],jc=new Hn,gd=new re,Fs=new Xt,Os=new Mi;class Ia extends Xt{constructor(t,e,n){super(t,e);this.isInstancedMesh=!0,this.instanceMatrix=new sa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gd)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Hn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),jc.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(jc)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Mi;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Os.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Os)}copy(t,e){if(super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null)this.morphTexture=t.morphTexture.clone();if(t.instanceColor!==null)this.instanceColor=t.instanceColor.clone();if(this.count=t.count,t.boundingBox!==null)this.boundingBox=t.boundingBox.clone();if(t.boundingSphere!==null)this.boundingSphere=t.boundingSphere.clone();return this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Fs.geometry=this.geometry,Fs.material=this.material,Fs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Os.copy(this.boundingSphere),Os.applyMatrix4(n),t.ray.intersectsSphere(Os)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ss),Qc.multiplyMatrices(n,ss),Fs.matrixWorld=Qc,Fs.raycast(t,Qr);for(let r=0,a=Qr.length;r<a;r++){let o=Qr[r];o.instanceId=s,o.object=this,e.push(o)}Qr.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3);e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Ul(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*t;s[o]=a,s.set(n,o+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var wo=new C,_d=new C,xd=new Ht;class Fn{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wo.subVectors(n,e).cross(_d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(wo),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let s=-(t.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||xd.getNormalMatrix(t),i=this.coplanarPoint(wo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}var xi=new Mi,yd=new lt(0.5,0.5),jr=new C;class ar{constructor(t=new Fn,e=new Fn,n=new Fn,i=new Fn,s=new Fn,r=new Fn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2000,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],l=s[5],u=s[6],f=s[7],m=s[8],g=s[9],x=s[10],p=s[11],d=s[12],E=s[13],_=s[14],M=s[15];if(i[0].setComponents(c-r,f-h,p-m,M-d).normalize(),i[1].setComponents(c+r,f+h,p+m,M+d).normalize(),i[2].setComponents(c+a,f+l,p+g,M+E).normalize(),i[3].setComponents(c-a,f-l,p-g,M-E).normalize(),n)i[4].setComponents(o,u,x,_).normalize(),i[5].setComponents(c-o,f-u,p-x,M-_).normalize();else if(i[4].setComponents(c-o,f-u,p-x,M-_).normalize(),e===2000)i[5].setComponents(c+o,f+u,p+x,M+_).normalize();else if(e===2001)i[5].setComponents(o,u,x,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(t){xi.center.set(0,0,0);let e=yd.distanceTo(t.center);return xi.radius=0.7071067811865476+e,xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(jr.x=i.normal.x>0?t.max.x:t.min.x,jr.y=i.normal.y>0?t.max.y:t.min.y,jr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(jr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class si extends Fe{constructor(t,e,n,i,s,r,a,o,c){super(t,e,n,i,s,r,a,o,c);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pa extends Fe{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,c,h=1026,l=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:l};super(u,i,s,r,a,o,h,n,c);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);if(this.compareFunction!==null)e.compareFunction=this.compareFunction;return e}}class La extends Fe{constructor(t=null){super();this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ri extends Ce{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],l=[],u=[],f=[],m=0,g=[],x=n/2,p=0;if(d(),r===!1){if(t>0)E(!0);if(e>0)E(!1)}this.setIndex(h),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2));function d(){let _=new C,M=new C,I=0,A=(e-t)/n;for(let R=0;R<=s;R++){let F=[],b=R/s,v=b*(e-t)+t;for(let P=0;P<=i;P++){let k=P/i,L=k*o+a,B=Math.sin(L),V=Math.cos(L);M.x=v*B,M.y=-b*n+x,M.z=v*V,l.push(M.x,M.y,M.z),_.set(B,A,V).normalize(),u.push(_.x,_.y,_.z),f.push(k,1-b),F.push(m++)}g.push(F)}for(let R=0;R<i;R++)for(let F=0;F<s;F++){let b=g[F][R],v=g[F+1][R],P=g[F+1][R+1],k=g[F][R+1];if(t>0||F!==0)h.push(b,v,k),I+=3;if(e>0||F!==s-1)h.push(v,P,k),I+=3}c.addGroup(p,I,0),p+=I}function E(_){let M=m,I=new lt,A=new C,R=0,F=_===!0?t:e,b=_===!0?1:-1;for(let P=1;P<=i;P++)l.push(0,x*b,0),u.push(0,b,0),f.push(0.5,0.5),m++;let v=m;for(let P=0;P<=i;P++){let L=P/i*o+a,B=Math.cos(L),V=Math.sin(L);A.x=F*V,A.y=x*b,A.z=F*B,l.push(A.x,A.y,A.z),u.push(0,b,0),I.x=B*0.5+0.5,I.y=V*0.5*b+0.5,f.push(I.x,I.y),m++}for(let P=0;P<i;P++){let k=M+P,L=v+P;if(_===!0)h.push(L,L+1,k);else h.push(L+1,L,k);R+=3}c.addGroup(p,R,_===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let a=0,o=s-1,c;while(a<=o)if(i=Math.floor(a+(o-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let h=n[i],u=n[i+1]-h,f=(r-h)/u;return(i+f)/(s-1)}getTangent(t,e){let i=t-0.0001,s=t+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=e||(r.isVector2?new lt:new C);return o.copy(a).sub(r).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,i=[],s=[],r=[],a=new C,o=new re;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new C)}s[0]=new C,r[0]=new C;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),l=Math.abs(i[0].y),u=Math.abs(i[0].z);if(h<=c)c=h,n.set(1,0,0);if(l<=c)c=l,n.set(0,1,0);if(u<=c)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Jt(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(o.makeRotationAxis(a,m))}r[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(Jt(s[0].dot(s[t]),-1,1));if(f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0)f=-f;for(let m=1;m<=t;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],f*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class or extends sn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new lt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+t*s,o=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),l=Math.sin(this.aRotation),u=o-this.aX,f=c-this.aY;o=u*h-f*l+this.aX,c=u*l+f*h+this.aY}return n.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Dl extends or{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Nl(){let t=0,e=0,n=0,i=0;function s(r,a,o,c){t=r,e=o,n=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,l,u){let f=(a-r)/h-(o-r)/(h+l)+(o-a)/l,m=(o-a)/l-(c-a)/(l+u)+(c-o)/u;f*=l,m*=l,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var ta=new C,Ao=new Nl,Ro=new Nl,Co=new Nl;class Ei extends sn{constructor(t=[],e=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new C){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let c,h;if(this.closed||a>0)c=i[(a-1)%s];else ta.subVectors(i[0],i[1]).add(i[0]),c=ta;let l=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)h=i[(a+2)%s];else ta.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ta;if(this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?0.5:0.25,m=Math.pow(c.distanceToSquared(l),f),g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(h),f);if(g<0.0001)g=1;if(m<0.0001)m=g;if(x<0.0001)x=g;Ao.initNonuniformCatmullRom(c.x,l.x,u.x,h.x,m,g,x),Ro.initNonuniformCatmullRom(c.y,l.y,u.y,h.y,m,g,x),Co.initNonuniformCatmullRom(c.z,l.z,u.z,h.z,m,g,x)}else if(this.curveType==="catmullrom")Ao.initCatmullRom(c.x,l.x,u.x,h.x,this.tension),Ro.initCatmullRom(c.y,l.y,u.y,h.y,this.tension),Co.initCatmullRom(c.z,l.z,u.z,h.z,this.tension);return n.set(Ao.calc(o),Ro.calc(o),Co.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new C().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function th(t,e,n,i,s){let r=(i-e)*0.5,a=(s-n)*0.5,o=t*t,c=t*o;return(2*n-2*i+r+a)*c+(-3*n+3*i-2*r-a)*o+r*t+n}function vd(t,e){let n=1-t;return n*n*e}function Sd(t,e){return 2*(1-t)*t*e}function Md(t,e){return t*t*e}function Gs(t,e,n,i){return vd(t,e)+Sd(t,n)+Md(t,i)}function bd(t,e){let n=1-t;return n*n*n*e}function Ed(t,e){let n=1-t;return 3*n*n*t*e}function Td(t,e){return 3*(1-t)*t*t*e}function wd(t,e){return t*t*t*e}function Ws(t,e,n,i,s){return bd(t,e)+Ed(t,n)+Td(t,i)+wd(t,s)}class Ua extends sn{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ws(t,i.x,s.x,r.x,a.x),Ws(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class gs extends sn{constructor(t=new C,e=new C,n=new C,i=new C){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new C){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Ws(t,i.x,s.x,r.x,a.x),Ws(t,i.y,s.y,r.y,a.y),Ws(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Da extends sn{constructor(t=new lt,e=new lt){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fl extends sn{constructor(t=new C,e=new C){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Na extends sn{constructor(t=new lt,e=new lt,n=new lt){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Gs(t,i.x,s.x,r.x),Gs(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fa extends sn{constructor(t=new C,e=new C,n=new C){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Gs(t,i.x,s.x,r.x),Gs(t,i.y,s.y,r.y),Gs(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oa extends sn{constructor(t=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],l=i[r>i.length-3?i.length-1:r+2];return n.set(th(a,o.x,c.x,h.x,l.x),th(a,o.y,c.y,h.y,l.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new lt().fromArray(i))}return this}}var ra=Object.freeze({__proto__:null,ArcCurve:Dl,CatmullRomCurve3:Ei,CubicBezierCurve:Ua,CubicBezierCurve3:gs,EllipseCurve:or,LineCurve:Da,LineCurve3:Fl,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Fa,SplineCurve:Oa});class Ol extends sn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ra[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),c=o===0?0:1-r/o;return a.getPointAt(c,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,o=r.getPoints(a);for(let c=0;c<o.length;c++){let h=o[c];if(n&&n.equals(h))continue;e.push(h),n=h}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new ra[i.type]().fromJSON(i))}return this}}class Qn extends Ol{constructor(t){super();if(this.type="Path",this.currentPoint=new lt,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Da(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Na(this.currentPoint.clone(),new lt(t,e),new lt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new Ua(this.currentPoint.clone(),new lt(t,e),new lt(n,i),new lt(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,s,r,a,o),this}absellipse(t,e,n,i,s,r,a,o){let c=new or(t,e,n,i,s,r,a,o);if(this.curves.length>0){let l=c.getPoint(0);if(!l.equals(this.currentPoint))this.lineTo(l.x,l.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class _s extends Qn{constructor(t){super(t);this.uuid=vn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Qn().fromJSON(i))}return this}}function Ad(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=fu(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(i)r=Ld(t,e,r,n);if(t.length>80*n){o=1/0,c=1/0;let l=-1/0,u=-1/0;for(let f=n;f<s;f+=n){let m=t[f],g=t[f+1];if(m<o)o=m;if(g<c)c=g;if(m>l)l=m;if(g>u)u=g}h=Math.max(l-o,u-c),h=h!==0?32767/h:0}return qs(r,a,n,o,c,h,0),a}function fu(t,e,n,i,s){let r;if(s===Wd(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=eh(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=eh(a/i|0,t[a],t[a+1],r);if(r&&ls(r,r.next))Zs(r),r=r.next;return r}function yi(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(ls(n,n.next)||xe(n.prev,n,n.next)===0)){if(Zs(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function qs(t,e,n,i,s,r,a){if(!t)return;if(!a&&r)Od(t,i,s,r);let o=t;while(t.prev!==t.next){let c=t.prev,h=t.next;if(r?Cd(t,i,s,r):Rd(t)){e.push(c.i,t.i,h.i),Zs(t),t=h.next,o=h.next;continue}if(t=h,t===o){if(!a)qs(yi(t),e,n,i,s,r,1);else if(a===1)t=Id(yi(t),e),qs(t,e,n,i,s,r,2);else if(a===2)Pd(t,e,n,i,s,r);break}}}function Rd(t){let e=t.prev,n=t,i=t.next;if(xe(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,c=n.y,h=i.y,l=Math.min(s,r,a),u=Math.min(o,c,h),f=Math.max(s,r,a),m=Math.max(o,c,h),g=i.next;while(g!==e){if(g.x>=l&&g.x<=f&&g.y>=u&&g.y<=m&&zs(s,o,r,c,a,h,g.x,g.y)&&xe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cd(t,e,n,i){let s=t.prev,r=t,a=t.next;if(xe(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,l=s.y,u=r.y,f=a.y,m=Math.min(o,c,h),g=Math.min(l,u,f),x=Math.max(o,c,h),p=Math.max(l,u,f),d=Lo(m,g,e,n,i),E=Lo(x,p,e,n,i),{prevZ:_,nextZ:M}=t;while(_&&_.z>=d&&M&&M.z<=E){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&zs(o,l,c,u,h,f,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;if(_=_.prevZ,M.x>=m&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&zs(o,l,c,u,h,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(_&&_.z>=d){if(_.x>=m&&_.x<=x&&_.y>=g&&_.y<=p&&_!==s&&_!==a&&zs(o,l,c,u,h,f,_.x,_.y)&&xe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}while(M&&M.z<=E){if(M.x>=m&&M.x<=x&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&zs(o,l,c,u,h,f,M.x,M.y)&&xe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Id(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!ls(i,s)&&pu(i,n,n.next,s)&&Ys(i,s)&&Ys(s,i))e.push(i.i,n.i,s.i),Zs(n),Zs(n.next),n=t=s;n=n.next}while(n!==t);return yi(n)}function Pd(t,e,n,i,s,r){let a=t;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&kd(a,o)){let c=mu(a,o);a=yi(a,a.next),c=yi(c,c.next),qs(a,e,n,i,s,r,0),qs(c,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function Ld(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:t.length,h=fu(t,o,c,i,!1);if(h===h.next)h.steiner=!0;s.push(zd(h))}s.sort(Ud);for(let r=0;r<s.length;r++)n=Dd(s[r],n);return n}function Ud(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function Dd(t,e){let n=Nd(t,e);if(!n)return e;let i=mu(n,t);return yi(i,i.next),yi(n,n.next)}function Nd(t,e){let n=e,{x:i,y:s}=t,r=-1/0,a;if(ls(t,n))return n;do{if(ls(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==e);if(!a)return null;let o=a,c=a.x,h=a.y,l=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&du(s<h?i:r,s,c,h,s<h?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(Ys(n,t)&&(u<l||u===l&&(n.x>a.x||n.x===a.x&&Fd(a,n))))a=n,l=u}n=n.next}while(n!==o);return a}function Fd(t,e){return xe(t.prev,t,e.prev)<0&&xe(e.next,t,t.next)<0}function Od(t,e,n,i){let s=t;do{if(s.z===0)s.z=Lo(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Bd(s)}function Bd(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let a=i,o=0;for(let h=0;h<n;h++)if(o++,a=a.nextZ,!a)break;let c=n;while(o>0||c>0&&a){if(o!==0&&(c===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,c--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(e>1);return t}function Lo(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function zd(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function du(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function zs(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&du(t,e,n,i,s,r,a,o)}function kd(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Hd(t,e)&&(Ys(t,e)&&Ys(e,t)&&Gd(t,e)&&(xe(t.prev,t,e.prev)||xe(t,e.prev,e))||ls(t,e)&&xe(t.prev,t,t.next)>0&&xe(e.prev,e,e.next)>0)}function xe(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function ls(t,e){return t.x===e.x&&t.y===e.y}function pu(t,e,n,i){let s=na(xe(t,e,n)),r=na(xe(t,e,i)),a=na(xe(n,i,t)),o=na(xe(n,i,e));if(s!==r&&a!==o)return!0;if(s===0&&ea(t,n,e))return!0;if(r===0&&ea(t,i,e))return!0;if(a===0&&ea(n,t,i))return!0;if(o===0&&ea(n,e,i))return!0;return!1}function ea(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function na(t){return t>0?1:t<0?-1:0}function Hd(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&pu(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Ys(t,e){return xe(t.prev,t,t.next)<0?xe(t,e,t.next)>=0&&xe(t,t.prev,e)>=0:xe(t,e,t.prev)<0||xe(t,t.next,e)<0}function Gd(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function mu(t,e){let n=Uo(t.i,t.x,t.y),i=Uo(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function eh(t,e,n,i){let s=Uo(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Zs(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Uo(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wd(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}class gu{static triangulate(t,e,n=2){return Ad(t,e,n)}}class yn{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*0.5}static isClockWise(t){return yn.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];nh(t),ih(n,t);let r=t.length;e.forEach(nh);for(let o=0;o<e.length;o++)i.push(r),r+=e[o].length,ih(n,e[o]);let a=gu.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function nh(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function ih(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class ai extends Ce{constructor(t=new _s([new lt(0.5,0.5),new lt(-0.5,0.5),new lt(-0.5,-0.5),new lt(0.5,-0.5)]),e={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,o=t.length;a<o;a++){let c=t[a];r(c)}this.setAttribute("position",new ye(i,3)),this.setAttribute("uv",new ye(s,2)),this.computeVertexNormals();function r(a){let o=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,l=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:0.2,m=e.bevelSize!==void 0?e.bevelSize:f-0.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,d=e.UVGenerator!==void 0?e.UVGenerator:Vd,E,_=!1,M,I,A,R;if(p)E=p.getSpacedPoints(h),_=!0,u=!1,M=p.computeFrenetFrames(h,!1),I=new C,A=new C,R=new C;if(!u)x=0,f=0,m=0,g=0;let F=a.extractPoints(c),{shape:b,holes:v}=F;if(!yn.isClockWise(b)){b=b.reverse();for(let X=0,Z=v.length;X<Z;X++){let K=v[X];if(yn.isClockWise(K))v[X]=K.reverse()}}function k(X){let Q=X[0];for(let ft=1;ft<=X.length;ft++){let at=ft%X.length,it=X[at],Wt=it.x-Q.x,Vt=it.y-Q.y,qt=Wt*Wt+Vt*Vt,T=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(Q.x),Math.abs(Q.y)),y=0.000000000000000000010000000000000001*T*T;if(qt<=y){X.splice(at,1),ft--;continue}Q=it}}k(b),v.forEach(k);let L=v.length,B=b;for(let X=0;X<L;X++){let Z=v[X];b=b.concat(Z)}function V(X,Z,K){if(!Z)console.error("THREE.ExtrudeGeometry: vec does not exist");return X.clone().addScaledVector(Z,K)}let z=b.length;function q(X,Z,K){let Q,ft,at,it=X.x-Z.x,Wt=X.y-Z.y,Vt=K.x-X.x,qt=K.y-X.y,T=it*it+Wt*Wt,y=it*qt-Wt*Vt;if(Math.abs(y)>Number.EPSILON){let D=Math.sqrt(T),j=Math.sqrt(Vt*Vt+qt*qt),nt=Z.x-Wt/D,Y=Z.y+it/D,Mt=K.x-qt/j,ut=K.y+Vt/j,Tt=((Mt-nt)*qt-(ut-Y)*Vt)/(it*qt-Wt*Vt);Q=nt+it*Tt-X.x,ft=Y+Wt*Tt-X.y;let Ot=Q*Q+ft*ft;if(Ot<=2)return new lt(Q,ft);else at=Math.sqrt(Ot/2)}else{let D=!1;if(it>Number.EPSILON){if(Vt>Number.EPSILON)D=!0}else if(it<-Number.EPSILON){if(Vt<-Number.EPSILON)D=!0}else if(Math.sign(Wt)===Math.sign(qt))D=!0;if(D)Q=-Wt,ft=it,at=Math.sqrt(T);else Q=it,ft=Wt,at=Math.sqrt(T/2)}return new lt(Q/at,ft/at)}let H=[];for(let X=0,Z=B.length,K=Z-1,Q=X+1;X<Z;X++,K++,Q++){if(K===Z)K=0;if(Q===Z)Q=0;H[X]=q(B[X],B[K],B[Q])}let dt=[],ht,It=H.concat();for(let X=0,Z=L;X<Z;X++){let K=v[X];ht=[];for(let Q=0,ft=K.length,at=ft-1,it=Q+1;Q<ft;Q++,at++,it++){if(at===ft)at=0;if(it===ft)it=0;ht[Q]=q(K[Q],K[at],K[it])}dt.push(ht),It=It.concat(ht)}let Dt;if(x===0)Dt=yn.triangulateShape(B,v);else{let X=[],Z=[];for(let K=0;K<x;K++){let Q=K/x,ft=f*Math.cos(Q*Math.PI/2),at=m*Math.sin(Q*Math.PI/2)+g;for(let it=0,Wt=B.length;it<Wt;it++){let Vt=V(B[it],H[it],at);if(vt(Vt.x,Vt.y,-ft),Q===0)X.push(Vt)}for(let it=0,Wt=L;it<Wt;it++){let Vt=v[it];ht=dt[it];let qt=[];for(let T=0,y=Vt.length;T<y;T++){let D=V(Vt[T],ht[T],at);if(vt(D.x,D.y,-ft),Q===0)qt.push(D)}if(Q===0)Z.push(qt)}}Dt=yn.triangulateShape(X,Z)}let te=Dt.length,Gt=m+g;for(let X=0;X<z;X++){let Z=u?V(b[X],It[X],Gt):b[X];if(!_)vt(Z.x,Z.y,0);else A.copy(M.normals[0]).multiplyScalar(Z.x),I.copy(M.binormals[0]).multiplyScalar(Z.y),R.copy(E[0]).add(A).add(I),vt(R.x,R.y,R.z)}for(let X=1;X<=h;X++)for(let Z=0;Z<z;Z++){let K=u?V(b[Z],It[Z],Gt):b[Z];if(!_)vt(K.x,K.y,l/h*X);else A.copy(M.normals[X]).multiplyScalar(K.x),I.copy(M.binormals[X]).multiplyScalar(K.y),R.copy(E[X]).add(A).add(I),vt(R.x,R.y,R.z)}for(let X=x-1;X>=0;X--){let Z=X/x,K=f*Math.cos(Z*Math.PI/2),Q=m*Math.sin(Z*Math.PI/2)+g;for(let ft=0,at=B.length;ft<at;ft++){let it=V(B[ft],H[ft],Q);vt(it.x,it.y,l+K)}for(let ft=0,at=v.length;ft<at;ft++){let it=v[ft];ht=dt[ft];for(let Wt=0,Vt=it.length;Wt<Vt;Wt++){let qt=V(it[Wt],ht[Wt],Q);if(!_)vt(qt.x,qt.y,l+K);else vt(qt.x,qt.y+E[h-1].y,E[h-1].x+K)}}}J(),pt();function J(){let X=i.length/3;if(u){let Z=0,K=z*Z;for(let Q=0;Q<te;Q++){let ft=Dt[Q];Ct(ft[2]+K,ft[1]+K,ft[0]+K)}Z=h+x*2,K=z*Z;for(let Q=0;Q<te;Q++){let ft=Dt[Q];Ct(ft[0]+K,ft[1]+K,ft[2]+K)}}else{for(let Z=0;Z<te;Z++){let K=Dt[Z];Ct(K[2],K[1],K[0])}for(let Z=0;Z<te;Z++){let K=Dt[Z];Ct(K[0]+z*h,K[1]+z*h,K[2]+z*h)}}n.addGroup(X,i.length/3-X,0)}function pt(){let X=i.length/3,Z=0;ct(B,Z),Z+=B.length;for(let K=0,Q=v.length;K<Q;K++){let ft=v[K];ct(ft,Z),Z+=ft.length}n.addGroup(X,i.length/3-X,1)}function ct(X,Z){let K=X.length;while(--K>=0){let Q=K,ft=K-1;if(ft<0)ft=X.length-1;for(let at=0,it=h+x*2;at<it;at++){let Wt=z*at,Vt=z*(at+1),qt=Z+Q+Wt,T=Z+ft+Wt,y=Z+ft+Vt,D=Z+Q+Vt;tt(qt,T,y,D)}}}function vt(X,Z,K){o.push(X),o.push(Z),o.push(K)}function Ct(X,Z,K){Pt(X),Pt(Z),Pt(K);let Q=i.length/3,ft=d.generateTopUV(n,i,Q-3,Q-2,Q-1);w(ft[0]),w(ft[1]),w(ft[2])}function tt(X,Z,K,Q){Pt(X),Pt(Z),Pt(Q),Pt(Z),Pt(K),Pt(Q);let ft=i.length/3,at=d.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);w(at[0]),w(at[1]),w(at[3]),w(at[1]),w(at[2]),w(at[3])}function Pt(X){i.push(o[X*3+0]),i.push(o[X*3+1]),i.push(o[X*3+2])}function w(X){s.push(X.x),s.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Xd(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new ra[i.type]().fromJSON(i);return new ai(n,t.options)}}var Vd={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],c=e[i*3+1],h=e[s*3],l=e[s*3+1];return[new lt(r,a),new lt(o,c),new lt(h,l)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],c=e[n*3+2],h=e[i*3],l=e[i*3+1],u=e[i*3+2],f=e[s*3],m=e[s*3+1],g=e[s*3+2],x=e[r*3],p=e[r*3+1],d=e[r*3+2];if(Math.abs(o-l)<Math.abs(a-h))return[new lt(a,1-c),new lt(h,1-u),new lt(f,1-g),new lt(x,1-d)];else return[new lt(o,1-c),new lt(l,1-u),new lt(m,1-g),new lt(p,1-d)]}};function Xd(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class un extends Ce{constructor(t=1,e=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),c=a+1,h=o+1,l=t/a,u=e/o,f=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let d=p*u-r;for(let E=0;E<c;E++){let _=E*l-s;m.push(_,-d,0),g.push(0,0,1),x.push(E/a),x.push(1-p/o)}}for(let p=0;p<o;p++)for(let d=0;d<a;d++){let E=d+c*p,_=d+c*(p+1),M=d+1+c*(p+1),I=d+1+c*p;f.push(E,_,I),f.push(_,M,I)}this.setIndex(f),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}class lr extends Ce{constructor(t=new _s([new lt(0,0.5),new lt(-0.5,-0.5),new lt(0.5,-0.5)]),e=12){super();this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],s=[],r=[],a=0,o=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,o,h),a+=o,o=0;this.setIndex(n),this.setAttribute("position",new ye(i,3)),this.setAttribute("normal",new ye(s,3)),this.setAttribute("uv",new ye(r,2));function c(h){let l=i.length/3,u=h.extractPoints(e),{shape:f,holes:m}=u;if(yn.isClockWise(f)===!1)f=f.reverse();for(let x=0,p=m.length;x<p;x++){let d=m[x];if(yn.isClockWise(d)===!0)m[x]=d.reverse()}let g=yn.triangulateShape(f,m);for(let x=0,p=m.length;x<p;x++){let d=m[x];f=f.concat(d)}for(let x=0,p=f.length;x<p;x++){let d=f[x];i.push(d.x,d.y,0),s.push(0,0,1),r.push(d.x,d.y)}for(let x=0,p=g.length;x<p;x++){let d=g[x],E=d[0]+l,_=d[1]+l,M=d[2]+l;n.push(E,_,M),o+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return qd(e,t)}static fromJSON(t,e){let n=[];for(let i=0,s=t.shapes.length;i<s;i++){let r=e[t.shapes[i]];n.push(r)}return new lr(n,t.curveSegments)}}function qd(t,e){if(e.shapes=[],Array.isArray(t))for(let n=0,i=t.length;n<i;n++){let s=t[n];e.shapes.push(s.uuid)}else e.shapes.push(t.uuid);return e}class cr extends Ce{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),c=0,h=[],l=new C,u=new C,f=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let d=[],E=p/n,_=0;if(p===0&&r===0)_=0.5/e;else if(p===n&&o===Math.PI)_=-0.5/e;for(let M=0;M<=e;M++){let I=M/e;l.x=-t*Math.cos(i+I*s)*Math.sin(r+E*a),l.y=t*Math.cos(r+E*a),l.z=t*Math.sin(i+I*s)*Math.sin(r+E*a),m.push(l.x,l.y,l.z),u.copy(l).normalize(),g.push(u.x,u.y,u.z),x.push(I+_,1-E),d.push(c++)}h.push(d)}for(let p=0;p<n;p++)for(let d=0;d<e;d++){let E=h[p][d+1],_=h[p][d],M=h[p+1][d],I=h[p+1][d+1];if(p!==0||r>0)f.push(E,_,I);if(p!==n-1||o<Math.PI)f.push(_,M,I)}this.setIndex(f),this.setAttribute("position",new ye(m,3)),this.setAttribute("normal",new ye(g,3)),this.setAttribute("uv",new ye(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wn extends Ce{constructor(t=new Fa(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:s};let r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new C,o=new C,c=new lt,h=new C,l=[],u=[],f=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new ye(l,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2));function g(){for(let E=0;E<e;E++)x(E);x(s===!1?e:0),d(),p()}function x(E){h=t.getPointAt(E/e,h);let _=r.normals[E],M=r.binormals[E];for(let I=0;I<=i;I++){let A=I/i*Math.PI*2,R=Math.sin(A),F=-Math.cos(A);o.x=F*_.x+R*M.x,o.y=F*_.y+R*M.y,o.z=F*_.z+R*M.z,o.normalize(),u.push(o.x,o.y,o.z),a.x=h.x+n*o.x,a.y=h.y+n*o.y,a.z=h.z+n*o.z,l.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=e;E++)for(let _=1;_<=i;_++){let M=(i+1)*(E-1)+(_-1),I=(i+1)*E+(_-1),A=(i+1)*E+_,R=(i+1)*(E-1)+_;m.push(M,I,R),m.push(I,A,R)}}function d(){for(let E=0;E<=e;E++)for(let _=0;_<=i;_++)c.x=E/e,c.y=_/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Wn(new ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class oi extends Gn{constructor(t){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ba extends oi{constructor(t){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Jt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+0.4*e)/(1-0.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){if(this._anisotropy>0!==t>0)this.version++;this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){if(this._clearcoat>0!==t>0)this.version++;this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){if(this._iridescence>0!==t>0)this.version++;this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){if(this._dispersion>0!==t>0)this.version++;this._dispersion=t}get sheen(){return this._sheen}set sheen(t){if(this._sheen>0!==t>0)this.version++;this._sheen=t}get transmission(){return this._transmission}set transmission(t){if(this._transmission>0!==t>0)this.version++;this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class za extends Gn{constructor(t){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bl extends Gn{constructor(t){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zl extends Gn{constructor(t){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ia(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Yd(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}class xs{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class kl extends xs{constructor(t,e,n,i){super(t,e,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let c=(n-e)*0.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,c=o-a,h=this._offsetPrev,l=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),g=m*m,x=g*m,p=-u*x+2*u*g-u*m,d=(1+u)*x+(-1.5-2*u)*g+(-0.5+u)*m+1,E=(-1-f)*x+(1.5+f)*g+0.5*m,_=f*x-f*g;for(let M=0;M!==a;++M)s[M]=p*r[h+M]+d*r[c+M]+E*r[o+M]+_*r[l+M];return s}}class Hl extends xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,c=o-a,h=(n-e)/(i-e),l=1-h;for(let u=0;u!==a;++u)s[u]=r[c+u]*l+r[o+u]*h;return s}}class Gl extends xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class rn{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ia(e,this.TimeBufferType),this.values=ia(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ia(t.times,Array),values:ia(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new kl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(Yd(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(!i){let l=a*n,u=l-n,f=l+n;for(let m=0;m!==n;++m){let g=e[l+m];if(g!==e[u+m]||g!==e[f+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let l=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[l+f]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)e[o+c]=e[a+c];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=2301;class Ti extends rn{constructor(t,e,n){super(t,e,n)}}Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=2300;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;class Wl extends rn{constructor(t,e,n,i){super(t,e,n,i)}}Wl.prototype.ValueTypeName="color";class Vl extends rn{constructor(t,e,n,i){super(t,e,n,i)}}Vl.prototype.ValueTypeName="number";class Xl extends xs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Tn.slerpFlat(s,0,r,c-a,r,c,o);return s}}class ka extends rn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Xl(this.times,this.values,this.getValueSize(),t)}}ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;class wi extends rn{constructor(t,e,n){super(t,e,n)}}wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=2300;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;class ql extends rn{constructor(t,e,n,i){super(t,e,n,i)}}ql.prototype.ValueTypeName="vector";class Yl{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,l){return c.push(h,l),this},this.removeHandler=function(h){let l=c.indexOf(h);if(l!==-1)c.splice(l,2);return this},this.getHandler=function(h){for(let l=0,u=c.length;l<u;l+=2){let f=c[l],m=c[l+1];if(f.global)f.lastIndex=0;if(f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var _u=new Yl;class Zl{constructor(t){this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Zl.DEFAULT_MATERIAL_NAME="__DEFAULT";class hr extends we{constructor(t,e=1){super();this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);if(e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0)e.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)e.object.distance=this.distance;if(this.angle!==void 0)e.object.angle=this.angle;if(this.decay!==void 0)e.object.decay=this.decay;if(this.penumbra!==void 0)e.object.penumbra=this.penumbra;if(this.shadow!==void 0)e.object.shadow=this.shadow.toJSON();if(this.target!==void 0)e.object.target=this.target.uuid;return e}}class Ha extends hr{constructor(t,e,n){super(t,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}var Io=new re,sh=new C,rh=new C;class $l{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ar,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;if(sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(sh),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),Io.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Io,e.coordinateSystem,e.reversedDepth),e.reversedDepth)n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);n.multiply(Io)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};if(this.intensity!==1)t.intensity=this.intensity;if(this.bias!==0)t.bias=this.bias;if(this.normalBias!==0)t.normalBias=this.normalBias;if(this.radius!==1)t.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)t.mapSize=this.mapSize.toArray();return t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var ah=new re,Bs=new C,Po=new C;class xu extends $l{constructor(){super(new ze(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new lt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;if(s!==n.far)n.far=s,n.updateProjectionMatrix();Bs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Bs),Po.copy(n.position),Po.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Po),n.updateMatrixWorld(),i.makeTranslation(-Bs.x,-Bs.y,-Bs.z),ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah,n.coordinateSystem,n.reversedDepth)}}class Ga extends hr{constructor(t,e,n=0,i=2){super(t,e);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wa extends Aa{constructor(t=-1,e=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class yu extends $l{constructor(){super(new Wa(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ys extends hr{constructor(t,e){super(t,e);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new yu}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jl extends ze{constructor(t=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}var Kl="\\[\\]\\.:\\/",Zd=new RegExp("["+Kl+"]","g"),Ql="[^"+Kl+"]",$d="[^"+Kl.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",Ql),Kd=/(WCOD+)?/.source.replace("WCOD",$d),Qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),t0=new RegExp("^"+Jd+Kd+Qd+jd+"$"),e0=["material","materials","bones","map"];class vu{constructor(t,e,n){let i=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class le{constructor(t,e,n){this.path=e,this.parsedPath=n||le.parseTrackName(e),this.node=le.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new le(t,e,n);else return new le.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zd,"")}static parseTrackName(t){let e=t0.exec(t);if(e===null)throw Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(e0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=le.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}le.Composite=vu;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ax=new Float32Array(1);function jl(t,e,n,i){let s=n0(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function n0(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Vu(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){if(e===!0)return;if(n===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function i0(t){let e=new WeakMap;function n(o,c){let{array:h,usage:l}=o,u=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,l),o.onUploadCallback();let m;if(h instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=t.HALF_FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=t.HALF_FLOAT;else m=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=t.SHORT;else if(h instanceof Uint32Array)m=t.UNSIGNED_INT;else if(h instanceof Int32Array)m=t.INT;else if(h instanceof Int8Array)m=t.BYTE;else if(h instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){let{array:l,updateRanges:u}=c;if(t.bindBuffer(h,o),u.length===0)t.bufferSubData(h,0,l);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],x=u[m];if(x.start<=g.start+g.count+1)g.count=Math.max(g.count,x.start+x.count-g.start);else++f,u[f]=x}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let x=u[m];t.bufferSubData(h,x.start*l.BYTES_PER_ELEMENT,l,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return e.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let c=e.get(o);if(c)t.deleteBuffer(c.buffer),e.delete(o)}function a(o,c){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let l=e.get(o);if(!l||l.version<o.version)e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,n(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var s0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,l0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h0=`#ifdef USE_AOMAP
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
#endif`,u0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,T0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,A0=`#define PI 3.141592653589793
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
} // validated`,R0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",N0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Y0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#endif`,J0=`#ifdef USE_ENVMAP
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ep=`PhysicalMaterial material;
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
#endif`,np=`struct PhysicalMaterial {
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
}`,ip=`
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,up=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dp=`#if defined( USE_POINTS_UV )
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
#endif`,pp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yp=`#ifdef USE_MORPHTARGETS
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
#endif`,vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wp=`#ifdef USE_NORMALMAP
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
#endif`,Ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gp=`float getShadowMask() {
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
}`,Wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vp=`#ifdef USE_SKINNING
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
#endif`,Xp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sm=`uniform sampler2D t2D;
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,um=`#define DISTANCE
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
}`,fm=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`uniform float scale;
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
}`,gm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,xm=`uniform vec3 diffuse;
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
}`,ym=`#define LAMBERT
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
}`;var vm=`#define LAMBERT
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
}`,Sm=`#define MATCAP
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
}`,Mm=`#define MATCAP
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
}`,bm=`#define NORMAL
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
}`,Em=`#define NORMAL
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
}`,Tm=`#define PHONG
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
}`,wm=`#define PHONG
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
}`,Am=`#define STANDARD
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
}`,Rm=`#define STANDARD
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
}`,Cm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Pm=`uniform float size;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Nm=`uniform float rotation;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:s0,alphahash_pars_fragment:r0,alphamap_fragment:a0,alphamap_pars_fragment:o0,alphatest_fragment:l0,alphatest_pars_fragment:c0,aomap_fragment:h0,aomap_pars_fragment:u0,batching_pars_vertex:f0,batching_vertex:d0,begin_vertex:p0,beginnormal_vertex:m0,bsdfs:g0,iridescence_fragment:_0,bumpmap_pars_fragment:x0,clipping_planes_fragment:y0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:S0,clipping_planes_vertex:M0,color_fragment:b0,color_pars_fragment:E0,color_pars_vertex:T0,color_vertex:w0,common:A0,cube_uv_reflection_fragment:R0,defaultnormal_vertex:C0,displacementmap_pars_vertex:I0,displacementmap_vertex:P0,emissivemap_fragment:L0,emissivemap_pars_fragment:U0,colorspace_fragment:D0,colorspace_pars_fragment:N0,envmap_fragment:F0,envmap_common_pars_fragment:O0,envmap_pars_fragment:B0,envmap_pars_vertex:z0,envmap_physical_pars_fragment:J0,envmap_vertex:k0,fog_vertex:H0,fog_pars_vertex:G0,fog_fragment:W0,fog_pars_fragment:V0,gradientmap_pars_fragment:X0,lightmap_pars_fragment:q0,lights_lambert_fragment:Y0,lights_lambert_pars_fragment:Z0,lights_pars_begin:$0,lights_toon_fragment:K0,lights_toon_pars_fragment:Q0,lights_phong_fragment:j0,lights_phong_pars_fragment:tp,lights_physical_fragment:ep,lights_physical_pars_fragment:np,lights_fragment_begin:ip,lights_fragment_maps:sp,lights_fragment_end:rp,logdepthbuf_fragment:ap,logdepthbuf_pars_fragment:op,logdepthbuf_pars_vertex:lp,logdepthbuf_vertex:cp,map_fragment:hp,map_pars_fragment:up,map_particle_fragment:fp,map_particle_pars_fragment:dp,metalnessmap_fragment:pp,metalnessmap_pars_fragment:mp,morphinstance_vertex:gp,morphcolor_vertex:_p,morphnormal_vertex:xp,morphtarget_pars_vertex:yp,morphtarget_vertex:vp,normal_fragment_begin:Sp,normal_fragment_maps:Mp,normal_pars_fragment:bp,normal_pars_vertex:Ep,normal_vertex:Tp,normalmap_pars_fragment:wp,clearcoat_normal_fragment_begin:Ap,clearcoat_normal_fragment_maps:Rp,clearcoat_pars_fragment:Cp,iridescence_pars_fragment:Ip,opaque_fragment:Pp,packing:Lp,premultiplied_alpha_fragment:Up,project_vertex:Dp,dithering_fragment:Np,dithering_pars_fragment:Fp,roughnessmap_fragment:Op,roughnessmap_pars_fragment:Bp,shadowmap_pars_fragment:zp,shadowmap_pars_vertex:kp,shadowmap_vertex:Hp,shadowmask_pars_fragment:Gp,skinbase_vertex:Wp,skinning_pars_vertex:Vp,skinning_vertex:Xp,skinnormal_vertex:qp,specularmap_fragment:Yp,specularmap_pars_fragment:Zp,tonemapping_fragment:$p,tonemapping_pars_fragment:Jp,transmission_fragment:Kp,transmission_pars_fragment:Qp,uv_pars_fragment:jp,uv_pars_vertex:tm,uv_vertex:em,worldpos_vertex:nm,background_vert:im,background_frag:sm,backgroundCube_vert:rm,backgroundCube_frag:am,cube_vert:om,cube_frag:lm,depth_vert:cm,depth_frag:hm,distanceRGBA_vert:um,distanceRGBA_frag:fm,equirect_vert:dm,equirect_frag:pm,linedashed_vert:mm,linedashed_frag:gm,meshbasic_vert:_m,meshbasic_frag:xm,meshlambert_vert:ym,meshlambert_frag:vm,meshmatcap_vert:Sm,meshmatcap_frag:Mm,meshnormal_vert:bm,meshnormal_frag:Em,meshphong_vert:Tm,meshphong_frag:wm,meshphysical_vert:Am,meshphysical_frag:Rm,meshtoon_vert:Cm,meshtoon_frag:Im,points_vert:Pm,points_frag:Lm,shadow_vert:Um,shadow_frag:Dm,sprite_vert:Nm,sprite_frag:Fm},gt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new lt(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Rn={basic:{uniforms:ke([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ke([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ke([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ke([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ke([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ke([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ke([gt.points,gt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ke([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ke([gt.common,gt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ke([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ke([gt.sprite,gt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:ke([gt.common,gt.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:ke([gt.lights,gt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Rn.physical={uniforms:ke([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Va={r:0,b:0,g:0},Ai=new qe,Om=new re;function Bm(t,e,n,i,s,r,a){let o=new Yt(0),c=r===!0?0:1,h,l,u=null,f=0,m=null;function g(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture)M=(_.backgroundBlurriness>0?n:e).get(M);return M}function x(_){let M=!1,I=g(_);if(I===null)d(o,c);else if(I&&I.isColor)d(I,1),M=!0;let A=t.xr.getEnvironmentBlendMode();if(A==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(A==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(t.autoClear||M)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function p(_,M){let I=g(M);if(I&&(I.isCubeTexture||I.mapping===Ks)){if(l===void 0)l=new Xt(new wn(1,1,1),new An({name:"BackgroundCubeMaterial",uniforms:bi(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,R,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l);if(Ai.copy(M.backgroundRotation),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1)Ai.y*=-1,Ai.z*=-1;if(l.material.uniforms.envMap.value=I,l.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Om.makeRotationFromEuler(Ai)),l.material.toneMapped=ee.getTransfer(I.colorSpace)!==pe,u!==I||f!==I.version||m!==t.toneMapping)l.material.needsUpdate=!0,u=I,f=I.version,m=t.toneMapping;l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)}else if(I&&I.isTexture){if(h===void 0)h=new Xt(new un(2,2),new An({name:"BackgroundMaterial",uniforms:bi(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=I,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=ee.getTransfer(I.colorSpace)!==pe,I.matrixAutoUpdate===!0)I.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(I.matrix),u!==I||f!==I.version||m!==t.toneMapping)h.material.needsUpdate=!0,u=I,f=I.version,m=t.toneMapping;h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)}}function d(_,M){_.getRGB(Va,Cl(t)),i.buffers.color.setClear(Va.r,Va.g,Va.b,M,a)}function E(){if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),c=M,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(o,c)},render:x,addToRenderList:p,dispose:E}}function zm(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(v,P,k,L,B){let V=!1,z=u(L,k,P);if(r!==z)r=z,h(r.object);if(V=m(v,L,k,B),V)g(v,L,k,B);if(B!==null)e.update(B,t.ELEMENT_ARRAY_BUFFER);if(V||a){if(a=!1,M(v,P,k,L),B!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(B).buffer)}}function c(){return t.createVertexArray()}function h(v){return t.bindVertexArray(v)}function l(v){return t.deleteVertexArray(v)}function u(v,P,k){let L=k.wireframe===!0,B=i[v.id];if(B===void 0)B={},i[v.id]=B;let V=B[P.id];if(V===void 0)V={},B[P.id]=V;let z=V[L];if(z===void 0)z=f(c()),V[L]=z;return z}function f(v){let P=[],k=[],L=[];for(let B=0;B<n;B++)P[B]=0,k[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:k,attributeDivisors:L,object:v,attributes:{},index:null}}function m(v,P,k,L){let B=r.attributes,V=P.attributes,z=0,q=k.getAttributes();for(let H in q)if(q[H].location>=0){let ht=B[H],It=V[H];if(It===void 0){if(H==="instanceMatrix"&&v.instanceMatrix)It=v.instanceMatrix;if(H==="instanceColor"&&v.instanceColor)It=v.instanceColor}if(ht===void 0)return!0;if(ht.attribute!==It)return!0;if(It&&ht.data!==It.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==L)return!0;return!1}function g(v,P,k,L){let B={},V=P.attributes,z=0,q=k.getAttributes();for(let H in q)if(q[H].location>=0){let ht=V[H];if(ht===void 0){if(H==="instanceMatrix"&&v.instanceMatrix)ht=v.instanceMatrix;if(H==="instanceColor"&&v.instanceColor)ht=v.instanceColor}let It={};if(It.attribute=ht,ht&&ht.data)It.data=ht.data;B[H]=It,z++}r.attributes=B,r.attributesNum=z,r.index=L}function x(){let v=r.newAttributes;for(let P=0,k=v.length;P<k;P++)v[P]=0}function p(v){d(v,0)}function d(v,P){let k=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;if(k[v]=1,L[v]===0)t.enableVertexAttribArray(v),L[v]=1;if(B[v]!==P)t.vertexAttribDivisor(v,P),B[v]=P}function E(){let v=r.newAttributes,P=r.enabledAttributes;for(let k=0,L=P.length;k<L;k++)if(P[k]!==v[k])t.disableVertexAttribArray(k),P[k]=0}function _(v,P,k,L,B,V,z){if(z===!0)t.vertexAttribIPointer(v,P,k,B,V);else t.vertexAttribPointer(v,P,k,L,B,V)}function M(v,P,k,L){x();let B=L.attributes,V=k.getAttributes(),z=P.defaultAttributeValues;for(let q in V){let H=V[q];if(H.location>=0){let dt=B[q];if(dt===void 0){if(q==="instanceMatrix"&&v.instanceMatrix)dt=v.instanceMatrix;if(q==="instanceColor"&&v.instanceColor)dt=v.instanceColor}if(dt!==void 0){let ht=dt.normalized,It=dt.itemSize,Dt=e.get(dt);if(Dt===void 0)continue;let{buffer:te,type:Gt,bytesPerElement:J}=Dt,pt=Gt===t.INT||Gt===t.UNSIGNED_INT||dt.gpuType===zo;if(dt.isInterleavedBufferAttribute){let ct=dt.data,vt=ct.stride,Ct=dt.offset;if(ct.isInstancedInterleavedBuffer){for(let tt=0;tt<H.locationSize;tt++)d(H.location+tt,ct.meshPerAttribute);if(v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=ct.meshPerAttribute*ct.count}else for(let tt=0;tt<H.locationSize;tt++)p(H.location+tt);t.bindBuffer(t.ARRAY_BUFFER,te);for(let tt=0;tt<H.locationSize;tt++)_(H.location+tt,It/H.locationSize,Gt,ht,vt*J,(Ct+It/H.locationSize*tt)*J,pt)}else{if(dt.isInstancedBufferAttribute){for(let ct=0;ct<H.locationSize;ct++)d(H.location+ct,dt.meshPerAttribute);if(v.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=dt.meshPerAttribute*dt.count}else for(let ct=0;ct<H.locationSize;ct++)p(H.location+ct);t.bindBuffer(t.ARRAY_BUFFER,te);for(let ct=0;ct<H.locationSize;ct++)_(H.location+ct,It/H.locationSize,Gt,ht,It*J,It/H.locationSize*ct*J,pt)}}else if(z!==void 0){let ht=z[q];if(ht!==void 0)switch(ht.length){case 2:t.vertexAttrib2fv(H.location,ht);break;case 3:t.vertexAttrib3fv(H.location,ht);break;case 4:t.vertexAttrib4fv(H.location,ht);break;default:t.vertexAttrib1fv(H.location,ht)}}}}E()}function I(){F();for(let v in i){let P=i[v];for(let k in P){let L=P[k];for(let B in L)l(L[B].object),delete L[B];delete P[k]}delete i[v]}}function A(v){if(i[v.id]===void 0)return;let P=i[v.id];for(let k in P){let L=P[k];for(let B in L)l(L[B].object),delete L[B];delete P[k]}delete i[v.id]}function R(v){for(let P in i){let k=i[P];if(k[v.id]===void 0)continue;let L=k[v.id];for(let B in L)l(L[B].object),delete L[B];delete k[v.id]}}function F(){if(b(),a=!0,r===s)return;r=s,h(r.object)}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:E}}function km(t,e,n){let i;function s(h){i=h}function r(h,l){t.drawArrays(i,h,l),n.update(l,i,1)}function a(h,l,u){if(u===0)return;t.drawArraysInstanced(i,h,l,u),n.update(l,i,u)}function o(h,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,l,0,u);let m=0;for(let g=0;g<u;g++)m+=l[g];n.update(m,i,1)}function c(h,l,u,f){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)a(h[g],l[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,l,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=l[x]*f[x];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Hm(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){if(R!==bn&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(R){let F=R===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(R!==ei&&i.convert(R)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ni&&!F)return!1;return!0}function c(R){if(R==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";R="mediump"}if(R==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",l=c(h);if(l!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l;let u=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),d=t.getParameter(t.MAX_VERTEX_ATTRIBS),E=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:M,vertexTextures:I,maxSamples:A}}function Gm(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Fn,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){n=l(u,f,0)},this.setState=function(u,f,m){let{clippingPlanes:g,clipIntersection:x,clipShadows:p}=u,d=t.get(u);if(!s||g===null||g.length===0||r&&!p)if(r)l(null);else h();else{let E=r?0:i,_=E*4,M=d.clippingState||null;c.value=M,M=l(g,f,_,m);for(let I=0;I!==_;++I)M[I]=n[I];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function h(){if(c.value!==n)c.value=n,c.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function l(u,f,m,g){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let d=m+x*4,E=f.matrixWorldInverse;if(o.getNormalMatrix(E),p===null||p.length<d)p=new Float32Array(d);for(let _=0,M=m;_!==x;++_,M+=4)a.copy(u[_]).applyMatrix4(E,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function Wm(t){let e=new WeakMap;function n(a,o){if(o===pa)a.mapping=us;else if(o===ma)a.mapping=vi;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===pa||o===ma)if(e.has(a)){let c=e.get(a).texture;return n(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Pl(c.height);return h.fromEquirectangularTexture(t,a),e.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);if(c!==void 0)e.delete(o),c.dispose()}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ss=4,Su=[0.125,0.215,0.35,0.446,0.526,0.582],Ii=20,tc=new Wa,Mu=new Yt,ec=null,nc=0,ic=0,sc=!1,Ci=(1+Math.sqrt(5))/2,vs=1/Ci,bu=[new C(-Ci,vs,0),new C(Ci,vs,0),new C(-vs,0,Ci),new C(vs,0,Ci),new C(0,Ci,-vs),new C(0,Ci,vs),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],Vm=new C;class dr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Vm}=s;ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o,a),e>0)this._blur(o,0,0,e);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=wu(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Tu(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ec,nc,ic),this._renderer.xr.enabled=sc,t.scissorTest=!1,Xa(t,0,0,t.width,t.height)}_fromTexture(t,e){if(t.mapping===us||t.mapping===vi)this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);ec=this._renderer.getRenderTarget(),nc=this._renderer.getActiveCubeFace(),ic=this._renderer.getActiveMipmapLevel(),sc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:tr,format:bn,colorSpace:nr,depthBuffer:!1},i=Eu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Eu(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xm(s)),this._blurMaterial=qm(s,t,e)}return i}_compileMaterial(t){let e=new Xt(this._lodPlanes[0],t);this._renderer.compile(e,tc)}_sceneToCubeUV(t,e,n,i,s){let o=new ze(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,{autoClear:u,toneMapping:f}=l;if(l.getClearColor(Mu),l.toneMapping=Bn,l.autoClear=!1,l.state.buffers.depth.getReversed())l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null);let g=new be({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),x=new Xt(new wn,g),p=!1,d=t.background;if(d){if(d.isColor)g.color.copy(d),t.background=null,p=!0}else g.color.copy(Mu),p=!0;for(let E=0;E<6;E++){let _=E%3;if(_===0)o.up.set(0,c[E],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+h[E],s.y,s.z);else if(_===1)o.up.set(0,0,c[E]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+h[E],s.z);else o.up.set(0,c[E],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+h[E]);let M=this._cubeSize;if(Xa(i,_*M,E>2?M:0,M,M),l.setRenderTarget(i),p)l.render(x,o);l.render(t,o)}x.geometry.dispose(),x.material.dispose(),l.toneMapping=f,l.autoClear=u,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===us||t.mapping===vi;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=wu();this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Tu();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Xt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let o=this._cubeSize;Xa(e,0,0,3*o,2*o),n.setRenderTarget(e),n.render(r,tc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=bu[(i-s-1)%bu.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",s),this._halfBlur(r,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,r,a){let o=this._renderer,c=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,l=new Xt(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ii-1),g=s/m,x=isFinite(s)?1+Math.floor(h*g):Ii;if(x>Ii)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ii}`);let p=[],d=0;for(let A=0;A<Ii;++A){let R=A/g,F=Math.exp(-R*R/2);if(p.push(F),A===0)d+=F;else if(A<x)d+=2*F}for(let A=0;A<p.length;A++)p[A]=p[A]/d;if(u.envMap.value=t.texture,u.samples.value=x,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a)u.poleAxis.value=a;let{_lodMax:E}=this;u.dTheta.value=m,u.mipInt.value=E-n;let _=this._sizeLods[i],M=3*_*(i>E-Ss?i-E+Ss:0),I=4*(this._cubeSize-_);Xa(e,M,I,3*_,2*_),o.setRenderTarget(e),o.render(l,tc)}}function Xm(t){let e=[],n=[],i=[],s=t,r=t-Ss+1+Su.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let c=1/o;if(a>t-Ss)c=Su[a-t+Ss-1];else if(a===0)c=0;i.push(c);let h=1/(o-2),l=-h,u=1+h,f=[l,l,u,l,u,u,l,l,u,u,l,u],m=6,g=6,x=3,p=2,d=1,E=new Float32Array(x*g*m),_=new Float32Array(p*g*m),M=new Float32Array(d*g*m);for(let A=0;A<m;A++){let R=A%3*2/3-1,F=A>2?0:-1,b=[R,F,0,R+0.6666666666666666,F,0,R+0.6666666666666666,F+1,0,R,F,0,R+0.6666666666666666,F+1,0,R,F+1,0];E.set(b,x*g*A),_.set(f,p*g*A);let v=[A,A,A,A,A,A];M.set(v,d*g*A)}let I=new Ce;if(I.setAttribute("position",new Xe(E,x)),I.setAttribute("uv",new Xe(_,p)),I.setAttribute("faceIndex",new Xe(M,d)),e.push(I),s>Ss)s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Eu(t,e,n){let i=new kn(t,e,n);return i.texture.mapping=Ks,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Xa(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function qm(t,e,n){let i=new Float32Array(Ii),s=new C(0,1,0);return new An({name:"SphericalGaussianBlur",defines:{n:Ii,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Tu(){return new An({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function wu(){return new An({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function oc(){return`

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
	`}function Ym(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let c=o.mapping,h=c===pa||c===ma,l=c===us||c===vi;if(h||l){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f){if(n===null)n=new dr(t);return u=h?n.fromEquirectangular(o,u):n.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture}else if(u!==void 0)return u.texture;else{let m=o.image;if(h&&m&&m.height>0||l&&m&&s(m)){if(n===null)n=new dr(t);return u=h?n.fromEquirectangular(o):n.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let c=0,h=6;for(let l=0;l<h;l++)if(o[l]!==void 0)c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=e.get(c);if(h!==void 0)e.delete(c),h.dispose()}function a(){if(e=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function Zm(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)os("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function $m(t,e,n,i){let s={},r=new WeakMap;function a(u){let f=u.target;if(f.index!==null)e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);if(m)e.remove(m),r.delete(f);if(i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;n.memory.geometries--}function o(u,f){if(s[f.id]===!0)return f;return f.addEventListener("dispose",a),s[f.id]=!0,n.memory.geometries++,f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],t.ARRAY_BUFFER)}function h(u){let f=[],m=u.index,g=u.attributes.position,x=0;if(m!==null){let E=m.array;x=m.version;for(let _=0,M=E.length;_<M;_+=3){let I=E[_+0],A=E[_+1],R=E[_+2];f.push(I,A,A,R,R,I)}}else if(g!==void 0){let E=g.array;x=g.version;for(let _=0,M=E.length/3-1;_<M;_+=3){let I=_+0,A=_+1,R=_+2;f.push(I,A,A,R,R,I)}}else return;let p=new((El(f))?wa:Ta)(f,1);p.version=x;let d=r.get(u);if(d)e.remove(d);r.set(u,p)}function l(u){let f=r.get(u);if(f){let m=u.index;if(m!==null){if(f.version<m.version)h(u)}}else h(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:l}}function Jm(t,e,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){t.drawElements(i,m,r,f*a),n.update(m,i,1)}function h(f,m,g){if(g===0)return;t.drawElementsInstanced(i,m,r,f*a,g),n.update(m,i,g)}function l(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];n.update(p,i,1)}function u(f,m,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)h(f[d]/a,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,x,0,g);let d=0;for(let E=0;E<g;E++)d+=m[E]*x[E];n.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function Km(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function Qm(t,e,n){let i=new WeakMap,s=new ce;function r(a,o,c){let h=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,f=i.get(o);if(f===void 0||f.count!==u){let b=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",b)};if(f!==void 0)f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],_=0;if(m===!0)_=1;if(g===!0)_=2;if(x===!0)_=3;let M=o.attributes.position.count*_,I=1;if(M>e.maxTextureSize)I=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize;let A=new Float32Array(M*I*4*u),R=new ba(A,M,I,u);R.type=ni,R.needsUpdate=!0;let F=_*4;for(let v=0;v<u;v++){let P=p[v],k=d[v],L=E[v],B=M*I*4*v;for(let V=0;V<P.count;V++){let z=V*F;if(m===!0)s.fromBufferAttribute(P,V),A[B+z+0]=s.x,A[B+z+1]=s.y,A[B+z+2]=s.z,A[B+z+3]=0;if(g===!0)s.fromBufferAttribute(k,V),A[B+z+4]=s.x,A[B+z+5]=s.y,A[B+z+6]=s.z,A[B+z+7]=0;if(x===!0)s.fromBufferAttribute(L,V),A[B+z+8]=s.x,A[B+z+9]=s.y,A[B+z+10]=s.z,A[B+z+11]=L.itemSize===4?s.w:1}}f={count:u,texture:R,size:new lt(M,I)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let m=0;for(let x=0;x<h.length;x++)m+=h[x];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(t,"morphTargetBaseInfluence",g),c.getUniforms().setValue(t,"morphTargetInfluences",h)}c.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:r}}function jm(t,e,n,i){let s=new WeakMap;function r(c){let h=i.render.frame,l=c.geometry,u=e.get(c,l);if(s.get(u)!==h)e.update(u),s.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",o)===!1)c.addEventListener("dispose",o);if(s.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);s.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(s.get(f)!==h)f.update(),s.set(f,h)}return u}function a(){s=new WeakMap}function o(c){let h=c.target;if(h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:a}}var Xu=new Fe,Au=new Pa(1,1),qu=new ba,Yu=new Al,Zu=new Ra,Ru=[],Cu=[],Iu=new Float32Array(16),Pu=new Float32Array(9),Lu=new Float32Array(4);function Ms(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Ru[s];if(r===void 0)r=new Float32Array(s),Ru[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Pe(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Le(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Ya(t,e){let n=Cu[e];if(n===void 0)n=new Int32Array(e),Cu[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function tg(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function eg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Pe(n,e))return;t.uniform2fv(this.addr,e),Le(n,e)}}function ng(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Pe(n,e))return;t.uniform3fv(this.addr,e),Le(n,e)}}function ig(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Pe(n,e))return;t.uniform4fv(this.addr,e),Le(n,e)}}function sg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pe(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Le(n,e)}else{if(Pe(n,i))return;Lu.set(i),t.uniformMatrix2fv(this.addr,!1,Lu),Le(n,i)}}function rg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pe(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Le(n,e)}else{if(Pe(n,i))return;Pu.set(i),t.uniformMatrix3fv(this.addr,!1,Pu),Le(n,i)}}function ag(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pe(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Le(n,e)}else{if(Pe(n,i))return;Iu.set(i),t.uniformMatrix4fv(this.addr,!1,Iu),Le(n,i)}}function og(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function lg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Pe(n,e))return;t.uniform2iv(this.addr,e),Le(n,e)}}function cg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Pe(n,e))return;t.uniform3iv(this.addr,e),Le(n,e)}}function hg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Pe(n,e))return;t.uniform4iv(this.addr,e),Le(n,e)}}function ug(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function fg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Pe(n,e))return;t.uniform2uiv(this.addr,e),Le(n,e)}}function dg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Pe(n,e))return;t.uniform3uiv(this.addr,e),Le(n,e)}}function pg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Pe(n,e))return;t.uniform4uiv(this.addr,e),Le(n,e)}}function mg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)Au.compareFunction=vl,r=Au;else r=Xu;n.setTexture2D(e||r,s)}function gg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Yu,s)}function _g(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(e||Zu,s)}function xg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||qu,s)}function yg(t){switch(t){case 5126:return tg;case 35664:return eg;case 35665:return ng;case 35666:return ig;case 35674:return sg;case 35675:return rg;case 35676:return ag;case 5124:case 35670:return og;case 35667:case 35671:return lg;case 35668:case 35672:return cg;case 35669:case 35673:return hg;case 5125:return ug;case 36294:return fg;case 36295:return dg;case 36296:return pg;case 35678:case 36198:case 36298:case 36306:case 35682:return mg;case 35679:case 36299:case 36307:return gg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return xg}}function vg(t,e){t.uniform1fv(this.addr,e)}function Sg(t,e){let n=Ms(e,this.size,2);t.uniform2fv(this.addr,n)}function Mg(t,e){let n=Ms(e,this.size,3);t.uniform3fv(this.addr,n)}function bg(t,e){let n=Ms(e,this.size,4);t.uniform4fv(this.addr,n)}function Eg(t,e){let n=Ms(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Tg(t,e){let n=Ms(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function wg(t,e){let n=Ms(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Ag(t,e){t.uniform1iv(this.addr,e)}function Rg(t,e){t.uniform2iv(this.addr,e)}function Cg(t,e){t.uniform3iv(this.addr,e)}function Ig(t,e){t.uniform4iv(this.addr,e)}function Pg(t,e){t.uniform1uiv(this.addr,e)}function Lg(t,e){t.uniform2uiv(this.addr,e)}function Ug(t,e){t.uniform3uiv(this.addr,e)}function Dg(t,e){t.uniform4uiv(this.addr,e)}function Ng(t,e,n){let i=this.cache,s=e.length,r=Ya(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);for(let a=0;a!==s;++a)n.setTexture2D(e[a]||Xu,r[a])}function Fg(t,e,n){let i=this.cache,s=e.length,r=Ya(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Yu,r[a])}function Og(t,e,n){let i=this.cache,s=e.length,r=Ya(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);for(let a=0;a!==s;++a)n.setTextureCube(e[a]||Zu,r[a])}function Bg(t,e,n){let i=this.cache,s=e.length,r=Ya(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||qu,r[a])}function zg(t){switch(t){case 5126:return vg;case 35664:return Sg;case 35665:return Mg;case 35666:return bg;case 35674:return Eg;case 35675:return Tg;case 35676:return wg;case 5124:case 35670:return Ag;case 35667:case 35671:return Rg;case 35668:case 35672:return Cg;case 35669:case 35673:return Ig;case 5125:return Pg;case 36294:return Lg;case 36295:return Ug;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Fg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return Bg}}class $u{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yg(e.type)}}class Ju{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zg(e.type)}}class Ku{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var rc=/(\w+)(\])?(\[|\.)?/g;function Uu(t,e){t.seq.push(e),t.map[e.id]=e}function kg(t,e,n){let i=t.name,s=i.length;rc.lastIndex=0;while(!0){let r=rc.exec(i),a=rc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c)o=o|0;if(h===void 0||h==="["&&a+2===s){Uu(n,h===void 0?new $u(o,t,e):new Ju(o,t,e));break}else{let u=n.map[o];if(u===void 0)u=new Ku(o),Uu(n,u);n=u}}}class fr{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),r=t.getUniformLocation(e,s.name);kg(s,r,this)}}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Du(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Hg=37297,Gg=0;function Wg(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Nu=new Ht;function Vg(t){ee._getMatrix(Nu,ee.workingColorSpace,t);let e=`mat3( ${Nu.elements.map((n)=>n.toFixed(4))} )`;switch(ee.getTransfer(t)){case yl:return[e,"LinearTransferOETF"];case pe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Fu(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Wg(t.getShaderSource(e),o)}else return r}function Xg(t,e){let n=Vg(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function qg(t,e){let n;switch(e){case Dh:n="Linear";break;case Nh:n="Reinhard";break;case Fh:n="Cineon";break;case da:n="ACESFilmic";break;case Bh:n="AgX";break;case zh:n="Neutral";break;case Oh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var qa=new C;function Yg(){ee.getLuminanceCoefficients(qa);let t=qa.x.toFixed(4),e=qa.y.toFixed(4),n=qa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Zg(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function $g(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function Jg(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function ur(t){return t!==""}function Ou(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bu(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(t){return t.replace(Kg,jg)}var Qg=new Map;function jg(t,e){let n=Zt[e];if(n===void 0){let i=Qg.get(e);if(i!==void 0)n=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw Error("Can not resolve #include <"+e+">")}return ac(n)}var t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zu(t){return t.replace(t_,e_)}function e_(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}function n_(t){let e="SHADOWMAP_TYPE_BASIC";if(t.shadowMapType===No)e="SHADOWMAP_TYPE_PCF";else if(t.shadowMapType===hh)e="SHADOWMAP_TYPE_PCF_SOFT";else if(t.shadowMapType===Sn)e="SHADOWMAP_TYPE_VSM";return e}function i_(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case us:case vi:e="ENVMAP_TYPE_CUBE";break;case Ks:e="ENVMAP_TYPE_CUBE_UV";break}return e}function s_(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case vi:e="ENVMAP_MODE_REFRACTION";break}return e}function r_(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Ph:e="ENVMAP_BLENDING_MULTIPLY";break;case Lh:e="ENVMAP_BLENDING_MIX";break;case Uh:e="ENVMAP_BLENDING_ADD";break}return e}function a_(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function o_(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,c=n_(n),h=i_(n),l=s_(n),u=r_(n),f=a_(n),m=Zg(n),g=$g(r),x=s.createProgram(),p,d,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ur).join(`
`),p.length>0)p+=`
`;if(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(ur).join(`
`),d.length>0)d+=`
`}else p=[ku(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),d=[ku(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+l:"",n.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Bn?"#define TONE_MAPPING":"",n.toneMapping!==Bn?Zt.tonemapping_pars_fragment:"",n.toneMapping!==Bn?qg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Xg("linearToOutputTexel",n.outputColorSpace),Yg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ur).join(`
`);if(a=ac(a),a=Ou(a,n),a=Bu(a,n),o=ac(o),o=Ou(o,n),o=Bu(o,n),a=zu(a),o=zu(o),n.isRawShaderMaterial!==!0)E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",n.glslVersion===Sl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Sl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d;let _=E+p+a,M=E+d+o,I=Du(s,s.VERTEX_SHADER,_),A=Du(s,s.FRAGMENT_SHADER,M);if(s.attachShader(x,I),s.attachShader(x,A),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function R(P){if(t.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(I)||"",B=s.getShaderInfoLog(A)||"",V=k.trim(),z=L.trim(),q=B.trim(),H=!0,dt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,x,I,A);else{let ht=Fu(s,I,"vertex"),It=Fu(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+ht+`
`+It)}else if(V!=="")console.warn("THREE.WebGLProgram: Program Info Log:",V);else if(z===""||q==="")dt=!1;if(dt)P.diagnostics={runnable:H,programLog:V,vertexShader:{log:z,prefix:p},fragmentShader:{log:q,prefix:d}}}s.deleteShader(I),s.deleteShader(A),F=new fr(s,x),b=Jg(s,x)}let F;this.getUniforms=function(){if(F===void 0)R(this);return F};let b;this.getAttributes=function(){if(b===void 0)R(this);return b};let v=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(v===!1)v=s.getProgramParameter(x,Hg);return v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Gg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=A,this}var l_=0;class Qu{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let{vertexShader:e,fragmentShader:n}=t,i=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new ju(t),e.set(t,n);return n}}class ju{constructor(t){this.id=l_++,this.code=t,this.usedTimes=0}}function c_(t,e,n,i,s,r,a){let o=new Ea,c=new Qu,h=new Set,l=[],{logarithmicDepthBuffer:u,vertexTextures:f,precision:m}=s,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){if(h.add(b),b===0)return"uv";return`uv${b}`}function p(b,v,P,k,L){let B=k.fog,V=L.geometry,z=b.isMeshStandardMaterial?k.environment:null,q=(b.isMeshStandardMaterial?n:e).get(b.envMap||z),H=!!q&&q.mapping===Ks?q.image.height:null,dt=g[b.type];if(b.precision!==null){if(m=s.getMaxPrecision(b.precision),m!==b.precision)console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead.")}let ht=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,It=ht!==void 0?ht.length:0,Dt=0;if(V.morphAttributes.position!==void 0)Dt=1;if(V.morphAttributes.normal!==void 0)Dt=2;if(V.morphAttributes.color!==void 0)Dt=3;let te,Gt,J,pt;if(dt){let he=Rn[dt];te=he.vertexShader,Gt=he.fragmentShader}else te=b.vertexShader,Gt=b.fragmentShader,c.update(b),J=c.getVertexShaderID(b),pt=c.getFragmentShaderID(b);let ct=t.getRenderTarget(),vt=t.state.buffers.depth.getReversed(),Ct=L.isInstancedMesh===!0,tt=L.isBatchedMesh===!0,Pt=!!b.map,w=!!b.matcap,X=!!q,Z=!!b.aoMap,K=!!b.lightMap,Q=!!b.bumpMap,ft=!!b.normalMap,at=!!b.displacementMap,it=!!b.emissiveMap,Wt=!!b.metalnessMap,Vt=!!b.roughnessMap,qt=b.anisotropy>0,T=b.clearcoat>0,y=b.dispersion>0,D=b.iridescence>0,j=b.sheen>0,nt=b.transmission>0,Y=qt&&!!b.anisotropyMap,Mt=T&&!!b.clearcoatMap,ut=T&&!!b.clearcoatNormalMap,Tt=T&&!!b.clearcoatRoughnessMap,Ot=D&&!!b.iridescenceMap,ot=D&&!!b.iridescenceThicknessMap,yt=j&&!!b.sheenColorMap,Lt=j&&!!b.sheenRoughnessMap,Ut=!!b.specularMap,St=!!b.specularColorMap,$t=!!b.specularIntensityMap,U=nt&&!!b.transmissionMap,_t=nt&&!!b.thicknessMap,mt=!!b.gradientMap,Et=!!b.alphaMap,st=b.alphaTest>0,et=!!b.alphaHash,At=!!b.extensions,kt=Bn;if(b.toneMapped){if(ct===null||ct.isXRRenderTarget===!0)kt=t.toneMapping}let fe={shaderID:dt,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:Gt,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:pt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:tt,batchingColor:tt&&L._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&L.instanceColor!==null,instancingMorph:Ct&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?t.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:nr,alphaToCoverage:!!b.alphaToCoverage,map:Pt,matcap:w,envMap:X,envMapMode:X&&q.mapping,envMapCubeUVHeight:H,aoMap:Z,lightMap:K,bumpMap:Q,normalMap:ft,displacementMap:f&&at,emissiveMap:it,normalMapObjectSpace:ft&&b.normalMapType===jh,normalMapTangentSpace:ft&&b.normalMapType===Qh,metalnessMap:Wt,roughnessMap:Vt,anisotropy:qt,anisotropyMap:Y,clearcoat:T,clearcoatMap:Mt,clearcoatNormalMap:ut,clearcoatRoughnessMap:Tt,dispersion:y,iridescence:D,iridescenceMap:Ot,iridescenceThicknessMap:ot,sheen:j,sheenColorMap:yt,sheenRoughnessMap:Lt,specularMap:Ut,specularColorMap:St,specularIntensityMap:$t,transmission:nt,transmissionMap:U,thicknessMap:_t,gradientMap:mt,opaque:b.transparent===!1&&b.blending===$s&&b.alphaToCoverage===!1,alphaMap:Et,alphaTest:st,alphaHash:et,combine:b.combine,mapUv:Pt&&x(b.map.channel),aoMapUv:Z&&x(b.aoMap.channel),lightMapUv:K&&x(b.lightMap.channel),bumpMapUv:Q&&x(b.bumpMap.channel),normalMapUv:ft&&x(b.normalMap.channel),displacementMapUv:at&&x(b.displacementMap.channel),emissiveMapUv:it&&x(b.emissiveMap.channel),metalnessMapUv:Wt&&x(b.metalnessMap.channel),roughnessMapUv:Vt&&x(b.roughnessMap.channel),anisotropyMapUv:Y&&x(b.anisotropyMap.channel),clearcoatMapUv:Mt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ot&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&x(b.sheenRoughnessMap.channel),specularMapUv:Ut&&x(b.specularMap.channel),specularColorMapUv:St&&x(b.specularColorMap.channel),specularIntensityMapUv:$t&&x(b.specularIntensityMap.channel),transmissionMapUv:U&&x(b.transmissionMap.channel),thicknessMapUv:_t&&x(b.thicknessMap.channel),alphaMapUv:Et&&x(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ft||qt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!V.attributes.uv&&(Pt||Et),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:L.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Dt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:kt,decodeVideoTexture:Pt&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)===pe,decodeVideoTextureEmissive:it&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)===pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Mn,flipSided:b.side===We,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:At&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&b.extensions.multiDraw===!0||tt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return fe.vertexUv1s=h.has(1),fe.vertexUv2s=h.has(2),fe.vertexUv3s=h.has(3),h.clear(),fe}function d(b){let v=[];if(b.shaderID)v.push(b.shaderID);else v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let P in b.defines)v.push(P),v.push(b.defines[P]);if(b.isRawShaderMaterial===!1)E(v,b),_(v,b),v.push(t.outputColorSpace);return v.push(b.customProgramCacheKey),v.join()}function E(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function _(b,v){if(o.disableAll(),v.supportsVertexTextures)o.enable(0);if(v.instancing)o.enable(1);if(v.instancingColor)o.enable(2);if(v.instancingMorph)o.enable(3);if(v.matcap)o.enable(4);if(v.envMap)o.enable(5);if(v.normalMapObjectSpace)o.enable(6);if(v.normalMapTangentSpace)o.enable(7);if(v.clearcoat)o.enable(8);if(v.iridescence)o.enable(9);if(v.alphaTest)o.enable(10);if(v.vertexColors)o.enable(11);if(v.vertexAlphas)o.enable(12);if(v.vertexUv1s)o.enable(13);if(v.vertexUv2s)o.enable(14);if(v.vertexUv3s)o.enable(15);if(v.vertexTangents)o.enable(16);if(v.anisotropy)o.enable(17);if(v.alphaHash)o.enable(18);if(v.batching)o.enable(19);if(v.dispersion)o.enable(20);if(v.batchingColor)o.enable(21);if(v.gradientMap)o.enable(22);if(b.push(o.mask),o.disableAll(),v.fog)o.enable(0);if(v.useFog)o.enable(1);if(v.flatShading)o.enable(2);if(v.logarithmicDepthBuffer)o.enable(3);if(v.reversedDepthBuffer)o.enable(4);if(v.skinning)o.enable(5);if(v.morphTargets)o.enable(6);if(v.morphNormals)o.enable(7);if(v.morphColors)o.enable(8);if(v.premultipliedAlpha)o.enable(9);if(v.shadowMapEnabled)o.enable(10);if(v.doubleSided)o.enable(11);if(v.flipSided)o.enable(12);if(v.useDepthPacking)o.enable(13);if(v.dithering)o.enable(14);if(v.transmission)o.enable(15);if(v.sheen)o.enable(16);if(v.opaque)o.enable(17);if(v.pointsUvs)o.enable(18);if(v.decodeVideoTexture)o.enable(19);if(v.decodeVideoTextureEmissive)o.enable(20);if(v.alphaToCoverage)o.enable(21);b.push(o.mask)}function M(b){let v=g[b.type],P;if(v){let k=Rn[v];P=hu.clone(k.uniforms)}else P=b.uniforms;return P}function I(b,v){let P;for(let k=0,L=l.length;k<L;k++){let B=l[k];if(B.cacheKey===v){P=B,++P.usedTimes;break}}if(P===void 0)P=new o_(t,v,b,r),l.push(P);return P}function A(b){if(--b.usedTimes===0){let v=l.indexOf(b);l[v]=l[l.length-1],l.pop(),b.destroy()}}function R(b){c.remove(b)}function F(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:I,releaseProgram:A,releaseShaderCache:R,programs:l,dispose:F}}function h_(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,c){t.get(a)[o]=c}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function u_(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Hu(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Gu(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u,f,m,g,x,p){let d=t[e];if(d===void 0)d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},t[e]=d;else d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=p;return e++,d}function o(u,f,m,g,x,p){let d=a(u,f,m,g,x,p);if(m.transmission>0)i.push(d);else if(m.transparent===!0)s.push(d);else n.push(d)}function c(u,f,m,g,x,p){let d=a(u,f,m,g,x,p);if(m.transmission>0)i.unshift(d);else if(m.transparent===!0)s.unshift(d);else n.unshift(d)}function h(u,f){if(n.length>1)n.sort(u||u_);if(i.length>1)i.sort(f||Hu);if(s.length>1)s.sort(f||Hu)}function l(){for(let u=e,f=t.length;u<f;u++){let m=t[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:l,sort:h}}function f_(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new Gu,t.set(i,[a]);else if(s>=r.length)a=new Gu,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function d_(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new C,color:new Yt};break;case"SpotLight":n={position:new C,direction:new C,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new C,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new C,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":n={color:new Yt,position:new C,halfWidth:new C,halfHeight:new C};break}return t[e.id]=n,n}}}function p_(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1000};break}return t[e.id]=n,n}}}var m_=0;function g_(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function __(t){let e=new d_,n=p_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new C);let s=new C,r=new re,a=new re;function o(h){let l=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,E=0,_=0,M=0,I=0,A=0,R=0;h.sort(g_);for(let b=0,v=h.length;b<v;b++){let P=h[b],{color:k,intensity:L,distance:B}=P,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)l+=k.r*L,u+=k.g*L,f+=k.b*L;else if(P.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(P.sh.coefficients[z],L);R++}else if(P.isDirectionalLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let q=P.shadow,H=n.get(P);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=P.shadow.matrix,E++}i.directional[m]=z,m++}else if(P.isSpotLight){let z=e.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(k).multiplyScalar(L),z.distance=B,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,i.spot[x]=z;let q=P.shadow;if(P.map){if(i.spotLightMap[I]=P.map,I++,q.updateMatrices(P),P.castShadow)A++}if(i.spotLightMatrix[x]=q.matrix,P.castShadow){let H=n.get(P);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.spotShadow[x]=H,i.spotShadowMap[x]=V,M++}x++}else if(P.isRectAreaLight){let z=e.get(P);z.color.copy(k).multiplyScalar(L),z.halfWidth.set(P.width*0.5,0,0),z.halfHeight.set(0,P.height*0.5,0),i.rectArea[p]=z,p++}else if(P.isPointLight){let z=e.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let q=P.shadow,H=n.get(P);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=P.shadow.matrix,_++}i.point[g]=z,g++}else if(P.isHemisphereLight){let z=e.get(P);z.skyColor.copy(P.color).multiplyScalar(L),z.groundColor.copy(P.groundColor).multiplyScalar(L),i.hemi[d]=z,d++}}if(p>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2;else i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2;i.ambient[0]=l,i.ambient[1]=u,i.ambient[2]=f;let F=i.hash;if(F.directionalLength!==m||F.pointLength!==g||F.spotLength!==x||F.rectAreaLength!==p||F.hemiLength!==d||F.numDirectionalShadows!==E||F.numPointShadows!==_||F.numSpotShadows!==M||F.numSpotMaps!==I||F.numLightProbes!==R)i.directional.length=m,i.spot.length=x,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=M+I-A,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,F.directionalLength=m,F.pointLength=g,F.spotLength=x,F.rectAreaLength=p,F.hemiLength=d,F.numDirectionalShadows=E,F.numPointShadows=_,F.numSpotShadows=M,F.numSpotMaps=I,F.numLightProbes=R,i.version=m_++}function c(h,l){let u=0,f=0,m=0,g=0,x=0,p=l.matrixWorldInverse;for(let d=0,E=h.length;d<E;d++){let _=h[d];if(_.isDirectionalLight){let M=i.directional[u];M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(_.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(_.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(_.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(_.width*0.5,0,0),M.halfHeight.set(0,_.height*0.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(p),x++}}}return{setup:o,setupView:c,state:i}}function Wu(t){let e=new __(t),n=[],i=[];function s(l){h.camera=l,n.length=0,i.length=0}function r(l){n.push(l)}function a(l){i.push(l)}function o(){e.setup(n)}function c(l){e.setupView(n,l)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function x_(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new Wu(t),e.set(s,[o]);else if(r>=a.length)o=new Wu(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`;function S_(t,e,n){let i=new ar,s=new lt,r=new lt,a=new ce,o=new Bl({depthPacking:Kh}),c=new zl,h={},l=n.maxTextureSize,u={[cs]:We,[We]:cs,[Mn]:Mn},f=new An({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:y_,fragmentShader:v_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new Xe(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new Xt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let d=this.type;this.render=function(A,R,F){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;let b=t.getRenderTarget(),v=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),k=t.state;if(k.setBlending(jn),k.buffers.depth.getReversed()===!0)k.buffers.color.setClear(0,0,0,0);else k.buffers.color.setClear(1,1,1,1);k.buffers.depth.setTest(!0),k.setScissorTest(!1);let L=d!==Sn&&this.type===Sn,B=d===Sn&&this.type!==Sn;for(let V=0,z=A.length;V<z;V++){let q=A[V],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let dt=H.getFrameExtents();if(s.multiply(dt),r.copy(H.mapSize),s.x>l||s.y>l){if(s.x>l)r.x=Math.floor(l/dt.x),s.x=r.x*dt.x,H.mapSize.x=r.x;if(s.y>l)r.y=Math.floor(l/dt.y),s.y=r.y*dt.y,H.mapSize.y=r.y}if(H.map===null||L===!0||B===!0){let It=this.type!==Sn?{minFilter:ti,magFilter:ti}:{};if(H.map!==null)H.map.dispose();H.map=new kn(s.x,s.y,It),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}t.setRenderTarget(H.map),t.clear();let ht=H.getViewportCount();for(let It=0;It<ht;It++){let Dt=H.getViewport(It);a.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),k.viewport(a),H.updateMatrices(q,It),i=H.getFrustum(),M(R,F,H.camera,q,this.type)}if(H.isPointLightShadow!==!0&&this.type===Sn)E(H,F);H.needsUpdate=!1}d=this.type,p.needsUpdate=!1,t.setRenderTarget(b,v,P)};function E(A,R){let F=e.update(x);if(f.defines.VSM_SAMPLES!==A.blurSamples)f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new kn(s.x,s.y);f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(R,null,F,f,x,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(R,null,F,m,x,null)}function _(A,R,F,b){let v=null,P=F.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)v=P;else if(v=F.isPointLight===!0?c:o,t.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let k=v.uuid,L=R.uuid,B=h[k];if(B===void 0)B={},h[k]=B;let V=B[L];if(V===void 0)V=v.clone(),B[L]=V,R.addEventListener("dispose",I);v=V}if(v.visible=R.visible,v.wireframe=R.wireframe,b===Sn)v.side=R.shadowSide!==null?R.shadowSide:R.side;else v.side=R.shadowSide!==null?R.shadowSide:u[R.side];if(v.alphaMap=R.alphaMap,v.alphaTest=R.alphaToCoverage===!0?0.5:R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,F.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=t.properties.get(v);k.light=F}return v}function M(A,R,F,b,v){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&v===Sn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,A.matrixWorld);let L=e.update(A),B=A.material;if(Array.isArray(B)){let V=L.groups;for(let z=0,q=V.length;z<q;z++){let H=V[z],dt=B[H.materialIndex];if(dt&&dt.visible){let ht=_(A,dt,b,v);A.onBeforeShadow(t,A,R,F,L,ht,H),t.renderBufferDirect(F,null,L,ht,A,H),A.onAfterShadow(t,A,R,F,L,ht,H)}}}else if(B.visible){let V=_(A,B,b,v);A.onBeforeShadow(t,A,R,F,L,V,null),t.renderBufferDirect(F,null,L,V,A,null),A.onAfterShadow(t,A,R,F,L,V,null)}}}let k=A.children;for(let L=0,B=k.length;L<B;L++)M(k[L],R,F,b,v)}function I(A){A.target.removeEventListener("dispose",I);for(let F in h){let b=h[F],v=A.target.uuid;if(v in b)b[v].dispose(),delete b[v]}}}var M_={[aa]:oa,[la]:ua,[ca]:fa,[Js]:ha,[oa]:aa,[ua]:la,[fa]:ca,[ha]:Js};function b_(t,e){function n(){let U=!1,_t=new ce,mt=null,Et=new ce(0,0,0,0);return{setMask:function(st){if(mt!==st&&!U)t.colorMask(st,st,st,st),mt=st},setLocked:function(st){U=st},setClear:function(st,et,At,kt,fe){if(fe===!0)st*=kt,et*=kt,At*=kt;if(_t.set(st,et,At,kt),Et.equals(_t)===!1)t.clearColor(st,et,At,kt),Et.copy(_t)},reset:function(){U=!1,mt=null,Et.set(-1,0,0,0)}}}function i(){let U=!1,_t=!1,mt=null,Et=null,st=null;return{setReversed:function(et){if(_t!==et){let At=e.get("EXT_clip_control");if(et)At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT);else At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT);_t=et;let kt=st;st=null,this.setClear(kt)}},getReversed:function(){return _t},setTest:function(et){if(et)ct(t.DEPTH_TEST);else vt(t.DEPTH_TEST)},setMask:function(et){if(mt!==et&&!U)t.depthMask(et),mt=et},setFunc:function(et){if(_t)et=M_[et];if(Et!==et){switch(et){case aa:t.depthFunc(t.NEVER);break;case oa:t.depthFunc(t.ALWAYS);break;case la:t.depthFunc(t.LESS);break;case Js:t.depthFunc(t.LEQUAL);break;case ca:t.depthFunc(t.EQUAL);break;case ha:t.depthFunc(t.GEQUAL);break;case ua:t.depthFunc(t.GREATER);break;case fa:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Et=et}},setLocked:function(et){U=et},setClear:function(et){if(st!==et){if(_t)et=1-et;t.clearDepth(et),st=et}},reset:function(){U=!1,mt=null,Et=null,st=null,_t=!1}}}function s(){let U=!1,_t=null,mt=null,Et=null,st=null,et=null,At=null,kt=null,fe=null;return{setTest:function(he){if(!U)if(he)ct(t.STENCIL_TEST);else vt(t.STENCIL_TEST)},setMask:function(he){if(_t!==he&&!U)t.stencilMask(he),_t=he},setFunc:function(he,_n,xn){if(mt!==he||Et!==_n||st!==xn)t.stencilFunc(he,_n,xn),mt=he,Et=_n,st=xn},setOp:function(he,_n,xn){if(et!==he||At!==_n||kt!==xn)t.stencilOp(he,_n,xn),et=he,At=_n,kt=xn},setLocked:function(he){U=he},setClear:function(he){if(fe!==he)t.clearStencil(he),fe=he},reset:function(){U=!1,_t=null,mt=null,Et=null,st=null,et=null,At=null,kt=null,fe=null}}}let r=new n,a=new i,o=new s,c=new WeakMap,h=new WeakMap,l={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,E=null,_=null,M=null,I=null,A=null,R=new Yt(0,0,0),F=0,b=!1,v=null,P=null,k=null,L=null,B=null,V=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,H=t.getParameter(t.VERSION);if(H.indexOf("WebGL")!==-1)q=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=q>=1;else if(H.indexOf("OpenGL ES")!==-1)q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=q>=2;let dt=null,ht={},It=t.getParameter(t.SCISSOR_BOX),Dt=t.getParameter(t.VIEWPORT),te=new ce().fromArray(It),Gt=new ce().fromArray(Dt);function J(U,_t,mt,Et){let st=new Uint8Array(4),et=t.createTexture();t.bindTexture(U,et),t.texParameteri(U,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(U,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let At=0;At<mt;At++)if(U===t.TEXTURE_3D||U===t.TEXTURE_2D_ARRAY)t.texImage3D(_t,0,t.RGBA,1,1,Et,0,t.RGBA,t.UNSIGNED_BYTE,st);else t.texImage2D(_t+At,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,st);return et}let pt={};pt[t.TEXTURE_2D]=J(t.TEXTURE_2D,t.TEXTURE_2D,1),pt[t.TEXTURE_CUBE_MAP]=J(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[t.TEXTURE_2D_ARRAY]=J(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),pt[t.TEXTURE_3D]=J(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(t.DEPTH_TEST),a.setFunc(Js),Q(!1),ft(Do),ct(t.CULL_FACE),Z(jn);function ct(U){if(l[U]!==!0)t.enable(U),l[U]=!0}function vt(U){if(l[U]!==!1)t.disable(U),l[U]=!1}function Ct(U,_t){if(u[U]!==_t){if(t.bindFramebuffer(U,_t),u[U]=_t,U===t.DRAW_FRAMEBUFFER)u[t.FRAMEBUFFER]=_t;if(U===t.FRAMEBUFFER)u[t.DRAW_FRAMEBUFFER]=_t;return!0}return!1}function tt(U,_t){let mt=m,Et=!1;if(U){if(mt=f.get(_t),mt===void 0)mt=[],f.set(_t,mt);let st=U.textures;if(mt.length!==st.length||mt[0]!==t.COLOR_ATTACHMENT0){for(let et=0,At=st.length;et<At;et++)mt[et]=t.COLOR_ATTACHMENT0+et;mt.length=st.length,Et=!0}}else if(mt[0]!==t.BACK)mt[0]=t.BACK,Et=!0;if(Et)t.drawBuffers(mt)}function Pt(U){if(g!==U)return t.useProgram(U),g=U,!0;return!1}let w={[hs]:t.FUNC_ADD,[fh]:t.FUNC_SUBTRACT,[dh]:t.FUNC_REVERSE_SUBTRACT};w[ph]=t.MIN,w[mh]=t.MAX;let X={[gh]:t.ZERO,[_h]:t.ONE,[xh]:t.SRC_COLOR,[vh]:t.SRC_ALPHA,[wh]:t.SRC_ALPHA_SATURATE,[Eh]:t.DST_COLOR,[Mh]:t.DST_ALPHA,[yh]:t.ONE_MINUS_SRC_COLOR,[Sh]:t.ONE_MINUS_SRC_ALPHA,[Th]:t.ONE_MINUS_DST_COLOR,[bh]:t.ONE_MINUS_DST_ALPHA,[Ah]:t.CONSTANT_COLOR,[Rh]:t.ONE_MINUS_CONSTANT_COLOR,[Ch]:t.CONSTANT_ALPHA,[Ih]:t.ONE_MINUS_CONSTANT_ALPHA};function Z(U,_t,mt,Et,st,et,At,kt,fe,he){if(U===jn){if(x===!0)vt(t.BLEND),x=!1;return}if(x===!1)ct(t.BLEND),x=!0;if(U!==uh){if(U!==p||he!==b){if(d!==hs||M!==hs)t.blendEquation(t.FUNC_ADD),d=hs,M=hs;if(he)switch(U){case $s:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fo:t.blendFunc(t.ONE,t.ONE);break;case Oo:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Bo:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case $s:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Oo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,_=null,I=null,A=null,R.set(0,0,0),F=0,p=U,b=he}return}if(st=st||_t,et=et||mt,At=At||Et,_t!==d||st!==M)t.blendEquationSeparate(w[_t],w[st]),d=_t,M=st;if(mt!==E||Et!==_||et!==I||At!==A)t.blendFuncSeparate(X[mt],X[Et],X[et],X[At]),E=mt,_=Et,I=et,A=At;if(kt.equals(R)===!1||fe!==F)t.blendColor(kt.r,kt.g,kt.b,fe),R.copy(kt),F=fe;p=U,b=!1}function K(U,_t){U.side===Mn?vt(t.CULL_FACE):ct(t.CULL_FACE);let mt=U.side===We;if(_t)mt=!mt;Q(mt),U.blending===$s&&U.transparent===!1?Z(jn):Z(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let Et=U.stencilWrite;if(o.setTest(Et),Et)o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass);it(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ct(t.SAMPLE_ALPHA_TO_COVERAGE):vt(t.SAMPLE_ALPHA_TO_COVERAGE)}function Q(U){if(v!==U){if(U)t.frontFace(t.CW);else t.frontFace(t.CCW);v=U}}function ft(U){if(U!==lh){if(ct(t.CULL_FACE),U!==P)if(U===Do)t.cullFace(t.BACK);else if(U===ch)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else vt(t.CULL_FACE);P=U}function at(U){if(U!==k){if(z)t.lineWidth(U);k=U}}function it(U,_t,mt){if(U){if(ct(t.POLYGON_OFFSET_FILL),L!==_t||B!==mt)t.polygonOffset(_t,mt),L=_t,B=mt}else vt(t.POLYGON_OFFSET_FILL)}function Wt(U){if(U)ct(t.SCISSOR_TEST);else vt(t.SCISSOR_TEST)}function Vt(U){if(U===void 0)U=t.TEXTURE0+V-1;if(dt!==U)t.activeTexture(U),dt=U}function qt(U,_t,mt){if(mt===void 0)if(dt===null)mt=t.TEXTURE0+V-1;else mt=dt;let Et=ht[mt];if(Et===void 0)Et={type:void 0,texture:void 0},ht[mt]=Et;if(Et.type!==U||Et.texture!==_t){if(dt!==mt)t.activeTexture(mt),dt=mt;t.bindTexture(U,_t||pt[U]),Et.type=U,Et.texture=_t}}function T(){let U=ht[dt];if(U!==void 0&&U.type!==void 0)t.bindTexture(U.type,null),U.type=void 0,U.texture=void 0}function y(){try{t.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function D(){try{t.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{t.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{t.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Y(){try{t.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{t.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{t.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(){try{t.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{t.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{t.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(U){if(te.equals(U)===!1)t.scissor(U.x,U.y,U.z,U.w),te.copy(U)}function Lt(U){if(Gt.equals(U)===!1)t.viewport(U.x,U.y,U.z,U.w),Gt.copy(U)}function Ut(U,_t){let mt=h.get(_t);if(mt===void 0)mt=new WeakMap,h.set(_t,mt);let Et=mt.get(U);if(Et===void 0)Et=t.getUniformBlockIndex(_t,U.name),mt.set(U,Et)}function St(U,_t){let Et=h.get(_t).get(U);if(c.get(_t)!==Et)t.uniformBlockBinding(_t,Et,U.__bindingPointIndex),c.set(_t,Et)}function $t(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),l={},dt=null,ht={},u={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,E=null,_=null,M=null,I=null,A=null,R=new Yt(0,0,0),F=0,b=!1,v=null,P=null,k=null,L=null,B=null,te.set(0,0,t.canvas.width,t.canvas.height),Gt.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:vt,bindFramebuffer:Ct,drawBuffers:tt,useProgram:Pt,setBlending:Z,setMaterial:K,setFlipSided:Q,setCullFace:ft,setLineWidth:at,setPolygonOffset:it,setScissorTest:Wt,activeTexture:Vt,bindTexture:qt,unbindTexture:T,compressedTexImage2D:y,compressedTexImage3D:D,texImage2D:Ot,texImage3D:ot,updateUBOMapping:Ut,uniformBlockBinding:St,texStorage2D:ut,texStorage3D:Tt,texSubImage2D:j,texSubImage3D:nt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Mt,scissor:yt,viewport:Lt,reset:$t}}function E_(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new lt,l=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function g(T,y){return m?new OffscreenCanvas(T,y):Vs("canvas")}function x(T,y,D){let j=1,nt=qt(T);if(nt.width>D||nt.height>D)j=D/Math.max(nt.width,nt.height);if(j<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Y=Math.floor(j*nt.width),Mt=Math.floor(j*nt.height);if(u===void 0)u=g(Y,Mt);let ut=y?g(Y,Mt):u;return ut.width=Y,ut.height=Mt,ut.getContext("2d").drawImage(T,0,0,Y,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Y+"x"+Mt+")."),ut}else{if("data"in T)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+").");return T}return T}function p(T){return T.generateMipmaps}function d(T){t.generateMipmap(T)}function E(T){if(T.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(T.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function _(T,y,D,j,nt=!1){if(T!==null){if(t[T]!==void 0)return t[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Y=y;if(y===t.RED){if(D===t.FLOAT)Y=t.R32F;if(D===t.HALF_FLOAT)Y=t.R16F;if(D===t.UNSIGNED_BYTE)Y=t.R8}if(y===t.RED_INTEGER){if(D===t.UNSIGNED_BYTE)Y=t.R8UI;if(D===t.UNSIGNED_SHORT)Y=t.R16UI;if(D===t.UNSIGNED_INT)Y=t.R32UI;if(D===t.BYTE)Y=t.R8I;if(D===t.SHORT)Y=t.R16I;if(D===t.INT)Y=t.R32I}if(y===t.RG){if(D===t.FLOAT)Y=t.RG32F;if(D===t.HALF_FLOAT)Y=t.RG16F;if(D===t.UNSIGNED_BYTE)Y=t.RG8}if(y===t.RG_INTEGER){if(D===t.UNSIGNED_BYTE)Y=t.RG8UI;if(D===t.UNSIGNED_SHORT)Y=t.RG16UI;if(D===t.UNSIGNED_INT)Y=t.RG32UI;if(D===t.BYTE)Y=t.RG8I;if(D===t.SHORT)Y=t.RG16I;if(D===t.INT)Y=t.RG32I}if(y===t.RGB_INTEGER){if(D===t.UNSIGNED_BYTE)Y=t.RGB8UI;if(D===t.UNSIGNED_SHORT)Y=t.RGB16UI;if(D===t.UNSIGNED_INT)Y=t.RGB32UI;if(D===t.BYTE)Y=t.RGB8I;if(D===t.SHORT)Y=t.RGB16I;if(D===t.INT)Y=t.RGB32I}if(y===t.RGBA_INTEGER){if(D===t.UNSIGNED_BYTE)Y=t.RGBA8UI;if(D===t.UNSIGNED_SHORT)Y=t.RGBA16UI;if(D===t.UNSIGNED_INT)Y=t.RGBA32UI;if(D===t.BYTE)Y=t.RGBA8I;if(D===t.SHORT)Y=t.RGBA16I;if(D===t.INT)Y=t.RGBA32I}if(y===t.RGB){if(D===t.UNSIGNED_INT_5_9_9_9_REV)Y=t.RGB9_E5;if(D===t.UNSIGNED_INT_10F_11F_11F_REV)Y=t.R11F_G11F_B10F}if(y===t.RGBA){let Mt=nt?yl:ee.getTransfer(j);if(D===t.FLOAT)Y=t.RGBA32F;if(D===t.HALF_FLOAT)Y=t.RGBA16F;if(D===t.UNSIGNED_BYTE)Y=Mt===pe?t.SRGB8_ALPHA8:t.RGBA8;if(D===t.UNSIGNED_SHORT_4_4_4_4)Y=t.RGBA4;if(D===t.UNSIGNED_SHORT_5_5_5_1)Y=t.RGB5_A1}if(Y===t.R16F||Y===t.R32F||Y===t.RG16F||Y===t.RG32F||Y===t.RGBA16F||Y===t.RGBA32F)e.get("EXT_color_buffer_float");return Y}function M(T,y){let D;if(T){if(y===null||y===ds||y===ps)D=t.DEPTH24_STENCIL8;else if(y===ni)D=t.DEPTH32F_STENCIL8;else if(y===js)D=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===ds||y===ps)D=t.DEPTH_COMPONENT24;else if(y===ni)D=t.DEPTH_COMPONENT32F;else if(y===js)D=t.DEPTH_COMPONENT16;return D}function I(T,y){if(p(T)===!0||T.isFramebufferTexture&&T.minFilter!==ti&&T.minFilter!==zn)return Math.log2(Math.max(y.width,y.height))+1;else if(T.mipmaps!==void 0&&T.mipmaps.length>0)return T.mipmaps.length;else if(T.isCompressedTexture&&Array.isArray(T.image))return y.mipmaps.length;else return 1}function A(T){let y=T.target;if(y.removeEventListener("dispose",A),F(y),y.isVideoTexture)l.delete(y)}function R(T){let y=T.target;y.removeEventListener("dispose",R),v(y)}function F(T){let y=i.get(T);if(y.__webglInit===void 0)return;let D=T.source,j=f.get(D);if(j){let nt=j[y.__cacheKey];if(nt.usedTimes--,nt.usedTimes===0)b(T);if(Object.keys(j).length===0)f.delete(D)}i.remove(T)}function b(T){let y=i.get(T);t.deleteTexture(y.__webglTexture);let D=T.source,j=f.get(D);delete j[y.__cacheKey],a.memory.textures--}function v(T){let y=i.get(T);if(T.depthTexture)T.depthTexture.dispose(),i.remove(T.depthTexture);if(T.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let nt=0;nt<y.__webglFramebuffer[j].length;nt++)t.deleteFramebuffer(y.__webglFramebuffer[j][nt]);else t.deleteFramebuffer(y.__webglFramebuffer[j]);if(y.__webglDepthbuffer)t.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)t.deleteFramebuffer(y.__webglFramebuffer[j]);else t.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)t.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)t.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let j=0;j<y.__webglColorRenderbuffer.length;j++)if(y.__webglColorRenderbuffer[j])t.deleteRenderbuffer(y.__webglColorRenderbuffer[j])}if(y.__webglDepthRenderbuffer)t.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let D=T.textures;for(let j=0,nt=D.length;j<nt;j++){let Y=i.get(D[j]);if(Y.__webglTexture)t.deleteTexture(Y.__webglTexture),a.memory.textures--;i.remove(D[j])}i.remove(T)}let P=0;function k(){P=0}function L(){let T=P;if(T>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures);return P+=1,T}function B(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function V(T,y){let D=i.get(T);if(T.isVideoTexture)Wt(T);if(T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&D.__version!==T.version){let j=T.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pt(D,T,y);return}}else if(T.isExternalTexture)D.__webglTexture=T.sourceTexture?T.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,D.__webglTexture,t.TEXTURE0+y)}function z(T,y){let D=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){pt(D,T,y);return}n.bindTexture(t.TEXTURE_2D_ARRAY,D.__webglTexture,t.TEXTURE0+y)}function q(T,y){let D=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&D.__version!==T.version){pt(D,T,y);return}n.bindTexture(t.TEXTURE_3D,D.__webglTexture,t.TEXTURE0+y)}function H(T,y){let D=i.get(T);if(T.version>0&&D.__version!==T.version){ct(D,T,y);return}n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+y)}let dt={[ga]:t.REPEAT,[kh]:t.CLAMP_TO_EDGE,[Hh]:t.MIRRORED_REPEAT},ht={[ti]:t.NEAREST,[Gh]:t.NEAREST_MIPMAP_NEAREST,[Qs]:t.NEAREST_MIPMAP_LINEAR,[zn]:t.LINEAR,[_a]:t.LINEAR_MIPMAP_NEAREST,[fs]:t.LINEAR_MIPMAP_LINEAR},It={[tu]:t.NEVER,[au]:t.ALWAYS,[eu]:t.LESS,[vl]:t.LEQUAL,[nu]:t.EQUAL,[ru]:t.GEQUAL,[iu]:t.GREATER,[su]:t.NOTEQUAL};function Dt(T,y){if(y.type===ni&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===zn||y.magFilter===_a||y.magFilter===Qs||y.magFilter===fs||y.minFilter===zn||y.minFilter===_a||y.minFilter===Qs||y.minFilter===fs))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(t.texParameteri(T,t.TEXTURE_WRAP_S,dt[y.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,dt[y.wrapT]),T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)t.texParameteri(T,t.TEXTURE_WRAP_R,dt[y.wrapR]);if(t.texParameteri(T,t.TEXTURE_MAG_FILTER,ht[y.magFilter]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,ht[y.minFilter]),y.compareFunction)t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,It[y.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ti)return;if(y.minFilter!==Qs&&y.minFilter!==fs)return;if(y.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let D=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function te(T,y){let D=!1;if(T.__webglInit===void 0)T.__webglInit=!0,y.addEventListener("dispose",A);let j=y.source,nt=f.get(j);if(nt===void 0)nt={},f.set(j,nt);let Y=B(y);if(Y!==T.__cacheKey){if(nt[Y]===void 0)nt[Y]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,D=!0;nt[Y].usedTimes++;let Mt=nt[T.__cacheKey];if(Mt!==void 0){if(nt[T.__cacheKey].usedTimes--,Mt.usedTimes===0)b(y)}T.__cacheKey=Y,T.__webglTexture=nt[Y].texture}return D}function Gt(T,y,D){return Math.floor(Math.floor(T/D)/y)}function J(T,y,D,j){let Y=T.updateRanges;if(Y.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,y.width,y.height,D,j,y.data);else{Y.sort((ot,yt)=>ot.start-yt.start);let Mt=0;for(let ot=1;ot<Y.length;ot++){let yt=Y[Mt],Lt=Y[ot],Ut=yt.start+yt.count,St=Gt(Lt.start,y.width,4),$t=Gt(yt.start,y.width,4);if(Lt.start<=Ut+1&&St===$t&&Gt(Lt.start+Lt.count-1,y.width,4)===St)yt.count=Math.max(yt.count,Lt.start+Lt.count-yt.start);else++Mt,Y[Mt]=Lt}Y.length=Mt+1;let ut=t.getParameter(t.UNPACK_ROW_LENGTH),Tt=t.getParameter(t.UNPACK_SKIP_PIXELS),Ot=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,y.width);for(let ot=0,yt=Y.length;ot<yt;ot++){let Lt=Y[ot],Ut=Math.floor(Lt.start/4),St=Math.ceil(Lt.count/4),$t=Ut%y.width,U=Math.floor(Ut/y.width),_t=St,mt=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,$t),t.pixelStorei(t.UNPACK_SKIP_ROWS,U),n.texSubImage2D(t.TEXTURE_2D,0,$t,U,_t,1,D,j,y.data)}T.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ut),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Tt),t.pixelStorei(t.UNPACK_SKIP_ROWS,Ot)}}function pt(T,y,D){let j=t.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)j=t.TEXTURE_2D_ARRAY;if(y.isData3DTexture)j=t.TEXTURE_3D;let nt=te(T,y),Y=y.source;n.bindTexture(j,T.__webglTexture,t.TEXTURE0+D);let Mt=i.get(Y);if(Y.version!==Mt.__version||nt===!0){n.activeTexture(t.TEXTURE0+D);let ut=ee.getPrimaries(ee.workingColorSpace),Tt=y.colorSpace===Si?null:ee.getPrimaries(y.colorSpace),Ot=y.colorSpace===Si||ut===Tt?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ot=x(y.image,!1,s.maxTextureSize);ot=Vt(y,ot);let yt=r.convert(y.format,y.colorSpace),Lt=r.convert(y.type),Ut=_(y.internalFormat,yt,Lt,y.colorSpace,y.isVideoTexture);Dt(j,y);let St,$t=y.mipmaps,U=y.isVideoTexture!==!0,_t=Mt.__version===void 0||nt===!0,mt=Y.dataReady,Et=I(y,ot);if(y.isDepthTexture){if(Ut=M(y.format===er,y.type),_t)if(U)n.texStorage2D(t.TEXTURE_2D,1,Ut,ot.width,ot.height);else n.texImage2D(t.TEXTURE_2D,0,Ut,ot.width,ot.height,0,yt,Lt,null)}else if(y.isDataTexture)if($t.length>0){if(U&&_t)n.texStorage2D(t.TEXTURE_2D,Et,Ut,$t[0].width,$t[0].height);for(let st=0,et=$t.length;st<et;st++)if(St=$t[st],U){if(mt)n.texSubImage2D(t.TEXTURE_2D,st,0,0,St.width,St.height,yt,Lt,St.data)}else n.texImage2D(t.TEXTURE_2D,st,Ut,St.width,St.height,0,yt,Lt,St.data);y.generateMipmaps=!1}else if(U){if(_t)n.texStorage2D(t.TEXTURE_2D,Et,Ut,ot.width,ot.height);if(mt)J(y,ot,yt,Lt)}else n.texImage2D(t.TEXTURE_2D,0,Ut,ot.width,ot.height,0,yt,Lt,ot.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(U&&_t)n.texStorage3D(t.TEXTURE_2D_ARRAY,Et,Ut,$t[0].width,$t[0].height,ot.depth);for(let st=0,et=$t.length;st<et;st++)if(St=$t[st],y.format!==bn)if(yt!==null)if(U){if(mt)if(y.layerUpdates.size>0){let At=jl(St.width,St.height,y.format,y.type);for(let kt of y.layerUpdates){let fe=St.data.subarray(kt*At/St.data.BYTES_PER_ELEMENT,(kt+1)*At/St.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,st,0,0,kt,St.width,St.height,1,yt,fe)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,st,0,0,0,St.width,St.height,ot.depth,yt,St.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,st,Ut,St.width,St.height,ot.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(U){if(mt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,st,0,0,0,St.width,St.height,ot.depth,yt,Lt,St.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,st,Ut,St.width,St.height,ot.depth,0,yt,Lt,St.data)}else{if(U&&_t)n.texStorage2D(t.TEXTURE_2D,Et,Ut,$t[0].width,$t[0].height);for(let st=0,et=$t.length;st<et;st++)if(St=$t[st],y.format!==bn)if(yt!==null)if(U){if(mt)n.compressedTexSubImage2D(t.TEXTURE_2D,st,0,0,St.width,St.height,yt,St.data)}else n.compressedTexImage2D(t.TEXTURE_2D,st,Ut,St.width,St.height,0,St.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(U){if(mt)n.texSubImage2D(t.TEXTURE_2D,st,0,0,St.width,St.height,yt,Lt,St.data)}else n.texImage2D(t.TEXTURE_2D,st,Ut,St.width,St.height,0,yt,Lt,St.data)}else if(y.isDataArrayTexture)if(U){if(_t)n.texStorage3D(t.TEXTURE_2D_ARRAY,Et,Ut,ot.width,ot.height,ot.depth);if(mt)if(y.layerUpdates.size>0){let st=jl(ot.width,ot.height,y.format,y.type);for(let et of y.layerUpdates){let At=ot.data.subarray(et*st/ot.data.BYTES_PER_ELEMENT,(et+1)*st/ot.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,et,ot.width,ot.height,1,yt,Lt,At)}y.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,Lt,ot.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ut,ot.width,ot.height,ot.depth,0,yt,Lt,ot.data);else if(y.isData3DTexture)if(U){if(_t)n.texStorage3D(t.TEXTURE_3D,Et,Ut,ot.width,ot.height,ot.depth);if(mt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,Lt,ot.data)}else n.texImage3D(t.TEXTURE_3D,0,Ut,ot.width,ot.height,ot.depth,0,yt,Lt,ot.data);else if(y.isFramebufferTexture){if(_t)if(U)n.texStorage2D(t.TEXTURE_2D,Et,Ut,ot.width,ot.height);else{let st=ot.width,et=ot.height;for(let At=0;At<Et;At++)n.texImage2D(t.TEXTURE_2D,At,Ut,st,et,0,yt,Lt,null),st>>=1,et>>=1}}else if($t.length>0){if(U&&_t){let st=qt($t[0]);n.texStorage2D(t.TEXTURE_2D,Et,Ut,st.width,st.height)}for(let st=0,et=$t.length;st<et;st++)if(St=$t[st],U){if(mt)n.texSubImage2D(t.TEXTURE_2D,st,0,0,yt,Lt,St)}else n.texImage2D(t.TEXTURE_2D,st,Ut,yt,Lt,St);y.generateMipmaps=!1}else if(U){if(_t){let st=qt(ot);n.texStorage2D(t.TEXTURE_2D,Et,Ut,st.width,st.height)}if(mt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,yt,Lt,ot)}else n.texImage2D(t.TEXTURE_2D,0,Ut,yt,Lt,ot);if(p(y))d(j);if(Mt.__version=Y.version,y.onUpdate)y.onUpdate(y)}T.__version=y.version}function ct(T,y,D){if(y.image.length!==6)return;let j=te(T,y),nt=y.source;n.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+D);let Y=i.get(nt);if(nt.version!==Y.__version||j===!0){n.activeTexture(t.TEXTURE0+D);let Mt=ee.getPrimaries(ee.workingColorSpace),ut=y.colorSpace===Si?null:ee.getPrimaries(y.colorSpace),Tt=y.colorSpace===Si||Mt===ut?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Ot=y.isCompressedTexture||y.image[0].isCompressedTexture,ot=y.image[0]&&y.image[0].isDataTexture,yt=[];for(let et=0;et<6;et++){if(!Ot&&!ot)yt[et]=x(y.image[et],!0,s.maxCubemapSize);else yt[et]=ot?y.image[et].image:y.image[et];yt[et]=Vt(y,yt[et])}let Lt=yt[0],Ut=r.convert(y.format,y.colorSpace),St=r.convert(y.type),$t=_(y.internalFormat,Ut,St,y.colorSpace),U=y.isVideoTexture!==!0,_t=Y.__version===void 0||j===!0,mt=nt.dataReady,Et=I(y,Lt);Dt(t.TEXTURE_CUBE_MAP,y);let st;if(Ot){if(U&&_t)n.texStorage2D(t.TEXTURE_CUBE_MAP,Et,$t,Lt.width,Lt.height);for(let et=0;et<6;et++){st=yt[et].mipmaps;for(let At=0;At<st.length;At++){let kt=st[At];if(y.format!==bn)if(Ut!==null)if(U){if(mt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,0,0,kt.width,kt.height,Ut,kt.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,$t,kt.width,kt.height,0,kt.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(U){if(mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,0,0,kt.width,kt.height,Ut,St,kt.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,$t,kt.width,kt.height,0,Ut,St,kt.data)}}}else{if(st=y.mipmaps,U&&_t){if(st.length>0)Et++;let et=qt(yt[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Et,$t,et.width,et.height)}for(let et=0;et<6;et++)if(ot){if(U){if(mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,yt[et].width,yt[et].height,Ut,St,yt[et].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,yt[et].width,yt[et].height,0,Ut,St,yt[et].data);for(let At=0;At<st.length;At++){let fe=st[At].image[et].image;if(U){if(mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,0,0,fe.width,fe.height,Ut,St,fe.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,$t,fe.width,fe.height,0,Ut,St,fe.data)}}else{if(U){if(mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Ut,St,yt[et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,$t,Ut,St,yt[et]);for(let At=0;At<st.length;At++){let kt=st[At];if(U){if(mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,0,0,Ut,St,kt.image[et])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,$t,Ut,St,kt.image[et])}}}if(p(y))d(t.TEXTURE_CUBE_MAP);if(Y.__version=nt.version,y.onUpdate)y.onUpdate(y)}T.__version=y.version}function vt(T,y,D,j,nt,Y){let Mt=r.convert(D.format,D.colorSpace),ut=r.convert(D.type),Tt=_(D.internalFormat,Mt,ut,D.colorSpace),Ot=i.get(y),ot=i.get(D);if(ot.__renderTarget=y,!Ot.__hasExternalTextures){let yt=Math.max(1,y.width>>Y),Lt=Math.max(1,y.height>>Y);if(nt===t.TEXTURE_3D||nt===t.TEXTURE_2D_ARRAY)n.texImage3D(nt,Y,Tt,yt,Lt,y.depth,0,Mt,ut,null);else n.texImage2D(nt,Y,Tt,yt,Lt,0,Mt,ut,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,T),it(y))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,j,nt,ot.__webglTexture,0,at(y));else if(nt===t.TEXTURE_2D||nt>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,j,nt,ot.__webglTexture,Y);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ct(T,y,D){if(t.bindRenderbuffer(t.RENDERBUFFER,T),y.depthBuffer){let j=y.depthTexture,nt=j&&j.isDepthTexture?j.type:null,Y=M(y.stencilBuffer,nt),Mt=y.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ut=at(y);if(it(y))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ut,Y,y.width,y.height);else if(D)t.renderbufferStorageMultisample(t.RENDERBUFFER,ut,Y,y.width,y.height);else t.renderbufferStorage(t.RENDERBUFFER,Y,y.width,y.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,Mt,t.RENDERBUFFER,T)}else{let j=y.textures;for(let nt=0;nt<j.length;nt++){let Y=j[nt],Mt=r.convert(Y.format,Y.colorSpace),ut=r.convert(Y.type),Tt=_(Y.internalFormat,Mt,ut,Y.colorSpace),Ot=at(y);if(D&&it(y)===!1)t.renderbufferStorageMultisample(t.RENDERBUFFER,Ot,Tt,y.width,y.height);else if(it(y))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Ot,Tt,y.width,y.height);else t.renderbufferStorage(t.RENDERBUFFER,Tt,y.width,y.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function tt(T,y){if(y&&y.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(y.depthTexture);if(j.__renderTarget=y,!j.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0;V(y.depthTexture,0);let nt=j.__webglTexture,Y=at(y);if(y.depthTexture.format===xa)if(it(y))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,nt,0,Y);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,nt,0);else if(y.depthTexture.format===er)if(it(y))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,nt,0,Y);else t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,nt,0);else throw Error("Unknown depthTexture format")}function Pt(T){let y=i.get(T),D=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(j){let nt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",nt)};j.addEventListener("dispose",nt),y.__depthDisposeCallback=nt}y.__boundDepthTexture=j}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(D)throw Error("target.depthTexture not supported in Cube render targets");let j=T.texture.mipmaps;if(j&&j.length>0)tt(y.__webglFramebuffer[0],T);else tt(y.__webglFramebuffer,T)}else if(D){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=t.createRenderbuffer(),Ct(y.__webglDepthbuffer[j],T,!1);else{let nt=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[j];t.bindRenderbuffer(t.RENDERBUFFER,Y),t.framebufferRenderbuffer(t.FRAMEBUFFER,nt,t.RENDERBUFFER,Y)}}else{let j=T.texture.mipmaps;if(j&&j.length>0)n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=t.createRenderbuffer(),Ct(y.__webglDepthbuffer,T,!1);else{let nt=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Y),t.framebufferRenderbuffer(t.FRAMEBUFFER,nt,t.RENDERBUFFER,Y)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function w(T,y,D){let j=i.get(T);if(y!==void 0)vt(j.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(D!==void 0)Pt(T)}function X(T){let y=T.texture,D=i.get(T),j=i.get(y);T.addEventListener("dispose",R);let nt=T.textures,Y=T.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(!Mt){if(j.__webglTexture===void 0)j.__webglTexture=t.createTexture();j.__version=y.version,a.memory.textures++}if(Y){D.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer[ut]=[];for(let Tt=0;Tt<y.mipmaps.length;Tt++)D.__webglFramebuffer[ut][Tt]=t.createFramebuffer()}else D.__webglFramebuffer[ut]=t.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){D.__webglFramebuffer=[];for(let ut=0;ut<y.mipmaps.length;ut++)D.__webglFramebuffer[ut]=t.createFramebuffer()}else D.__webglFramebuffer=t.createFramebuffer();if(Mt)for(let ut=0,Tt=nt.length;ut<Tt;ut++){let Ot=i.get(nt[ut]);if(Ot.__webglTexture===void 0)Ot.__webglTexture=t.createTexture(),a.memory.textures++}if(T.samples>0&&it(T)===!1){D.__webglMultisampledFramebuffer=t.createFramebuffer(),D.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let ut=0;ut<nt.length;ut++){let Tt=nt[ut];D.__webglColorRenderbuffer[ut]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,D.__webglColorRenderbuffer[ut]);let Ot=r.convert(Tt.format,Tt.colorSpace),ot=r.convert(Tt.type),yt=_(Tt.internalFormat,Ot,ot,Tt.colorSpace,T.isXRRenderTarget===!0),Lt=at(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,Lt,yt,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ut,t.RENDERBUFFER,D.__webglColorRenderbuffer[ut])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer)D.__webglDepthRenderbuffer=t.createRenderbuffer(),Ct(D.__webglDepthRenderbuffer,T,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(Y){n.bindTexture(t.TEXTURE_CUBE_MAP,j.__webglTexture),Dt(t.TEXTURE_CUBE_MAP,y);for(let ut=0;ut<6;ut++)if(y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)vt(D.__webglFramebuffer[ut][Tt],T,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Tt);else vt(D.__webglFramebuffer[ut],T,y,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);if(p(y))d(t.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(Mt){for(let ut=0,Tt=nt.length;ut<Tt;ut++){let Ot=nt[ut],ot=i.get(Ot),yt=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)yt=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(yt,ot.__webglTexture),Dt(yt,Ot),vt(D.__webglFramebuffer,T,Ot,t.COLOR_ATTACHMENT0+ut,yt,0),p(Ot))d(yt)}n.unbindTexture()}else{let ut=t.TEXTURE_2D;if(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)ut=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(ut,j.__webglTexture),Dt(ut,y),y.mipmaps&&y.mipmaps.length>0)for(let Tt=0;Tt<y.mipmaps.length;Tt++)vt(D.__webglFramebuffer[Tt],T,y,t.COLOR_ATTACHMENT0,ut,Tt);else vt(D.__webglFramebuffer,T,y,t.COLOR_ATTACHMENT0,ut,0);if(p(y))d(ut);n.unbindTexture()}if(T.depthBuffer)Pt(T)}function Z(T){let y=T.textures;for(let D=0,j=y.length;D<j;D++){let nt=y[D];if(p(nt)){let Y=E(T),Mt=i.get(nt).__webglTexture;n.bindTexture(Y,Mt),d(Y),n.unbindTexture()}}}let K=[],Q=[];function ft(T){if(T.samples>0){if(it(T)===!1){let{textures:y,width:D,height:j}=T,nt=t.COLOR_BUFFER_BIT,Y=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Mt=i.get(T),ut=y.length>1;if(ut)for(let Ot=0;Ot<y.length;Ot++)n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ot,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ot,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer);let Tt=T.texture.mipmaps;if(Tt&&Tt.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Ot=0;Ot<y.length;Ot++){if(T.resolveDepthBuffer){if(T.depthBuffer)nt|=t.DEPTH_BUFFER_BIT;if(T.stencilBuffer&&T.resolveStencilBuffer)nt|=t.STENCIL_BUFFER_BIT}if(ut){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Mt.__webglColorRenderbuffer[Ot]);let ot=i.get(y[Ot]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ot,0)}if(t.blitFramebuffer(0,0,D,j,0,0,D,j,nt,t.NEAREST),c===!0){if(K.length=0,Q.length=0,K.push(t.COLOR_ATTACHMENT0+Ot),T.depthBuffer&&T.resolveDepthBuffer===!1)K.push(Y),Q.push(Y),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Q);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,K)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ut)for(let Ot=0;Ot<y.length;Ot++){n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ot,t.RENDERBUFFER,Mt.__webglColorRenderbuffer[Ot]);let ot=i.get(y[Ot]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Mt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Ot,t.TEXTURE_2D,ot,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){let y=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[y])}}}function at(T){return Math.min(s.maxSamples,T.samples)}function it(T){let y=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Wt(T){let y=a.render.frame;if(l.get(T)!==y)l.set(T,y),T.update()}function Vt(T,y){let{colorSpace:D,format:j,type:nt}=T;if(T.isCompressedTexture===!0||T.isVideoTexture===!0)return y;if(D!==nr&&D!==Si)if(ee.getTransfer(D)===pe){if(j!==bn||nt!==ei)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",D);return y}function qt(T){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement)h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height;else if(typeof VideoFrame<"u"&&T instanceof VideoFrame)h.width=T.displayWidth,h.height=T.displayHeight;else h.width=T.width,h.height=T.height;return h}this.allocateTextureUnit=L,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=w,this.setupRenderTarget=X,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=it}function T_(t,e){function n(i,s=Si){let r,a=ee.getTransfer(s);if(i===ei)return t.UNSIGNED_BYTE;if(i===ko)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ho)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Xh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===qh)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wh)return t.BYTE;if(i===Vh)return t.SHORT;if(i===js)return t.UNSIGNED_SHORT;if(i===zo)return t.INT;if(i===ds)return t.UNSIGNED_INT;if(i===ni)return t.FLOAT;if(i===tr)return t.HALF_FLOAT;if(i===Yh)return t.ALPHA;if(i===Zh)return t.RGB;if(i===bn)return t.RGBA;if(i===xa)return t.DEPTH_COMPONENT;if(i===er)return t.DEPTH_STENCIL;if(i===$h)return t.RED;if(i===Go)return t.RED_INTEGER;if(i===Jh)return t.RG;if(i===Wo)return t.RG_INTEGER;if(i===Vo)return t.RGBA_INTEGER;if(i===ya||i===va||i===Sa||i===Ma)if(a===pe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ya)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ya)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xo||i===qo||i===Yo||i===Zo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$o||i===Jo||i===Ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===$o||i===Jo)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ko)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Qo||i===jo||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jo)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===el)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===il)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===al)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ol)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ll)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hl)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ul)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===fl||i===dl||i===pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===fl)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ml||i===gl||i===_l||i===xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ml)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ps)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,A_=`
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

}`;class tf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new La(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new An({vertexShader:w_,fragmentShader:A_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xt(new un(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ef extends ii{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,c=null,h=null,l=null,u=null,f=null,m=null,g=typeof XRWebGLBinding<"u",x=new tf,p={},d=e.getContextAttributes(),E=null,_=null,M=[],I=[],A=new lt,R=null,F=new ze;F.viewport=new ce;let b=new ze;b.viewport=new ce;let v=[F,b],P=new Jl,k=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pt=M[J];if(pt===void 0)pt=new sr,M[J]=pt;return pt.getTargetRaySpace()},this.getControllerGrip=function(J){let pt=M[J];if(pt===void 0)pt=new sr,M[J]=pt;return pt.getGripSpace()},this.getHand=function(J){let pt=M[J];if(pt===void 0)pt=new sr,M[J]=pt;return pt.getHandSpace()};function B(J){let pt=I.indexOf(J.inputSource);if(pt===-1)return;let ct=M[pt];if(ct!==void 0)ct.update(J.inputSource,J.frame,c||r),ct.dispatchEvent({type:J.type,data:J.inputSource})}function V(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",z);for(let J=0;J<M.length;J++){let pt=I[J];if(pt===null)continue;I[J]=null,M[J].disconnect(pt)}k=null,L=null,x.reset();for(let J in p)delete p[J];t.setRenderTarget(E),f=null,u=null,l=null,i=null,_=null,Gt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){if(s=J,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){if(a=J,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){if(l===null&&g)l=new XRWebGLBinding(i,e);return l},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",V),i.addEventListener("inputsourceschange",z),d.xrCompatible!==!0)await e.makeXRCompatible();if(R=t.getPixelRatio(),t.getSize(A),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ct={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,ct),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new kn(f.framebufferWidth,f.framebufferHeight,{format:bn,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ct=null,vt=null,Ct=null;if(d.depth)Ct=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=d.stencil?er:xa,vt=d.stencil?ps:ds;let tt={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:s};l=this.getBinding(),u=l.createProjectionLayer(tt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new kn(u.textureWidth,u.textureHeight,{format:bn,type:ei,depthTexture:new Pa(u.textureWidth,u.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(a),Gt.setContext(i),Gt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function z(J){for(let pt=0;pt<J.removed.length;pt++){let ct=J.removed[pt],vt=I.indexOf(ct);if(vt>=0)I[vt]=null,M[vt].disconnect(ct)}for(let pt=0;pt<J.added.length;pt++){let ct=J.added[pt],vt=I.indexOf(ct);if(vt===-1){for(let tt=0;tt<M.length;tt++)if(tt>=I.length){I.push(ct),vt=tt;break}else if(I[tt]===null){I[tt]=ct,vt=tt;break}if(vt===-1)break}let Ct=M[vt];if(Ct)Ct.connect(ct)}}let q=new C,H=new C;function dt(J,pt,ct){q.setFromMatrixPosition(pt.matrixWorld),H.setFromMatrixPosition(ct.matrixWorld);let vt=q.distanceTo(H),Ct=pt.projectionMatrix.elements,tt=ct.projectionMatrix.elements,Pt=Ct[14]/(Ct[10]-1),w=Ct[14]/(Ct[10]+1),X=(Ct[9]+1)/Ct[5],Z=(Ct[9]-1)/Ct[5],K=(Ct[8]-1)/Ct[0],Q=(tt[8]+1)/tt[0],ft=Pt*K,at=Pt*Q,it=vt/(-K+Q),Wt=it*-K;if(pt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Wt),J.translateZ(it),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ct[10]===-1)J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{let Vt=Pt+it,qt=w+it,T=ft-Wt,y=at+(vt-Wt),D=X*w/qt*Vt,j=Z*w/qt*Vt;J.projectionMatrix.makePerspective(T,y,D,j,Vt,qt),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ht(J,pt){if(pt===null)J.matrixWorld.copy(J.matrix);else J.matrixWorld.multiplyMatrices(pt.matrixWorld,J.matrix);J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let{near:pt,far:ct}=J;if(x.texture!==null){if(x.depthNear>0)pt=x.depthNear;if(x.depthFar>0)ct=x.depthFar}if(P.near=b.near=F.near=pt,P.far=b.far=F.far=ct,k!==P.near||L!==P.far)i.updateRenderState({depthNear:P.near,depthFar:P.far}),k=P.near,L=P.far;P.layers.mask=J.layers.mask|6,F.layers.mask=P.layers.mask&3,b.layers.mask=P.layers.mask&5;let vt=J.parent,Ct=P.cameras;ht(P,vt);for(let tt=0;tt<Ct.length;tt++)ht(Ct[tt],vt);if(Ct.length===2)dt(P,F,b);else P.projectionMatrix.copy(F.projectionMatrix);It(J,P,vt)};function It(J,pt,ct){if(ct===null)J.matrix.copy(pt.matrixWorld);else J.matrix.copy(ct.matrixWorld),J.matrix.invert(),J.matrix.multiply(pt.matrixWorld);if(J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pt.projectionMatrix),J.projectionMatrixInverse.copy(pt.projectionMatrixInverse),J.isPerspectiveCamera)J.fov=as*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1}this.getCamera=function(){return P},this.getFoveation=function(){if(u===null&&f===null)return;return o},this.setFoveation=function(J){if(o=J,u!==null)u.fixedFoveation=J;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=J},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(J){return p[J]};let Dt=null;function te(J,pt){if(h=pt.getViewerPose(c||r),m=pt,h!==null){let ct=h.views;if(f!==null)t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_);let vt=!1;if(ct.length!==P.cameras.length)P.cameras.length=0,vt=!0;for(let w=0;w<ct.length;w++){let X=ct[w],Z=null;if(f!==null)Z=f.getViewport(X);else{let Q=l.getViewSubImage(u,X);if(Z=Q.viewport,w===0)t.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(_)}let K=v[w];if(K===void 0)K=new ze,K.layers.enable(w),K.viewport=new ce,v[w]=K;if(K.matrix.fromArray(X.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(X.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Z.x,Z.y,Z.width,Z.height),w===0)P.matrix.copy(K.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);if(vt===!0)P.cameras.push(K)}let Ct=i.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){l=n.getBinding();let w=l.getDepthInformation(ct[0]);if(w&&w.isValid&&w.texture)x.init(w,i.renderState)}if(Ct&&Ct.includes("camera-access")&&g){t.state.unbindTexture(),l=n.getBinding();for(let w=0;w<ct.length;w++){let X=ct[w].camera;if(X){let Z=p[X];if(!Z)Z=new La,p[X]=Z;let K=l.getCameraImage(X);Z.sourceTexture=K}}}}for(let ct=0;ct<M.length;ct++){let vt=I[ct],Ct=M[ct];if(vt!==null&&Ct!==void 0)Ct.update(vt,pt,c||r)}if(Dt)Dt(J,pt);if(pt.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:pt});m=null}let Gt=new Vu;Gt.setAnimationLoop(te),this.setAnimationLoop=function(J){Dt=J},this.dispose=function(){}}}var Ri=new qe,R_=new re;function C_(t,e){function n(p,d){if(p.matrixAutoUpdate===!0)p.updateMatrix();d.value.copy(p.matrix)}function i(p,d){if(d.color.getRGB(p.fogColor.value,Cl(t)),d.isFog)p.fogNear.value=d.near,p.fogFar.value=d.far;else if(d.isFogExp2)p.fogDensity.value=d.density}function s(p,d,E,_,M){if(d.isMeshBasicMaterial)r(p,d);else if(d.isMeshLambertMaterial)r(p,d);else if(d.isMeshToonMaterial)r(p,d),u(p,d);else if(d.isMeshPhongMaterial)r(p,d),l(p,d);else if(d.isMeshStandardMaterial){if(r(p,d),f(p,d),d.isMeshPhysicalMaterial)m(p,d,M)}else if(d.isMeshMatcapMaterial)r(p,d),g(p,d);else if(d.isMeshDepthMaterial)r(p,d);else if(d.isMeshDistanceMaterial)r(p,d),x(p,d);else if(d.isMeshNormalMaterial)r(p,d);else if(d.isLineBasicMaterial){if(a(p,d),d.isLineDashedMaterial)o(p,d)}else if(d.isPointsMaterial)c(p,d,E,_);else if(d.isSpriteMaterial)h(p,d);else if(d.isShadowMaterial)p.color.value.copy(d.color),p.opacity.value=d.opacity;else if(d.isShaderMaterial)d.uniformsNeedUpdate=!1}function r(p,d){if(p.opacity.value=d.opacity,d.color)p.diffuse.value.copy(d.color);if(d.emissive)p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity);if(d.map)p.map.value=d.map,n(d.map,p.mapTransform);if(d.alphaMap)p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform);if(d.bumpMap){if(p.bumpMap.value=d.bumpMap,n(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===We)p.bumpScale.value*=-1}if(d.normalMap){if(p.normalMap.value=d.normalMap,n(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===We)p.normalScale.value.negate()}if(d.displacementMap)p.displacementMap.value=d.displacementMap,n(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias;if(d.emissiveMap)p.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,p.emissiveMapTransform);if(d.specularMap)p.specularMap.value=d.specularMap,n(d.specularMap,p.specularMapTransform);if(d.alphaTest>0)p.alphaTest.value=d.alphaTest;let E=e.get(d),{envMap:_,envMapRotation:M}=E;if(_){if(p.envMap.value=_,Ri.copy(M),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1)Ri.y*=-1,Ri.z*=-1;p.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(Ri)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio}if(d.lightMap)p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,p.lightMapTransform);if(d.aoMap)p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,p.aoMapTransform)}function a(p,d){if(p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map)p.map.value=d.map,n(d.map,p.mapTransform)}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,E,_){if(p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*E,p.scale.value=_*0.5,d.map)p.map.value=d.map,n(d.map,p.uvTransform);if(d.alphaMap)p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform);if(d.alphaTest>0)p.alphaTest.value=d.alphaTest}function h(p,d){if(p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map)p.map.value=d.map,n(d.map,p.mapTransform);if(d.alphaMap)p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform);if(d.alphaTest>0)p.alphaTest.value=d.alphaTest}function l(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,0.0001)}function u(p,d){if(d.gradientMap)p.gradientMap.value=d.gradientMap}function f(p,d){if(p.metalness.value=d.metalness,d.metalnessMap)p.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=d.roughness,d.roughnessMap)p.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,p.roughnessMapTransform);if(d.envMap)p.envMapIntensity.value=d.envMapIntensity}function m(p,d,E){if(p.ior.value=d.ior,d.sheen>0){if(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap)p.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,p.sheenColorMapTransform);if(d.sheenRoughnessMap)p.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(d.clearcoat>0){if(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap)p.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,p.clearcoatMapTransform);if(d.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(d.clearcoatNormalMap){if(p.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===We)p.clearcoatNormalScale.value.negate()}}if(d.dispersion>0)p.dispersion.value=d.dispersion;if(d.iridescence>0){if(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap)p.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,p.iridescenceMapTransform);if(d.iridescenceThicknessMap)p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(d.transmission>0){if(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap)p.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=d.thickness,d.thicknessMap)p.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)}if(d.anisotropy>0){if(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap)p.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap)p.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,p.specularColorMapTransform);if(d.specularIntensityMap)p.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,p.specularIntensityMapTransform)}function g(p,d){if(d.matcap)p.matcap.value=d.matcap}function x(p,d){let E=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function I_(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,_){let M=_.program;i.uniformBlockBinding(E,M)}function h(E,_){let M=s[E.id];if(M===void 0)g(E),M=l(E),s[E.id]=M,E.addEventListener("dispose",p);let I=_.program;i.updateUBOMapping(E,I);let A=e.render.frame;if(r[E.id]!==A)f(E),r[E.id]=A}function l(E){let _=u();E.__bindingPointIndex=_;let M=t.createBuffer(),{__size:I,usage:A}=E;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,I,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,M),M}function u(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let _=s[E.id],{uniforms:M,__cache:I}=E;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,R=M.length;A<R;A++){let F=Array.isArray(M[A])?M[A]:[M[A]];for(let b=0,v=F.length;b<v;b++){let P=F[b];if(m(P,A,b,I)===!0){let k=P.__offset,L=Array.isArray(P.value)?P.value:[P.value],B=0;for(let V=0;V<L.length;V++){let z=L[V],q=x(z);if(typeof z==="number"||typeof z==="boolean")P.__data[0]=z,t.bufferSubData(t.UNIFORM_BUFFER,k+B,P.__data);else if(z.isMatrix3)P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0;else z.toArray(P.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT}t.bufferSubData(t.UNIFORM_BUFFER,k,P.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function m(E,_,M,I){let A=E.value,R=_+"_"+M;if(I[R]===void 0){if(typeof A==="number"||typeof A==="boolean")I[R]=A;else I[R]=A.clone();return!0}else{let F=I[R];if(typeof A==="number"||typeof A==="boolean"){if(F!==A)return I[R]=A,!0}else if(F.equals(A)===!1)return F.copy(A),!0}return!1}function g(E){let _=E.uniforms,M=0,I=16;for(let R=0,F=_.length;R<F;R++){let b=Array.isArray(_[R])?_[R]:[_[R]];for(let v=0,P=b.length;v<P;v++){let k=b[v],L=Array.isArray(k.value)?k.value:[k.value];for(let B=0,V=L.length;B<V;B++){let z=L[B],q=x(z),H=M%I,dt=H%q.boundary,ht=H+dt;if(M+=dt,ht!==0&&I-ht<q.storage)M+=I-ht;k.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=q.storage}}}let A=M%I;if(A>0)M+=I-A;return E.__size=M,E.__cache={},this}function x(E){let _={boundary:0,storage:0};if(typeof E==="number"||typeof E==="boolean")_.boundary=4,_.storage=4;else if(E.isVector2)_.boundary=8,_.storage=8;else if(E.isVector3||E.isColor)_.boundary=16,_.storage=12;else if(E.isVector4)_.boundary=16,_.storage=16;else if(E.isMatrix3)_.boundary=48,_.storage=48;else if(E.isMatrix4)_.boundary=64,_.storage=64;else if(E.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E);return _}function p(E){let _=E.target;_.removeEventListener("dispose",p);let M=a.indexOf(_.__bindingPointIndex);a.splice(M,1),t.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let E in s)t.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:h,dispose:d}}class lc{constructor(t={}){let{canvas:e=ou(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:l=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,d=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,M=!1;this._outputColorSpace=En;let I=0,A=0,R=null,F=-1,b=null,v=new ce,P=new ce,k=null,L=new Yt(0),B=0,{width:V,height:z}=e,q=1,H=null,dt=null,ht=new ce(0,0,V,z),It=new ce(0,0,V,z),Dt=!1,te=new ar,Gt=!1,J=!1,pt=new re,ct=new C,vt=new ce,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function Pt(){return R===null?q:1}let w=n;function X(S,N){return e.getContext(S,N)}try{let S={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${oh}`);if(e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),w===null){if(w=X("webgl2",S),w===null)if(X("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Z,K,Q,ft,at,it,Wt,Vt,qt,T,y,D,j,nt,Y,Mt,ut,Tt,Ot,ot,yt,Lt,Ut,St;function $t(){if(Z=new Zm(w),Z.init(),Lt=new T_(w,Z),K=new Hm(w,Z,t,Lt),Q=new b_(w,Z),K.reversedDepthBuffer&&u)Q.buffers.depth.setReversed(!0);ft=new Km(w),at=new h_,it=new E_(w,Z,Q,at,K,Lt,ft),Wt=new Wm(_),Vt=new Ym(_),qt=new i0(w),Ut=new zm(w,qt),T=new $m(w,qt,ft,Ut),y=new jm(w,T,qt,ft),Ot=new Qm(w,K,it),Mt=new Gm(at),D=new c_(_,Wt,Vt,Z,K,Ut,Mt),j=new C_(_,at),nt=new f_,Y=new x_(Z),Tt=new Bm(_,Wt,Vt,Q,y,f,o),ut=new S_(_,y,K),St=new I_(w,ft,K,Q),ot=new km(w,Z,ft),yt=new Jm(w,Z,ft),ft.programs=D.programs,_.capabilities=K,_.extensions=Z,_.properties=at,_.renderLists=nt,_.shadowMap=ut,_.state=Q,_.info=ft}$t();let U=new ef(_,w);this.xr=U,this.getContext=function(){return w},this.getContextAttributes=function(){return w.getContextAttributes()},this.forceContextLoss=function(){let S=Z.get("WEBGL_lose_context");if(S)S.loseContext()},this.forceContextRestore=function(){let S=Z.get("WEBGL_lose_context");if(S)S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){if(S===void 0)return;q=S,this.setSize(V,z,!1)},this.getSize=function(S){return S.set(V,z)},this.setSize=function(S,N,G=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(V=S,z=N,e.width=Math.floor(S*q),e.height=Math.floor(N*q),G===!0)e.style.width=S+"px",e.style.height=N+"px";this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(V*q,z*q).floor()},this.setDrawingBufferSize=function(S,N,G){V=S,z=N,q=G,e.width=Math.floor(S*G),e.height=Math.floor(N*G),this.setViewport(0,0,S,N)},this.getCurrentViewport=function(S){return S.copy(v)},this.getViewport=function(S){return S.copy(ht)},this.setViewport=function(S,N,G,W){if(S.isVector4)ht.set(S.x,S.y,S.z,S.w);else ht.set(S,N,G,W);Q.viewport(v.copy(ht).multiplyScalar(q).round())},this.getScissor=function(S){return S.copy(It)},this.setScissor=function(S,N,G,W){if(S.isVector4)It.set(S.x,S.y,S.z,S.w);else It.set(S,N,G,W);Q.scissor(P.copy(It).multiplyScalar(q).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(S){Q.setScissorTest(Dt=S)},this.setOpaqueSort=function(S){H=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,G=!0){let W=0;if(S){let O=!1;if(R!==null){let rt=R.texture.format;O=rt===Vo||rt===Wo||rt===Go}if(O){let rt=R.texture.type,xt=rt===ei||rt===ds||rt===js||rt===ps||rt===ko||rt===Ho,wt=Tt.getClearColor(),bt=Tt.getClearAlpha(),{r:Bt,g:zt,b:Nt}=wt;if(xt)m[0]=Bt,m[1]=zt,m[2]=Nt,m[3]=bt,w.clearBufferuiv(w.COLOR,0,m);else g[0]=Bt,g[1]=zt,g[2]=Nt,g[3]=bt,w.clearBufferiv(w.COLOR,0,g)}else W|=w.COLOR_BUFFER_BIT}if(N)W|=w.DEPTH_BUFFER_BIT;if(G)W|=w.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);w.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Tt.dispose(),nt.dispose(),Y.dispose(),at.dispose(),Wt.dispose(),Vt.dispose(),y.dispose(),Ut.dispose(),St.dispose(),D.dispose(),U.dispose(),U.removeEventListener("sessionstart",_n),U.removeEventListener("sessionend",xn),di.stop()};function _t(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let S=ft.autoReset,N=ut.enabled,G=ut.autoUpdate,W=ut.needsUpdate,O=ut.type;$t(),ft.autoReset=S,ut.enabled=N,ut.autoUpdate=G,ut.needsUpdate=W,ut.type=O}function Et(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function st(S){let N=S.target;N.removeEventListener("dispose",st),et(N)}function et(S){At(S),at.remove(S)}function At(S){let N=at.get(S).programs;if(N!==void 0){if(N.forEach(function(G){D.releaseProgram(G)}),S.isShaderMaterial)D.releaseShaderCache(S)}}this.renderBufferDirect=function(S,N,G,W,O,rt){if(N===null)N=Ct;let xt=O.isMesh&&O.matrixWorld.determinant()<0,wt=If(S,N,G,W,O);Q.setMaterial(W,xt);let bt=G.index,Bt=1;if(W.wireframe===!0){if(bt=T.getWireframeAttribute(G),bt===void 0)return;Bt=2}let zt=G.drawRange,Nt=G.attributes.position,Kt=zt.start*Bt,ue=(zt.start+zt.count)*Bt;if(rt!==null)Kt=Math.max(Kt,rt.start*Bt),ue=Math.min(ue,(rt.start+rt.count)*Bt);if(bt!==null)Kt=Math.max(Kt,0),ue=Math.min(ue,bt.count);else if(Nt!==void 0&&Nt!==null)Kt=Math.max(Kt,0),ue=Math.min(ue,Nt.count);let Me=ue-Kt;if(Me<0||Me===1/0)return;Ut.setup(O,W,wt,G,bt);let me,de=ot;if(bt!==null)me=qt.get(bt),de=yt,de.setIndex(me);if(O.isMesh)if(W.wireframe===!0)Q.setLineWidth(W.wireframeLinewidth*Pt()),de.setMode(w.LINES);else de.setMode(w.TRIANGLES);else if(O.isLine){let Ft=W.linewidth;if(Ft===void 0)Ft=1;if(Q.setLineWidth(Ft*Pt()),O.isLineSegments)de.setMode(w.LINES);else if(O.isLineLoop)de.setMode(w.LINE_LOOP);else de.setMode(w.LINE_STRIP)}else if(O.isPoints)de.setMode(w.POINTS);else if(O.isSprite)de.setMode(w.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(!Z.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ft,_multiDrawCounts:ge,_multiDrawCount:ne}=O,Ze=bt?qt.get(bt).bytesPerElement:1,Hi=at.get(W).currentProgram.getUniforms();for(let $e=0;$e<ne;$e++)Hi.setValue(w,"_gl_DrawID",$e),de.render(Ft[$e]/Ze,ge[$e])}else de.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else if(O.isInstancedMesh)de.renderInstances(Kt,Me,O.count);else if(G.isInstancedBufferGeometry){let Ft=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,ge=Math.min(G.instanceCount,Ft);de.renderInstances(Kt,Me,ge)}else de.render(Kt,Me)};function kt(S,N,G){if(S.transparent===!0&&S.side===Mn&&S.forceSinglePass===!1)S.side=We,S.needsUpdate=!0,Lr(S,N,G),S.side=cs,S.needsUpdate=!0,Lr(S,N,G),S.side=Mn;else Lr(S,N,G)}this.compile=function(S,N,G=null){if(G===null)G=S;if(p=Y.get(G),p.init(N),E.push(p),G.traverseVisible(function(O){if(O.isLight&&O.layers.test(N.layers)){if(p.pushLight(O),O.castShadow)p.pushShadow(O)}}),S!==G)S.traverseVisible(function(O){if(O.isLight&&O.layers.test(N.layers)){if(p.pushLight(O),O.castShadow)p.pushShadow(O)}});p.setupLights();let W=new Set;return S.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let rt=O.material;if(rt)if(Array.isArray(rt))for(let xt=0;xt<rt.length;xt++){let wt=rt[xt];kt(wt,G,O),W.add(wt)}else kt(rt,G,O),W.add(rt)}),p=E.pop(),W},this.compileAsync=function(S,N,G=null){let W=this.compile(S,N,G);return new Promise((O)=>{function rt(){if(W.forEach(function(xt){if(at.get(xt).currentProgram.isReady())W.delete(xt)}),W.size===0){O(S);return}setTimeout(rt,10)}if(Z.get("KHR_parallel_shader_compile")!==null)rt();else setTimeout(rt,10)})};let fe=null;function he(S){if(fe)fe(S)}function _n(){di.stop()}function xn(){di.start()}let di=new Vu;if(di.setAnimationLoop(he),typeof self<"u")di.setContext(self);this.setAnimationLoop=function(S){fe=S,U.setAnimationLoop(S),S===null?di.stop():di.start()},U.addEventListener("sessionstart",_n),U.addEventListener("sessionend",xn),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(N.parent===null&&N.matrixWorldAutoUpdate===!0)N.updateMatrixWorld();if(U.enabled===!0&&U.isPresenting===!0){if(U.cameraAutoUpdate===!0)U.updateCamera(N);N=U.getCamera()}if(S.isScene===!0)S.onBeforeRender(_,S,N,R);if(p=Y.get(S,E.length),p.init(N),E.push(p),pt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),te.setFromProjectionMatrix(pt,Ml,N.reversedDepth),J=this.localClippingEnabled,Gt=Mt.init(this.clippingPlanes,J),x=nt.get(S,d.length),x.init(),d.push(x),U.enabled===!0&&U.isPresenting===!0){let rt=_.xr.getDepthSensingMesh();if(rt!==null)no(rt,N,-1/0,_.sortObjects)}if(no(S,N,0,_.sortObjects),x.finish(),_.sortObjects===!0)x.sort(H,dt);if(tt=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,tt)Tt.addToRenderList(x,S);if(this.info.render.frame++,Gt===!0)Mt.beginShadows();let G=p.state.shadowsArray;if(ut.render(G,S,N),Gt===!0)Mt.endShadows();if(this.info.autoReset===!0)this.info.reset();let W=x.opaque,O=x.transmissive;if(p.setupLights(),N.isArrayCamera){let rt=N.cameras;if(O.length>0)for(let xt=0,wt=rt.length;xt<wt;xt++){let bt=rt[xt];Rc(W,O,S,bt)}if(tt)Tt.render(S);for(let xt=0,wt=rt.length;xt<wt;xt++){let bt=rt[xt];Ac(x,S,bt,bt.viewport)}}else{if(O.length>0)Rc(W,O,S,N);if(tt)Tt.render(S);Ac(x,S,N)}if(R!==null&&A===0)it.updateMultisampleRenderTarget(R),it.updateRenderTargetMipmap(R);if(S.isScene===!0)S.onAfterRender(_,S,N);if(Ut.resetDefaultState(),F=-1,b=null,E.pop(),E.length>0){if(p=E[E.length-1],Gt===!0)Mt.setGlobalState(_.clippingPlanes,p.state.camera)}else p=null;if(d.pop(),d.length>0)x=d[d.length-1];else x=null};function no(S,N,G,W){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)G=S.renderOrder;else if(S.isLOD){if(S.autoUpdate===!0)S.update(N)}else if(S.isLight){if(p.pushLight(S),S.castShadow)p.pushShadow(S)}else if(S.isSprite){if(!S.frustumCulled||te.intersectsSprite(S)){if(W)vt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(pt);let xt=y.update(S),wt=S.material;if(wt.visible)x.push(S,xt,wt,G,vt.z,null)}}else if(S.isMesh||S.isLine||S.isPoints){if(!S.frustumCulled||te.intersectsObject(S)){let xt=y.update(S),wt=S.material;if(W){if(S.boundingSphere!==void 0){if(S.boundingSphere===null)S.computeBoundingSphere();vt.copy(S.boundingSphere.center)}else{if(xt.boundingSphere===null)xt.computeBoundingSphere();vt.copy(xt.boundingSphere.center)}vt.applyMatrix4(S.matrixWorld).applyMatrix4(pt)}if(Array.isArray(wt)){let bt=xt.groups;for(let Bt=0,zt=bt.length;Bt<zt;Bt++){let Nt=bt[Bt],Kt=wt[Nt.materialIndex];if(Kt&&Kt.visible)x.push(S,xt,Kt,G,vt.z,Nt)}}else if(wt.visible)x.push(S,xt,wt,G,vt.z,null)}}}let rt=S.children;for(let xt=0,wt=rt.length;xt<wt;xt++)no(rt[xt],N,G,W)}function Ac(S,N,G,W){let{opaque:O,transmissive:rt,transparent:xt}=S;if(p.setupLightsView(G),Gt===!0)Mt.setGlobalState(_.clippingPlanes,G);if(W)Q.viewport(v.copy(W));if(O.length>0)Pr(O,N,G);if(rt.length>0)Pr(rt,N,G);if(xt.length>0)Pr(xt,N,G);Q.buffers.depth.setTest(!0),Q.buffers.depth.setMask(!0),Q.buffers.color.setMask(!0),Q.setPolygonOffset(!1)}function Rc(S,N,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(p.state.transmissionRenderTarget[W.id]===void 0)p.state.transmissionRenderTarget[W.id]=new kn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?tr:ei,minFilter:fs,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace});let rt=p.state.transmissionRenderTarget[W.id],xt=W.viewport||v;rt.setSize(xt.z*_.transmissionResolutionScale,xt.w*_.transmissionResolutionScale);let wt=_.getRenderTarget(),bt=_.getActiveCubeFace(),Bt=_.getActiveMipmapLevel();if(_.setRenderTarget(rt),_.getClearColor(L),B=_.getClearAlpha(),B<1)_.setClearColor(16777215,0.5);if(_.clear(),tt)Tt.render(G);let zt=_.toneMapping;_.toneMapping=Bn;let Nt=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(p.setupLightsView(W),Gt===!0)Mt.setGlobalState(_.clippingPlanes,W);if(Pr(S,G,W),it.updateMultisampleRenderTarget(rt),it.updateRenderTargetMipmap(rt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let ue=0,Me=N.length;ue<Me;ue++){let me=N[ue],{object:de,geometry:Ft,material:ge,group:ne}=me;if(ge.side===Mn&&de.layers.test(W.layers)){let Ze=ge.side;ge.side=We,ge.needsUpdate=!0,Cc(de,G,W,Ft,ge,ne),ge.side=Ze,ge.needsUpdate=!0,Kt=!0}}if(Kt===!0)it.updateMultisampleRenderTarget(rt),it.updateRenderTargetMipmap(rt)}if(_.setRenderTarget(wt,bt,Bt),_.setClearColor(L,B),Nt!==void 0)W.viewport=Nt;_.toneMapping=zt}function Pr(S,N,G){let W=N.isScene===!0?N.overrideMaterial:null;for(let O=0,rt=S.length;O<rt;O++){let xt=S[O],{object:wt,geometry:bt,group:Bt,material:zt}=xt;if(zt.allowOverride===!0&&W!==null)zt=W;if(wt.layers.test(G.layers))Cc(wt,N,G,bt,zt,Bt)}}function Cc(S,N,G,W,O,rt){if(S.onBeforeRender(_,N,G,W,O,rt),S.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),O.onBeforeRender(_,N,G,W,S,rt),O.transparent===!0&&O.side===Mn&&O.forceSinglePass===!1)O.side=We,O.needsUpdate=!0,_.renderBufferDirect(G,N,W,O,S,rt),O.side=cs,O.needsUpdate=!0,_.renderBufferDirect(G,N,W,O,S,rt),O.side=Mn;else _.renderBufferDirect(G,N,W,O,S,rt);S.onAfterRender(_,N,G,W,O,rt)}function Lr(S,N,G){if(N.isScene!==!0)N=Ct;let W=at.get(S),O=p.state.lights,rt=p.state.shadowsArray,xt=O.state.version,wt=D.getParameters(S,O.state,rt,N,G),bt=D.getProgramCacheKey(wt),Bt=W.programs;if(W.environment=S.isMeshStandardMaterial?N.environment:null,W.fog=N.fog,W.envMap=(S.isMeshStandardMaterial?Vt:Wt).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Bt===void 0)S.addEventListener("dispose",st),Bt=new Map,W.programs=Bt;let zt=Bt.get(bt);if(zt!==void 0){if(W.currentProgram===zt&&W.lightsStateVersion===xt)return Pc(S,wt),zt}else wt.uniforms=D.getUniforms(S),S.onBeforeCompile(wt,_),zt=D.acquireProgram(wt,bt),Bt.set(bt,zt),W.uniforms=wt.uniforms;let Nt=W.uniforms;if(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)Nt.clippingPlanes=Mt.uniform;if(Pc(S,wt),W.needsLights=Lf(S),W.lightsStateVersion=xt,W.needsLights)Nt.ambientLightColor.value=O.state.ambient,Nt.lightProbe.value=O.state.probe,Nt.directionalLights.value=O.state.directional,Nt.directionalLightShadows.value=O.state.directionalShadow,Nt.spotLights.value=O.state.spot,Nt.spotLightShadows.value=O.state.spotShadow,Nt.rectAreaLights.value=O.state.rectArea,Nt.ltc_1.value=O.state.rectAreaLTC1,Nt.ltc_2.value=O.state.rectAreaLTC2,Nt.pointLights.value=O.state.point,Nt.pointLightShadows.value=O.state.pointShadow,Nt.hemisphereLights.value=O.state.hemi,Nt.directionalShadowMap.value=O.state.directionalShadowMap,Nt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Nt.spotShadowMap.value=O.state.spotShadowMap,Nt.spotLightMatrix.value=O.state.spotLightMatrix,Nt.spotLightMap.value=O.state.spotLightMap,Nt.pointShadowMap.value=O.state.pointShadowMap,Nt.pointShadowMatrix.value=O.state.pointShadowMatrix;return W.currentProgram=zt,W.uniformsList=null,zt}function Ic(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=fr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Pc(S,N){let G=at.get(S);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function If(S,N,G,W,O){if(N.isScene!==!0)N=Ct;it.resetTextureUnits();let rt=N.fog,xt=W.isMeshStandardMaterial?N.environment:null,wt=R===null?_.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:nr,bt=(W.isMeshStandardMaterial?Vt:Wt).get(W.envMap||xt),Bt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Nt=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,ue=!!G.morphAttributes.color,Me=Bn;if(W.toneMapped){if(R===null||R.isXRRenderTarget===!0)Me=_.toneMapping}let me=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,de=me!==void 0?me.length:0,Ft=at.get(W),ge=p.state.lights;if(Gt===!0){if(J===!0||S!==b){let He=S===b&&W.id===F;Mt.setState(W,S,He)}}let ne=!1;if(W.version===Ft.__version){if(Ft.needsLights&&Ft.lightsStateVersion!==ge.state.version)ne=!0;else if(Ft.outputColorSpace!==wt)ne=!0;else if(O.isBatchedMesh&&Ft.batching===!1)ne=!0;else if(!O.isBatchedMesh&&Ft.batching===!0)ne=!0;else if(O.isBatchedMesh&&Ft.batchingColor===!0&&O.colorTexture===null)ne=!0;else if(O.isBatchedMesh&&Ft.batchingColor===!1&&O.colorTexture!==null)ne=!0;else if(O.isInstancedMesh&&Ft.instancing===!1)ne=!0;else if(!O.isInstancedMesh&&Ft.instancing===!0)ne=!0;else if(O.isSkinnedMesh&&Ft.skinning===!1)ne=!0;else if(!O.isSkinnedMesh&&Ft.skinning===!0)ne=!0;else if(O.isInstancedMesh&&Ft.instancingColor===!0&&O.instanceColor===null)ne=!0;else if(O.isInstancedMesh&&Ft.instancingColor===!1&&O.instanceColor!==null)ne=!0;else if(O.isInstancedMesh&&Ft.instancingMorph===!0&&O.morphTexture===null)ne=!0;else if(O.isInstancedMesh&&Ft.instancingMorph===!1&&O.morphTexture!==null)ne=!0;else if(Ft.envMap!==bt)ne=!0;else if(W.fog===!0&&Ft.fog!==rt)ne=!0;else if(Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Mt.numPlanes||Ft.numIntersection!==Mt.numIntersection))ne=!0;else if(Ft.vertexAlphas!==Bt)ne=!0;else if(Ft.vertexTangents!==zt)ne=!0;else if(Ft.morphTargets!==Nt)ne=!0;else if(Ft.morphNormals!==Kt)ne=!0;else if(Ft.morphColors!==ue)ne=!0;else if(Ft.toneMapping!==Me)ne=!0;else if(Ft.morphTargetsCount!==de)ne=!0}else ne=!0,Ft.__version=W.version;let Ze=Ft.currentProgram;if(ne===!0)Ze=Lr(W,N,O);let Hi=!1,$e=!1,Rs=!1,_e=Ze.getUniforms(),tn=Ft.uniforms;if(Q.useProgram(Ze.program))Hi=!0,$e=!0,Rs=!0;if(W.id!==F)F=W.id,$e=!0;if(Hi||b!==S){if(Q.buffers.depth.getReversed()&&S.reversedDepth!==!0)S._reversedDepth=!0,S.updateProjectionMatrix();_e.setValue(w,"projectionMatrix",S.projectionMatrix),_e.setValue(w,"viewMatrix",S.matrixWorldInverse);let Ve=_e.map.cameraPosition;if(Ve!==void 0)Ve.setValue(w,ct.setFromMatrixPosition(S.matrixWorld));if(K.logarithmicDepthBuffer)_e.setValue(w,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)_e.setValue(w,"isOrthographic",S.isOrthographicCamera===!0);if(b!==S)b=S,$e=!0,Rs=!0}if(O.isSkinnedMesh){_e.setOptional(w,O,"bindMatrix"),_e.setOptional(w,O,"bindMatrixInverse");let He=O.skeleton;if(He){if(He.boneTexture===null)He.computeBoneTexture();_e.setValue(w,"boneTexture",He.boneTexture,it)}}if(O.isBatchedMesh){if(_e.setOptional(w,O,"batchingTexture"),_e.setValue(w,"batchingTexture",O._matricesTexture,it),_e.setOptional(w,O,"batchingIdTexture"),_e.setValue(w,"batchingIdTexture",O._indirectTexture,it),_e.setOptional(w,O,"batchingColorTexture"),O._colorsTexture!==null)_e.setValue(w,"batchingColorTexture",O._colorsTexture,it)}let en=G.morphAttributes;if(en.position!==void 0||en.normal!==void 0||en.color!==void 0)Ot.update(O,G,Ze);if($e||Ft.receiveShadow!==O.receiveShadow)Ft.receiveShadow=O.receiveShadow,_e.setValue(w,"receiveShadow",O.receiveShadow);if(W.isMeshGouraudMaterial&&W.envMap!==null)tn.envMap.value=bt,tn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1;if(W.isMeshStandardMaterial&&W.envMap===null&&N.environment!==null)tn.envMapIntensity.value=N.environmentIntensity;if($e){if(_e.setValue(w,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights)Pf(tn,Rs);if(rt&&W.fog===!0)j.refreshFogUniforms(tn,rt);j.refreshMaterialUniforms(tn,W,q,z,p.state.transmissionRenderTarget[S.id]),fr.upload(w,Ic(Ft),tn,it)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)fr.upload(w,Ic(Ft),tn,it),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)_e.setValue(w,"center",O.center);if(_e.setValue(w,"modelViewMatrix",O.modelViewMatrix),_e.setValue(w,"normalMatrix",O.normalMatrix),_e.setValue(w,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let He=W.uniformsGroups;for(let Ve=0,io=He.length;Ve<io;Ve++){let pi=He[Ve];St.update(pi,Ze),St.bind(pi,Ze)}}return Ze}function Pf(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Lf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,N,G){let W=at.get(S);if(W.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;at.get(S.texture).__webglTexture=N,at.get(S.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let G=at.get(S);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};let Uf=w.createFramebuffer();this.setRenderTarget=function(S,N=0,G=0){R=S,I=N,A=G;let W=!0,O=null,rt=!1,xt=!1;if(S){let bt=at.get(S);if(bt.__useDefaultFramebuffer!==void 0)Q.bindFramebuffer(w.FRAMEBUFFER,null),W=!1;else if(bt.__webglFramebuffer===void 0)it.setupRenderTarget(S);else if(bt.__hasExternalTextures)it.rebindTextures(S,at.get(S.texture).__webglTexture,at.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Nt=S.depthTexture;if(bt.__boundDepthTexture!==Nt){if(Nt!==null&&at.has(Nt)&&(S.width!==Nt.image.width||S.height!==Nt.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(S)}}let Bt=S.texture;if(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)xt=!0;let zt=at.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget){if(Array.isArray(zt[N]))O=zt[N][G];else O=zt[N];rt=!0}else if(S.samples>0&&it.useMultisampledRTT(S)===!1)O=at.get(S).__webglMultisampledFramebuffer;else if(Array.isArray(zt))O=zt[G];else O=zt;v.copy(S.viewport),P.copy(S.scissor),k=S.scissorTest}else v.copy(ht).multiplyScalar(q).floor(),P.copy(It).multiplyScalar(q).floor(),k=Dt;if(G!==0)O=Uf;if(Q.bindFramebuffer(w.FRAMEBUFFER,O)&&W)Q.drawBuffers(S,O);if(Q.viewport(v),Q.scissor(P),Q.setScissorTest(k),rt){let bt=at.get(S.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_CUBE_MAP_POSITIVE_X+N,bt.__webglTexture,G)}else if(xt){let bt=N;for(let Bt=0;Bt<S.textures.length;Bt++){let zt=at.get(S.textures[Bt]);w.framebufferTextureLayer(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0+Bt,zt.__webglTexture,G,bt)}}else if(S!==null&&G!==0){let bt=at.get(S.texture);w.framebufferTexture2D(w.FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,bt.__webglTexture,G)}F=-1},this.readRenderTargetPixels=function(S,N,G,W,O,rt,xt,wt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=at.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0)bt=bt[xt];if(bt){Q.bindFramebuffer(w.FRAMEBUFFER,bt);try{let Bt=S.textures[wt],{format:zt,type:Nt}=Bt;if(!K.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(N>=0&&N<=S.width-W&&(G>=0&&G<=S.height-O)){if(S.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+wt);w.readPixels(N,G,W,O,Lt.convert(zt),Lt.convert(Nt),rt)}}finally{let Bt=R!==null?at.get(R).__webglFramebuffer:null;Q.bindFramebuffer(w.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(S,N,G,W,O,rt,xt,wt=0){if(!(S&&S.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=at.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xt!==void 0)bt=bt[xt];if(bt)if(N>=0&&N<=S.width-W&&(G>=0&&G<=S.height-O)){Q.bindFramebuffer(w.FRAMEBUFFER,bt);let Bt=S.textures[wt],{format:zt,type:Nt}=Bt;if(!K.textureFormatReadable(zt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Nt))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Kt=w.createBuffer();if(w.bindBuffer(w.PIXEL_PACK_BUFFER,Kt),w.bufferData(w.PIXEL_PACK_BUFFER,rt.byteLength,w.STREAM_READ),S.textures.length>1)w.readBuffer(w.COLOR_ATTACHMENT0+wt);w.readPixels(N,G,W,O,Lt.convert(zt),Lt.convert(Nt),0);let ue=R!==null?at.get(R).__webglFramebuffer:null;Q.bindFramebuffer(w.FRAMEBUFFER,ue);let Me=w.fenceSync(w.SYNC_GPU_COMMANDS_COMPLETE,0);return w.flush(),await lu(w,Me,4),w.bindBuffer(w.PIXEL_PACK_BUFFER,Kt),w.getBufferSubData(w.PIXEL_PACK_BUFFER,0,rt),w.deleteBuffer(Kt),w.deleteSync(Me),rt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,G=0){let W=Math.pow(2,-G),O=Math.floor(S.image.width*W),rt=Math.floor(S.image.height*W),xt=N!==null?N.x:0,wt=N!==null?N.y:0;it.setTexture2D(S,0),w.copyTexSubImage2D(w.TEXTURE_2D,G,0,0,xt,wt,O,rt),Q.unbindTexture()};let Df=w.createFramebuffer(),Nf=w.createFramebuffer();if(this.copyTextureToTexture=function(S,N,G=null,W=null,O=0,rt=null){if(rt===null)if(O!==0)os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=O,O=0;else rt=0;let xt,wt,bt,Bt,zt,Nt,Kt,ue,Me,me=S.isCompressedTexture?S.mipmaps[rt]:S.image;if(G!==null)xt=G.max.x-G.min.x,wt=G.max.y-G.min.y,bt=G.isBox3?G.max.z-G.min.z:1,Bt=G.min.x,zt=G.min.y,Nt=G.isBox3?G.min.z:0;else{let en=Math.pow(2,-O);if(xt=Math.floor(me.width*en),wt=Math.floor(me.height*en),S.isDataArrayTexture)bt=me.depth;else if(S.isData3DTexture)bt=Math.floor(me.depth*en);else bt=1;Bt=0,zt=0,Nt=0}if(W!==null)Kt=W.x,ue=W.y,Me=W.z;else Kt=0,ue=0,Me=0;let de=Lt.convert(N.format),Ft=Lt.convert(N.type),ge;if(N.isData3DTexture)it.setTexture3D(N,0),ge=w.TEXTURE_3D;else if(N.isDataArrayTexture||N.isCompressedArrayTexture)it.setTexture2DArray(N,0),ge=w.TEXTURE_2D_ARRAY;else it.setTexture2D(N,0),ge=w.TEXTURE_2D;w.pixelStorei(w.UNPACK_FLIP_Y_WEBGL,N.flipY),w.pixelStorei(w.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),w.pixelStorei(w.UNPACK_ALIGNMENT,N.unpackAlignment);let ne=w.getParameter(w.UNPACK_ROW_LENGTH),Ze=w.getParameter(w.UNPACK_IMAGE_HEIGHT),Hi=w.getParameter(w.UNPACK_SKIP_PIXELS),$e=w.getParameter(w.UNPACK_SKIP_ROWS),Rs=w.getParameter(w.UNPACK_SKIP_IMAGES);w.pixelStorei(w.UNPACK_ROW_LENGTH,me.width),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,me.height),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Bt),w.pixelStorei(w.UNPACK_SKIP_ROWS,zt),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Nt);let _e=S.isDataArrayTexture||S.isData3DTexture,tn=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let en=at.get(S),He=at.get(N),Ve=at.get(en.__renderTarget),io=at.get(He.__renderTarget);Q.bindFramebuffer(w.READ_FRAMEBUFFER,Ve.__webglFramebuffer),Q.bindFramebuffer(w.DRAW_FRAMEBUFFER,io.__webglFramebuffer);for(let pi=0;pi<bt;pi++){if(_e)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,at.get(S).__webglTexture,O,Nt+pi),w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,at.get(N).__webglTexture,rt,Me+pi);w.blitFramebuffer(Bt,zt,xt,wt,Kt,ue,xt,wt,w.DEPTH_BUFFER_BIT,w.NEAREST)}Q.bindFramebuffer(w.READ_FRAMEBUFFER,null),Q.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(O!==0||S.isRenderTargetTexture||at.has(S)){let en=at.get(S),He=at.get(N);Q.bindFramebuffer(w.READ_FRAMEBUFFER,Df),Q.bindFramebuffer(w.DRAW_FRAMEBUFFER,Nf);for(let Ve=0;Ve<bt;Ve++){if(_e)w.framebufferTextureLayer(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,en.__webglTexture,O,Nt+Ve);else w.framebufferTexture2D(w.READ_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,en.__webglTexture,O);if(tn)w.framebufferTextureLayer(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,He.__webglTexture,rt,Me+Ve);else w.framebufferTexture2D(w.DRAW_FRAMEBUFFER,w.COLOR_ATTACHMENT0,w.TEXTURE_2D,He.__webglTexture,rt);if(O!==0)w.blitFramebuffer(Bt,zt,xt,wt,Kt,ue,xt,wt,w.COLOR_BUFFER_BIT,w.NEAREST);else if(tn)w.copyTexSubImage3D(ge,rt,Kt,ue,Me+Ve,Bt,zt,xt,wt);else w.copyTexSubImage2D(ge,rt,Kt,ue,Bt,zt,xt,wt)}Q.bindFramebuffer(w.READ_FRAMEBUFFER,null),Q.bindFramebuffer(w.DRAW_FRAMEBUFFER,null)}else if(tn)if(S.isDataTexture||S.isData3DTexture)w.texSubImage3D(ge,rt,Kt,ue,Me,xt,wt,bt,de,Ft,me.data);else if(N.isCompressedArrayTexture)w.compressedTexSubImage3D(ge,rt,Kt,ue,Me,xt,wt,bt,de,me.data);else w.texSubImage3D(ge,rt,Kt,ue,Me,xt,wt,bt,de,Ft,me);else if(S.isDataTexture)w.texSubImage2D(w.TEXTURE_2D,rt,Kt,ue,xt,wt,de,Ft,me.data);else if(S.isCompressedTexture)w.compressedTexSubImage2D(w.TEXTURE_2D,rt,Kt,ue,me.width,me.height,de,me.data);else w.texSubImage2D(w.TEXTURE_2D,rt,Kt,ue,xt,wt,de,Ft,me);if(w.pixelStorei(w.UNPACK_ROW_LENGTH,ne),w.pixelStorei(w.UNPACK_IMAGE_HEIGHT,Ze),w.pixelStorei(w.UNPACK_SKIP_PIXELS,Hi),w.pixelStorei(w.UNPACK_SKIP_ROWS,$e),w.pixelStorei(w.UNPACK_SKIP_IMAGES,Rs),rt===0&&N.generateMipmaps)w.generateMipmap(ge);Q.unbindTexture()},this.initRenderTarget=function(S){if(at.get(S).__webglFramebuffer===void 0)it.setupRenderTarget(S)},this.initTexture=function(S){if(S.isCubeTexture)it.setTextureCube(S,0);else if(S.isData3DTexture)it.setTexture3D(S,0);else if(S.isDataArrayTexture||S.isCompressedArrayTexture)it.setTexture2DArray(S,0);else it.setTexture2D(S,0);Q.unbindTexture()},this.resetState=function(){I=0,A=0,R=null,Q.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ml}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}class cc extends ms{constructor(){super();let t=new wn;t.deleteAttribute("uv");let e=new oi({side:We}),n=new oi,i=new Ga(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Xt(t,e);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Ia(t,n,6),a=new we;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-0.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-0.754,-0.758),a.rotation.set(0,0.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,0.857,7.803),a.rotation.set(0,0.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,0.018,6.124),a.rotation.set(0,0.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-0.756,-2.621),a.rotation.set(0,-0.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-0.369,-5.547),a.rotation.set(0,0.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);let o=new Xt(t,bs(50));o.position.set(-16.116,14.37,8.208),o.scale.set(0.1,2.428,2.739),this.add(o);let c=new Xt(t,bs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(0.1,2.425,2.751),this.add(c);let h=new Xt(t,bs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(0.15,4.265,6.331),this.add(h);let l=new Xt(t,bs(43));l.position.set(-0.462,8.89,14.52),l.scale.set(4.38,5.441,0.088),this.add(l);let u=new Xt(t,bs(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,0.1),this.add(u);let f=new Xt(t,bs(100));f.position.set(0,20,0),f.scale.set(1,0.1,1),this.add(f)}dispose(){let t=new Set;this.traverse((e)=>{if(e.isMesh)t.add(e.geometry),t.add(e.material)});for(let e of t)e.dispose()}}function bs(t){return new za({color:0,emissive:16777215,emissiveIntensity:t})}var pr=new C;function an(t,e,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;pr.copy(e),pr[i]=0,pr.normalize();let h=0.5*a/(a+o),l=1-pr.angleTo(t)/c;if(Math.sign(pr[n])===1)return l*h;else return o/(a+o)+h+h*(1-l)}class $a extends wn{constructor(t=1,e=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(t/2,e/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new C,c=new C,h=new C(t,e,n).divideScalar(2).subScalar(s),l=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,m=l.length/6,g=new C,x=0.5/r;for(let p=0,d=0;p<l.length;p+=3,d+=2)switch(o.fromArray(l,p),c.copy(o),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),l[p+0]=h.x*Math.sign(o.x)+c.x*s,l[p+1]=h.y*Math.sign(o.y)+c.y*s,l[p+2]=h.z*Math.sign(o.z)+c.z*s,u[p+0]=c.x,u[p+1]=c.y,u[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),f[d+0]=an(g,c,"z","y",s,n),f[d+1]=1-an(g,c,"y","z",s,e);break;case 1:g.set(-1,0,0),f[d+0]=1-an(g,c,"z","y",s,n),f[d+1]=1-an(g,c,"y","z",s,e);break;case 2:g.set(0,1,0),f[d+0]=1-an(g,c,"x","z",s,t),f[d+1]=an(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),f[d+0]=1-an(g,c,"x","z",s,t),f[d+1]=1-an(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),f[d+0]=1-an(g,c,"x","y",s,t),f[d+1]=1-an(g,c,"y","x",s,e);break;case 5:g.set(0,0,-1),f[d+0]=an(g,c,"x","y",s,t),f[d+1]=1-an(g,c,"y","x",s,e);break}}static fromJSON(t){return new $a(t.width,t.height,t.depth,t.segments,t.radius)}}var ie=(t,e=0,n=0.4)=>new oi({color:t,metalness:e,roughness:n});function Rt(t,e,n,i,s){return e.position.set(n,i,s),t.add(e),e}function Qt(t,e,n=0.03){let i=new Xt(new $a(...t,4,n),e);return i.castShadow=!0,i.receiveShadow=!0,i}function Pi(t,e,n){let i=-t/2,s=-e/2,r=new _s;return r.moveTo(i+n,s),r.lineTo(i+t-n,s),r.quadraticCurveTo(i+t,s,i+t,s+n),r.lineTo(i+t,s+e-n),r.quadraticCurveTo(i+t,s+e,i+t-n,s+e),r.lineTo(i+n,s+e),r.quadraticCurveTo(i,s+e,i,s+e-n),r.lineTo(i,s+n),r.quadraticCurveTo(i,s,i+n,s),r}function je(t,e,n=0.05){let i=new lr(Pi(...t,n),24),s=i.attributes.position,r=i.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,(s.getX(a)+t[0]/2)/t[0],(s.getY(a)+t[1]/2)/t[1]);return new Xt(i,e)}function Cn(t,e,n,i=0.015){let s=new ai(Pi(t[0],t[1],n),{depth:t[2],bevelSize:i,bevelThickness:i,bevelSegments:4,curveSegments:24});s.translate(0,0,-t[2]/2);let r=new Xt(s,e);return r.castShadow=!0,r.receiveShadow=!0,r}function nf(){let t=new Te,e=Pi(0.46,0.17,0.075);e.holes.push(new Qn(Pi(0.4,0.115,0.05).getPoints(32)));let n=new ai(e,{depth:0.22,bevelEnabled:!1});n.translate(0,0,-0.22);let i=new Xt(n,ie("#c4c9cd",0.92,0.22));t.add(i),Rt(t,Qt([0.3,0.032,0.16],ie("#1c2125",0.1,0.5),0.01),0,0,-0.11);for(let s=0;s<12;s++)Rt(t,Qt([0.011,0.006,0.08],ie("#c9a45b",0.85,0.25),0.002),-0.12+s*0.021,0.02,-0.11);return t}function P_(t,e){let n=document.createElement("canvas");n.width=t,n.height=e;let i=n.getContext("2d");i.imageSmoothingEnabled=!1;let s=new si(n);return s.colorSpace=En,s.magFilter=ti,s.minFilter=zn,s.generateMipmaps=!1,{canvas:n,ctx:i,texture:s}}function hc(t,e,n){let i=document.createElement("canvas");i.width=t,i.height=e;let s=i.getContext("2d");n(s,t,e);let r=new si(i);return r.colorSpace=En,r.anisotropy=8,r}function sf(){let t=new Te,e=new Te;t.add(e);let n=ie("#27292e",0.08,0.48),i=ie("#181a1d",0.08,0.46),s=ie("#101114",0.05,0.55),r=ie("#1490f2",0.06,0.32),a=ie("#eceef1",0.04,0.42),o=ie("#c0c5ca",0.88,0.24),c=ie("#c9a45b",0.85,0.26);Rt(e,Cn([4.76,2.36,0.62],n,0.28,0.02),0,0,0.37),Rt(e,Cn([3.64,2.36,0.64],n,0.28,0.02),-0.56,0,-0.34),Rt(e,Cn([1.42,2.36,0.44],n,0.285,0.015),1.67,0,-0.24),Rt(e,Cn([4.72,2.32,0.03],s,0.26,0.003),0,0,0.02),Rt(e,je([2.68,1.58],i,0.09),-0.7,0,0.696),Rt(e,je([2.55,1.46],s,0.05),-0.7,0,0.698);let h=P_(240,135),l=new be({map:h.texture,toneMapped:!1}),u=je([2.49,1.4],l,0.025);u.position.set(-0.7,0,0.702),e.add(u);let f=new Ba({color:"#ffffff",transparent:!0,opacity:0.025,roughness:0.12,metalness:0.05,clearcoat:0.8,depthWrite:!1});Rt(e,je([2.53,1.44],f,0.04),-0.7,0,0.704),Rt(e,Qt([0.33,1.16,0.04],i,0.16),1.48,0,0.695);let m=new Te;m.position.set(1.48,0,0.745),e.add(m),Rt(m,Qt([0.27,1.1,0.12],r,0.13),0,0,0);let g=new be({color:"#5cc4ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),x=Rt(e,Qt([0.36,1.2,0.02],g,0.17),1.48,0,0.71);Rt(e,Qt([0.84,0.08,0.7],i,0.04),-0.05,1.18,0.02);let p=new Te;p.position.set(-0.05,1.21,0.02),e.add(p),Rt(p,Qt([0.7,0.08,0.56],n,0.035),0,0,0);let d=new be({color:"#38b6ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),E=Rt(e,Qt([0.82,0.02,0.68],d,0.04),-0.05,1.255,0.02);Rt(e,Qt([0.28,0.05,0.09],s,0.02),-0.78,1.19,0.02),Rt(e,Qt([0.28,0.05,0.09],s,0.02),0.72,1.19,0.02);let _=hc(128,96,(L)=>{L.fillStyle="#25272b",L.font='800 56px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',L.textAlign="center",L.textBaseline="middle",L.fillText("M5",64,48)}),M=new Xt(new un(0.46,0.34),new be({map:_,transparent:!0,toneMapped:!1}));M.rotation.x=-Math.PI/2,M.rotation.z=Math.PI/2,Rt(e,M,1.72,1.204,0.22);let I=hc(512,112,(L)=>{L.fillStyle="#24262b",L.fillRect(0,0,512,112),L.fillStyle="#f2f4f7",L.font='500 72px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',L.textBaseline="middle",L.fillText("STICK",30,58),L.fillStyle="#0e8df0",L.beginPath(),L.moveTo(318,0),L.lineTo(512,0),L.lineTo(512,112),L.lineTo(286,112),L.closePath(),L.fill(),L.fillStyle="#ffffff",L.font='800 74px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',L.fillText("S3",345,58)}),A=new Xt(new un(2.38,0.52),new be({map:I,toneMapped:!1}));A.rotation.x=Math.PI/2,Rt(e,A,-0.05,-1.204,0.26),Rt(e,Qt([0.52,0.08,0.64],i,0.04),1.48,-1.18,0.04),Rt(e,Qt([0.4,0.08,0.5],n,0.03),1.48,-1.205,0.04),Rt(e,Qt([0.28,0.05,0.09],s,0.02),0.92,-1.19,0.02);let R=new be({color:"#45eb7c",toneMapped:!1});Rt(e,Qt([0.18,0.04,0.05],R,0.01),0.92,-1.202,0.02),Rt(e,Qt([0.28,0.05,0.09],s,0.02),-0.82,-1.19,0.02);let F=nf();F.rotation.y=Math.PI/2,F.rotation.x=Math.PI/2,Rt(e,F,2.405,0,0.28),Rt(e,Qt([0.26,0.96,0.44],a,0.03),2.28,0,-0.22),Rt(e,Qt([0.16,0.8,0.3],i,0.015),2.34,0,-0.22);for(let L=0;L<4;L++)Rt(e,Qt([0.18,0.05,0.05],c,0.005),2.32,-0.27+L*0.18,-0.22);for(let L=-1;L<=1;L++)Rt(e,Qt([0.06,0.11,0.28],s,0.03),-2.38,L*0.22,0.2);Rt(e,Qt([0.06,0.3,0.16],ie("#b9c0c8",0.2,0.2),0.02),-2.38,-0.64,0.14),Rt(e,Qt([0.06,0.3,0.18],ie("#120a0d",0.2,0.15),0.02),-2.38,0.64,0.14),Rt(e,Qt([0.18,1.8,0.44],ie("#181a1e",0.05,0.45),0.02),-2.3,0,-0.34);for(let L=0;L<2;L++)for(let B=0;B<8;B++)Rt(e,Qt([0.06,0.11,0.11],ie("#090a0c"),0.005),-2.37,-0.75+B*0.214,-0.44+L*0.2);let b=hc(512,320,(L)=>{L.fillStyle="#f3f4f6",L.fillRect(0,0,512,320),L.fillStyle="#128df0",L.fillRect(18,18,130,44),L.fillStyle="#ffffff",L.font='700 22px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',L.fillText("M5STICK S3",28,47),L.fillStyle="#1d1d1f",L.font='700 24px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',L.fillText("ESP32-S3-PICO-1-N8R8",164,48),L.fillStyle="#555b62",L.font="500 17px monospace",L.fillText("HAT2: G0..G8 G43 G44  |  PORT.A: G9 G10",22,102),L.fillText("KEY1: G11  KEY2: G12  BMI270  ES8311",22,136),L.fillStyle="#ef6b1a",L.fillRect(22,170,90,26),L.fillStyle="#16a34a",L.fillRect(126,170,90,26),L.fillStyle="#128df0",L.fillRect(230,170,90,26),L.fillStyle="#333",L.font="700 22px sans-serif",L.fillText("FC   CE   M5 STACK   250mAh",22,260)}),v=new Xt(new un(3.25,2.04),new be({map:b,toneMapped:!1}));v.rotation.y=Math.PI,Rt(e,v,-0.56,0,-0.682);for(let L of[-0.9,0.9]){let B=new Xt(new ri(0.11,0.11,0.04,20),c);B.rotation.x=Math.PI/2,Rt(e,B,1.56,L,-0.47);let V=new Xt(new ri(0.09,0.09,0.04,20),o);V.rotation.x=Math.PI/2,Rt(e,V,2.12,L,-0.47)}let P={title:[-0.7,0.72,0.71],waveform:[-0.7,-0.72,0.71],progress:[-0.7,-0.74,0.71],primaryButton:[1.66,0,0.76],sideButton:[-0.05,1.26,0.02],chassis:[-0.4,1.22,0.25]};function k({pressPrimary:L=0,pressSide:B=0,primaryLeft:V=!1,ledPulse:z=1}){m.position.z=0.745-L*0.045,g.opacity=L*0.85,x.scale.setScalar(1+L*0.08),p.position.y=1.21-B*0.04,d.opacity=B*0.9,E.scale.setScalar(1+B*0.12),u.rotation.z=V?Math.PI:0,R.color.setRGB(0.24+0.12*z,0.88+0.12*z,0.45+0.1*z)}return{root:t,group:e,screen:h,screenMesh:u,anchors:P,update:k}}var L_={scenes:[{id:"ble-usb",duration:11.2,intro:{badge:"01 / 06",title:"蓝牙控制 · USB 麦克风",desc:"电脑无线串流至 StickS3，再用 USB 线将纯净麦克风音频送入手机录音"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.2,text:"电脑经蓝牙控制向 StickS3 实时串流音频"},{from:4.2,to:5.4,text:"用 USB 线将 StickS3 接入手机"},{from:5.4,to:11.2,text:"点击开始录音，手机实时录下纯净 USB 麦克风音频"}],tooltips:{ble:"蓝牙控制",usbMic:"USB 麦克风"}},{id:"usb-usb",duration:11.2,intro:{badge:"02 / 06",title:"USB 控制 · USB 麦克风",desc:"单根 USB 线直连本机，左侧窗口推流、右侧窗口同步录下本机 USB 麦克风"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:3.1,text:"单根 USB 线直连电脑与 StickS3"},{from:3.1,to:5.9,text:"点击「推流」，音频经 USB 送入 StickS3"},{from:5.9,to:11.2,text:"点击「录音」，同一根 USB 线同步回传纯净麦克风输入"}],tooltips:{usbCtrl:"USB 控制",usbMic:"USB 麦克风"}},{id:"usb-bt",duration:11.2,intro:{badge:"03 / 06",title:"USB 控制 · 蓝牙麦克风",desc:"电脑 USB 向 ESP32-S31 推流，手机以蓝牙麦克风无线接入录音"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.2,text:"USB 线直连电脑与 ESP32-S31 并开始串流"},{from:4.2,to:5.6,text:"手机以蓝牙麦克风无线连接 ESP32-S31"},{from:5.6,to:11.2,text:"点击开始录音，手机通过蓝牙麦克风实时收音"}],tooltips:{usbCtrl:"USB 控制",btMic:"蓝牙麦克风"}},{id:"multi-device",duration:11.5,intro:{badge:"04 / 06",title:"向多个设备同时推流",desc:"同一份音频经蓝牙与 USB 同时推向多块开发板，多台手机同步收音"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:3.6,text:"电脑同时连接蓝牙控制 StickS3 与 USB 控制 ESP32-S31"},{from:3.6,to:5.6,text:"发起一次推流，两块硬件同步接收实时音频"},{from:5.6,to:11.5,text:"两台手机点击录音，同步录下纯净麦克风输入"}],tooltips:{ble:"蓝牙控制",usbCtrl:"USB 控制",usbMic:"USB 麦克风",btMic:"蓝牙麦克风"}},{id:"offline",duration:15.6,intro:{badge:"05 / 06",title:"离线推流 · 摇一摇试听",desc:"先下载音频至硬件，拔线直连手机独立推流，轻摇即可扬声器试听"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:5,text:"第一步：通过电脑将音频下载至硬件"},{from:5,to:7.7,text:"第二步：断开电脑直连手机，点击开始离线推流录音"},{from:7.7,to:9.4,text:"推流中长按侧边键进入机身设置"},{from:9.4,to:12.1,text:"打开「扬声器」与「摇一摇」后关闭设置"},{from:12.1,to:15.6,text:"轻摇一下设备，通过扬声器试听正在推流的声音"}],tooltips:{download:"下载至硬件",usbMic:"USB 麦克风",sideBtn:"长按侧边键",screenMenu:"开启扬声器与摇一摇",preview:"摇一摇试听"}},{id:"agent",duration:11.2,intro:{badge:"06 / 06",title:"AI Agent 托管",desc:"把需求交给 AI Agent，自动调用 CLI 扫描设备、连接并完成串流"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.4,text:"向 AI Agent 描述需求，自动调用 CLI 扫描并连接设备"},{from:4.4,to:6.7,text:"AI Agent 自动发起蓝牙串流，音频送入 StickS3"},{from:6.7,to:11.2,text:"手机点击录音，全程免手动录下纯净麦克风输入"}],tooltips:{agent:"AI Agent",ble:"蓝牙控制",usbMic:"USB 麦克风"}}],ui:{hostTitle:"MicBridge",hostStreamBle:"蓝牙控制 · 16kHz 串流中",hostStreamUsb:"USB 控制 · 48kHz 串流中",hostStreamMulti:"2 台设备同步推流中",multiChip1:"StickS3 · 蓝牙",multiChip2:"ESP32-S31 · USB",hostIdle:"等待连接设备",hostDownload:"下载至硬件 · 48kHz Opus",windowStream:"推流",windowStreamIdle:"等待开始",windowStreamLive:"USB 串流中",windowRecord:"录音",windowRecordIdle:"等待开始录音",windowRecordLive:"USB 麦克风录音中",phoneTitle:"语音备忘录",phoneLiveUsb:"USB 麦克风录音中",phoneLiveBt:"蓝牙麦克风录音中",phoneReadyUsb:"USB 麦克风已接入",phoneReadyBt:"蓝牙麦克风已连接",phoneIdle:"等待接入麦克风",trackTitle:"测试音频_48k.wav",toastSpeakerOn:"扬声器已开启",agentHeader:"Claude Code · micbridge-cli",agentPrompt:"连上 StickS3，串流 sample.wav",agentStep1:"1. 扫描并蓝牙连接 StickS3",agentStep2:"2. 发起 16kHz Opus 串流",agentStep3:"3. 串流正常 · USB 麦克风就绪"}},U_={scenes:[{id:"ble-usb",duration:11.2,intro:{badge:"01 / 06",title:"Bluetooth Control · USB Mic",desc:"Stream wirelessly from your computer to StickS3, then feed clean USB mic audio into your phone"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.2,text:"Computer streams audio wirelessly to StickS3 over Bluetooth"},{from:4.2,to:5.4,text:"Plug StickS3 into the phone with a USB-C cable"},{from:5.4,to:11.2,text:"Tap Record to capture clean USB mic audio right away"}],tooltips:{ble:"Bluetooth Control",usbMic:"USB Mic"}},{id:"usb-usb",duration:11.2,intro:{badge:"02 / 06",title:"USB Control · USB Mic",desc:"One USB cable connects StickS3 to your computer for simultaneous streaming and local recording"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:3.1,text:"Connect the computer and StickS3 with one USB cable"},{from:3.1,to:5.9,text:"Click Stream to send audio over USB into StickS3"},{from:5.9,to:11.2,text:"Click Record to capture the return USB mic on the same cable"}],tooltips:{usbCtrl:"USB Control",usbMic:"USB Mic"}},{id:"usb-bt",duration:11.2,intro:{badge:"03 / 06",title:"USB Control · Bluetooth Mic",desc:"Stream over USB into ESP32-S31 and feed audio wirelessly into your phone as a Bluetooth mic"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.2,text:"Connect ESP32-S31 via USB and start streaming audio"},{from:4.2,to:5.6,text:"Link the phone to ESP32-S31 as a Bluetooth mic"},{from:5.6,to:11.2,text:"Tap Record to capture clean audio over Bluetooth mic"}],tooltips:{usbCtrl:"USB Control",btMic:"Bluetooth Mic"}},{id:"multi-device",duration:11.5,intro:{badge:"04 / 06",title:"Multi-Device Simultaneous Stream",desc:"Stream one audio source over Bluetooth and USB to multiple boards and phones at the same time"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:3.6,text:"Connect StickS3 via Bluetooth and ESP32-S31 via USB together"},{from:3.6,to:5.6,text:"Start one stream — both hardware boards receive audio in sync"},{from:5.6,to:11.5,text:"Tap Record on both phones to capture clean mic input simultaneously"}],tooltips:{ble:"Bluetooth Control",usbCtrl:"USB Control",usbMic:"USB Mic",btMic:"Bluetooth Mic"}},{id:"offline",duration:15.6,intro:{badge:"05 / 06",title:"Offline Stream · Shake Preview",desc:"Download tracks to hardware, unplug from PC to stream directly to phone, and shake to preview"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:5,text:"Step 1: Download audio tracks to hardware from PC"},{from:5,to:7.7,text:"Step 2: Unplug PC, plug into phone, and tap Record"},{from:7.7,to:9.4,text:"Hold the side button while streaming to open settings"},{from:9.4,to:12.1,text:"Enable Speaker & Shake, then close settings"},{from:12.1,to:15.6,text:"Give a quick shake to preview audio on the speaker"}],tooltips:{download:"Download to Hardware",usbMic:"USB Mic",sideBtn:"Hold Side Button",screenMenu:"Enable Speaker & Shake",preview:"Shake to Preview"}},{id:"agent",duration:11.2,intro:{badge:"06 / 06",title:"AI Agent Automation",desc:"Describe your task once and let your AI Agent drive micbridge CLI end to end"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.4,text:"Ask your AI Agent — it runs CLI to connect StickS3"},{from:4.4,to:6.7,text:"The Agent starts Bluetooth streaming into StickS3"},{from:6.7,to:11.2,text:"Tap Record on the phone for hands-free clean capture"}],tooltips:{agent:"AI Agent",ble:"Bluetooth Control",usbMic:"USB Mic"}}],ui:{hostTitle:"MicBridge",hostStreamBle:"Bluetooth · 16kHz Streaming",hostStreamUsb:"USB · 48kHz Streaming",hostStreamMulti:"Streaming to 2 devices",multiChip1:"StickS3 · BLE",multiChip2:"ESP32-S31 · USB",hostIdle:"Ready to connect",hostDownload:"Download to Hardware · Opus",windowStream:"Stream",windowStreamIdle:"Ready",windowStreamLive:"Streaming via USB",windowRecord:"Record",windowRecordIdle:"Ready to record",windowRecordLive:"Recording · USB Mic",phoneTitle:"Voice Memos",phoneLiveUsb:"Recording · USB Mic",phoneLiveBt:"Recording · BT Mic",phoneReadyUsb:"USB Mic Connected",phoneReadyBt:"Bluetooth Mic Ready",phoneIdle:"Waiting for mic",trackTitle:"sample-48k.wav",toastSpeakerOn:"扬声器已开启",agentHeader:"Claude Code · micbridge-cli",agentPrompt:"Connect StickS3 & stream sample.wav",agentStep1:"1. Scan & connect StickS3 (BLE)",agentStep2:"2. Stream 16kHz Opus audio",agentStep3:"3. Live · USB mic active"}};function D_(){return(new URLSearchParams(location.search).get("lang")||navigator.language||"zh").toLowerCase().startsWith("zh")?"zh":"en"}var N_=D_(),ve=N_==="zh"?L_:U_;function Es(t,e){let n=document.createElement("canvas");n.width=t,n.height=e;let i=n.getContext("2d"),s=new si(n);return s.colorSpace=En,s.anisotropy=8,{canvas:n,ctx:i,texture:s}}function ae(t,e,n,i,s,r){t.beginPath(),t.roundRect(e,n,i,s,r)}function Ie(t,e,n){return t+(e-t)*n}function Ts(t){let e=[],n=new Set;return t.traverse((i)=>{if(!i.isMesh&&!i.isSprite)return;let s=Array.isArray(i.material)?i.material:[i.material];for(let r of s){if(!r||n.has(r))continue;n.add(r),e.push({mat:r,baseTransparent:Boolean(r.transparent),baseOpacity:r.opacity??1,baseDepthWrite:r.depthWrite??!0})}}),e}function fc(t,e,n){let i=Math.max(0,Math.min(1,n));if(t.visible=i>0.015,!t.visible)return;let s=i>=0.992;for(let r of e)if(s){if(r.mat.transparent!==r.baseTransparent)r.mat.transparent=r.baseTransparent,r.mat.needsUpdate=!0;r.mat.depthWrite=r.baseDepthWrite,r.mat.opacity=r.baseOpacity}else{if(!r.mat.transparent)r.mat.transparent=!0,r.mat.needsUpdate=!0;r.mat.depthWrite=!1,r.mat.opacity=r.baseOpacity*i}}function mr(t){let e=t.anchor;e.updateWorldMatrix(!0,!1);let n=e.matrixWorld,i=t.pos.clone().applyMatrix4(n),s=new Ht().getNormalMatrix(n),r=t.exit.clone().applyMatrix3(s).normalize(),a=t.thin.clone().applyMatrix3(s).normalize(),o=new C;n.decompose(new C,new Tn,o);let c=(t.plugScale??0.8)*Math.max(0.5,(o.x+o.y+o.z)/3);return{pos:i,exit:r,thin:a,scale:c}}function uc(t,e=["#007aff00","#007aff77","#38bdf8ff","#e0f2feff"]){let n=document.createElement("canvas");n.width=256,n.height=16;let i=n.getContext("2d"),s=i.createLinearGradient(0,0,256,0);s.addColorStop(0,e[0]),s.addColorStop(0.22,e[0]),s.addColorStop(0.5,e[1]),s.addColorStop(0.66,e[2]),s.addColorStop(0.73,e[3]),s.addColorStop(0.8,e[0]),s.addColorStop(1,e[0]),i.fillStyle=s,i.fillRect(0,0,256,16);let r=new si(n);return r.colorSpace=En,r.wrapS=ga,r.repeat.x=t,new be({map:r,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})}function rf(){let t=new Te,e=Pi(0.22,0.074,0.032);e.holes.push(new Qn(Pi(0.18,0.042,0.018).getPoints(20)));let n=new Xt(new ai(e,{depth:0.16,bevelEnabled:!1}),ie("#d0d6dd",0.94,0.2));return n.rotation.x=-Math.PI/2,t.add(n),Rt(t,Qt([0.3,0.32,0.165],ie("#262d36",0.12,0.42),0.042),0,-0.16,0),Rt(t,new Xt(new ri(0.072,0.052,0.22,20),ie("#2f3742",0.08,0.45)),0,-0.41,0),t}function af(t,e,n){let i=e.clone().negate().normalize(),s=n.clone().addScaledVector(i,-n.dot(i));if(s.lengthSq()<0.00001)s.set(0,0,1);s.normalize();let r=new C().crossVectors(i,s).normalize();s.crossVectors(r,i).normalize();let a=new re().makeBasis(r,i,s);t.quaternion.setFromRotationMatrix(a)}function gr({forwardColors:t=["#007aff00","#007aff77","#38bdf8ff","#e0f2feff"],returnColors:e=null,repeat:n=2.6,sag:i=0.4,mode:s="horizontal"}){let r=new Te,a=rf(),o=rf();r.add(a,o);let c=ie("#2a313b",0.16,0.42),h=new Xt(new Ce,c);r.add(h);let l=Ts(r),u=new Xt(new Ce,uc(n,t));r.add(u);let f=e?new Xt(new Ce,uc(n,e)):null;if(f)r.add(f);let m=null,g="";function x(d){if(!m)return new C;return m.getPoint(Math.max(0,Math.min(1,d)))}function p({portA:d,portB:E,insertionA:_=1,insertionB:M=1,opacity:I=1,flowOpacity:A=0,returnFlowOpacity:R=0,compact:F=!1,time:b=0}){let v=Math.max(0,Math.min(1,I));if(v<=0.015||!d||!E){r.visible=!1;return}r.visible=!0,fc(r,l,v);let P=Math.max(0,Math.min(1,_)),k=Math.max(0,Math.min(1,M)),L=(1-P)*0.56,B=(1-k)*0.56,V=d.pos.clone().addScaledVector(d.exit,L),z=E.pos.clone().addScaledVector(E.exit,B);a.position.copy(V),a.scale.setScalar(d.scale),af(a,d.exit,d.thin),o.position.copy(z),o.scale.setScalar(E.scale),af(o,E.exit,E.thin);let q=V.clone().addScaledVector(d.exit,0.5*d.scale),H=z.clone().addScaledVector(E.exit,0.5*E.scale),dt=F?Math.min(i,0.12):i,ht=[q.x,q.y,q.z,d.exit.x,d.exit.y,d.exit.z,H.x,H.y,H.z,E.exit.x,E.exit.y,E.exit.z,F?1:0].map((Dt)=>Math.round(Dt*200)).join(",");if(ht!==g){g=ht;let Dt=q.distanceTo(H),te,Gt;if(s==="toBottom"){let w=Math.max(0.8,Math.abs(H.x-q.x)),X=Math.max(0.8,Math.abs(q.y-H.y));if(F)te=Math.max(0.45,Math.min(0.85,w*0.28)),Gt=Math.max(0.42,Math.min(0.68,X*0.45));else te=Math.max(0.45,Math.min(0.95,w*0.26)),Gt=Math.max(1.25,Math.min(2.25,X*0.88))}else te=Math.max(0.55,Math.min(1.9,Dt*0.36)),Gt=Math.max(0.55,Math.min(1.9,Dt*0.36));let J=q.clone().addScaledVector(d.exit,te),pt=H.clone().addScaledVector(E.exit,Gt),ct=new gs(q,J,pt,H),vt=72,Ct=[];for(let w=0;w<=vt;w++){let X=w/vt,Z=ct.getPoint(X),K=Math.sin(Math.PI*X);Z.y-=dt*K*K,Ct.push(Z)}let tt=new Ei(Ct);m=tt,h.geometry.dispose(),h.geometry=new Wn(tt,84,0.044,14,!1);let Pt=Ct.map((w)=>new C(w.x,w.y+(f?0.022:0),w.z+0.052));if(u.geometry.dispose(),u.geometry=new Wn(new Ei(Pt),84,0.021,10,!1),f){let w=Ct.map((X)=>new C(X.x,X.y-0.025,X.z+0.052));f.geometry.dispose(),f.geometry=new Wn(new Ei(w),84,0.021,10,!1)}}let It=Math.max(0,Math.min(1,A))*v;if(u.visible=It>0.015,u.visible)u.material.opacity=It,u.material.map.offset.x=-b*0.85;if(f){let Dt=Math.max(0,Math.min(1,R))*v;if(f.visible=Dt>0.015,f.visible)f.material.opacity=Dt,f.material.map.offset.x=b*0.85}}return{group:r,samplePoint:x,update:p}}function dc({color:t="#06b6d4",flowColors:e}){let n=new Te,i=new be({color:t,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),s=new Xt(new Ce,i),r=uc(2,e||["#06b6d400","#06b6d488","#38bdf8ff","#e0f2feff"]),a=new Xt(new Ce,r);n.add(s,a);let o=Es(128,128),c=o.ctx;c.strokeStyle=t,c.lineWidth=10,c.lineJoin="round",c.lineCap="round",c.beginPath(),c.moveTo(40,40),c.lineTo(88,88),c.lineTo(64,112),c.lineTo(64,16),c.lineTo(88,40),c.lineTo(40,88),c.stroke(),o.texture.needsUpdate=!0;let h=new Ca(new rr({map:o.texture,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));h.scale.set(0.36,0.36,1),n.add(h);let l="",u=new C;function f({start:m,end:g,archHeight:x=1.45,drawProgress:p=1,opacity:d=1,flowOpacity:E=0,time:_=0}){let M=Math.max(0,Math.min(1,d)),I=Math.max(0,Math.min(1,p));if(M<=0.015||I<=0.015||!m||!g){n.visible=!1;return}n.visible=!0;let A=[m.x,m.y,m.z,g.x,g.y,g.z,x].map((L)=>Math.round(L*100)).join(",");if(A!==l){l=A;let L=new C(Ie(m.x,g.x,0.28),Math.max(m.y,g.y)+x,Ie(m.z,g.z,0.28)+0.18),B=new C(Ie(m.x,g.x,0.72),Math.max(m.y,g.y)+x,Ie(m.z,g.z,0.72)+0.18),V=new gs(m.clone(),L,B,g.clone());u.copy(V.getPoint(0.5)),h.position.set(u.x,u.y+0.34,u.z),s.geometry.dispose(),s.geometry=new Wn(V,84,0.014,10,!1),a.geometry.dispose(),a.geometry=new Wn(V,84,0.032,10,!1)}let R=s.geometry.index?s.geometry.index.count:0,F=60,b=Math.floor(R/F*I)*F;s.geometry.setDrawRange(0,b),a.geometry.setDrawRange(0,b),i.opacity=0.36*M;let v=Math.max(0,Math.min(1,(I-0.35)/0.45))*M;h.material.opacity=v;let P=0.28+0.08*v;h.scale.set(P,P,1);let k=Math.max(0,Math.min(1,E))*M;if(a.visible=k>0.015&&I>0.2,a.visible)r.opacity=k,r.map.offset.x=-_*0.78}return{group:n,getApex:()=>u.clone(),update:f}}function of(){let t=Es(420,220),e=new be({map:t.texture,transparent:!0,depthWrite:!1,toneMapped:!1}),n=new Xt(new un(3.1,1.62),e);function i(s,r){if(n.visible=r>0.015,!n.visible)return;let{ctx:a,texture:o}=t;a.clearRect(0,0,420,220),a.save(),a.globalAlpha=r;let c=[{y:110,amp:24,freq:0.065,speed:9,width:4.5,color:"#007aff",alpha:0.92},{y:110,amp:15,freq:0.082,speed:7.4,width:3.2,color:"#06b6d4",alpha:0.78},{y:110,amp:9,freq:0.11,speed:11.2,width:2.2,color:"#6366f1",alpha:0.65}];for(let h of c){a.save(),a.globalAlpha=r*h.alpha,a.strokeStyle=h.color,a.lineWidth=h.width,a.lineCap="round",a.beginPath();for(let l=148;l<=404;l+=4){let u=(l-148)/256,f=Math.sin(u*Math.PI),m=h.y+Math.sin(l*h.freq+s*h.speed)*h.amp*f;if(l===148)a.moveTo(l,m);else a.lineTo(l,m)}a.stroke(),a.restore()}a.save(),a.fillStyle="rgba(255, 255, 255, 0.92)",a.shadowColor="rgba(0, 122, 255, 0.22)",a.shadowBlur=18,a.beginPath(),a.arc(82,110,46,0,Math.PI*2),a.fill(),a.restore(),a.strokeStyle="rgba(0, 122, 255, 0.35)",a.lineWidth=2.5,a.beginPath(),a.arc(82,110,46,0,Math.PI*2),a.stroke(),a.save(),a.translate(60,88),a.scale(1.8333333333333333,1.8333333333333333),a.strokeStyle="#007aff",a.lineWidth=2.1,a.lineCap="round",a.lineJoin="round",a.stroke(new Path2D("M6 10a7 7 0 1 1 13 3.6a10 10 0 0 1 -2 2a8 8 0 0 0 -2 3a4.5 4.5 0 0 1 -6.8 1.4")),a.stroke(new Path2D("M10 10a3 3 0 1 1 5 2.2")),a.restore(),a.restore(),o.needsUpdate=!0}return{mesh:n,update:i}}function lf(){let t=new Te,e=ie("#dde3ec",0.9,0.26),n=ie("#10141c",0.14,0.34),i=Cn([4.3,2.85,0.14],e,0.14,0.008);i.rotation.x=-Math.PI/2,Rt(t,i,0,-1.28,0.45),Rt(t,Qt([3.45,0.015,1.32],n,0.03),0,-1.202,0.05),Rt(t,Qt([1.48,0.012,0.78],ie("#c0c8d4",0.65,0.3),0.03),0,-1.202,1.15),Rt(t,Qt([0.024,0.062,0.19],ie("#181d25",0.2,0.45),0.014),2.152,-1.28,0.35);let s=new Te;s.position.set(0,-1.21,-0.94),s.rotation.x=-0.11,t.add(s),Rt(s,Cn([4.24,2.76,0.06],e,0.12,0.006),0,1.38,0),Rt(s,je([4.08,2.62],n,0.08),0,1.38,0.038);let r=Es(768,480),a=new be({map:r.texture,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=je([3.92,2.45],a,0.055);o.position.set(0,1.38,0.072),s.add(o);let c=Ts(t),h={anchor:t,pos:new C(2.158,-1.28,0.35),exit:new C(1,0,0),thin:new C(0,1,0),plugScale:0.64};return{root:t,lid:s,screen:r,usbPort:h,fadeEntries:c}}function pc(){let t=new Te,e=ie("#ccd3de",0.92,0.22),n=ie("#0c0f16",0.15,0.18);Rt(t,Cn([1.82,3.68,0.2],e,0.3,0.012),0,0,0),Rt(t,je([1.72,3.56],n,0.25),0,0,0.105);let i=Es(380,780),s=new be({map:i.texture,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),r=je([1.62,3.44],s,0.21);r.position.set(0,0,0.132),t.add(r),Rt(t,je([0.48,0.13],new be({color:"#050608"}),0.06),0,1.5,0.145),Rt(t,Qt([0.24,0.028,0.08],ie("#181d25",0.2,0.45),0.012),0,-1.845,0);let a=Ts(t),o={anchor:t,pos:new C(0,-1.854,0),exit:new C(0,-1,0),thin:new C(0,0,1),plugScale:0.72};return{root:t,screen:i,usbPort:o,fadeEntries:a}}function cf(){let t=new Te,e=ie("#141e29",0.16,0.44),n=ie("#d4dbe4",0.92,0.22),i=ie("#d8b062",0.84,0.24);Rt(t,Cn([3.5,1.84,0.13],e,0.13,0.01),0,0,0);for(let u of[-0.77,0.77])for(let f=0;f<15;f++)Rt(t,Qt([0.075,0.075,0.18],i,0.008),-1.4+f*0.2,u,0.08);Rt(t,Qt([1.18,1.06,0.17],n,0.03),-0.88,0,0.135);let s=Es(256,220),r=s.ctx;r.fillStyle="#dde3ec",r.fillRect(0,0,256,220),r.fillStyle="#1e293b",r.font="700 32px -apple-system,sans-serif",r.fillText("ESP32-S31",36,104),r.font='600 22px -apple-system,"PingFang SC",sans-serif',r.fillStyle="#007aff",r.fillText("USB + BT Mic",52,146),s.texture.needsUpdate=!0,Rt(t,je([1.08,0.96],new be({map:s.texture,toneMapped:!1}),0.02),-0.88,0,0.235),Rt(t,Qt([1.56,1.04,0.13],ie("#0b0e15",0.1,0.35),0.04),0.7,0,0.115);let a=Es(280,170);Rt(t,je([1.44,0.92],new be({map:a.texture,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}),0.02),0.7,0,0.195),Rt(t,Qt([0.24,0.36,0.15],n,0.025),-1.65,0,0.08),Rt(t,Qt([0.04,0.26,0.08],ie("#181d25",0.2,0.45),0.015),-1.76,0,0.08);let o=new be({color:"#38bdf8"}),c=new Xt(new cr(0.068,16,16),o);c.position.set(-0.14,0.48,0.11),t.add(c);let h=Ts(t),l={anchor:t,pos:new C(-1.775,0,0.08),exit:new C(-1,0,0),thin:new C(0,0,1),plugScale:0.78};return{root:t,screen:a,ledMat:o,usbPort:l,fadeEntries:h}}function Li(t,{mode:e,activeBlend:n=0,recordBlend:i=0,streamTap:s=0,recordTap:r=0,progress:a=0,time:o=0,subtitle:c,ui:h}){let{ctx:l,texture:u}=t,f=768,m=480,g=Math.max(0,Math.min(1,n)),x=Math.max(0,Math.min(1,i));if(e==="agent"){let p=l.createLinearGradient(0,0,768,480);p.addColorStop(0,"#0f1320"),p.addColorStop(1,"#181e32"),l.fillStyle=p,l.fillRect(0,0,768,480),l.fillStyle="rgba(255,255,255,0.06)",l.fillRect(0,0,768,48);for(let[L,B]of["#ff5f56","#ffbd2e","#27c93f"].entries())l.fillStyle=B,l.beginPath(),l.arc(28+L*20,24,6.5,0,Math.PI*2),l.fill();l.fillStyle="#e2e8f0",l.font='600 20px -apple-system,"PingFang SC",sans-serif',l.fillText(h.agentHeader,104,31);let d=Math.sin(o*7.5)*6,E=Math.sin(o*2.2)>0.94,_=148,M=224+d,I=16,A=l.createRadialGradient(_,M,12,_,M,115);A.addColorStop(0,"rgba(217, 119, 87, 0.34)"),A.addColorStop(1,"rgba(217, 119, 87, 0)"),l.fillStyle=A,l.beginPath(),l.arc(_,M,115,0,Math.PI*2),l.fill(),l.fillStyle="#da7756",ae(l,_-4.5*I,M-2.5*I,9*I,5*I,8),l.fill();let R=Math.round(Math.sin(o*10)*4);ae(l,_-5.6*I,M-0.8*I+R,1.3*I,2.2*I,4),l.fill(),ae(l,_+4.3*I,M-0.8*I-R,1.3*I,2.2*I,4),l.fill();let F=Math.round(Math.sin(o*9)*3);for(let[L,B]of[-3.6,-1.6,0.8,2.8].entries()){let V=L%2===0?F:-F;ae(l,_+B*I,M+2.3*I+V,0.95*I,1.7*I,3),l.fill()}l.fillStyle="#0f1320";let b=E?4:1.15*I,v=E?M-0.4*I:M-1*I;l.fillRect(_-2.4*I,v,0.9*I,b),l.fillRect(_+1.5*I,v,0.9*I,b);let P=0.7+0.3*Math.sin(o*6);l.save(),l.translate(_+4.5*I,M-3.6*I),l.scale(P,P),l.fillStyle="#fbbf24",l.beginPath(),l.moveTo(0,-16),l.lineTo(4,-4),l.lineTo(16,0),l.lineTo(4,4),l.lineTo(0,16),l.lineTo(-4,4),l.lineTo(-16,0),l.lineTo(-4,-4),l.closePath(),l.fill(),l.restore(),l.fillStyle="#f8fafc",l.font='700 20px -apple-system,"PingFang SC",sans-serif',l.textAlign="center",l.fillText("AI Agent",_,344),l.fillStyle="#38bdf8",l.font="600 16px ui-monospace,Menlo,monospace",l.fillText("micbridge-cli",_,372),l.textAlign="start",l.fillStyle="rgba(218, 119, 86, 0.20)",ae(l,294,78,444,74,18),l.fill(),l.strokeStyle="rgba(218, 119, 86, 0.50)",l.lineWidth=1.8,l.stroke(),l.fillStyle="#fff7ed",l.font='600 21px -apple-system,"PingFang SC",sans-serif',l.fillText(h.agentPrompt,316,123),[{at:0.24,doneAt:0.46,text:h.agentStep1},{at:0.44,doneAt:0.66,text:h.agentStep2},{at:0.64,doneAt:0.74,text:h.agentStep3}].forEach((L,B)=>{let V=180+B*82,z=a>=L.at,q=a>=L.doneAt;l.fillStyle=q?"rgba(16, 185, 129, 0.16)":z?"rgba(56, 189, 248, 0.14)":"rgba(255,255,255,0.04)",ae(l,294,V,444,62,16),l.fill(),l.strokeStyle=q?"rgba(52, 211, 153, 0.42)":z?"rgba(56, 189, 248, 0.35)":"rgba(255,255,255,0.08)",l.lineWidth=1.4,l.stroke(),l.fillStyle=q?"#34d399":z?"#38bdf8":"#64748b",l.font='700 20px -apple-system,"PingFang SC",sans-serif',l.fillText(q?"✓":z?"●":"○",316,V+38),l.fillStyle=z?"#f8fafc":"#64748b",l.font='600 19px -apple-system,"PingFang SC",sans-serif',l.fillText(L.text,348,V+38)})}else if(e==="dual-usb"){let p=l.createLinearGradient(0,0,768,480);p.addColorStop(0,"#eaf2ff"),p.addColorStop(1,"#dde8fd"),l.fillStyle=p,l.fillRect(0,0,768,480),l.fillStyle="rgba(255,255,255,0.75)",l.fillRect(0,0,768,34),l.fillStyle="#0f172a",l.font='700 15px -apple-system,"PingFang SC",sans-serif',l.fillText("MicBridge",22,22),l.save(),l.fillStyle="#ffffff",l.shadowColor="rgba(15, 23, 42, 0.10)",l.shadowBlur=18,l.shadowOffsetY=6,ae(l,24,54,348,398,22),l.fill(),l.restore(),l.strokeStyle=g>0.2?`rgba(0, 122, 255, ${0.15+0.4*g})`:"rgba(148, 163, 184, 0.25)",l.lineWidth=2,ae(l,24,54,348,398,22),l.stroke();for(let[R,F]of["#ff5f56","#ffbd2e","#27c93f"].entries())l.fillStyle=F,l.beginPath(),l.arc(48+R*18,78,5.5,0,Math.PI*2),l.fill();l.fillStyle="#0f172a",l.font='800 32px -apple-system,"PingFang SC",sans-serif',l.fillText(h.windowStream,48,134),l.fillStyle=g>0.3?`rgba(0, 122, 255, ${0.12*g})`:"rgba(148, 163, 184, 0.14)",ae(l,48,152,210,34,17),l.fill(),l.fillStyle=g>0.3?"#007aff":"#64748b",l.font='600 16px -apple-system,"PingFang SC",sans-serif',l.fillText(g>0.3?`● ${h.windowStreamLive}`:`○ ${h.windowStreamIdle}`,64,175);for(let R=0;R<20;R++){let F=0.2+0.74*Math.abs(Math.sin(R*0.48+o*5.2)),v=Ie(0.06,F,g)*136;l.fillStyle=g>0.15?`rgba(0, 122, 255, ${Ie(0.35,1,g)})`:"#cbd5e1",ae(l,50+R*15,290-v/2,9,Math.max(8,v),4.5),l.fill()}let d=1-0.12*Math.sin(s*Math.PI);if(l.save(),l.translate(198,404),l.scale(d,d),l.fillStyle=g>0.35?"#007aff":"#e2e8f0",ae(l,-64,-22,128,44,22),l.fill(),l.fillStyle=g>0.35?"#ffffff":"#334155",l.font='700 17px -apple-system,"PingFang SC",sans-serif',l.textAlign="center",l.fillText(g>0.35?`❚❚ ${h.windowStream}`:`▶ ${h.windowStream}`,0,6),l.textAlign="start",l.restore(),s>0.01&&s<0.99)l.save(),l.strokeStyle=`rgba(0, 122, 255, ${(1-s)*0.85})`,l.lineWidth=4,l.beginPath(),l.arc(198,404,18+s*40,0,Math.PI*2),l.stroke(),l.fillStyle=`rgba(0, 122, 255, ${(1-s)*0.35})`,l.beginPath(),l.arc(198,404,14,0,Math.PI*2),l.fill(),l.restore();l.save(),l.fillStyle="#0f172a",l.shadowColor="rgba(15, 23, 42, 0.18)",l.shadowBlur=18,l.shadowOffsetY=6,ae(l,396,54,348,398,22),l.fill(),l.restore(),l.strokeStyle=x>0.2?`rgba(52, 211, 153, ${0.18+0.48*x})`:"rgba(255, 255, 255, 0.10)",l.lineWidth=2,ae(l,396,54,348,398,22),l.stroke();for(let[R,F]of["#ff5f56","#ffbd2e","#27c93f"].entries())l.fillStyle=F,l.beginPath(),l.arc(420+R*18,78,5.5,0,Math.PI*2),l.fill();l.fillStyle="#f8fafc",l.font='800 32px -apple-system,"PingFang SC",sans-serif',l.fillText(h.windowRecord,420,134),l.fillStyle=x>0.3?`rgba(16, 185, 129, ${0.22*x})`:"rgba(255, 255, 255, 0.08)",ae(l,420,152,240,34,17),l.fill(),l.fillStyle=x>0.3?"#34d399":"#94a3b8",l.font='600 16px -apple-system,"PingFang SC",sans-serif',l.fillText(x>0.3?`● ${h.windowRecordLive}`:`○ ${h.windowRecordIdle}`,436,175);for(let R=0;R<20;R++){let F=0.2+0.74*Math.abs(Math.sin(R*0.5-o*5.2)),v=Ie(0.06,F,x)*136;l.fillStyle=x>0.15?`rgba(52, 211, 153, ${Ie(0.35,1,x)})`:"#334155",ae(l,422+R*15,290-v/2,9,Math.max(8,v),4.5),l.fill()}let E=570,_=404,M=1-0.14*Math.sin(r*Math.PI);l.save(),l.translate(E,_),l.scale(M,M),l.strokeStyle="rgba(255, 255, 255, 0.88)",l.lineWidth=3.5,l.beginPath(),l.arc(0,0,26,0,Math.PI*2),l.stroke();let I=Ie(40,20,x),A=Ie(20,5,x);if(l.fillStyle="#ff453a",ae(l,-I/2,-I/2,I,I,A),l.fill(),l.restore(),r>0.01&&r<0.99)l.save(),l.strokeStyle=`rgba(255, 255, 255, ${(1-r)*0.92})`,l.lineWidth=4,l.beginPath(),l.arc(E,_,20+r*44,0,Math.PI*2),l.stroke(),l.fillStyle=`rgba(255, 255, 255, ${(1-r)*0.35})`,l.beginPath(),l.arc(E,_,14,0,Math.PI*2),l.fill(),l.restore()}else{let p=l.createLinearGradient(0,0,768,480);if(p.addColorStop(0,"#f3f7ff"),p.addColorStop(1,"#e7effe"),l.fillStyle=p,l.fillRect(0,0,768,480),l.fillStyle="rgba(255,255,255,0.92)",ae(l,28,24,712,56,28),l.fill(),l.fillStyle="#007aff",ae(l,46,37,30,30,9),l.fill(),l.fillStyle="#0f172a",l.font='700 22px -apple-system,"PingFang SC",sans-serif',l.fillText(h.hostTitle,88,60),l.fillStyle=g>0.3?"#007aff":"#64748b",l.font='600 18px -apple-system,"PingFang SC",sans-serif',l.fillText(c||(g>0.3?h.hostStreamBle:h.hostIdle),240,60),e==="download"){l.fillStyle="#ffffff",ae(l,28,102,712,346,28),l.fill(),l.fillStyle="#0f172a",l.font='700 24px -apple-system,"PingFang SC",sans-serif',l.fillText(h.hostDownload,58,166),l.fillStyle="#e2e8f0",ae(l,58,214,652,30,15),l.fill();let d=l.createLinearGradient(58,0,710,0);d.addColorStop(0,"#007aff"),d.addColorStop(1,"#06b6d4"),l.fillStyle=d,ae(l,58,214,Math.max(30,652*Math.min(1,a)),30,15),l.fill(),l.fillStyle="#007aff",l.font="700 44px -apple-system,sans-serif",l.fillText(`${Math.round(Math.min(1,a)*100)}%`,58,326)}else if(e==="multi"){l.fillStyle="#ffffff",ae(l,28,102,712,346,28),l.fill();let d=[{x:54,text:`● ${h.multiChip1}`,bg:"rgba(6, 182, 212, 0.14)",fg:"#0284c7"},{x:318,text:`● ${h.multiChip2}`,bg:"rgba(99, 102, 241, 0.14)",fg:"#4f46e5"}];for(let E of d)l.fillStyle=E.bg,ae(l,E.x,126,246,42,21),l.fill(),l.fillStyle=E.fg,l.font='700 18px -apple-system,"PingFang SC",sans-serif',l.fillText(E.text,E.x+20,154);for(let E=0;E<40;E++){let _=0.22+0.72*Math.abs(Math.sin(E*0.42+o*4.8)*Math.cos(E*0.16-o*2.1)),I=Ie(0.06,_,g)*168;l.fillStyle=g>0.15?`rgba(0, 122, 255, ${Ie(0.35,1,g)})`:"#cbd5e1",ae(l,58+E*16.4,316-I/2,9.5,Math.max(8,I),4.5),l.fill()}}else{l.fillStyle="#ffffff",ae(l,28,102,712,346,28),l.fill(),l.fillStyle="#334155",l.font='600 22px -apple-system,"PingFang SC",sans-serif',l.fillText(h.trackTitle,58,154);for(let d=0;d<40;d++){let E=0.22+0.72*Math.abs(Math.sin(d*0.42+o*4.8)*Math.cos(d*0.16-o*2.1)),M=Ie(0.06,E,g)*175;l.fillStyle=g>0.15?`rgba(0, 122, 255, ${Ie(0.35,1,g)})`:"#cbd5e1",ae(l,58+d*16.4,294-M/2,9.5,Math.max(8,M),4.5),l.fill()}}}u.needsUpdate=!0}function Ui(t,{activeBlend:e=0,micConnected:n=!1,tapPulse:i=0,bluetoothMic:s=!1,time:r,ui:a}){let{ctx:o,texture:c}=t,h=380,l=780,u=Math.max(0,Math.min(1,e)),f=Math.max(0,Math.min(1,i));o.fillStyle="#0c0f16",o.fillRect(0,0,380,780),o.fillStyle="#ffffff",o.font='700 26px -apple-system,"PingFang SC",sans-serif',o.fillText(a.phoneTitle,30,124);let m=u>0.3?s?"#818cf8":"#34d399":n?"#38bdf8":"#94a3b8";o.fillStyle=u>0.3?s?`rgba(99,102,241,${0.22*u})`:`rgba(16,185,129,${0.2*u})`:n?"rgba(56, 189, 248, 0.16)":"rgba(255,255,255,0.08)",ae(o,28,152,324,48,24),o.fill(),o.fillStyle=m,o.font='600 19px -apple-system,"PingFang SC",sans-serif';let g=u>0.3?`● ${s?a.phoneLiveBt:a.phoneLiveUsb}`:n?`● ${s?a.phoneReadyBt:a.phoneReadyUsb}`:`○ ${a.phoneIdle}`;o.fillText(g,48,183),o.fillStyle="rgba(255,255,255,0.05)",ae(o,24,234,332,344,28),o.fill();for(let M=0;M<28;M++){let I=0.22+0.72*Math.abs(Math.sin(M*0.55-r*5.6)),R=Ie(0.05,I,u)*230;o.fillStyle=u>0.15?`rgba(255, 69, 58, ${Ie(0.35,1,u)})`:"#334155",ae(o,44+M*10.6,406-R/2,5.5,Math.max(8,R),2.5),o.fill()}let x=190,p=672,d=1-0.14*Math.sin(f*Math.PI);o.save(),o.translate(x,p),o.scale(d,d),o.strokeStyle="rgba(255, 255, 255, 0.90)",o.lineWidth=5,o.beginPath(),o.arc(0,0,42,0,Math.PI*2),o.stroke();let E=Ie(66,32,u),_=Ie(33,8,u);if(o.fillStyle="#ff453a",ae(o,-E/2,-E/2,E,E,_),o.fill(),o.restore(),f>0.01&&f<0.99)o.save(),o.strokeStyle=`rgba(255, 255, 255, ${(1-f)*0.95})`,o.lineWidth=5,o.beginPath(),o.arc(x,p,32+f*66,0,Math.PI*2),o.stroke(),o.fillStyle=`rgba(255, 255, 255, ${(1-f)*0.42})`,o.beginPath(),o.arc(x,p,22,0,Math.PI*2),o.fill(),o.restore();c.needsUpdate=!0}function mc(t,{usbConnected:e,btConnected:n,streamBlend:i=0,time:s}){let{ctx:r,texture:a}=t,o=280,c=170,h=Math.max(0,Math.min(1,i));r.fillStyle="#050810",r.fillRect(0,0,280,170),r.fillStyle=e?"#38bdf8":"#64748b",r.font='700 21px -apple-system,"PingFang SC",sans-serif',r.fillText(e?"USB ●":"USB ○",20,38),r.fillStyle=n?"#818cf8":"#64748b",r.fillText(n?"BT Mic ●":"BT Mic ○",120,38);for(let l=0;l<18;l++){let u=0.22+0.75*Math.abs(Math.sin(l*0.58-s*6.4)),m=Ie(0.06,u,h)*76;r.fillStyle=h>0.15?`rgba(56, 189, 248, ${Ie(0.3,1,h)})`:"#1e293b",r.fillRect(20+l*13.5,146-m,8,Math.max(5,m))}a.needsUpdate=!0}var gc={" ":[8,"00000000000000000000000000000000"],"!":[8,"00000000080808080808080008080000"],'"':[8,"00002222222200000000000000000000"],"#":[8,"000000001212127e24247e4848480000"],$:[8,"00000000083e4948380e09493e080000"],"%":[8,"00000000314a4a340808162929460000"],"&":[8,"000000001c2222141829454246390000"],"'":[8,"00000808080800000000000000000000"],"(":[8,"00000004080810101010101008080400"],")":[8,"00000020101008080808080810102000"],"*":[8,"00000000000008492a1c2a4908000000"],"+":[8,"0000000000000808087f080808000000"],",":[8,"00000000000000000000000018080810"],"-":[8,"0000000000000000003c000000000000"],".":[8,"00000000000000000000000018180000"],"/":[8,"00000000020204080810102040400000"],"0":[8,"00000000182442464a52624224180000"],"1":[8,"000000000818280808080808083e0000"],"2":[8,"000000003c4242020c102040407e0000"],"3":[8,"000000003c4242021c020242423c0000"],"4":[8,"00000000040c142444447e0404040000"],"5":[8,"000000007e4040407c020202423c0000"],"6":[8,"000000001c2040407c424242423c0000"],"7":[8,"000000007e0202040404080808080000"],"8":[8,"000000003c4242423c424242423c0000"],"9":[8,"000000003c4242423e02020204380000"],":":[8,"00000000000018180000001818000000"],";":[8,"00000000000018180000001808081000"],"<":[8,"00000000000204081020100804020000"],"=":[8,"000000000000007e0000007e00000000"],">":[8,"00000000004020100804081020400000"],"?":[8,"000000003c4242020408080008080000"],"@":[8,"000000001c224a565252524e201e0000"],A:[8,"0000000018242442427e424242420000"],B:[8,"000000007c4242427c424242427c0000"],C:[8,"000000003c42424040404042423c0000"],D:[8,"00000000784442424242424244780000"],E:[8,"000000007e4040407c404040407e0000"],F:[8,"000000007e4040407c40404040400000"],G:[8,"000000003c424240404e4242463a0000"],H:[8,"00000000424242427e42424242420000"],I:[8,"000000003e08080808080808083e0000"],J:[8,"000000001f0404040404044444380000"],K:[8,"00000000424448506060504844420000"],L:[8,"000000004040404040404040407e0000"],M:[8,"00000000424266665a5a424242420000"],N:[8,"0000000042626252524a4a4646420000"],O:[8,"000000003c42424242424242423c0000"],P:[8,"000000007c4242427c40404040400000"],Q:[8,"000000003c4242424242425a663c0300"],R:[8,"000000007c4242427c48444442420000"],S:[8,"000000003c424240300c0242423c0000"],T:[8,"000000007f0808080808080808080000"],U:[8,"000000004242424242424242423c0000"],V:[8,"00000000414141222222141408080000"],W:[8,"00000000424242425a5a666642420000"],X:[8,"00000000424224241818242442420000"],Y:[8,"00000000414122221408080808080000"],Z:[8,"000000007e02020408102040407e0000"],"[":[8,"0000000e080808080808080808080e00"],"\\":[8,"00000000404020101008080402020000"],"]":[8,"00000070101010101010101010107000"],"^":[8,"00001824420000000000000000000000"],_:[8,"00000000000000000000000000007f00"],"`":[8,"00201008000000000000000000000000"],a:[8,"0000000000003c42023e4242463a0000"],b:[8,"0000004040405c6242424242625c0000"],c:[8,"0000000000003c4240404040423c0000"],d:[8,"0000000202023a4642424242463a0000"],e:[8,"0000000000003c42427e4040423c0000"],f:[8,"0000000c1010107c1010101010100000"],g:[8,"0000000000023a44444438203c42423c"],h:[8,"0000004040405c624242424242420000"],i:[8,"000000080800180808080808083e0000"],j:[8,"0000000404000c040404040404044830"],k:[8,"00000040404044485060504844420000"],l:[8,"000000180808080808080808083e0000"],m:[8,"00000000000076494949494949490000"],n:[8,"0000000000005c624242424242420000"],o:[8,"0000000000003c4242424242423c0000"],p:[8,"0000000000005c6242424242625c4040"],q:[8,"0000000000003a4642424242463a0202"],r:[8,"0000000000005c624240404040400000"],s:[8,"0000000000003c4240300c02423c0000"],t:[8,"000000001010107c10101010100c0000"],u:[8,"000000000000424242424242463a0000"],v:[8,"00000000000042424224242418180000"],w:[8,"00000000000041494949494949360000"],x:[8,"00000000000042422418182442420000"],y:[8,"0000000000004242424242261a02023c"],z:[8,"0000000000007e0204081020407e0000"],"{":[8,"0000000c10100808102010080810100c"],"|":[8,"00000808080808080808080808080808"],"}":[8,"00000030080810100804081010080830"],"~":[8,"00000031494600000000000000000000"],"←":[8,"0000000000000010207f201000000000"],"→":[8,"000000000000000804fe040800000000"],"一":[16,"0000000000000000000000000000fffe00000000000000000000000000000000"],"下":[16,"0000fffe02000200020002000240022002100208020802000200020002000200"],"不":[16,"00007ffc00800080010001000340052009101108210441048100010001000100"],"中":[16,"01000100010001003ff8210821082108210821083ff821080100010001000100"],"主":[16,"0200010000007ffc01000100010001003ff801000100010001000100fffe0000"],"于":[16,"00003ff80100010001000100fffe010001000100010001000100010005000200"],"产":[16,"020001007ffc00000820042004403ffe20002000200020002000400040008000"],"件":[16,"082008200920112011fc322032205420902017fe102010201020102010201020"],"会":[16,"010001000280044008203018cfe6000000007ffc02000400082010103ff81008"],"低":[16,"0808083c0be0122012203220322053fe9220121012101212120a128a13261212"],"体":[16,"084008400840104017fc304030e050e091501150124815f41842104010401040"],"余":[16,"0100010002800440082010102fe8c10601003ff8010011101108210445040200"],"侧":[16,"100417c414442454255465546554a55425542554255421042284224424142808"],"停":[16,"1080104017fc200023f8620863f8a0002ffe280223f820402040204021402080"],"储":[16,"1020102018fa2424242861fe6020bc4024fc25442644247c25442644247c2044"],"克":[16,"01000100fffe010001003ff82008200820083ff804400440084010422042c03e"],"关":[16,"10100810082000003ff8010001000100fffe010002800280044008203018c006"],"出":[16,"0100010021082108210821083ff801080100010041044104410441047ffc0004"],"分":[16,"00400440042008201010200840049fe204200420042008200820102021404080"],"切":[16,"1000100011fc104410441e44f044104410441244144418841084010402280410"],"列":[16,"00047f84080408241f2411242124212452248a24042404240804100420144008"],"剩":[16,"070278020802ff822a122a92eb122a926a92a9921c122a1249028882080a0804"],"动":[16,"004000407c40004001fc0044fe4420442044208448844484fd04450402280410"],"助":[16,"00207c204420442044fc7c24442444247c244424442444444e44f08401280210"],"单":[16,"1010082004403ff8210821083ff8210821083ff801000100fffe010001000100"],"占":[16,"01000100010001fe01000100010001003ff8200820082008200820083ff82008"],"压":[16,"00003ffe200020802080208020802ffc2080208020902088208840805ffe8000"],"发":[16,"01001110110822003ffc0200040007f80a080908111010a0204040a003181c06"],"可":[16,"00007ffe001000101f10111011101110111011101f1011100010001000500020"],"号":[16,"00001ff01010101010101ff00000fffe080010001ff000100010001000a00040"],"同":[16,"00003ffc200420042ff42004200427e424242424242427e42424200420142008"],"向":[16,"0200040008007ffc4004400447c4444444444444444447c44444400440144008"],"启":[16,"010000801ffc1004100410041ffc10001000100017fc24042404440487fc0404"],"品":[16,"00001ff010101010101010101ff0000000007c7c44444444444444447c7c4444"],"器":[16,"00003e7c224422443e7c01200110fffe02800c603018c0063e7c224422443e7c"],"噪":[16,"03f80208f20893f8900097bc94a494a497bc9040fffe91600250044818460040"],"回":[16,"00003ffc2004200427e42424242424242424242427e4200420043ffc20040000"],"固":[16,"00007ffc410441045ff4410441044fe44824482448244fe4482440047ffc4004"],"场":[16,"200023f0202020402080f90023fc21242124212422243a44e444488401280210"],"型":[16,"00047f84122412241224ffa4122422042214410881003ff801000100fffe0000"],"境":[16,"2080204023f82110f8a027fe200023f8220823f822083bf8e120412202220c1e"],"声":[16,"01000100fffe01007ffc00003ff8210821083ff8200020002000400040008000"],"复":[16,"100010001ffc20005ff090101ff010101ff004000ff01820644003801c70e00e"],"外":[16,"10401040104010403e40226042504248a4441444084008401040204040408040"],"多":[16,"0200020007f008203840048003400c8071f802080c103220014001800e007000"],"存":[16,"04000400fffe0800080013f810103020504097fe104010401040104011401080"],"定":[16,"020001007ffe4002800400003ff801000100110011f811001100290047fe8000"],"室":[16,"020001007ffe400280043ff8040008201ff0011001003ff801000100fffe0000"],"容":[16,"020001007ffe4002882411102288044008203018dff61010101010101ff01010"],"小":[16,"0100010001000100010011101108110421042102410281020100010005000200"],"屏":[16,"00003ff8200820083ff8241022202ff8222022203ffc22204220442084200820"],"已":[16,"00003ff0001000100010201020103ff02000200020002004200420041ffc0000"],"布":[16,"020002000200fffe0400090011003ff851089108110811081128111001000100"],"帮":[16,"0800087cff4808507e480844ff54104820404100bff821082108212821100100"],"序":[16,"010000803ffe200023f8201020a020402ffe2042204420404040404081400080"],"度":[16,"010000803ffe222022203ffc2220222023e020002ff02410422041c08630380e"],"开":[16,"00007ffc08200820082008200820fffe08200820082008201020102020204020"],"录":[16,"00003ff0001000101ff000100010fffe010021081190056009203118c5060200"],"形":[16,"00007f8412041208121012221202ffc412081210122212022204220842108260"],"快":[16,"10401040104013f8184854485048504897fe104010a010a01110111012081406"],"总":[16,"10100820044000001ff01010101010101ff01010010008844892481287f00000"],"恢":[16,"10401040104013fe188054905090511291521154129012281428104410841102"],"慢":[16,"23f8220823f83208abf8a000a7fca4a424a427fc200023f8211020e023182c06"],"或":[16,"004800440040fffe004000403e442244224422283e2800120732784a20860302"],"户":[16,"0200010001001ff810081008100810081ff81008100010001000200020004000"],"扬":[16,"100011f810101020fc40108011fe149218923092d11211221222144250942108"],"抗":[16,"10801040104013fcfc00100011f0151019103110d110111211121212520e2400"],"拾":[16,"1020102010501088fd04120211fc1400180031fcd10411041104110451fc2104"],"按":[16,"10401020102013fefa02144410401bfe3088d088110810d01020105050882304"],"换":[16,"1080108010f81108fa1015fc112419243124d12417fe10501050108851042602"],"摇":[16,"1008103c13c01004fa44112811fc1a203020d3fe102011241124112451fc2004"],"播":[16,"207827c022482150fbfc215022482c0633f8e248224823f822482248a3f84208"],"放":[16,"204010400040fe8020fe21083e88248824882450245024204450548889040202"],"方":[16,"020001000100fffe04000400040007f004100410041008100810101020a04040"],"时":[16,"000800087c08440845fe440844087c0844884448444844087c08440800280010"],"暂":[16,"100cfef0208048807efe08880e88f9084a081ff8101010101ff0101010101ff0"],"有":[16,"02000200fffe040004000ff0081018102ff0481088100ff00810081008500820"],"本":[16,"01000100010001007ffc0380054005400920111021084fe48102010001000100"],"机":[16,"100011f011101110fd10111031103910551055109110111211121212120e1400"],"样":[16,"1104108410881000fbfe1020302039fc5420502093fe10201020102010201020"],"步":[16,"0100010011f8110011001100fffe0100010011081110212040c003001c00e000"],"永":[16,"0200010000801f00010401087d9005a005400940092011102108c10605000200"],"没":[16,"000021f01110111081104210540e180013f82208e108211020a0204021b00e0e"],"波":[16,"00202020102013fe822242244a200bfc12841288e24822502220245024880906"],"测":[16,"000427c414441454855445544554155415542554e55421042284224424140808"],"滚":[16,"0080204017fc111082484484412013f010102088e15023202510294821860100"],"熄":[16,"1020104011fc150459fc510451fc910411fc1040102028a4268a428a44788000"],"片":[16,"004010401040104010401ffc1000100010001fe0102010201020202020204020"],"版":[16,"0808481c49e0490049007dfc41444144794449284928491049104a284a448c82"],"率":[16,"020001007ffc020044442f88111022484fe400200100fffe0100010001000100"],"环":[16,"00000000fdfe10101010102010207c6810a41122122210201c20e02040200020"],"现":[16,"000001fcfd0411041124112411247d2411241154105010901c90e1124212040e"],"用":[16,"00003ff82108210821083ff82108210821083ff8210821082108410841288010"],"电":[16,"0100010001003ff82108210821083ff82108210821083ff8210a0102010200fe"],"确":[16,"00400040fc7c1084110822fe3c92649264fea492249224fe3c922512210a0204"],"离":[16,"02000100fffe00001450139014501ff001007ffc420444444fe4442440144008"],"移":[16,"08201c20f07c10841148fc30102030483990543e544291a41018101010601180"],"空":[16,"020001007ffe400288241010200800001ff0010001000100010001007ffc0000"],"立":[16,"02000100010000007ffc000000101010082008200440044004800000fffe0000"],"等":[16,"20403f7e4890850801003ff801000100fffe000000207ffc0820042004a00040"],"线":[16,"105010482040245c45e0f840105e23e04044fc48403000221c52e08a43060002"],"缩":[16,"2040202027fe44025100f1fe221026204a7cf2444244027c3244c244027c0244"],"翻":[16,"0e00f1dc92445444ff5438cc544482447c4c54d455647c44544454447d544488"],"自":[16,"0100020004001ff01010101010101ff0101010101ff01010101010101ff01010"],"芯":[16,"08200820fffe0820082002000100008004082404240244028410041003f00000"],"街":[16,"1100110027dc4100810017c0203e6108a10827c82108210821c82e0824282010"],"表":[16,"010001007ffc010001003ff801000100fffe0500088818502820c9180a060c00"],"认":[16,"004020401040104000400040f040104010a010a010a015101910120804040802"],"议":[16,"008020481248120802080110f110111010a010a01040144018a0111002080c06"],"试":[16,"002820241024102007fe0020f02017e0112011101110151019ca170a02060002"],"话":[16,"0008203c11e01020002003fef0201020102011fc110411041504190411fc0104"],"轨":[16,"208020802080fc8043f050909090fc90109010901c90f09251121112120e1400"],"输":[16,"204020a02110fa0825f6400053c49254fa5413d41a54f25453d41244125412c8"],"返":[16,"0008203c13c01200020003fcf204128812501220125014881504280047fe0000"],"选":[16,"00402240124013f804400040f7fc11201120112012241224141c280047fe0000"],"通":[16,"000047f8201021a0004007fce444244427fc2444244427fc2444245454088ffe"],"速":[16,"0040204017fc104003f80248f24813f810e01150124814441040280047fe0000"],"道":[16,"02082110100017fc008003f8f20813f8120813f8120813f81208280047fe0000"],"采":[16,"001000f83f00020011100910082001007ffc03800540092011102108c1060100"],"量":[16,"00001ff010101ff01010fffe00001ff011101ff011101ff001001ff001007ffc"],"钟":[16,"102010203c20202041fcbd2411241124fd2411fc112410201420182010200020"],"锁":[16,"102011243ca420a84020bdfc11041124fd241124112411241450188811040202"],"键":[16,"201020103b7c211441fe7a14a27c2710f97c251025fe22102a10350028fe0000"],"长":[16,"0800081008200840088009000800fffe0a0009000880084009200a180c060800"],"闭":[16,"200017fc0004408440845ff44084418442844484488450844284410440144008"],"间":[16,"200013fc1004400447c444444444444447c444444444444447c4400440144008"],"音":[16,"020001003ff8000008200440fffe00001ff0101010101ff0101010101ff01010"],"页":[16,"00007ffc020004001ff010101110111011101110111012900240042018106008"],"频":[16,"100011fe50205c4051fc5104ff2401241124552455245544845008883104c202"],"风":[16,"00003ff02010201028502450229022902110211022902292244a484a40068002"],"首":[16,"10100820fffe020004003ff8200820083ff8200820083ff8200820083ff82008"],"高":[16,"02000100fffe00000fe0082008200fe000007ffc40044fe4482448244fe4400c"],"麦":[16,"010001007ffc010001003ff801000100fffe08001ff02820444003801c70e00e"]};var Ee=240,li=135,mf=16,F_=8,Ja=18,O_=16,vc=li-Ja,_c=li-mf+1,xc=2500,hf=40,B_=4*F_,Se={BG:[0,0,0],TEXT:[255,255,255],SECONDARY:[181,182,181],WAVE:[58,223,189],PROGRESS:[82,198,255],PROGRESS_TRACK:[41,49,49],PANEL:[8,8,8],MENU_HIGHLIGHT:[33,36,33],MENU_ON:[90,223,90],MENU_OFF:[255,49,49]},z_=[32,48,40,292,162,100,40,48,40,100,162,292,40,48,32],k_=[32,112,248,32,39,39,551,1825,546,548,296,240,32,112,112],H_=[[48,112,244,2034,2033,2033,2033,2034,244,112,48,0],[272,274,914,919,279,314,314,274,274,274,0,0],[240,240,240,240,756,756,516,264,240,96,96,240],[0,634,645,1205,1189,2212,2196,1157,1205,645,634,0],[30,18,1938,18,1938,18,1974,54,0,0,0,0],[0,2046,1026,1058,1090,1138,1026,2046,96,240,0,0]],G_=[0,2040,1300,1298,1522,1026,1530,1290,1290,1290,2046,0],uf=["扬声器同步输出","扬声器音量","麦克风输出音量","摇一摇开关扬声器","音频列表","自动熄屏"],W_=["低","中","高"],V_=["100%","25%","50%","75%"],ff=new Map;function gf(t){let e=ff.get(t);if(e)return e;let n=gc[t]??gc[" "],i=n[0],s=n[1],r=new Uint8Array(s.length/2);for(let a=0;a<r.length;a++)r[a]=parseInt(s.slice(a*2,a*2+2),16);return e={width:i,bytes:r},ff.set(t,e),e}function yr(t,e,n,i){if(e<0||e>=Ee||n<0||n>=li)return;let s=(n*Ee+e)*4;t[s]=i[0],t[s+1]=i[1],t[s+2]=i[2],t[s+3]=255}function _r(t,e,n,i,s,r){let a=Math.min(Ee,e+i),o=Math.min(li,n+s);for(let c=Math.max(0,n);c<o;c++)for(let h=Math.max(0,e);h<a;h++){let l=(c*Ee+h)*4;t[l]=r[0],t[l+1]=r[1],t[l+2]=r[2],t[l+3]=255}}function xr(t){let e=0;for(let n of t)e+=gf(n).width;return e}function Sc(t,e,n,i,s,r,a){let o=n;for(let c of e){let{width:h,bytes:l}=gf(c);if(n>=a)break;if(n+h>r){let u=h>>3;for(let f=0;f<mf;f++){let m=i+f;if(m<0||m>=li)continue;for(let g=0;g<h;g++)if(l[f*u+(g>>3)]&128>>(g&7)){let p=n+g;if(p>=r&&p<a)yr(t,p,m,s)}}}n+=h}return n-o}function fn(t,e,n,i,s){return Sc(t,e,n,i,s,0,Ee)}function X_(t,e,n,i,s,r,a){let o=xr(e),c=o+B_,h=0;if(o>s-i){let l=xc+(c-1)*hf,u=Math.max(0,Math.floor(a))%l;if(u>=xc)h=1+Math.floor((u-xc)/hf)}if(Sc(t,e,i-h,n,r,i,s),h)Sc(t,e,i+(c-h),n,r,i,s)}function q_(t,e){let n=e?z_:k_;for(let i=0;i<n.length;i++)for(let s=1;s<=11;s++)if(n[i]&1<<11-s)yr(t,s,i+2,Se.SECONDARY)}function Y_(t,e){let n=t*0.14+e*3.7,i=0.45+0.55*Math.max(0,Math.sin(n*0.23+Math.cos(n*0.09)*1.4)),s=0.35+0.65*Math.abs(Math.sin(n*0.91+e)*Math.cos(n*0.37-e*0.5)),r=0.72+0.28*Math.sin(t*1.93+e*5.1),a=Math.min(0.95,Math.max(0.08,i*s*r)),o=0.85+0.15*Math.sin(t*2.7+e);return{high:Math.round(a*32767),low:-Math.round(a*o*32767)}}function df(t,e,n,i){let s=Math.floor((n+i)/2),r=Math.floor((i-n)/2),a=28,o=Math.max(0,e.waveformAge??0),c=Math.min(Ee,Math.floor(o*28)+(e.waveformPrefilled?Ee:0)),h=Math.floor(o*28),l=(e.trackIndex??0)+1;for(let u=0;u<Ee;u++){let f=Ee-1-u;if(f>=c)continue;let m=Y_(h-f+1000,l),g=s-Math.floor((m.high*r+16384)/32768),x=s+Math.floor((-m.low*r+16384)/32768);for(let p=g;p<=x;p++)yr(t,u,p,Se.WAVE)}}function yc(t){let e=Math.max(0,Math.floor(t));return`${String(Math.floor(e/60)).padStart(2,"0")}:${String(e%60).padStart(2,"0")}`}function pf(t,e,n,i,s){for(let r=0;r<12;r++){let a=e[r];for(let o=0;o<12;o++)if(a&1<<11-o)yr(t,n+o,i+r,s)}}function Z_(t,e){_r(t,0,0,Ee,li,Se.PANEL);let n=18,i=20;for(let s=0;s<uf.length;s++){let r=s*n,a=s===e.selected,o=a?Se.TEXT:Se.SECONDARY;if(a)_r(t,0,r,Ee,n,Se.MENU_HIGHLIGHT);pf(t,H_[s],4,r+3,o);let c=fn(t,uf[s],i,r+1,o);if(s===3||s===5)pf(t,G_,i+c+4,r+3,o);let h=null;if(s===0)h=e.speaker?"开":"关";if(s===1)h=W_[e.volume??1];if(s===2)h=V_[e.micVolume??0];if(s===3)h=e.shakeEnabled?"开":"关";if(h!==null){let l=h==="开"?Se.MENU_ON:h==="关"?Se.MENU_OFF:o;fn(t,h,Ee-xr(h)-4,r+1,l)}}}function $_(t,e){let i=vc-24,s=xr(e),r=Math.floor((Ee-s)/2);_r(t,r-6,i,s+12,24,Se.MENU_HIGHLIGHT),fn(t,e,r,i+4,Se.TEXT)}function ws(t,e){let{ctx:n,texture:i}=t,s=n.createImageData(Ee,li),r=s.data;for(let a=3;a<r.length;a+=4)r[a]=255;if(e.mode==="stream"){if(e.streaming)df(r,e,Ja,vc-1);q_(r,Boolean(e.bluetooth)),fn(r,e.formatLabel||"48kHz 2ch PCM16",O_,1,Se.SECONDARY);let a=yc(e.loadedSeconds??0);fn(r,`${a} loaded`,0,_c,Se.SECONDARY)}else if(typeof e.downloadProgress==="number"&&e.downloadProgress<1){fn(r,e.trackTitle||"sample.wav",1,14,Se.TEXT),fn(r,e.formatLabel||"48kHz 2ch Opus",1,36,Se.SECONDARY);let a=74;_r(r,12,a,Ee-24,12,Se.PROGRESS_TRACK),_r(r,12,a,Math.floor((Ee-24)*e.downloadProgress),12,Se.PROGRESS);let o=`${Math.round(e.downloadProgress*100)}%`;fn(r,o,Math.floor((Ee-xr(o))/2),96,Se.TEXT)}else{df(r,e,2*Ja,vc-1),X_(r,e.trackTitle||"sample.wav",1,0,Ee,Se.TEXT,e.titleElapsedMs??0),fn(r,e.formatLabel||"48kHz 2ch PCM16",0,Ja+1,Se.SECONDARY),fn(r,yc(e.playedSeconds??0),0,_c,Se.SECONDARY);let a=yc(e.totalSeconds??45);fn(r,a,Ee-xr(a),_c,Se.SECONDARY);let o=Math.min(Ee,Math.floor((e.playedSeconds??0)*Ee/Math.max(1,e.totalSeconds??45)));for(let c=0;c<Ee;c++)yr(r,c,li-1,c<o?Se.PROGRESS:Se.PROGRESS_TRACK);if(e.menu?.page==="root")Z_(r,e.menu);else if(e.toast)$_(r,e.toast)}n.putImageData(s,0,0),i.needsUpdate=!0}var dn=ve.scenes;function Ye(t,e=0,n=1){return Math.max(e,Math.min(n,t))}function se(t){let e=Ye(t);return e*e*(3-2*e)}function pn(t){return 1-(1-Ye(t))**3}function Mc(t){let e=Ye(t);return e<0.5?4*e*e*e:1-(-2*e+2)**3/2}function _f(t){if(t<0||t>=2.05)return 0;if(t<0.25)return se(t/0.25);if(t<=1.55)return 1;return 1-se((t-1.55)/0.5)}function xf(t,e){let n=dn[t]??dn[0];for(let i of n.subtitles)if(e>=i.from&&e<=i.to)return i.text;return n.subtitles[n.subtitles.length-1]?.text??""}function ci(t,e,n,i){if(t<e||t>i)return 0;if(t<=n)return se((t-e)/Math.max(0.001,n-e));return 1-se((t-n)/Math.max(0.001,i-n))}function hi(t,e,n=0.52){if(t<e||t>e+n)return 0;return Ye((t-e)/n)}function yf(t){let e=t<4.95?se((t-1.85)/0.3):1-se((t-5.1)/0.35),n=t<4.95?pn((t-2)/0.55):1-se((t-4.95)/0.35),i=Ye((t-2.55)/2.3),s=t<4.9?se((t-2.55)/0.3):1-se((t-4.85)/0.2),r=Mc((t-5.05)/0.8),a=Mc((t-5.2)/0.8),o=Mc((t-5.3)/0.8),c=se((t-5.8)/0.3),h=pn((t-5.9)/0.55),l=t>=6.4,u=hi(t,6.7,0.52),f=se((t-6.8)/0.3),m=t>=6.8,g=t>=8.6&&t<11.8,x=0;if(t>=10.6)x=3;else if(t>=10.2)x=2;else if(t>=9.8)x=1;let p=t>=9.4,d=t>=11,E=Math.max(ci(t,7.8,8.4,8.85),ci(t,9.7,9.8,9.92),ci(t,10.1,10.2,10.32),ci(t,10.5,10.6,10.72),ci(t,11.45,11.75,12.05)),_=Math.max(ci(t,9.25,9.4,9.56),ci(t,10.85,11,11.16)),M=t>=12.3&&t<=12.95,I=ci(t,12.3,12.62,12.95),A=M?Math.sin((t-12.3)*20)*0.085*I:0,R=M?Math.sin((t-12.3)*20)*0.095*I:0,F=t>=12.65?se((t-12.65)/0.45):0;return{downloadPlug:n,downloadCableOpacity:e,downloadProgress:i,downloadingFlow:s,hostExit:r,flipProgress:a,phoneEnter:o,phoneCableOpacity:c,phonePlug:h,phoneMicConnected:l,phoneRecordTap:u,recordingBlend:f,streaming:m,pressSide:E,pressPrimary:_,shakeAngle:A,shakeShiftX:R,speakerPreviewIntensity:F,screenState:{mode:"offline",trackIndex:0,downloadProgress:t<5.3?i:1,trackTitle:ve.ui.trackTitle,formatLabel:"48kHz 2ch Opus",playedSeconds:m?t-6.8+12:0,totalSeconds:45,titleElapsedMs:Math.max(0,(t-6.8)*1000),waveformPrefilled:!1,waveformAge:Math.max(0,t-6.8),toast:t>=12.75&&t<15.3?ve.ui.toastSpeakerOn:null,menu:{page:g?"root":"closed",selected:x,speaker:p,volume:1,micVolume:0,shakeEnabled:d}}}}var Ir=document.getElementById("webgl"),J_=document.getElementById("leaders"),K_=document.getElementById("tooltips"),ui=document.getElementById("subtitle"),vr=document.getElementById("intro"),Q_=document.getElementById("intro-badge"),j_=document.getElementById("intro-title"),tx=document.getElementById("intro-desc"),ki=new lc({canvas:Ir,antialias:!0,alpha:!0,powerPreference:"high-performance"});ki.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ki.outputColorSpace=En;ki.toneMapping=da;ki.toneMappingExposure=1.04;var gn=new ms,ex=new dr(ki);gn.environment=ex.fromScene(new cc,0.04).texture;gn.environmentIntensity=0.95;var zi=new ze(32,1.7777777777777777,0.1,100);zi.position.set(0,0.25,14.3);gn.add(new Ha("#ffffff","#94a3b8",1.25));var Ef=new ys("#ffffff",1.7);Ef.position.set(6,11,14);gn.add(Ef);var Tf=new ys("#38bdf8",0.85);Tf.position.set(-10,5,-6);gn.add(Tf);var wf=new ys("#818cf8",0.6);wf.position.set(10,-3,-8);gn.add(wf);var mn=lf(),Ne=sf(),nx=Ts(Ne.root),ix={anchor:Ne.group,pos:new C(2.408,0,0.28),exit:new C(1,0,0),thin:new C(0,0,1),plugScale:0.84},Tc=of();Tc.mesh.position.set(-4.05,0,0.25);Ne.group.add(Tc.mesh);var Bi=cf(),In=pc(),Tr=pc();gn.add(mn.root,Ne.root,Bi.root,In.root,Tr.root);var wr=gr({mode:"horizontal",sag:0.34,repeat:2.6,forwardColors:["#007aff00","#007aff77","#38bdf8ff","#e0f2feff"],returnColors:["#10b98100","#10b98177","#34d399ff","#ecfdf5ff"]}),to=gr({mode:"horizontal",sag:0.28,repeat:2.4,forwardColors:["#007aff00","#007aff77","#38bdf8ff","#e0f2feff"]}),Ar=gr({mode:"toBottom",sag:0.48,repeat:2.6,forwardColors:["#007aff00","#007aff77","#38bdf8ff","#e0f2feff"]}),Ec=gr({mode:"toBottom",sag:0.48,repeat:2.6,forwardColors:["#10b98100","#10b98177","#34d399ff","#ecfdf5ff"]}),Rr=dc({color:"#06b6d4",flowColors:["#06b6d400","#06b6d488","#22d3eeff","#ecfeffff"]}),eo=dc({color:"#6366f1",flowColors:["#6366f100","#6366f188","#818cf8ff","#eef2ffff"]});gn.add(wr.group,to.group,Ar.group,Ec.group,Rr.group,eo.group);function jt(t,e,n,i,s,r,a,o,c=0){return{pos:new C(t,e,n),rot:new qe(i,s,r),scale:a,alpha:o,flipZ:c}}function Sr(t,e,n,i){if(i){t.pos.copy(e.pos),t.rot.copy(e.rot),t.scale=e.scale,t.alpha=e.alpha,t.flipZ=e.flipZ??0;return}t.pos.lerp(e.pos,n),t.rot.x=Ae.lerp(t.rot.x,e.rot.x,n),t.rot.y=Ae.lerp(t.rot.y,e.rot.y,n),t.rot.z=Ae.lerp(t.rot.z,e.rot.z,n),t.scale=Ae.lerp(t.scale,e.scale,n),t.alpha=Ae.lerp(t.alpha,e.alpha,n),t.flipZ=Ae.lerp(t.flipZ,e.flipZ??0,n)}function Mr(t,e,n){let i=Ye(n.alpha),s=(1-i)*-0.32,r=n.scale*(0.9+0.1*i);t.position.set(n.pos.x,n.pos.y+s,n.pos.z),t.rotation.copy(n.rot),t.scale.setScalar(r),fc(t,e,i)}var br=jt(-4.55,0.55,0,0.08,0.2,0,1.08,1),Vn=jt(0.25,0.55,0.25,0.05,-0.04,0,0.84,1,0),Ka=jt(0.55,0.05,0.15,0.06,-0.04,0,1.02,0),Er=jt(4.85,0.55,0,0.05,-0.18,0,1.06,1),bc=jt(5.05,-1.6,0,0.04,-0.18,0,0.78,0),vf=new C(0,0.25,14.3),Sf=new C(0,0.15,0.15),Di=new C(0,0.25,14.3),Ni=new C(0,0.15,0.15),Xn={hostStick:0,hostEsp:0,stickPhoneBlue:0,stickPhoneGreen:0,ble:0,btMic:0},Qa=new Map;function sx(t,e,n){let i=Ir.clientWidth||1,s=Ir.clientHeight||1,r=new Set,a=[],o=n?1:1-Math.exp(-e*10);for(let c of t){r.add(c.id);let h=Qa.get(c.id);if(!h){let d=document.createElement("div");d.className="pin-tip",K_.appendChild(d),h={el:d,alpha:n?c.visible?1:0:0},Qa.set(c.id,h)}let l=c.visible?1:0;if(h.alpha=Ae.lerp(h.alpha,l,o),h.alpha<0.01)h.alpha=0;h.el.textContent=c.text,h.el.style.setProperty("--dot",c.color||"#007aff"),h.el.style.opacity=h.alpha.toFixed(3);let u=c.world.clone();u.project(zi);let f=(u.x*0.5+0.5)*i,m=(-u.y*0.5+0.5)*s,g=Ye(f+(c.dx||0),76,i-76),x=Ye(m+(c.dy||-36),24,s-52),p=(1-h.alpha)*6;if(h.el.style.left=`${g}px`,h.el.style.top=`${x+p}px`,h.alpha>0.02){let d=c.color||"#007aff",E=(0.55*h.alpha).toFixed(3),_=h.alpha.toFixed(3);a.push(`<line x1="${f.toFixed(1)}" y1="${m.toFixed(1)}" x2="${g.toFixed(1)}" y2="${(x+p).toFixed(1)}" stroke="${d}" stroke-opacity="${E}" stroke-width="1.5" stroke-dasharray="3 3" /><circle cx="${f.toFixed(1)}" cy="${m.toFixed(1)}" r="4" fill="${d}" fill-opacity="${_}" stroke="#ffffff" stroke-opacity="${_}" stroke-width="1.8" />`)}}for(let[c,h]of Qa.entries())if(!r.has(c)){if(h.alpha=n?0:Ae.lerp(h.alpha,0,o),h.el.style.opacity=h.alpha.toFixed(3),h.alpha<=0.015)h.el.remove(),Qa.delete(c)}J_.innerHTML=a.join("")}var Fi="",ja="",Oi=null;function rx(t,e){if(e){if(Oi)clearTimeout(Oi),Oi=null;Fi=t,ja=t,ui.textContent=t,ui.classList.toggle("fading",!t);return}if(t===ja)return;if(ja=t,!t){ui.classList.add("fading"),Fi="";return}if(!Fi){Fi=t,ui.textContent=t,ui.classList.remove("fading");return}if(ui.classList.add("fading"),Oi)clearTimeout(Oi);Oi=setTimeout(()=>{if(Fi=ja,ui.textContent=Fi,Fi)ui.classList.remove("fading");Oi=null},180)}var wc=new URLSearchParams(location.search),Ue=Ye(Number(wc.get("scene")||0),0,dn.length-1),fi=Number(wc.get("t")||0),Cr=wc.get("autoplay")!=="0",Mf=performance.now(),bf=0;function As(t=!1){let e=performance.now();if(!t&&e-bf<90)return;bf=e;let n=dn[Ue];window.parent?.postMessage({type:"showcase-demo-state",sceneIndex:Ue,sceneId:n.id,elapsed:Number(fi.toFixed(2)),duration:n.duration,running:Cr},location.origin)}window.addEventListener("message",(t)=>{if(t.origin!==location.origin||t.source!==window.parent)return;let e=t.data;if(!e||typeof e!=="object")return;if(e.type==="play")Cr=!0,As(!0);else if(e.type==="pause")Cr=!1,As(!0);else if(e.type==="seek"&&typeof e.time==="number")fi=Ye(e.time,0,dn[Ue].duration),As(!0);else if(e.type==="setScene"&&typeof e.sceneIndex==="number"){if(Ue=Ye(Math.floor(e.sceneIndex),0,dn.length-1),fi=typeof e.time==="number"?Ye(e.time,0,dn[Ue].duration):0,e.autoplay!==void 0)Cr=Boolean(e.autoplay);As(!0)}});function Af(){let t=Ir.clientWidth||window.innerWidth||960,e=Ir.clientHeight||window.innerHeight||540;ki.setSize(t,e,!1),zi.aspect=t/e,zi.updateProjectionMatrix()}window.addEventListener("resize",Af);Af();function Rf(t,e=!1){let n=dn[Ue];if(Cr){if(fi+=t,fi>=n.duration)Ue=(Ue+1)%dn.length,fi=0,As(!0)}let i=dn[Ue],s=fi,r=e?1:1-Math.exp(-t*7.5),a=e?1:1-Math.exp(-t*6),o=e?1:1-Math.exp(-t*10),c=_f(s);if(c>0.01){vr.style.display="flex",vr.style.opacity=c.toFixed(3);let tt=1+(1-c)*0.025;vr.style.transform=`scale(${tt.toFixed(4)})`,Q_.textContent=i.intro.badge,j_.textContent=i.intro.title,tx.textContent=i.intro.desc}else vr.style.display="none",vr.style.opacity="0";let h=jt(-4.55,0.55,0,0.08,0.2,0,1.08,0),l=jt(0.25,0.55,0.25,0.05,-0.04,0,0.84,0,0),u=jt(0.55,0.05,0.15,0.06,-0.04,0,1.02,0),f=jt(4.85,0.55,0,0.05,-0.18,0,1.06,0),m=jt(5.05,-1.6,-0.6,0.04,-0.18,0,0.78,0),g={hostStick:0,hostEsp:0,stickPhoneBlue:0,stickPhoneGreen:0,ble:0,btMic:0},x=1,p=0,d=0,E=1,_=0,M=1,I=0,A=1,R=0,F=1,b=0,v=1,P=0,k=0,L=0,B=0,V=0.25,z=[],q=s>=1.9;if(Ue===0){Di.set(0,0.22,14.3),Ni.set(0,0.12,0.15),Object.assign(h,jt(-4.55,0.55,0,0.08,0.2,0,1.08,1)),Object.assign(l,jt(0.25,0.52,0.25,0.05,-0.04,0,0.84,1,0)),Object.assign(u,jt(0.25,-0.6,-1.2,0.06,-0.04,0,0.88,0)),Object.assign(f,jt(4.85,0.52,0,0.05,-0.18,0,1.06,1)),g.ble=1,F=1,b=1,g.stickPhoneBlue=se((s-4.05)/0.3),M=pn((s-4.2)/0.55);let tt=s>=4.7,Pt=hi(s,5.4,0.52),w=se((s-5.5)/0.28);I=w,Li(mn.screen,{mode:"stream",activeBlend:1,time:s,subtitle:ve.ui.hostStreamBle,ui:ve.ui}),Ui(In.screen,{activeBlend:w,micConnected:tt,tapPulse:Pt,bluetoothMic:!1,time:s,ui:ve.ui}),V=0.5+0.5*Math.sin(s*5),ws(Ne.screen,{mode:"stream",bluetooth:!0,formatLabel:"16kHz 1ch PCM16",streaming:!0,waveformPrefilled:!0,waveformAge:s+2,loadedSeconds:Math.floor(s)+4,trackIndex:0});let X=i.tooltips;z.push({id:"s0-ble",text:X.ble,color:"#06b6d4",getWorld:()=>Rr.getApex(),dx:0,dy:-48,visible:q},{id:"s0-usb",text:X.usbMic,color:"#007aff",getWorld:()=>Ar.samplePoint(0.5),dx:-12,dy:38,visible:q&&s>=4.75})}else if(Ue===1){Di.set(0,0.18,12.8),Ni.set(0,0.05,0.15),Object.assign(h,jt(-3.45,0.65,0,0.08,0.18,0,1.1,1)),Object.assign(l,jt(3.45,-0.34,0.15,0.04,-0.1,0,0.96,1,Math.PI)),Object.assign(u,jt(0.5,-0.8,-1.2,0.06,-0.04,0,0.88,0)),Object.assign(f,jt(7.8,0.5,-0.8,0.05,-0.18,0,0.94,0)),g.hostStick=se((s-1.85)/0.3),x=pn((s-2)/0.55);let tt=hi(s,3.1,0.5),Pt=se((s-3.2)/0.28);p=Pt;let w=hi(s,5.9,0.52),X=se((s-6)/0.28);d=X,Li(mn.screen,{mode:"dual-usb",activeBlend:Pt,recordBlend:X,streamTap:tt,recordTap:w,time:s,ui:ve.ui}),V=Pt>0.2?0.5+0.5*Math.sin(s*5):0.2,ws(Ne.screen,{mode:"stream",bluetooth:!1,formatLabel:"48kHz 2ch PCM16",streaming:Pt>0.2,waveformAge:Math.max(0,s-3.2),loadedSeconds:Pt>0.2?Math.floor(s-3.2)+2:0,trackIndex:1});let Z=i.tooltips;z.push({id:"s1-ctrl",text:Z.usbCtrl,color:"#007aff",getWorld:()=>wr.samplePoint(0.32),dx:-44,dy:42,visible:q&&s>=3.25},{id:"s1-mic",text:Z.usbMic,color:"#10b981",getWorld:()=>wr.samplePoint(0.68),dx:44,dy:42,visible:q&&s>=6.05})}else if(Ue===2){Di.set(0,0.22,14.3),Ni.set(0,0.12,0.15),Object.assign(h,jt(-4.95,0.6,0,0.08,0.2,0,1.04,1)),Object.assign(l,jt(0.25,-1,-1.2,0.05,-0.04,0,0.78,0,0)),Object.assign(u,jt(0.6,-0.36,0.15,0.06,-0.04,0,1.04,1)),Object.assign(f,jt(4.95,0.52,0,0.05,-0.18,0,1.06,1)),g.hostEsp=se((s-1.85)/0.3),E=pn((s-2)/0.55);let tt=se((s-2.6)/0.32);_=tt,g.btMic=se((s-4.15)/0.3),v=pn((s-4.2)/0.65);let Pt=s>=4.8,w=hi(s,5.6,0.52),X=se((s-5.7)/0.28);P=X,Li(mn.screen,{mode:"stream",activeBlend:tt,time:s,subtitle:tt>0.3?ve.ui.hostStreamUsb:ve.ui.hostIdle,ui:ve.ui}),mc(Bi.screen,{usbConnected:E>0.85,btConnected:Pt,streamBlend:tt,time:s}),Ui(In.screen,{activeBlend:X,micConnected:Pt,tapPulse:w,bluetoothMic:!0,time:s,ui:ve.ui});let Z=i.tooltips;z.push({id:"s2-usb",text:Z.usbCtrl,color:"#007aff",getWorld:()=>to.samplePoint(0.5),dx:0,dy:42,visible:q&&s>=2.6},{id:"s2-bt",text:Z.btMic,color:"#6366f1",getWorld:()=>eo.getApex(),dx:0,dy:-48,visible:q&&s>=4.7})}else if(Ue===3){Di.set(0.15,0.2,16.8),Ni.set(0.15,0.1,0.15),Object.assign(h,jt(-5.05,0.25,0,0.07,0.2,0,1.04,1)),Object.assign(l,jt(0.3,2.15,0.2,0.04,-0.04,0,0.72,1,0)),Object.assign(f,jt(5.25,2.3,0,0.04,-0.18,0,0.72,1)),Object.assign(u,jt(0.3,-1.85,0.15,0.05,-0.04,0,0.86,1)),Object.assign(m,jt(5.25,-2.05,0,0.04,-0.18,0,0.72,1)),g.ble=se((s-1.9)/0.3),F=pn((s-1.95)/0.65),g.hostEsp=se((s-1.9)/0.3),E=pn((s-2)/0.55),g.stickPhoneBlue=1,M=1,g.btMic=se((s-2.2)/0.3),v=pn((s-2.25)/0.65);let tt=se((s-3.6)/0.32);b=tt,_=tt;let Pt=hi(s,5.6,0.52),w=se((s-5.7)/0.28);I=w,P=w,Li(mn.screen,{mode:"multi",activeBlend:tt,time:s,subtitle:tt>0.3?ve.ui.hostStreamMulti:ve.ui.hostIdle,ui:ve.ui}),V=tt>0.2?0.5+0.5*Math.sin(s*5):0.2,ws(Ne.screen,{mode:"stream",bluetooth:!0,formatLabel:"16kHz 1ch Opus",streaming:tt>0.2,waveformAge:Math.max(0,s-3.6),loadedSeconds:tt>0.2?Math.floor(s-3.6)+2:0,trackIndex:0}),mc(Bi.screen,{usbConnected:E>0.85,btConnected:s>=2.85,streamBlend:tt,time:s}),Ui(In.screen,{activeBlend:w,micConnected:!0,tapPulse:Pt,bluetoothMic:!1,time:s,ui:ve.ui}),Ui(Tr.screen,{activeBlend:w,micConnected:s>=2.85,tapPulse:Pt,bluetoothMic:!0,time:s,ui:ve.ui});let X=i.tooltips;z.push({id:"s3m-ble",text:X.ble,color:"#06b6d4",getWorld:()=>Rr.getApex(),dx:0,dy:-46,visible:q&&s>=2.5},{id:"s3m-usbctrl",text:X.usbCtrl,color:"#007aff",getWorld:()=>to.samplePoint(0.5),dx:-6,dy:40,visible:q&&s>=2.6},{id:"s3m-usbmic",text:X.usbMic,color:"#007aff",getWorld:()=>Ar.samplePoint(0.4),dx:18,dy:-36,visible:q&&s>=5.75},{id:"s3m-btmic",text:X.btMic,color:"#6366f1",getWorld:()=>eo.getApex(),dx:0,dy:-42,visible:q&&s>=5.75})}else if(Ue===4){let tt=yf(s),Pt=se((s-7.55)/0.85),w=se((s-12.15)/0.55),X=Ae.lerp(0,1.55,tt.phoneEnter),Z=Ae.lerp(13,13.4,tt.phoneEnter);Di.set(Ae.lerp(X,-0.35-1.05*w,Pt),Ae.lerp(0.22,0.52,Pt),Ae.lerp(Z,8.8+1.5*w,Pt)),Ni.set(Ae.lerp(X,-0.35-1.15*w,Pt),Ae.lerp(0.1,0.45,Pt),0.25);let K=1-tt.hostExit;Object.assign(h,jt(-3.45-tt.hostExit*3.8,0.65,0,0.08,0.18,0,1.08,K));let Q=Ae.lerp(3.25,-0.35,tt.flipProgress)+tt.shakeShiftX,ft=Ae.lerp(-0.32,0.45,tt.flipProgress),at=Ae.lerp(Math.PI,0,tt.flipProgress);if(Object.assign(l,jt(Q,ft,0.25,0.05,-0.05,tt.shakeAngle,0.96,1,at)),Object.assign(u,jt(0.5,-0.8,-1.2,0.06,-0.04,0,0.88,0)),Object.assign(f,jt(4.45+(1-tt.phoneEnter)*3.6,0.45,0,0.05,-0.18,0,1.06,tt.phoneEnter)),g.hostStick=tt.downloadCableOpacity,x=tt.downloadPlug,p=tt.downloadingFlow,d=0,g.stickPhoneGreen=tt.phoneCableOpacity,A=tt.phonePlug,R=tt.recordingBlend,L=tt.pressPrimary,B=tt.pressSide,V=tt.streaming?0.5+0.5*Math.sin(s*5):0.2,k=tt.speakerPreviewIntensity,K>0.02)Li(mn.screen,{mode:"download",activeBlend:1,progress:tt.downloadProgress,subtitle:ve.ui.hostDownload,time:s,ui:ve.ui});if(tt.phoneEnter>0.02)Ui(In.screen,{activeBlend:tt.recordingBlend,micConnected:tt.phoneMicConnected,tapPulse:tt.phoneRecordTap,bluetoothMic:!1,time:s,ui:ve.ui});ws(Ne.screen,tt.screenState);let it=i.tooltips;z.push({id:"s3-dl",text:it.download,color:"#007aff",getWorld:()=>wr.samplePoint(0.5),dx:0,dy:42,visible:q&&s<4.95},{id:"s3-usb",text:it.usbMic,color:"#10b981",getWorld:()=>Ec.samplePoint(0.54),dx:0,dy:40,visible:q&&s>=6.4&&s<7.65},{id:"s3-side",text:it.sideBtn,color:"#007aff",getWorld:()=>new C(...Ne.anchors.sideButton).applyMatrix4(Ne.group.matrixWorld),dx:44,dy:-36,visible:q&&s>=7.75&&s<9.25},{id:"s3-menu",text:it.screenMenu,color:"#6366f1",getWorld:()=>new C(...Ne.anchors.title).applyMatrix4(Ne.group.matrixWorld),dx:-36,dy:-42,visible:q&&s>=9.25&&s<12.1},{id:"s3-ear",text:it.preview,color:"#06b6d4",getWorld:()=>new C(-4.05,0.65,0.25).applyMatrix4(Ne.group.matrixWorld),dx:0,dy:-42,visible:q&&s>=12.7})}else{Di.set(0.15,0.22,14.1),Ni.set(0.15,0.14,0.15),Object.assign(h,jt(-4.15,0.5,0.1,0.06,0.16,0,1.18,1)),Object.assign(l,jt(1.1,0.52,0.25,0.05,-0.06,0,0.84,1,0)),Object.assign(u,jt(0.5,-0.8,-1.2,0.06,-0.04,0,0.88,0)),Object.assign(f,jt(5.15,0.52,0,0.05,-0.2,0,1.04,1));let tt=Ye((s-1.8)/(i.duration-2.2));g.ble=se((s-3.25)/0.3),F=pn((s-3.3)/0.65);let Pt=se((s-4.45)/0.3);b=Pt,g.stickPhoneBlue=1,M=1;let w=hi(s,6.65,0.52),X=se((s-6.75)/0.28);I=X,Li(mn.screen,{mode:"agent",activeBlend:Pt,progress:tt,time:s,ui:ve.ui}),Ui(In.screen,{activeBlend:X,micConnected:!0,tapPulse:w,bluetoothMic:!1,time:s,ui:ve.ui}),V=Pt>0.2?0.5+0.5*Math.sin(s*5):0.25,ws(Ne.screen,{mode:"stream",bluetooth:!0,formatLabel:"16kHz 1ch Opus",streaming:Pt>0.2,waveformAge:Math.max(0,s-4.45),loadedSeconds:Pt>0.2?Math.floor(s-4.45)+2:0,trackIndex:2});let Z=i.tooltips;z.push({id:"s4-agent",text:Z.agent,color:"#da7756",getWorld:()=>new C(-4.15,2.3,0.2),dx:0,dy:-26,visible:q&&s<4.5},{id:"s4-ble",text:Z.ble,color:"#06b6d4",getWorld:()=>Rr.getApex(),dx:0,dy:-48,visible:q&&s>=3.85},{id:"s4-usb",text:Z.usbMic,color:"#007aff",getWorld:()=>Ar.samplePoint(0.5),dx:-12,dy:38,visible:q&&s>=6.8})}Sr(br,h,r,e),Sr(Vn,l,r,e),Sr(Ka,u,r,e),Sr(Er,f,r,e),Sr(bc,m,r,e),Mr(mn.root,mn.fadeEntries,br),Mr(Ne.root,nx,Vn),Mr(Bi.root,Bi.fadeEntries,Ka),Mr(In.root,In.fadeEntries,Er),Mr(Tr.root,Tr.fadeEntries,bc),Ne.group.rotation.z=Vn.flipZ;let H=Math.abs(Vn.flipZ)>Math.PI*0.5;Ne.update({pressPrimary:L,pressSide:B,primaryLeft:H,ledPulse:V}),Tc.update(s,k*Vn.alpha),vf.lerp(Di,a),Sf.lerp(Ni,a),zi.position.copy(vf),zi.lookAt(Sf),gn.updateMatrixWorld(!0);let dt=mr(mn.usbPort),ht=mr(ix),It=mr(Bi.usbPort),Dt=mr(In.usbPort);for(let tt of Object.keys(Xn))Xn[tt]=e?g[tt]:Ae.lerp(Xn[tt],g[tt],o);wr.update({portA:dt,portB:ht,insertionA:x,insertionB:x,opacity:Xn.hostStick*Math.min(br.alpha,Vn.alpha),flowOpacity:p,returnFlowOpacity:d,time:s}),to.update({portA:dt,portB:It,insertionA:E,insertionB:E,opacity:Xn.hostEsp*Math.min(br.alpha,Ka.alpha),flowOpacity:_,time:s}),Ar.update({portA:ht,portB:Dt,insertionA:1,insertionB:M,opacity:Xn.stickPhoneBlue*Math.min(Vn.alpha,Er.alpha),flowOpacity:I,compact:Ue===3,time:s}),Ec.update({portA:ht,portB:Dt,insertionA:A,insertionB:A,opacity:Xn.stickPhoneGreen*Math.min(Vn.alpha,Er.alpha),flowOpacity:R,time:s});let te=new C(1.85,1.15,0.1).applyMatrix4(mn.root.matrixWorld),Gt=new C(-0.75,1.05,0.15).applyMatrix4(Ne.root.matrixWorld);Rr.update({start:te,end:Gt,archHeight:1.25,drawProgress:F,opacity:Xn.ble*Math.min(br.alpha,Vn.alpha),flowOpacity:b,time:s});let J=new C(1.35,0.85,0.15).applyMatrix4(Bi.root.matrixWorld),pt=Ue===3?Tr:In,ct=Ue===3?bc:Er,vt=new C(-0.75,1.05,0.1).applyMatrix4(pt.root.matrixWorld);eo.update({start:J,end:vt,archHeight:Ue===3?0.65:1.25,drawProgress:v,opacity:Xn.btMic*Math.min(Ka.alpha,ct.alpha),flowOpacity:P,time:s}),gn.updateMatrixWorld(!0),ki.render(gn,zi);let Ct=z.map((tt)=>({...tt,world:tt.getWorld()}));sx(Ct,t,e),rx(xf(Ue,fi),e),As(!1)}Rf(0,!0);function Cf(t){let e=Math.min((t-Mf)/1000,0.05);Mf=t,Rf(e,!1),requestAnimationFrame(Cf)}requestAnimationFrame(Cf);

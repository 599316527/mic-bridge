var hh="180";var uh=0,Fo=1,fh=2;var Oo=1,dh=2,Mn=3,us=0,Vt=1,bn=2,ti=0,Ks=1,Bo=2,zo=3,ko=4,ph=5,fs=100,mh=101,gh=102,_h=103,xh=104,yh=200,vh=201,Sh=202,Mh=203,bh=204,Eh=205,Th=206,wh=207,Ah=208,Rh=209,Ch=210,Ih=211,Ph=212,Lh=213,Uh=214,oa=0,la=1,ca=2,Qs=3,ha=4,ua=5,fa=6,da=7,Dh=0,Nh=1,Fh=2,zn=0,Oh=1,Bh=2,zh=3,pa=4,kh=5,Hh=6,Gh=7;var ds=301,Ei=302,ma=303,ga=304,js=306,_a=1000,Wh=1001,Vh=1002,ni=1003,Xh=1004;var er=1005;var kn=1006,xa=1007;var ps=1008;var ii=1009,qh=1010,Yh=1011,tr=1012,Ho=1013,ms=1014,si=1015,nr=1016,Go=1017,Wo=1018,gs=1020,Zh=35902,$h=35899,Jh=1021,Kh=1022,En=1023,ya=1026,ir=1027,Qh=1028,Vo=1029,jh=1030,Xo=1031;var qo=1033,va=33776,Sa=33777,Ma=33778,ba=33779,Yo=35840,Zo=35841,$o=35842,Jo=35843,Ko=36196,Qo=37492,jo=37496,el=37808,tl=37809,nl=37810,il=37811,sl=37812,rl=37813,al=37814,ol=37815,ll=37816,cl=37817,hl=37818,ul=37819,fl=37820,dl=37821,pl=36492,ml=36494,gl=36495,_l=36283,xl=36284,yl=36285,vl=36286;var eu=3201;var tu=0,nu=1,Ti="",Tn="srgb",sr="srgb-linear",Sl="linear",pt="srgb";var iu=512,su=513,ru=514,Ml=515,au=516,ou=517,lu=518,cu=519;var bl="300 es",El=2000;class ri{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nc=1234567,Gs=Math.PI/180,ls=180/Math.PI;function Sn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bt[e&255]+Bt[e>>8&255]+Bt[e>>16&255]+Bt[e>>24&255]+"-"+Bt[t&255]+Bt[t>>8&255]+"-"+Bt[t>>16&15|64]+Bt[t>>24&255]+"-"+Bt[n&63|128]+Bt[n>>8&255]+"-"+Bt[n>>16&255]+Bt[n>>24&255]+Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]).toLowerCase()}function Je(e,t,n){return Math.max(t,Math.min(n,e))}function Tl(e,t){return(e%t+t)%t}function Hf(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Gf(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Ws(e,t,n){return(1-n)*e+n*t}function Wf(e,t,n,i){return Ws(e,t,1-Math.exp(-n*i))}function Vf(e,t=1){return t-Math.abs(Tl(e,t*2)-t)}function Xf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function qf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Yf(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Zf(e,t){return e+Math.random()*(t-e)}function $f(e){return e*(0.5-Math.random())}function Jf(e){if(e!==void 0)Nc=e;let t=Nc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kf(e){return e*Gs}function Qf(e){return e*ls}function jf(e){return(e&e-1)===0&&e!==0}function ed(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function td(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function nd(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),c=a(n/2),h=r((t+i)/2),u=a((t+i)/2),l=r((t-i)/2),f=a((t-i)/2),m=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":e.set(o*u,c*l,c*f,o*h);break;case"YZY":e.set(c*f,o*u,c*l,o*h);break;case"ZXZ":e.set(c*l,c*f,o*u,o*h);break;case"XZX":e.set(o*u,c*g,c*m,o*h);break;case"YXY":e.set(c*m,o*u,c*g,o*h);break;case"ZYZ":e.set(c*g,c*m,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error("Invalid component type.")}}function ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error("Invalid component type.")}}var At={DEG2RAD:Gs,RAD2DEG:ls,generateUUID:Sn,clamp:Je,euclideanModulo:Tl,mapLinear:Hf,inverseLerp:Gf,lerp:Ws,damp:Wf,pingpong:Vf,smoothstep:Xf,smootherstep:qf,randInt:Yf,randFloat:Zf,randFloatSpread:$f,seededRandom:Jf,degToRad:Kf,radToDeg:Qf,isPowerOfTwo:jf,ceilPowerOfTwo:ed,floorPowerOfTwo:td,setQuaternionFromProperEuler:nd,normalize:ot,denormalize:pn};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class wn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],l=s[r+0],f=s[r+1],m=s[r+2],g=s[r+3];if(a===0){e[t+0]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=l,e[t+1]=f,e[t+2]=m,e[t+3]=g;return}if(u!==g||o!==l||c!==f||h!==m){let _=1-a,p=o*l+c*f+h*m+u*g,d=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let M=Math.sqrt(E),P=Math.atan2(M,p*d);_=Math.sin(_*P)/M,a=Math.sin(a*P)/M}let x=a*d;if(o=o*_+l*x,c=c*_+f*x,h=h*_+m*x,u=u*_+g*x,_===1-a){let M=1/Math.sqrt(o*o+c*c+h*h+u*u);o*=M,c*=M,h*=M,u*=M}}e[t]=o,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],c=n[i+2],h=n[i+3],u=s[r],l=s[r+1],f=s[r+2],m=s[r+3];return e[t]=a*m+h*u+o*f-c*l,e[t+1]=o*m+h*l+c*u-a*f,e[t+2]=c*m+h*f+a*l-o*u,e[t+3]=h*m-a*u-o*l-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,c=a(n/2),h=a(i/2),u=a(s/2),l=o(n/2),f=o(i/2),m=o(s/2);switch(r){case"XYZ":this._x=l*h*u+c*f*m,this._y=c*f*u-l*h*m,this._z=c*h*m+l*f*u,this._w=c*h*u-l*f*m;break;case"YXZ":this._x=l*h*u+c*f*m,this._y=c*f*u-l*h*m,this._z=c*h*m-l*f*u,this._w=c*h*u+l*f*m;break;case"ZXY":this._x=l*h*u-c*f*m,this._y=c*f*u+l*h*m,this._z=c*h*m+l*f*u,this._w=c*h*u-l*f*m;break;case"ZYX":this._x=l*h*u-c*f*m,this._y=c*f*u+l*h*m,this._z=c*h*m-l*f*u,this._w=c*h*u+l*f*m;break;case"YZX":this._x=l*h*u+c*f*m,this._y=c*f*u+l*h*m,this._z=c*h*m-l*f*u,this._w=c*h*u-l*f*m;break;case"XZY":this._x=l*h*u-c*f*m,this._y=c*f*u-l*h*m,this._z=c*h*m+l*f*u,this._w=c*h*u+l*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],u=t[10],l=n+a+u;if(l>0){let f=0.5/Math.sqrt(l+1);this._w=0.25/f,this._x=(h-o)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-o)/f,this._x=0.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(s-c)/f,this._x=(i+r)/f,this._y=0.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(o+h)/f,this._z=0.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:c,_w:h}=t;return this._x=n*h+r*a+i*c-s*o,this._y=i*h+r*o+s*a-n*c,this._z=s*h+r*c+n*o-i*a,this._w=r*h-n*a-i*o-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,a=r*e._w+n*e._x+i*e._y+s*e._z;if(a<0)this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a;else this.copy(e);if(a>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let o=1-a*a;if(o<=Number.EPSILON){let f=1-t;return this._w=f*r+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let c=Math.sqrt(o),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,l=Math.sin(t*h)/c;return this._w=r*u+this._w*l,this._x=n*u+this._x*l,this._y=i*u+this._y*l,this._z=s*u+this._z*l,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(e=0,t=0,n=0){R.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,c=2*(r*i-a*n),h=2*(a*t-s*i),u=2*(s*n-r*t);return this.x=t+o*c+r*u-a*h,this.y=n+o*h+a*c-s*u,this.z=i+o*u+s*h-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ao.copy(this).projectOnVector(e),this.sub(ao)}reflect(e){return this.sub(ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ao=new R,Fc=new wn;class He{constructor(e,t,n,i,s,r,a,o,c){if(He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c)}set(e,t,n,i,s,r,a,o,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=s,h[5]=o,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],c=n[1],h=n[4],u=n[7],l=n[2],f=n[5],m=n[8],g=i[0],_=i[3],p=i[6],d=i[1],E=i[4],x=i[7],M=i[2],P=i[5],T=i[8];return s[0]=r*g+a*d+o*M,s[3]=r*_+a*E+o*P,s[6]=r*p+a*x+o*T,s[1]=c*g+h*d+u*M,s[4]=c*_+h*E+u*P,s[7]=c*p+h*x+u*T,s[2]=l*g+f*d+m*M,s[5]=l*_+f*E+m*P,s[8]=l*p+f*x+m*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],h=e[8];return t*r*h-t*a*c-n*s*h+n*a*o+i*s*c-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],h=e[8],u=h*r-a*c,l=a*o-h*s,f=c*s-r*o,m=t*u+n*l+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return e[0]=u*g,e[1]=(i*c-h*n)*g,e[2]=(a*n-i*r)*g,e[3]=l*g,e[4]=(h*t-i*o)*g,e[5]=(i*s-a*t)*g,e[6]=f*g,e[7]=(n*o-c*t)*g,e[8]=(r*t-n*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),c=Math.sin(s);return this.set(n*o,n*c,-n*(o*r+c*a)+r+e,-i*c,i*o,-i*(-c*r+o*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oo.makeScale(e,t)),this}rotate(e){return this.premultiply(oo.makeRotation(-e)),this}translate(e,t){return this.premultiply(oo.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var oo=new He;function wl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qs(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function hu(){let e=qs("canvas");return e.style.display="block",e}var Oc={};function cs(e){if(e in Oc)return;Oc[e]=!0,console.warn(e)}function uu(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Bc=new He().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),zc=new He().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function id(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Bn(s.r),s.g=Bn(s.g),s.b=Bn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=os(s.r),s.g=os(s.g),s.b=os(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return cs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return cs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(s,r)}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Bc,fromXYZ:zc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var tt=id();function Bn(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function os(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Vi;class Al{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Vi===void 0)Vi=qs("canvas");Vi.width=e.width,Vi.height=e.height;let i=Vi.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Vi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Bn(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Bn(t[n]/255)*255);else t[n]=Bn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var sd=0;class rr{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Sn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(t instanceof VideoFrame)e.set(t.displayHeight,t.displayWidth,0);else if(t!==null)e.set(t.width,t.height,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(lo(i[r].image));else s.push(lo(i[r]))}else s=lo(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function lo(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Al.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var rd=0,co=new R;class Ft extends ri{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,c=Ft.DEFAULT_ANISOTROPY,h=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Sn(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=o,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0}get width(){return this.source.getSize(co).x}get height(){return this.source.getSize(co).y}get depth(){return this.source.getSize(co).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=300;Ft.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,i=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);if(t<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/t,this.y=e.y/t,this.z=e.z/t;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,c=o[0],h=o[4],u=o[8],l=o[1],f=o[5],m=o[9],g=o[2],_=o[6],p=o[10];if(Math.abs(h-l)<0.01&&Math.abs(u-g)<0.01&&Math.abs(m-_)<0.01){if(Math.abs(h+l)<0.1&&Math.abs(u+g)<0.1&&Math.abs(m+_)<0.1&&Math.abs(c+f+p-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,x=(f+1)/2,M=(p+1)/2,P=(h+l)/4,T=(u+g)/4,I=(m+_)/4;if(E>x&&E>M)if(E<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(E),i=P/n,s=T/n;else if(x>M)if(x<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(x),n=P/i,s=I/i;else if(M<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(M),n=T/s,i=I/s;return this.set(n,i,s,t),this}let d=Math.sqrt((_-m)*(_-m)+(u-g)*(u-g)+(l-h)*(l-h));if(Math.abs(d)<0.001)d=1;return this.x=(_-m)/d,this.y=(u-g)/d,this.z=(l-h)/d,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rl extends ri{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let i={width:e,height:t,depth:n.depth},s=new Ft(i);this.textures=[];let r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null)this._depthTexture.renderTarget=null;if(e!==null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null)this.depthTexture=e.depthTexture.clone();return this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hn extends Rl{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Ea extends Ft{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cl extends Ft{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gn{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,un);else un.fromBufferAttribute(s,r);un.applyMatrix4(e.matrixWorld),this.expandByPoint(un)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Dr.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Dr.copy(n.boundingBox)}Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ps),Nr.subVectors(this.max,Ps),Xi.subVectors(e.a,Ps),qi.subVectors(e.b,Ps),Yi.subVectors(e.c,Ps),Zn.subVectors(qi,Xi),$n.subVectors(Yi,qi),yi.subVectors(Xi,Yi);let t=[0,-Zn.z,Zn.y,0,-$n.z,$n.y,0,-yi.z,yi.y,Zn.z,0,-Zn.x,$n.z,0,-$n.x,yi.z,0,-yi.x,-Zn.y,Zn.x,0,-$n.y,$n.x,0,-yi.y,yi.x,0];if(!ho(t,Xi,qi,Yi,Nr))return!1;if(t=[1,0,0,0,1,0,0,0,1],!ho(t,Xi,qi,Yi,Nr))return!1;return Fr.crossVectors(Zn,$n),t=[Fr.x,Fr.y,Fr.z],ho(t,Xi,qi,Yi,Nr)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(un).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Ln=[new R,new R,new R,new R,new R,new R,new R,new R],un=new R,Dr=new Gn,Xi=new R,qi=new R,Yi=new R,Zn=new R,$n=new R,yi=new R,Ps=new R,Nr=new R,Fr=new R,vi=new R;function ho(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){vi.fromArray(e,r);let o=s.x*Math.abs(vi.x)+s.y*Math.abs(vi.y)+s.z*Math.abs(vi.z),c=t.dot(vi),h=n.dot(vi),u=i.dot(vi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var ad=new Gn,Ls=new R,uo=new R;class wi{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else ad.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ls.subVectors(e,this.center);let t=Ls.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Ls,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else uo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ls.copy(e.center).add(uo)),this.expandByPoint(Ls.copy(e.center).sub(uo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var Un=new R,fo=new R,Or=new R,Jn=new R,po=new R,Br=new R,mo=new R;class Il{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Un.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){fo.copy(e).add(t).multiplyScalar(0.5),Or.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(fo);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Or),a=Jn.dot(this.direction),o=-Jn.dot(Or),c=Jn.lengthSq(),h=Math.abs(1-r*r),u,l,f,m;if(h>0)if(u=r*o-a,l=r*a-o,m=s*h,u>=0)if(l>=-m)if(l<=m){let g=1/h;u*=g,l*=g,f=u*(u+r*l+2*a)+l*(r*u+l+2*o)+c}else l=s,u=Math.max(0,-(r*l+a)),f=-u*u+l*(l+2*o)+c;else l=-s,u=Math.max(0,-(r*l+a)),f=-u*u+l*(l+2*o)+c;else if(l<=-m)u=Math.max(0,-(-r*s+a)),l=u>0?-s:Math.min(Math.max(-s,-o),s),f=-u*u+l*(l+2*o)+c;else if(l<=m)u=0,l=Math.min(Math.max(-s,-o),s),f=l*(l+2*o)+c;else u=Math.max(0,-(r*s+a)),l=u>0?s:Math.min(Math.max(-s,-o),s),f=-u*u+l*(l+2*o)+c;else l=r>0?-s:s,u=Math.max(0,-(r*l+a)),f=-u*u+l*(l+2*o)+c;if(n)n.copy(this.origin).addScaledVector(this.direction,u);if(i)i.copy(fo).addScaledVector(Or,l);return f}intersectSphere(e,t){Un.subVectors(e.center,this.origin);let n=Un.dot(this.direction),i=Un.dot(Un)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,l=this.origin;if(c>=0)n=(e.min.x-l.x)*c,i=(e.max.x-l.x)*c;else n=(e.max.x-l.x)*c,i=(e.min.x-l.x)*c;if(h>=0)s=(e.min.y-l.y)*h,r=(e.max.y-l.y)*h;else s=(e.max.y-l.y)*h,r=(e.min.y-l.y)*h;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(u>=0)a=(e.min.z-l.z)*u,o=(e.max.z-l.z)*u;else a=(e.max.z-l.z)*u,o=(e.min.z-l.z)*u;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,n,i,s){po.subVectors(t,e),Br.subVectors(n,e),mo.crossVectors(po,Br);let r=this.direction.dot(mo),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Jn.subVectors(this.origin,e);let o=a*this.direction.dot(Br.crossVectors(Jn,Br));if(o<0)return null;let c=a*this.direction.dot(po.cross(Jn));if(c<0)return null;if(o+c>r)return null;let h=-a*Jn.dot(mo);if(h<0)return null;return this.at(h/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class rt{constructor(e,t,n,i,s,r,a,o,c,h,u,l,f,m,g,_){if(rt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,c,h,u,l,f,m,g,_)}set(e,t,n,i,s,r,a,o,c,h,u,l,f,m,g,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=c,p[6]=h,p[10]=u,p[14]=l,p[3]=f,p[7]=m,p[11]=g,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Zi.setFromMatrixColumn(e,0).length(),s=1/Zi.setFromMatrixColumn(e,1).length(),r=1/Zi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),c=Math.sin(i),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let l=r*h,f=r*u,m=a*h,g=a*u;t[0]=o*h,t[4]=-o*u,t[8]=c,t[1]=f+m*c,t[5]=l-g*c,t[9]=-a*o,t[2]=g-l*c,t[6]=m+f*c,t[10]=r*o}else if(e.order==="YXZ"){let l=o*h,f=o*u,m=c*h,g=c*u;t[0]=l+g*a,t[4]=m*a-f,t[8]=r*c,t[1]=r*u,t[5]=r*h,t[9]=-a,t[2]=f*a-m,t[6]=g+l*a,t[10]=r*o}else if(e.order==="ZXY"){let l=o*h,f=o*u,m=c*h,g=c*u;t[0]=l-g*a,t[4]=-r*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=r*h,t[9]=g-l*a,t[2]=-r*c,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let l=r*h,f=r*u,m=a*h,g=a*u;t[0]=o*h,t[4]=m*c-f,t[8]=l*c+g,t[1]=o*u,t[5]=g*c+l,t[9]=f*c-m,t[2]=-c,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let l=r*o,f=r*c,m=a*o,g=a*c;t[0]=o*h,t[4]=g-l*u,t[8]=m*u+f,t[1]=u,t[5]=r*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+m,t[10]=l-g*u}else if(e.order==="XZY"){let l=r*o,f=r*c,m=a*o,g=a*c;t[0]=o*h,t[4]=-u,t[8]=c*h,t[1]=l*u+g,t[5]=r*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=g*u+l}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(od,e,ld)}lookAt(e,t,n){let i=this.elements;if(Kt.subVectors(e,t),Kt.lengthSq()===0)Kt.z=1;if(Kt.normalize(),Kn.crossVectors(n,Kt),Kn.lengthSq()===0){if(Math.abs(n.z)===1)Kt.x+=0.0001;else Kt.z+=0.0001;Kt.normalize(),Kn.crossVectors(n,Kt)}return Kn.normalize(),zr.crossVectors(Kt,Kn),i[0]=Kn.x,i[4]=zr.x,i[8]=Kt.x,i[1]=Kn.y,i[5]=zr.y,i[9]=Kt.y,i[2]=Kn.z,i[6]=zr.z,i[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],c=n[12],h=n[1],u=n[5],l=n[9],f=n[13],m=n[2],g=n[6],_=n[10],p=n[14],d=n[3],E=n[7],x=n[11],M=n[15],P=i[0],T=i[4],I=i[8],D=i[12],b=i[1],S=i[5],C=i[9],H=i[13],U=i[2],B=i[6],V=i[10],z=i[14],q=i[3],k=i[7],de=i[11],he=i[15];return s[0]=r*P+a*b+o*U+c*q,s[4]=r*T+a*S+o*B+c*k,s[8]=r*I+a*C+o*V+c*de,s[12]=r*D+a*H+o*z+c*he,s[1]=h*P+u*b+l*U+f*q,s[5]=h*T+u*S+l*B+f*k,s[9]=h*I+u*C+l*V+f*de,s[13]=h*D+u*H+l*z+f*he,s[2]=m*P+g*b+_*U+p*q,s[6]=m*T+g*S+_*B+p*k,s[10]=m*I+g*C+_*V+p*de,s[14]=m*D+g*H+_*z+p*he,s[3]=d*P+E*b+x*U+M*q,s[7]=d*T+E*S+x*B+M*k,s[11]=d*I+E*C+x*V+M*de,s[15]=d*D+E*H+x*z+M*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],c=e[13],h=e[2],u=e[6],l=e[10],f=e[14],m=e[3],g=e[7],_=e[11],p=e[15];return m*(+s*o*u-i*c*u-s*a*l+n*c*l+i*a*f-n*o*f)+g*(+t*o*f-t*c*l+s*r*l-i*r*f+i*c*h-s*o*h)+_*(+t*c*u-t*a*f-s*r*u+n*r*f+s*a*h-n*c*h)+p*(-i*a*h-t*o*u+t*a*l+i*r*u-n*r*l+n*o*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],c=e[7],h=e[8],u=e[9],l=e[10],f=e[11],m=e[12],g=e[13],_=e[14],p=e[15],d=u*_*c-g*l*c+g*o*f-a*_*f-u*o*p+a*l*p,E=m*l*c-h*_*c-m*o*f+r*_*f+h*o*p-r*l*p,x=h*g*c-m*u*c+m*a*f-r*g*f-h*a*p+r*u*p,M=m*u*o-h*g*o-m*a*l+r*g*l+h*a*_-r*u*_,P=t*d+n*E+i*x+s*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/P;return e[0]=d*T,e[1]=(g*l*s-u*_*s-g*i*f+n*_*f+u*i*p-n*l*p)*T,e[2]=(a*_*s-g*o*s+g*i*c-n*_*c-a*i*p+n*o*p)*T,e[3]=(u*o*s-a*l*s-u*i*c+n*l*c+a*i*f-n*o*f)*T,e[4]=E*T,e[5]=(h*_*s-m*l*s+m*i*f-t*_*f-h*i*p+t*l*p)*T,e[6]=(m*o*s-r*_*s-m*i*c+t*_*c+r*i*p-t*o*p)*T,e[7]=(r*l*s-h*o*s+h*i*c-t*l*c-r*i*f+t*o*f)*T,e[8]=x*T,e[9]=(m*u*s-h*g*s-m*n*f+t*g*f+h*n*p-t*u*p)*T,e[10]=(r*g*s-m*a*s+m*n*c-t*g*c-r*n*p+t*a*p)*T,e[11]=(h*a*s-r*u*s-h*n*c+t*u*c+r*n*f-t*a*f)*T,e[12]=M*T,e[13]=(h*g*i-m*u*i+m*n*l-t*g*l-h*n*_+t*u*_)*T,e[14]=(m*a*i-r*g*i-m*n*o+t*g*o+r*n*_-t*a*_)*T,e[15]=(r*u*i-h*a*i+h*n*o-t*u*o-r*n*l+t*a*l)*T,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,c=s*r,h=s*a;return this.set(c*r+n,c*a-i*o,c*o+i*a,0,c*a+i*o,h*a+n,h*o-i*r,0,c*o-i*a,h*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,c=s+s,h=r+r,u=a+a,l=s*c,f=s*h,m=s*u,g=r*h,_=r*u,p=a*u,d=o*c,E=o*h,x=o*u,{x:M,y:P,z:T}=n;return i[0]=(1-(g+p))*M,i[1]=(f+x)*M,i[2]=(m-E)*M,i[3]=0,i[4]=(f-x)*P,i[5]=(1-(l+p))*P,i[6]=(_+d)*P,i[7]=0,i[8]=(m+E)*T,i[9]=(_-d)*T,i[10]=(1-(l+g))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,s=Zi.set(i[0],i[1],i[2]).length(),r=Zi.set(i[4],i[5],i[6]).length(),a=Zi.set(i[8],i[9],i[10]).length();if(this.determinant()<0)s=-s;e.x=i[12],e.y=i[13],e.z=i[14],fn.copy(this);let c=1/s,h=1/r,u=1/a;return fn.elements[0]*=c,fn.elements[1]*=c,fn.elements[2]*=c,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=u,fn.elements[9]*=u,fn.elements[10]*=u,t.setFromRotationMatrix(fn),n.x=s,n.y=r,n.z=a,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-i),l=(t+e)/(t-e),f=(n+i)/(n-i),m,g;if(o)m=s/(r-s),g=r*s/(r-s);else if(a===2000)m=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===2001)m=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),l=-(t+e)/(t-e),f=-(n+i)/(n-i),m,g;if(o)m=1/(r-s),g=r/(r-s);else if(a===2000)m=-2/(r-s),g=-(r+s)/(r-s);else if(a===2001)m=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=l,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Zi=new R,fn=new rt,od=new R(0,0,0),ld=new R(1,1,1),Kn=new R,zr=new R,Kt=new R,kc=new rt,Hc=new wn;class Yt{constructor(e=0,t=0,n=0,i=Yt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],c=i[5],h=i[9],u=i[2],l=i[6],f=i[10];switch(t){case"XYZ":if(this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,s);else this._x=Math.atan2(l,c),this._z=0;break;case"YXZ":if(this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<0.9999999)this._y=Math.atan2(a,f),this._z=Math.atan2(o,c);else this._y=Math.atan2(-u,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(Je(l,-1,1)),Math.abs(l)<0.9999999)this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<0.9999999)this._x=Math.atan2(l,f),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,c);break;case"YZX":if(this._z=Math.asin(Je(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s);else this._x=0,this._y=Math.atan2(a,f);break;case"XZY":if(this._z=Math.asin(-Je(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(l,c),this._y=Math.atan2(a,s);else this._x=Math.atan2(-h,f),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(kc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yt.DEFAULT_ORDER="XYZ";class Ta{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var cd=0,Gc=new R,$i=new wn,Dn=new rt,kr=new R,Us=new R,hd=new R,ud=new wn,Wc=new R(1,0,0),Vc=new R(0,1,0),Xc=new R(0,0,1),qc={type:"added"},fd={type:"removed"},Ji={type:"childadded",child:null},go={type:"childremoved",child:null};class wt extends ri{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();let e=new R,t=new Yt,n=new wn,i=new R(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rt},normalMatrix:{value:new He}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Wc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Xc,e)}translateOnAxis(e,t){return Gc.copy(e).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Xc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)kr.copy(e);else kr.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Dn.lookAt(Us,kr,this.up);else Dn.lookAt(kr,Us,this.up);if(this.quaternion.setFromRotationMatrix(Dn),i)Dn.extractRotation(i.matrixWorld),$i.setFromRotationMatrix(Dn),this.quaternion.premultiply($i.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(qc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null;else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(fd),go.child=e,this.dispatchEvent(go),go.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(qc),Ji.child=e,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null)n.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if(t===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,this.name!=="")i.name=this.name;if(this.castShadow===!0)i.castShadow=!0;if(this.receiveShadow===!0)i.receiveShadow=!0;if(this.visible===!1)i.visible=!1;if(this.frustumCulled===!1)i.frustumCulled=!1;if(this.renderOrder!==0)i.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1)i.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let u=o[c];s(e.shapes,u)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,c=this.material.length;o<c;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),c=r(e.textures),h=r(e.images),u=r(e.shapes),l=r(e.skeletons),f=r(e.animations),m=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(c.length>0)n.textures=c;if(h.length>0)n.images=h;if(u.length>0)n.shapes=u;if(l.length>0)n.skeletons=l;if(f.length>0)n.animations=f;if(m.length>0)n.nodes=m}return n.object=i,n;function r(a){let o=[];for(let c in a){let h=a[c];delete h.metadata,o.push(h)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}}wt.DEFAULT_UP=new R(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dn=new R,Nn=new R,_o=new R,Fn=new R,Ki=new R,Qi=new R,Yc=new R,xo=new R,yo=new R,vo=new R,So=new ct,Mo=new ct,bo=new ct;class jt{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),dn.subVectors(e,t),i.cross(dn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){dn.subVectors(i,t),Nn.subVectors(n,t),_o.subVectors(e,t);let r=dn.dot(dn),a=dn.dot(Nn),o=dn.dot(_o),c=Nn.dot(Nn),h=Nn.dot(_o),u=r*c-a*a;if(u===0)return s.set(0,0,0),null;let l=1/u,f=(c*o-a*h)*l,m=(r*h-a*o)*l;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Fn)===null)return!1;return Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Fn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Fn.x),o.addScaledVector(r,Fn.y),o.addScaledVector(a,Fn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return So.setScalar(0),Mo.setScalar(0),bo.setScalar(0),So.fromBufferAttribute(e,t),Mo.fromBufferAttribute(e,n),bo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(So,s.x),r.addScaledVector(Mo,s.y),r.addScaledVector(bo,s.z),r}static isFrontFacing(e,t,n,i){return dn.subVectors(n,t),Nn.subVectors(e,t),dn.cross(Nn).dot(i)<0?!0:!1}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return dn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),dn.cross(Nn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return jt.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Ki.subVectors(i,n),Qi.subVectors(s,n),xo.subVectors(e,n);let o=Ki.dot(xo),c=Qi.dot(xo);if(o<=0&&c<=0)return t.copy(n);yo.subVectors(e,i);let h=Ki.dot(yo),u=Qi.dot(yo);if(h>=0&&u<=h)return t.copy(i);let l=o*u-h*c;if(l<=0&&o>=0&&h<=0)return r=o/(o-h),t.copy(n).addScaledVector(Ki,r);vo.subVectors(e,s);let f=Ki.dot(vo),m=Qi.dot(vo);if(m>=0&&f<=m)return t.copy(s);let g=f*c-o*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Qi,a);let _=h*m-f*u;if(_<=0&&u-h>=0&&f-m>=0)return Yc.subVectors(s,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(Yc,a);let p=1/(_+g+l);return r=g*p,a=l*p,t.copy(n).addScaledVector(Ki,r).addScaledVector(Qi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}var fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function Eo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Ye{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=Tl(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Eo(r,s,e+0.3333333333333333),this.g=Eo(r,s,e),this.b=Eo(r,s,e-0.3333333333333333)}return tt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=fu[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else console.warn("THREE.Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bn(e.r),this.g=Bn(e.g),this.b=Bn(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return tt.workingToColorSpace(zt.copy(this),e),Math.round(Je(zt.r*255,0,255))*65536+Math.round(Je(zt.g*255,0,255))*256+Math.round(Je(zt.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(zt.copy(this),t);let{r:n,g:i,b:s}=zt,r=Math.max(n,i,s),a=Math.min(n,i,s),o,c,h=(a+r)/2;if(a===r)o=0,c=0;else{let u=r-a;switch(c=h<=0.5?u/(r+a):u/(2-r-a),r){case n:o=(i-s)/u+(i<s?6:0);break;case i:o=(s-n)/u+2;break;case s:o=(n-i)/u+4;break}o/=6}return e.h=o,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(zt.copy(this),t),e.r=zt.r,e.g=zt.g,e.b=zt.b,e}getStyle(e="srgb"){tt.workingToColorSpace(zt.copy(this),e);let{r:t,g:n,b:i}=zt;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Hr);let n=Ws(Qn.h,Hr.h,t),i=Ws(Qn.s,Hr.s,t),s=Ws(Qn.l,Hr.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var zt=new Ye;Ye.NAMES=fu;var dd=0;class Wn extends ri{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!=="")n.name=this.name;if(this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)n.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.shadowSide!==null)n.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)n.blending=this.blending;if(this.side!==0)n.side=this.side;if(this.vertexColors===!0)n.vertexColors=!0;if(this.opacity<1)n.opacity=this.opacity;if(this.transparent===!0)n.transparent=!0;if(this.blendSrc!==204)n.blendSrc=this.blendSrc;if(this.blendDst!==205)n.blendDst=this.blendDst;if(this.blendEquation!==100)n.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)n.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)n.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)n.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)n.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)n.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)n.depthFunc=this.depthFunc;if(this.depthTest===!1)n.depthTest=this.depthTest;if(this.depthWrite===!1)n.depthWrite=this.depthWrite;if(this.colorWrite===!1)n.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)n.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)n.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)n.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)n.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)n.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)n.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)n.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)n.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)n.rotation=this.rotation;if(this.polygonOffset===!0)n.polygonOffset=!0;if(this.polygonOffsetFactor!==0)n.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)n.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)n.linewidth=this.linewidth;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.dithering===!0)n.dithering=!0;if(this.alphaTest>0)n.alphaTest=this.alphaTest;if(this.alphaHash===!0)n.alphaHash=!0;if(this.alphaToCoverage===!0)n.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)n.premultipliedAlpha=!0;if(this.forceSinglePass===!0)n.forceSinglePass=!0;if(this.wireframe===!0)n.wireframe=!0;if(this.wireframeLinewidth>1)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)n.flatShading=!0;if(this.visible===!1)n.visible=!1;if(this.toneMapped===!1)n.toneMapped=!1;if(this.fog===!1)n.fog=!1;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class Et extends Wn{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Rt=new R,Gr=new le,pd=0;class qt{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Gr.fromBufferAttribute(this,t),Gr.applyMatrix3(e),this.setXY(t,Gr.x,Gr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=pn(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=ot(n,this.array);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=pn(t,this.array);return t}setX(e,t){if(this.normalized)t=ot(t,this.array);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=pn(t,this.array);return t}setY(e,t){if(this.normalized)t=ot(t,this.array);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=pn(t,this.array);return t}setZ(e,t){if(this.normalized)t=ot(t,this.array);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=pn(t,this.array);return t}setW(e,t){if(this.normalized)t=ot(t,this.array);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=ot(t,this.array),n=ot(n,this.array);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),s=ot(s,this.array);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")e.name=this.name;if(this.usage!==35044)e.usage=this.usage;return e}}class wa extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Aa extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class St extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var md=0,sn=new rt,To=new wt,ji=new R,Qt=new Gn,Ds=new Gn,Nt=new R;class Ct extends ri{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((wl(e))?Aa:wa)(e,1);else this.index=e;return this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new He().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(e){return sn.makeRotationFromQuaternion(e),this.applyMatrix4(sn),this}rotateX(e){return sn.makeRotationX(e),this.applyMatrix4(sn),this}rotateY(e){return sn.makeRotationY(e),this.applyMatrix4(sn),this}rotateZ(e){return sn.makeRotationZ(e),this.applyMatrix4(sn),this}translate(e,t,n){return sn.makeTranslation(e,t,n),this.applyMatrix4(sn),this}scale(e,t,n){return sn.makeScale(e,t,n),this.applyMatrix4(sn),this}lookAt(e){return To.lookAt(e),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Gn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Qt.setFromBufferAttribute(s),this.morphTargetsRelative)Nt.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Nt);else this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new wi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Ds.setFromBufferAttribute(a),this.morphTargetsRelative)Nt.addVectors(Qt.min,Ds.min),Qt.expandByPoint(Nt),Nt.addVectors(Qt.max,Ds.max),Qt.expandByPoint(Nt);else Qt.expandByPoint(Ds.min),Qt.expandByPoint(Ds.max)}Qt.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Nt.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Nt));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++){if(Nt.fromBufferAttribute(a,c),o)ji.fromBufferAttribute(e,c),Nt.add(ji);i=Math.max(i,n.distanceToSquared(Nt))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),a=[],o=[];for(let I=0;I<n.count;I++)a[I]=new R,o[I]=new R;let c=new R,h=new R,u=new R,l=new le,f=new le,m=new le,g=new R,_=new R;function p(I,D,b){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,b),l.fromBufferAttribute(s,I),f.fromBufferAttribute(s,D),m.fromBufferAttribute(s,b),h.sub(c),u.sub(c),f.sub(l),m.sub(l);let S=1/(f.x*m.y-m.x*f.y);if(!isFinite(S))return;g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(S),_.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(S),a[I].add(g),a[D].add(g),a[b].add(g),o[I].add(_),o[D].add(_),o[b].add(_)}let d=this.groups;if(d.length===0)d=[{start:0,count:e.count}];for(let I=0,D=d.length;I<D;++I){let b=d[I],{start:S,count:C}=b;for(let H=S,U=S+C;H<U;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let E=new R,x=new R,M=new R,P=new R;function T(I){M.fromBufferAttribute(i,I),P.copy(M);let D=a[I];E.copy(D),E.sub(M.multiplyScalar(M.dot(D))).normalize(),x.crossVectors(P,D);let S=x.dot(o[I])<0?-1:1;r.setXYZW(I,E.x,E.y,E.z,S)}for(let I=0,D=d.length;I<D;++I){let b=d[I],{start:S,count:C}=b;for(let H=S,U=S+C;H<U;H+=3)T(e.getX(H+0)),T(e.getX(H+1)),T(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let l=0,f=n.count;l<f;l++)n.setXYZ(l,0,0,0);let i=new R,s=new R,r=new R,a=new R,o=new R,c=new R,h=new R,u=new R;if(e)for(let l=0,f=e.count;l<f;l+=3){let m=e.getX(l+0),g=e.getX(l+1),_=e.getX(l+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),a.fromBufferAttribute(n,m),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),a.add(h),o.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let l=0,f=t.count;l<f;l+=3)i.fromBufferAttribute(t,l+0),s.fromBufferAttribute(t,l+1),r.fromBufferAttribute(t,l+2),h.subVectors(r,s),u.subVectors(i,s),h.cross(u),n.setXYZ(l+0,h.x,h.y,h.z),n.setXYZ(l+1,h.x,h.y,h.z),n.setXYZ(l+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(a,o){let{array:c,itemSize:h,normalized:u}=a,l=new c.constructor(o.length*h),f=0,m=0;for(let g=0,_=o.length;g<_;g++){if(a.isInterleavedBufferAttribute)f=o[g]*a.data.stride+a.offset;else f=o[g]*h;for(let p=0;p<h;p++)l[m++]=c[f++]}return new qt(l,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new Ct,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],c=e(o,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let o=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let l=c[h],f=e(l,n);o.push(f)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let c=r[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!=="")e.name=this.name;if(Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0){let o=this.parameters;for(let c in o)if(o[c]!==void 0)e[c]=o[c];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let c=n[o];e.data.attributes[o]=c.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let u=0,l=c.length;u<l;u++){let f=c[u];h.push(f.toJSON(e.data))}if(h.length>0)i[o]=h,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let l=0,f=u.length;l<f;l++)h.push(u[l].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,h=r.length;c<h;c++){let u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Zc=new rt,Si=new Il,Wr=new wi,$c=new R,Vr=new R,Xr=new R,qr=new R,wo=new R,Yr=new R,Jc=new R,Zr=new R;class Xe extends wt{constructor(e=new Ct,t=new Et){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(s&&a){Yr.set(0,0,0);for(let o=0,c=s.length;o<c;o++){let h=a[o],u=s[o];if(h===0)continue;if(wo.fromBufferAttribute(u,e),r)Yr.addScaledVector(wo,h);else Yr.addScaledVector(wo.sub(t),h)}t.add(Yr)}return t}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Wr.copy(n.boundingSphere),Wr.applyMatrix4(s),Si.copy(e.ray).recast(e.near),Wr.containsPoint(Si.origin)===!1){if(Si.intersectSphere(Wr,$c)===null)return;if(Si.origin.distanceToSquared($c)>(e.far-e.near)**2)return}if(Zc.copy(s).invert(),Si.copy(e.ray).applyMatrix4(Zc),n.boundingBox!==null){if(Si.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Si)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,{groups:l,drawRange:f}=s;if(a!==null)if(Array.isArray(r))for(let m=0,g=l.length;m<g;m++){let _=l[m],p=r[_.materialIndex],d=Math.max(_.start,f.start),E=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let x=d,M=E;x<M;x+=3){let P=a.getX(x),T=a.getX(x+1),I=a.getX(x+2);if(i=$r(this,p,e,n,c,h,u,P,T,I),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let _=m,p=g;_<p;_+=3){let d=a.getX(_),E=a.getX(_+1),x=a.getX(_+2);if(i=$r(this,r,e,n,c,h,u,d,E,x),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let m=0,g=l.length;m<g;m++){let _=l[m],p=r[_.materialIndex],d=Math.max(_.start,f.start),E=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let x=d,M=E;x<M;x+=3){let P=x,T=x+1,I=x+2;if(i=$r(this,p,e,n,c,h,u,P,T,I),i)i.faceIndex=Math.floor(x/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let m=Math.max(0,f.start),g=Math.min(o.count,f.start+f.count);for(let _=m,p=g;_<p;_+=3){let d=_,E=_+1,x=_+2;if(i=$r(this,r,e,n,c,h,u,d,E,x),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function gd(e,t,n,i,s,r,a,o){let c;if(t.side===1)c=i.intersectTriangle(a,r,s,!0,o);else c=i.intersectTriangle(s,r,a,t.side===0,o);if(c===null)return null;Zr.copy(o),Zr.applyMatrix4(e.matrixWorld);let h=n.ray.origin.distanceTo(Zr);if(h<n.near||h>n.far)return null;return{distance:h,point:Zr.clone(),object:e}}function $r(e,t,n,i,s,r,a,o,c,h){e.getVertexPosition(o,Vr),e.getVertexPosition(c,Xr),e.getVertexPosition(h,qr);let u=gd(e,t,n,i,Vr,Xr,qr,Jc);if(u){let l=new R;if(jt.getBarycoord(Jc,Vr,Xr,qr,l),s)u.uv=jt.getInterpolatedAttribute(s,o,c,h,l,new le);if(r)u.uv1=jt.getInterpolatedAttribute(r,o,c,h,l,new le);if(a){if(u.normal=jt.getInterpolatedAttribute(a,o,c,h,l,new R),u.normal.dot(i.direction)>0)u.normal.multiplyScalar(-1)}let f={a:o,b:c,c:h,normal:new R,materialIndex:0};jt.getNormal(Vr,Xr,qr,f.normal),u.face=f,u.barycoord=l}return u}class An extends Ct{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],c=[],h=[],u=[],l=0,f=0;m("z","y","x",-1,-1,n,t,e,r,s,0),m("z","y","x",1,-1,n,t,-e,r,s,1),m("x","z","y",1,1,e,n,t,i,r,2),m("x","z","y",1,-1,e,n,-t,i,r,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new St(c,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(u,2));function m(g,_,p,d,E,x,M,P,T,I,D){let b=x/T,S=M/I,C=x/2,H=M/2,U=P/2,B=T+1,V=I+1,z=0,q=0,k=new R;for(let de=0;de<V;de++){let he=de*S-H;for(let Ie=0;Ie<B;Ie++){let De=Ie*b-C;k[g]=De*d,k[_]=he*E,k[p]=U,c.push(k.x,k.y,k.z),k[g]=0,k[_]=0,k[p]=P>0?1:-1,h.push(k.x,k.y,k.z),u.push(Ie/T),u.push(1-de/I),z+=1}}for(let de=0;de<I;de++)for(let he=0;he<T;he++){let Ie=l+he+B*de,De=l+he+B*(de+1),et=l+(he+1)+B*(de+1),Ge=l+(he+1)+B*de;o.push(Ie,De,Ge),o.push(De,et,Ge),q+=6}a.addGroup(f,q,D),f+=q,l+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ai(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion))if(s.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))t[n][i]=s.slice();else t[n][i]=s}}return t}function Ht(e){let t={};for(let n=0;n<e.length;n++){let i=Ai(e[n]);for(let s in i)t[s]=i[s]}return t}function _d(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Pl(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return tt.workingColorSpace}var du={clone:Ai,merge:Ht},xd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Wn{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ai(e.uniforms),this.uniformsGroups=_d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}}class Ra extends wt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}var jn=new R,Kc=new le,Qc=new le;class kt extends Ra{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=ls*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gs*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return ls*2*Math.atan(Math.tan(Gs*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Kc,Qc),t.subVectors(Qc,Kc)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gs*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:c}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/c,i*=r.width/o,n*=r.height/c}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}var es=-90,ts=1;class Ll extends wt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kt(es,ts,e,t);i.layers=this.layers,this.add(i);let s=new kt(es,ts,e,t);s.layers=this.layers,this.add(s);let r=new kt(es,ts,e,t);r.layers=this.layers,this.add(r);let a=new kt(es,ts,e,t);a.layers=this.layers,this.add(a);let o=new kt(es,ts,e,t);o.layers=this.layers,this.add(o);let c=new kt(es,ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let c of t)this.remove(c);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,c,h]=this.children,u=e.getRenderTarget(),l=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,r),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,o),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,l,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ca extends Ft{constructor(e=[],t=301,n,i,s,r,a,o,c,h){super(e,t,n,i,s,r,a,o,c,h);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ul extends Hn{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ca(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new An(5,5,5),s=new Rn({name:"CubemapFromEquirect",uniforms:Ai(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;let r=new Xe(i,s),a=t.minFilter;if(t.minFilter===1008)t.minFilter=1006;return new Ll(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Tt extends wt{constructor(){super();this.isGroup=!0,this.type="Group"}}var vd={type:"move"};class ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let g of e.hand.values()){let _=t.getJointPose(g,n),p=this._getHandJoint(c,g);if(_!==null)p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius;p.visible=_!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],l=h.position.distanceTo(u.position),f=0.02,m=0.005;if(c.inputState.pinching&&l>f+m)c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!c.inputState.pinching&&l<=f-m)c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(vd)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(c!==null)c.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class _s extends wt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){if(super.copy(e,t),e.background!==null)this.background=e.background.clone();if(e.environment!==null)this.environment=e.environment.clone();if(e.fog!==null)this.fog=e.fog.clone();if(this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null)this.overrideMaterial=e.overrideMaterial.clone();return this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)t.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)t.object.backgroundIntensity=this.backgroundIntensity;if(t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1)t.object.environmentIntensity=this.environmentIntensity;return t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Dl{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Sn()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Sn();if(e.arrayBuffers[this.array.buffer._uuid]===void 0)e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=Sn();if(e.arrayBuffers[this.array.buffer._uuid]===void 0)e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var Wt=new R;class Ys{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=pn(n,this.array);return n}setComponent(e,t,n){if(this.normalized)n=ot(n,this.array);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=ot(t,this.array);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=ot(t,this.array);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=ot(t,this.array);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=ot(t,this.array);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=pn(t,this.array);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=pn(t,this.array);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=pn(t,this.array);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=pn(t,this.array);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=ot(t,this.array),n=ot(n,this.array);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=ot(t,this.array),n=ot(n,this.array),i=ot(i,this.array),s=ot(s,this.array);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new Ys(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class or extends Wn{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var ns,Ns=new R,is=new R,ss=new R,rs=new le,Fs=new le,pu=new rt,Jr=new R,Os=new R,Kr=new R,jc=new le,Ao=new le,eh=new le;class Ia extends wt{constructor(e=new or){super();if(this.isSprite=!0,this.type="Sprite",ns===void 0){ns=new Ct;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new Dl(t,5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute("position",new Ys(n,3,0,!1)),ns.setAttribute("uv",new Ys(n,2,3,!1))}this.geometry=ns,this.material=e,this.center=new le(0.5,0.5),this.count=1}raycast(e,t){if(e.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(is.setFromMatrixScale(this.matrixWorld),pu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ss.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)is.multiplyScalar(-ss.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;Qr(Jr.set(-0.5,-0.5,0),ss,r,is,i,s),Qr(Os.set(0.5,-0.5,0),ss,r,is,i,s),Qr(Kr.set(0.5,0.5,0),ss,r,is,i,s),jc.set(0,0),Ao.set(1,0),eh.set(1,1);let a=e.ray.intersectTriangle(Jr,Os,Kr,!1,Ns);if(a===null){if(Qr(Os.set(-0.5,0.5,0),ss,r,is,i,s),Ao.set(0,1),a=e.ray.intersectTriangle(Jr,Kr,Os,!1,Ns),a===null)return}let o=e.ray.origin.distanceTo(Ns);if(o<e.near||o>e.far)return;t.push({distance:o,point:Ns.clone(),uv:jt.getInterpolation(Ns,Jr,Os,Kr,jc,Ao,eh,new le),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this}}function Qr(e,t,n,i,s,r){if(rs.subVectors(e,n).addScalar(0.5).multiply(i),s!==void 0)Fs.x=r*rs.x-s*rs.y,Fs.y=s*rs.x+r*rs.y;else Fs.copy(rs);e.copy(t),e.x+=Fs.x,e.y+=Fs.y,e.applyMatrix4(pu)}class Nl extends Ft{constructor(e=null,t=1,n=1,i,s,r,a,o,c=1003,h=1003,u,l){super(null,r,a,o,c,h,i,s,u,l);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ra extends qt{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var as=new rt,th=new rt,jr=[],nh=new Gn,Sd=new rt,Bs=new Xe,zs=new wi;class Pa extends Xe{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Sd)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new Gn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),nh.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(nh)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new wi;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,as),zs.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(zs)}copy(e,t){if(super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null)this.morphTexture=e.morphTexture.clone();if(e.instanceColor!==null)this.instanceColor=e.instanceColor.clone();if(this.count=e.count,e.boundingBox!==null)this.boundingBox=e.boundingBox.clone();if(e.boundingSphere!==null)this.boundingSphere=e.boundingSphere.clone();return this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Bs.geometry=this.geometry,Bs.material=this.material,Bs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(zs.copy(this.boundingSphere),zs.applyMatrix4(n),e.ray.intersectsSphere(zs)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,as),th.multiplyMatrices(n,as),Bs.matrixWorld=th,Bs.raycast(e,jr);for(let r=0,a=jr.length;r<a;r++){let o=jr[r];o.instanceId=s,o.object=this,t.push(o)}jr.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3);t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Nl(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let c=0;c<n.length;c++)r+=n[c];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;s[o]=a,s.set(n,o+1)}updateMorphTargets(){}dispose(){if(this.dispatchEvent({type:"dispose"}),this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null}}var Ro=new R,Md=new R,bd=new He;class On{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ro.subVectors(n,t).cross(Md.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ro),i=this.normal.dot(n);if(i===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let s=-(e.start.dot(this.normal)+this.constant)/i;if(s<0||s>1)return null;return t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bd.getNormalMatrix(e),i=this.coplanarPoint(Ro).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}var Mi=new wi,Ed=new le(0.5,0.5),ea=new R;class lr{constructor(e=new On,t=new On,n=new On,i=new On,s=new On,r=new On){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],u=s[5],l=s[6],f=s[7],m=s[8],g=s[9],_=s[10],p=s[11],d=s[12],E=s[13],x=s[14],M=s[15];if(i[0].setComponents(c-r,f-h,p-m,M-d).normalize(),i[1].setComponents(c+r,f+h,p+m,M+d).normalize(),i[2].setComponents(c+a,f+u,p+g,M+E).normalize(),i[3].setComponents(c-a,f-u,p-g,M-E).normalize(),n)i[4].setComponents(o,l,_,x).normalize(),i[5].setComponents(c-o,f-l,p-_,M-x).normalize();else if(i[4].setComponents(c-o,f-l,p-_,M-x).normalize(),t===2000)i[5].setComponents(c+o,f+l,p+_,M+x).normalize();else if(t===2001)i[5].setComponents(o,l,_,x).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);let t=Ed.distanceTo(e.center);return Mi.radius=0.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(ea.x=i.normal.x>0?e.max.x:e.min.x,ea.y=i.normal.y>0?e.max.y:e.min.y,ea.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ea)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ai extends Ft{constructor(e,t,n,i,s,r,a,o,c){super(e,t,n,i,s,r,a,o,c);this.isCanvasTexture=!0,this.needsUpdate=!0}}class La extends Ft{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let l={width:e,height:t,depth:u};super(l,i,s,r,a,o,h,n,c);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);if(this.compareFunction!==null)t.compareFunction=this.compareFunction;return t}}class Ua extends Ft{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class oi extends Ct{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let c=this;i=Math.floor(i),s=Math.floor(s);let h=[],u=[],l=[],f=[],m=0,g=[],_=n/2,p=0;if(d(),r===!1){if(e>0)E(!0);if(t>0)E(!1)}this.setIndex(h),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(f,2));function d(){let x=new R,M=new R,P=0,T=(t-e)/n;for(let I=0;I<=s;I++){let D=[],b=I/s,S=b*(t-e)+e;for(let C=0;C<=i;C++){let H=C/i,U=H*o+a,B=Math.sin(U),V=Math.cos(U);M.x=S*B,M.y=-b*n+_,M.z=S*V,u.push(M.x,M.y,M.z),x.set(B,T,V).normalize(),l.push(x.x,x.y,x.z),f.push(H,1-b),D.push(m++)}g.push(D)}for(let I=0;I<i;I++)for(let D=0;D<s;D++){let b=g[D][I],S=g[D+1][I],C=g[D+1][I+1],H=g[D][I+1];if(e>0||D!==0)h.push(b,S,H),P+=3;if(t>0||D!==s-1)h.push(S,C,H),P+=3}c.addGroup(p,P,0),p+=P}function E(x){let M=m,P=new le,T=new R,I=0,D=x===!0?e:t,b=x===!0?1:-1;for(let C=1;C<=i;C++)u.push(0,_*b,0),l.push(0,b,0),f.push(0.5,0.5),m++;let S=m;for(let C=0;C<=i;C++){let U=C/i*o+a,B=Math.cos(U),V=Math.sin(U);T.x=D*V,T.y=_*b,T.z=D*B,u.push(T.x,T.y,T.z),l.push(0,b,0),P.x=B*0.5+0.5,P.y=V*0.5*b+0.5,f.push(P.x,P.y),m++}for(let C=0;C<i;C++){let H=M+C,U=S+C;if(x===!0)h.push(U,U+1,H);else h.push(U+1,U,H);I+=3}c.addGroup(p,I,x===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,c;while(a<=o)if(i=Math.floor(a+(o-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let h=n[i],l=n[i+1]-h,f=(r-h)/l;return(i+f)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new le:new R);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,i=[],s=[],r=[],a=new R,o=new rt;for(let f=0;f<=e;f++){let m=f/e;i[f]=this.getTangentAt(m,new R)}s[0]=new R,r[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),l=Math.abs(i[0].z);if(h<=c)c=h,n.set(1,0,0);if(u<=c)c=u,n.set(0,1,0);if(l<=c)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Je(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(o.makeRotationAxis(a,m))}r[f].crossVectors(i[f],s[f])}if(t===!0){let f=Math.acos(Je(s[0].dot(s[e]),-1,1));if(f/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)f=-f;for(let m=1;m<=e;m++)s[m].applyMatrix4(o.makeRotationAxis(i[m],f*m)),r[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class cr extends rn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new le){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),l=o-this.aX,f=c-this.aY;o=l*h-f*u+this.aX,c=l*u+f*h+this.aY}return n.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Fl extends cr{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Ol(){let e=0,t=0,n=0,i=0;function s(r,a,o,c){e=r,t=o,n=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,u,l){let f=(a-r)/h-(o-r)/(h+u)+(o-a)/u,m=(o-a)/u-(c-a)/(u+l)+(c-o)/l;f*=u,m*=u,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var ta=new R,Co=new Ol,Io=new Ol,Po=new Ol;class Ri extends rn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let c,h;if(this.closed||a>0)c=i[(a-1)%s];else ta.subVectors(i[0],i[1]).add(i[0]),c=ta;let u=i[a%s],l=i[(a+1)%s];if(this.closed||a+2<s)h=i[(a+2)%s];else ta.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ta;if(this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?0.5:0.25,m=Math.pow(c.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(l),f),_=Math.pow(l.distanceToSquared(h),f);if(g<0.0001)g=1;if(m<0.0001)m=g;if(_<0.0001)_=g;Co.initNonuniformCatmullRom(c.x,u.x,l.x,h.x,m,g,_),Io.initNonuniformCatmullRom(c.y,u.y,l.y,h.y,m,g,_),Po.initNonuniformCatmullRom(c.z,u.z,l.z,h.z,m,g,_)}else if(this.curveType==="catmullrom")Co.initCatmullRom(c.x,u.x,l.x,h.x,this.tension),Io.initCatmullRom(c.y,u.y,l.y,h.y,this.tension),Po.initCatmullRom(c.z,u.z,l.z,h.z,this.tension);return n.set(Co.calc(o),Io.calc(o),Po.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ih(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,c=e*o;return(2*n-2*i+r+a)*c+(-3*n+3*i-2*r-a)*o+r*e+n}function Td(e,t){let n=1-e;return n*n*t}function wd(e,t){return 2*(1-e)*e*t}function Ad(e,t){return e*e*t}function Vs(e,t,n,i){return Td(e,t)+wd(e,n)+Ad(e,i)}function Rd(e,t){let n=1-e;return n*n*n*t}function Cd(e,t){let n=1-e;return 3*n*n*e*t}function Id(e,t){return 3*(1-e)*e*e*t}function Pd(e,t){return e*e*e*t}function Xs(e,t,n,i,s){return Rd(e,t)+Cd(e,n)+Id(e,i)+Pd(e,s)}class Da extends rn{constructor(e=new le,t=new le,n=new le,i=new le){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Xs(e,i.x,s.x,r.x,a.x),Xs(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xs extends rn{constructor(e=new R,t=new R,n=new R,i=new R){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Xs(e,i.x,s.x,r.x,a.x),Xs(e,i.y,s.y,r.y,a.y),Xs(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Na extends rn{constructor(e=new le,t=new le){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Bl extends rn{constructor(e=new R,t=new R){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fa extends rn{constructor(e=new le,t=new le,n=new le){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Vs(e,i.x,s.x,r.x),Vs(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Oa extends rn{constructor(e=new R,t=new R,n=new R){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Vs(e,i.x,s.x,r.x),Vs(e,i.y,s.y,r.y),Vs(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ba extends rn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(ih(a,o.x,c.x,h.x,u.x),ih(a,o.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}}var aa=Object.freeze({__proto__:null,ArcCurve:Fl,CatmullRomCurve3:Ri,CubicBezierCurve:Da,CubicBezierCurve3:xs,EllipseCurve:cr,LineCurve:Na,LineCurve3:Bl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Oa,SplineCurve:Ba});class zl extends rn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new aa[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),c=o===0?0:1-r/o;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let c=0;c<o.length;c++){let h=o[c];if(n&&n.equals(h))continue;t.push(h),n=h}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new aa[i.type]().fromJSON(i))}return this}}class ei extends zl{constructor(e){super();if(this.type="Path",this.currentPoint=new le,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Na(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Fa(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Da(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ba(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let c=new cr(e,t,n,i,s,r,a,o);if(this.curves.length>0){let u=c.getPoint(0);if(!u.equals(this.currentPoint))this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ys extends ei{constructor(e){super(e);this.uuid=Sn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ei().fromJSON(i))}return this}}function Ld(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=mu(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(i)r=Od(e,t,r,n);if(e.length>80*n){o=1/0,c=1/0;let u=-1/0,l=-1/0;for(let f=n;f<s;f+=n){let m=e[f],g=e[f+1];if(m<o)o=m;if(g<c)c=g;if(m>u)u=m;if(g>l)l=g}h=Math.max(u-o,l-c),h=h!==0?32767/h:0}return Zs(r,a,n,o,c,h,0),a}function mu(e,t,n,i,s){let r;if(s===Zd(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=sh(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=sh(a/i|0,e[a],e[a+1],r);if(r&&hs(r,r.next))Js(r),r=r.next;return r}function bi(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(hs(n,n.next)||vt(n.prev,n,n.next)===0)){if(Js(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Zs(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Gd(e,i,s,r);let o=e;while(e.prev!==e.next){let c=e.prev,h=e.next;if(r?Dd(e,i,s,r):Ud(e)){t.push(c.i,e.i,h.i),Js(e),e=h.next,o=h.next;continue}if(e=h,e===o){if(!a)Zs(bi(e),t,n,i,s,r,1);else if(a===1)e=Nd(bi(e),t),Zs(e,t,n,i,s,r,2);else if(a===2)Fd(e,t,n,i,s,r);break}}}function Ud(e){let t=e.prev,n=e,i=e.next;if(vt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,c=n.y,h=i.y,u=Math.min(s,r,a),l=Math.min(o,c,h),f=Math.max(s,r,a),m=Math.max(o,c,h),g=i.next;while(g!==t){if(g.x>=u&&g.x<=f&&g.y>=l&&g.y<=m&&Hs(s,o,r,c,a,h,g.x,g.y)&&vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Dd(e,t,n,i){let s=e.prev,r=e,a=e.next;if(vt(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,u=s.y,l=r.y,f=a.y,m=Math.min(o,c,h),g=Math.min(u,l,f),_=Math.max(o,c,h),p=Math.max(u,l,f),d=Do(m,g,t,n,i),E=Do(_,p,t,n,i),{prevZ:x,nextZ:M}=e;while(x&&x.z>=d&&M&&M.z<=E){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Hs(o,u,c,l,h,f,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;if(x=x.prevZ,M.x>=m&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Hs(o,u,c,l,h,f,M.x,M.y)&&vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(x&&x.z>=d){if(x.x>=m&&x.x<=_&&x.y>=g&&x.y<=p&&x!==s&&x!==a&&Hs(o,u,c,l,h,f,x.x,x.y)&&vt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}while(M&&M.z<=E){if(M.x>=m&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Hs(o,u,c,l,h,f,M.x,M.y)&&vt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Nd(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!hs(i,s)&&_u(i,n,n.next,s)&&$s(i,s)&&$s(s,i))t.push(i.i,n.i,s.i),Js(n),Js(n.next),n=e=s;n=n.next}while(n!==e);return bi(n)}function Fd(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Xd(a,o)){let c=xu(a,o);a=bi(a,a.next),c=bi(c,c.next),Zs(a,t,n,i,s,r,0),Zs(c,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Od(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,c=r<a-1?t[r+1]*i:e.length,h=mu(e,o,c,i,!1);if(h===h.next)h.steiner=!0;s.push(Vd(h))}s.sort(Bd);for(let r=0;r<s.length;r++)n=zd(s[r],n);return n}function Bd(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function zd(e,t){let n=kd(e,t);if(!n)return t;let i=xu(n,e);return bi(i,i.next),bi(n,n.next)}function kd(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(hs(e,n))return n;do{if(hs(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let l=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(l<=i&&l>r){if(r=l,a=n.x<n.next.x?n:n.next,l===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,c=a.x,h=a.y,u=1/0;n=a;do{if(i>=n.x&&n.x>=c&&i!==n.x&&gu(s<h?i:r,s,c,h,s<h?r:i,s,n.x,n.y)){let l=Math.abs(s-n.y)/(i-n.x);if($s(n,e)&&(l<u||l===u&&(n.x>a.x||n.x===a.x&&Hd(a,n))))a=n,u=l}n=n.next}while(n!==o);return a}function Hd(e,t){return vt(e.prev,e,t.prev)<0&&vt(t.next,e,e.next)<0}function Gd(e,t,n,i){let s=e;do{if(s.z===0)s.z=Do(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Wd(s)}function Wd(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let h=0;h<n;h++)if(o++,a=a.nextZ,!a)break;let c=n;while(o>0||c>0&&a){if(o!==0&&(c===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,c--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function Do(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Vd(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function gu(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Hs(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&gu(e,t,n,i,s,r,a,o)}function Xd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!qd(e,t)&&($s(e,t)&&$s(t,e)&&Yd(e,t)&&(vt(e.prev,e,t.prev)||vt(e,t.prev,t))||hs(e,t)&&vt(e.prev,e,e.next)>0&&vt(t.prev,t,t.next)>0)}function vt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function hs(e,t){return e.x===t.x&&e.y===t.y}function _u(e,t,n,i){let s=ia(vt(e,t,n)),r=ia(vt(e,t,i)),a=ia(vt(n,i,e)),o=ia(vt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&na(e,n,t))return!0;if(r===0&&na(e,i,t))return!0;if(a===0&&na(n,e,i))return!0;if(o===0&&na(n,t,i))return!0;return!1}function na(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ia(e){return e>0?1:e<0?-1:0}function qd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&_u(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function $s(e,t){return vt(e.prev,e,e.next)<0?vt(e,t,e.next)>=0&&vt(e,e.prev,t)>=0:vt(e,t,e.prev)<0||vt(e,e.next,t)<0}function Yd(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function xu(e,t){let n=No(e.i,e.x,e.y),i=No(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function sh(e,t,n,i){let s=No(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Js(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function No(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zd(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class yu{static triangulate(e,t,n=2){return Ld(e,t,n)}}class vn{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return vn.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];rh(e),ah(n,e);let r=e.length;t.forEach(rh);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,ah(n,t[o]);let a=yu.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function rh(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function ah(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class li extends Ct{constructor(e=new ys([new le(0.5,0.5),new le(-0.5,0.5),new le(-0.5,-0.5),new le(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let c=e[a];r(c)}this.setAttribute("position",new St(i,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function r(a){let o=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,l=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:0.2,m=t.bevelSize!==void 0?t.bevelSize:f-0.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,d=t.UVGenerator!==void 0?t.UVGenerator:$d,E,x=!1,M,P,T,I;if(p)E=p.getSpacedPoints(h),x=!0,l=!1,M=p.computeFrenetFrames(h,!1),P=new R,T=new R,I=new R;if(!l)_=0,f=0,m=0,g=0;let D=a.extractPoints(c),{shape:b,holes:S}=D;if(!vn.isClockWise(b)){b=b.reverse();for(let X=0,Z=S.length;X<Z;X++){let K=S[X];if(vn.isClockWise(K))S[X]=K.reverse()}}function H(X){let j=X[0];for(let fe=1;fe<=X.length;fe++){let ae=fe%X.length,ie=X[ae],We=ie.x-j.x,Ve=ie.y-j.y,qe=We*We+Ve*Ve,w=Math.max(Math.abs(ie.x),Math.abs(ie.y),Math.abs(j.x),Math.abs(j.y)),y=0.000000000000000000010000000000000001*w*w;if(qe<=y){X.splice(ae,1),fe--;continue}j=ie}}H(b),S.forEach(H);let U=S.length,B=b;for(let X=0;X<U;X++){let Z=S[X];b=b.concat(Z)}function V(X,Z,K){if(!Z)console.error("THREE.ExtrudeGeometry: vec does not exist");return X.clone().addScaledVector(Z,K)}let z=b.length;function q(X,Z,K){let j,fe,ae,ie=X.x-Z.x,We=X.y-Z.y,Ve=K.x-X.x,qe=K.y-X.y,w=ie*ie+We*We,y=ie*qe-We*Ve;if(Math.abs(y)>Number.EPSILON){let N=Math.sqrt(w),ee=Math.sqrt(Ve*Ve+qe*qe),ne=Z.x-We/N,Y=Z.y+ie/N,Me=K.x-qe/ee,ue=K.y+Ve/ee,Te=((Me-ne)*qe-(ue-Y)*Ve)/(ie*qe-We*Ve);j=ne+ie*Te-X.x,fe=Y+We*Te-X.y;let Oe=j*j+fe*fe;if(Oe<=2)return new le(j,fe);else ae=Math.sqrt(Oe/2)}else{let N=!1;if(ie>Number.EPSILON){if(Ve>Number.EPSILON)N=!0}else if(ie<-Number.EPSILON){if(Ve<-Number.EPSILON)N=!0}else if(Math.sign(We)===Math.sign(qe))N=!0;if(N)j=-We,fe=ie,ae=Math.sqrt(w);else j=ie,fe=We,ae=Math.sqrt(w/2)}return new le(j/ae,fe/ae)}let k=[];for(let X=0,Z=B.length,K=Z-1,j=X+1;X<Z;X++,K++,j++){if(K===Z)K=0;if(j===Z)j=0;k[X]=q(B[X],B[K],B[j])}let de=[],he,Ie=k.concat();for(let X=0,Z=U;X<Z;X++){let K=S[X];he=[];for(let j=0,fe=K.length,ae=fe-1,ie=j+1;j<fe;j++,ae++,ie++){if(ae===fe)ae=0;if(ie===fe)ie=0;he[j]=q(K[j],K[ae],K[ie])}de.push(he),Ie=Ie.concat(he)}let De;if(_===0)De=vn.triangulateShape(B,S);else{let X=[],Z=[];for(let K=0;K<_;K++){let j=K/_,fe=f*Math.cos(j*Math.PI/2),ae=m*Math.sin(j*Math.PI/2)+g;for(let ie=0,We=B.length;ie<We;ie++){let Ve=V(B[ie],k[ie],ae);if(ve(Ve.x,Ve.y,-fe),j===0)X.push(Ve)}for(let ie=0,We=U;ie<We;ie++){let Ve=S[ie];he=de[ie];let qe=[];for(let w=0,y=Ve.length;w<y;w++){let N=V(Ve[w],he[w],ae);if(ve(N.x,N.y,-fe),j===0)qe.push(N)}if(j===0)Z.push(qe)}}De=vn.triangulateShape(X,Z)}let et=De.length,Ge=m+g;for(let X=0;X<z;X++){let Z=l?V(b[X],Ie[X],Ge):b[X];if(!x)ve(Z.x,Z.y,0);else T.copy(M.normals[0]).multiplyScalar(Z.x),P.copy(M.binormals[0]).multiplyScalar(Z.y),I.copy(E[0]).add(T).add(P),ve(I.x,I.y,I.z)}for(let X=1;X<=h;X++)for(let Z=0;Z<z;Z++){let K=l?V(b[Z],Ie[Z],Ge):b[Z];if(!x)ve(K.x,K.y,u/h*X);else T.copy(M.normals[X]).multiplyScalar(K.x),P.copy(M.binormals[X]).multiplyScalar(K.y),I.copy(E[X]).add(T).add(P),ve(I.x,I.y,I.z)}for(let X=_-1;X>=0;X--){let Z=X/_,K=f*Math.cos(Z*Math.PI/2),j=m*Math.sin(Z*Math.PI/2)+g;for(let fe=0,ae=B.length;fe<ae;fe++){let ie=V(B[fe],k[fe],j);ve(ie.x,ie.y,u+K)}for(let fe=0,ae=S.length;fe<ae;fe++){let ie=S[fe];he=de[fe];for(let We=0,Ve=ie.length;We<Ve;We++){let qe=V(ie[We],he[We],j);if(!x)ve(qe.x,qe.y,u+K);else ve(qe.x,qe.y+E[h-1].y,E[h-1].x+K)}}}J(),pe();function J(){let X=i.length/3;if(l){let Z=0,K=z*Z;for(let j=0;j<et;j++){let fe=De[j];Ce(fe[2]+K,fe[1]+K,fe[0]+K)}Z=h+_*2,K=z*Z;for(let j=0;j<et;j++){let fe=De[j];Ce(fe[0]+K,fe[1]+K,fe[2]+K)}}else{for(let Z=0;Z<et;Z++){let K=De[Z];Ce(K[2],K[1],K[0])}for(let Z=0;Z<et;Z++){let K=De[Z];Ce(K[0]+z*h,K[1]+z*h,K[2]+z*h)}}n.addGroup(X,i.length/3-X,0)}function pe(){let X=i.length/3,Z=0;ce(B,Z),Z+=B.length;for(let K=0,j=S.length;K<j;K++){let fe=S[K];ce(fe,Z),Z+=fe.length}n.addGroup(X,i.length/3-X,1)}function ce(X,Z){let K=X.length;while(--K>=0){let j=K,fe=K-1;if(fe<0)fe=X.length-1;for(let ae=0,ie=h+_*2;ae<ie;ae++){let We=z*ae,Ve=z*(ae+1),qe=Z+j+We,w=Z+fe+We,y=Z+fe+Ve,N=Z+j+Ve;Q(qe,w,y,N)}}}function ve(X,Z,K){o.push(X),o.push(Z),o.push(K)}function Ce(X,Z,K){Pe(X),Pe(Z),Pe(K);let j=i.length/3,fe=d.generateTopUV(n,i,j-3,j-2,j-1);A(fe[0]),A(fe[1]),A(fe[2])}function Q(X,Z,K,j){Pe(X),Pe(Z),Pe(j),Pe(Z),Pe(K),Pe(j);let fe=i.length/3,ae=d.generateSideWallUV(n,i,fe-6,fe-3,fe-2,fe-1);A(ae[0]),A(ae[1]),A(ae[3]),A(ae[1]),A(ae[2]),A(ae[3])}function Pe(X){i.push(o[X*3+0]),i.push(o[X*3+1]),i.push(o[X*3+2])}function A(X){s.push(X.x),s.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jd(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new aa[i.type]().fromJSON(i);return new li(n,e.options)}}var $d={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],c=t[i*3+1],h=t[s*3],u=t[s*3+1];return[new le(r,a),new le(o,c),new le(h,u)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],c=t[n*3+2],h=t[i*3],u=t[i*3+1],l=t[i*3+2],f=t[s*3],m=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],d=t[r*3+2];if(Math.abs(o-u)<Math.abs(a-h))return[new le(a,1-c),new le(h,1-l),new le(f,1-g),new le(_,1-d)];else return[new le(o,1-c),new le(u,1-l),new le(m,1-g),new le(p,1-d)]}};function Jd(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class mn extends Ct{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),c=a+1,h=o+1,u=e/a,l=t/o,f=[],m=[],g=[],_=[];for(let p=0;p<h;p++){let d=p*l-r;for(let E=0;E<c;E++){let x=E*u-s;m.push(x,-d,0),g.push(0,0,1),_.push(E/a),_.push(1-p/o)}}for(let p=0;p<o;p++)for(let d=0;d<a;d++){let E=d+c*p,x=d+c*(p+1),M=d+1+c*(p+1),P=d+1+c*p;f.push(E,x,P),f.push(x,M,P)}this.setIndex(f),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class hr extends Ct{constructor(e=new ys([new le(0,0.5),new le(-0.5,-0.5),new le(0.5,-0.5)]),t=12){super();this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],s=[],r=[],a=0,o=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,o,h),a+=o,o=0;this.setIndex(n),this.setAttribute("position",new St(i,3)),this.setAttribute("normal",new St(s,3)),this.setAttribute("uv",new St(r,2));function c(h){let u=i.length/3,l=h.extractPoints(t),{shape:f,holes:m}=l;if(vn.isClockWise(f)===!1)f=f.reverse();for(let _=0,p=m.length;_<p;_++){let d=m[_];if(vn.isClockWise(d)===!0)m[_]=d.reverse()}let g=vn.triangulateShape(f,m);for(let _=0,p=m.length;_<p;_++){let d=m[_];f=f.concat(d)}for(let _=0,p=f.length;_<p;_++){let d=f[_];i.push(d.x,d.y,0),s.push(0,0,1),r.push(d.x,d.y)}for(let _=0,p=g.length;_<p;_++){let d=g[_],E=d[0]+u,x=d[1]+u,M=d[2]+u;n.push(E,x,M),o+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Kd(t,e)}static fromJSON(e,t){let n=[];for(let i=0,s=e.shapes.length;i<s;i++){let r=t[e.shapes[i]];n.push(r)}return new hr(n,e.curveSegments)}}function Kd(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,i=e.length;n<i;n++){let s=e[n];t.shapes.push(s.uuid)}else t.shapes.push(e.uuid);return t}class ur extends Ct{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),c=0,h=[],u=new R,l=new R,f=[],m=[],g=[],_=[];for(let p=0;p<=n;p++){let d=[],E=p/n,x=0;if(p===0&&r===0)x=0.5/t;else if(p===n&&o===Math.PI)x=-0.5/t;for(let M=0;M<=t;M++){let P=M/t;u.x=-e*Math.cos(i+P*s)*Math.sin(r+E*a),u.y=e*Math.cos(r+E*a),u.z=e*Math.sin(i+P*s)*Math.sin(r+E*a),m.push(u.x,u.y,u.z),l.copy(u).normalize(),g.push(l.x,l.y,l.z),_.push(P+x,1-E),d.push(c++)}h.push(d)}for(let p=0;p<n;p++)for(let d=0;d<t;d++){let E=h[p][d+1],x=h[p][d],M=h[p+1][d],P=h[p+1][d+1];if(p!==0||r>0)f.push(E,x,P);if(p!==n-1||o<Math.PI)f.push(x,M,P)}this.setIndex(f),this.setAttribute("position",new St(m,3)),this.setAttribute("normal",new St(g,3)),this.setAttribute("uv",new St(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ur(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vn extends Ct{constructor(e=new Oa(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,s=!1){super();this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:s};let r=e.computeFrenetFrames(t,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;let a=new R,o=new R,c=new le,h=new R,u=[],l=[],f=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new St(u,3)),this.setAttribute("normal",new St(l,3)),this.setAttribute("uv",new St(f,2));function g(){for(let E=0;E<t;E++)_(E);_(s===!1?t:0),d(),p()}function _(E){h=e.getPointAt(E/t,h);let x=r.normals[E],M=r.binormals[E];for(let P=0;P<=i;P++){let T=P/i*Math.PI*2,I=Math.sin(T),D=-Math.cos(T);o.x=D*x.x+I*M.x,o.y=D*x.y+I*M.y,o.z=D*x.z+I*M.z,o.normalize(),l.push(o.x,o.y,o.z),a.x=h.x+n*o.x,a.y=h.y+n*o.y,a.z=h.z+n*o.z,u.push(a.x,a.y,a.z)}}function p(){for(let E=1;E<=t;E++)for(let x=1;x<=i;x++){let M=(i+1)*(E-1)+(x-1),P=(i+1)*E+(x-1),T=(i+1)*E+x,I=(i+1)*(E-1)+x;m.push(M,P,I),m.push(P,T,I)}}function d(){for(let E=0;E<=t;E++)for(let x=0;x<=i;x++)c.x=E/t,c.y=x/i,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Vn(new aa[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class ci extends Wn{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class za extends ci{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+0.4*t)/(1-0.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ka extends Wn{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kl extends Wn{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hl extends Wn{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function sa(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Qd(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}class vs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class Gl extends vs{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let c=(n-t)*0.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(o-n),this._offsetPrev=s*h,this._offsetNext=r*h}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,h=this._offsetPrev,u=this._offsetNext,l=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),g=m*m,_=g*m,p=-l*_+2*l*g-l*m,d=(1+l)*_+(-1.5-2*l)*g+(-0.5+l)*m+1,E=(-1-f)*_+(1.5+f)*g+0.5*m,x=f*_-f*g;for(let M=0;M!==a;++M)s[M]=p*r[h+M]+d*r[c+M]+E*r[o+M]+x*r[u+M];return s}}class Wl extends vs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,c=o-a,h=(n-t)/(i-t),u=1-h;for(let l=0;l!==a;++l)s[l]=r[c+l]*u+r[o+l]*h;return s}}class Vl extends vs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class an{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sa(t,this.TimeBufferType),this.values=sa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:sa(e.times,Array),values:sa(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Qd(i))for(let a=0,o=i.length;a!==o;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(!i){let u=a*n,l=u-n,f=u+n;for(let m=0;m!==n;++m){let g=t[u+m];if(g!==t[l+m]||g!==t[f+m]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let u=a*n,l=r*n;for(let f=0;f!==n;++f)t[l+f]=t[u+f]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,c=0;c!==n;++c)t[o+c]=t[a+c];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=2301;class Ci extends an{constructor(e,t,n){super(e,t,n)}}Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=2300;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;class Xl extends an{constructor(e,t,n,i){super(e,t,n,i)}}Xl.prototype.ValueTypeName="color";class ql extends an{constructor(e,t,n,i){super(e,t,n,i)}}ql.prototype.ValueTypeName="number";class Yl extends vs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)wn.slerpFlat(s,0,r,c-a,r,c,o);return s}}class Ha extends an{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}}Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;class Ii extends an{constructor(e,t,n){super(e,t,n)}}Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=2300;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;class Zl extends an{constructor(e,t,n,i){super(e,t,n,i)}}Zl.prototype.ValueTypeName="vector";class $l{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(h,r,a)}s=!0},this.itemEnd=function(h){if(r++,i.onProgress!==void 0)i.onProgress(h,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(h){if(i.onError!==void 0)i.onError(h)},this.resolveURL=function(h){if(o)return o(h);return h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);if(u!==-1)c.splice(u,2);return this},this.getHandler=function(h){for(let u=0,l=c.length;u<l;u+=2){let f=c[u],m=c[u+1];if(f.global)f.lastIndex=0;if(f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}var vu=new $l;class Jl{constructor(e){this.manager=e!==void 0?e:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}Jl.DEFAULT_MATERIAL_NAME="__DEFAULT";class fr extends wt{constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);if(t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0)t.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)t.object.distance=this.distance;if(this.angle!==void 0)t.object.angle=this.angle;if(this.decay!==void 0)t.object.decay=this.decay;if(this.penumbra!==void 0)t.object.penumbra=this.penumbra;if(this.shadow!==void 0)t.object.shadow=this.shadow.toJSON();if(this.target!==void 0)t.object.target=this.target.uuid;return t}}class Ga extends fr{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}var Lo=new rt,oh=new R,lh=new R;class Kl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new lr,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;if(oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(oh),lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lh),t.updateMatrixWorld(),Lo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lo,t.coordinateSystem,t.reversedDepth),t.reversedDepth)n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,1,0,0,0,0,1);else n.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1);n.multiply(Lo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};if(this.intensity!==1)e.intensity=this.intensity;if(this.bias!==0)e.bias=this.bias;if(this.normalBias!==0)e.normalBias=this.normalBias;if(this.radius!==1)e.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)e.mapSize=this.mapSize.toArray();return e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ch=new rt,ks=new R,Uo=new R;class Su extends Kl{constructor(){super(new kt(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;if(s!==n.far)n.far=s,n.updateProjectionMatrix();ks.setFromMatrixPosition(e.matrixWorld),n.position.copy(ks),Uo.copy(n.position),Uo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Uo),n.updateMatrixWorld(),i.makeTranslation(-ks.x,-ks.y,-ks.z),ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch,n.coordinateSystem,n.reversedDepth)}}class Wa extends fr{constructor(e,t,n=0,i=2){super(e,t);this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Va extends Ra{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,a-=h*this.view.offsetY,o=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Mu extends Kl{constructor(){super(new Va(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Ss extends fr{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Mu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ql extends kt{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}var jl="\\[\\]\\.:\\/",jd=new RegExp("["+jl+"]","g"),ec="[^"+jl+"]",e0="[^"+jl.replace("\\.","")+"]",t0=/((?:WC+[\/:])*)/.source.replace("WC",ec),n0=/(WCOD+)?/.source.replace("WCOD",e0),i0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),s0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),r0=new RegExp("^"+t0+n0+i0+s0+"$"),a0=["material","materials","bones","map"];class bu{constructor(e,t,n){let i=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class lt{constructor(e,t,n){this.path=t,this.parsedPath=n||lt.parseTrackName(t),this.node=lt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new lt(e,t,n);else return new lt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jd,"")}static parseTrackName(e){let t=r0.exec(e);if(t===null)throw Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(a0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=lt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[i];if(r===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}lt.Composite=bu;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ux=new Float32Array(1);function tc(e,t,n,i){let s=o0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function o0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="180";function Yu(){let e=null,t=!1,n=null,i=null;function s(r,a){n(r,a),i=e.requestAnimationFrame(s)}return{start:function(){if(t===!0)return;if(n===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function l0(e){let t=new WeakMap;function n(o,c){let{array:h,usage:u}=o,l=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,u),o.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)if(o.isFloat16BufferAttribute)m=e.HALF_FLOAT;else m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:l}}function i(o,c,h){let{array:u,updateRanges:l}=c;if(e.bindBuffer(h,o),l.length===0)e.bufferSubData(h,0,u);else{l.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<l.length;m++){let g=l[f],_=l[m];if(_.start<=g.start+g.count+1)g.count=Math.max(g.count,_.start+_.count-g.start);else++f,l[f]=_}l.length=f+1;for(let m=0,g=l.length;m<g;m++){let _=l[m];e.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){if(o.isInterleavedBufferAttribute)o=o.data;return t.get(o)}function r(o){if(o.isInterleavedBufferAttribute)o=o.data;let c=t.get(o);if(c)e.deleteBuffer(c.buffer),t.delete(o)}function a(o,c){if(o.isInterleavedBufferAttribute)o=o.data;if(o.isGLBufferAttribute){let u=t.get(o);if(!u||u.version<o.version)t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,n(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var c0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,U0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ep=`uniform bool receiveShadow;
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
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ap=`PhysicalMaterial material;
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
#endif`,op=`struct PhysicalMaterial {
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
}`,lp=`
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,yp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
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
#endif`,Tp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pp=`#ifdef USE_NORMALMAP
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
#endif`,Lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Op=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yp=`float getShadowMask() {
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
}`,Zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,Qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#ifdef USE_TRANSMISSION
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cm=`uniform sampler2D t2D;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`#include <common>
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
}`,mm=`#if DEPTH_PACKING == 3200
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
}`,gm=`#define DISTANCE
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
}`,_m=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`uniform float scale;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#define LAMBERT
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
}`;var Tm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Am=`#define MATCAP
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
}`,Rm=`#define NORMAL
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
}`,Cm=`#define NORMAL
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
}`,Im=`#define PHONG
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
}`,Pm=`#define PHONG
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
}`,Lm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Dm=`#define TOON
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
}`,Nm=`#define TOON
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
}`,Fm=`uniform float size;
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
}`,Om=`uniform vec3 diffuse;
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
}`,Bm=`#include <common>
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
}`,zm=`uniform vec3 color;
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
}`,km=`uniform float rotation;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:c0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:f0,alphatest_fragment:d0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:_0,batching_vertex:x0,begin_vertex:y0,beginnormal_vertex:v0,bsdfs:S0,iridescence_fragment:M0,bumpmap_pars_fragment:b0,clipping_planes_fragment:E0,clipping_planes_pars_fragment:T0,clipping_planes_pars_vertex:w0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:I0,color_vertex:P0,common:L0,cube_uv_reflection_fragment:U0,defaultnormal_vertex:D0,displacementmap_pars_vertex:N0,displacementmap_vertex:F0,emissivemap_fragment:O0,emissivemap_pars_fragment:B0,colorspace_fragment:z0,colorspace_pars_fragment:k0,envmap_fragment:H0,envmap_common_pars_fragment:G0,envmap_pars_fragment:W0,envmap_pars_vertex:V0,envmap_physical_pars_fragment:tp,envmap_vertex:X0,fog_vertex:q0,fog_pars_vertex:Y0,fog_fragment:Z0,fog_pars_fragment:$0,gradientmap_pars_fragment:J0,lightmap_pars_fragment:K0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:j0,lights_pars_begin:ep,lights_toon_fragment:np,lights_toon_pars_fragment:ip,lights_phong_fragment:sp,lights_phong_pars_fragment:rp,lights_physical_fragment:ap,lights_physical_pars_fragment:op,lights_fragment_begin:lp,lights_fragment_maps:cp,lights_fragment_end:hp,logdepthbuf_fragment:up,logdepthbuf_pars_fragment:fp,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:pp,map_fragment:mp,map_pars_fragment:gp,map_particle_fragment:_p,map_particle_pars_fragment:xp,metalnessmap_fragment:yp,metalnessmap_pars_fragment:vp,morphinstance_vertex:Sp,morphcolor_vertex:Mp,morphnormal_vertex:bp,morphtarget_pars_vertex:Ep,morphtarget_vertex:Tp,normal_fragment_begin:wp,normal_fragment_maps:Ap,normal_pars_fragment:Rp,normal_pars_vertex:Cp,normal_vertex:Ip,normalmap_pars_fragment:Pp,clearcoat_normal_fragment_begin:Lp,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Dp,iridescence_pars_fragment:Np,opaque_fragment:Fp,packing:Op,premultiplied_alpha_fragment:Bp,project_vertex:zp,dithering_fragment:kp,dithering_pars_fragment:Hp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Wp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Xp,shadowmap_vertex:qp,shadowmask_pars_fragment:Yp,skinbase_vertex:Zp,skinning_pars_vertex:$p,skinning_vertex:Jp,skinnormal_vertex:Kp,specularmap_fragment:Qp,specularmap_pars_fragment:jp,tonemapping_fragment:em,tonemapping_pars_fragment:tm,transmission_fragment:nm,transmission_pars_fragment:im,uv_pars_fragment:sm,uv_pars_vertex:rm,uv_vertex:am,worldpos_vertex:om,background_vert:lm,background_frag:cm,backgroundCube_vert:hm,backgroundCube_frag:um,cube_vert:fm,cube_frag:dm,depth_vert:pm,depth_frag:mm,distanceRGBA_vert:gm,distanceRGBA_frag:_m,equirect_vert:xm,equirect_frag:ym,linedashed_vert:vm,linedashed_frag:Sm,meshbasic_vert:Mm,meshbasic_frag:bm,meshlambert_vert:Em,meshlambert_frag:Tm,meshmatcap_vert:wm,meshmatcap_frag:Am,meshnormal_vert:Rm,meshnormal_frag:Cm,meshphong_vert:Im,meshphong_frag:Pm,meshphysical_vert:Lm,meshphysical_frag:Um,meshtoon_vert:Dm,meshtoon_frag:Nm,points_vert:Fm,points_frag:Om,shadow_vert:Bm,shadow_frag:zm,sprite_vert:km,sprite_frag:Hm},ge={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new le(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Cn={basic:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Ht([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Ht([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Ht([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Ht([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Ht([ge.points,ge.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Ht([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Ht([ge.common,ge.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Ht([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Ht([ge.sprite,ge.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Ht([ge.common,ge.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Ht([ge.lights,ge.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Cn.physical={uniforms:Ht([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Xa={r:0,b:0,g:0},Pi=new Yt,Gm=new rt;function Wm(e,t,n,i,s,r,a){let o=new Ye(0),c=r===!0?0:1,h,u,l=null,f=0,m=null;function g(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture)M=(x.backgroundBlurriness>0?n:t).get(M);return M}function _(x){let M=!1,P=g(x);if(P===null)d(o,c);else if(P&&P.isColor)d(P,1),M=!0;let T=e.xr.getEnvironmentBlendMode();if(T==="additive")i.buffers.color.setClear(0,0,0,1,a);else if(T==="alpha-blend")i.buffers.color.setClear(0,0,0,0,a);if(e.autoClear||M)i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function p(x,M){let P=g(M);if(P&&(P.isCubeTexture||P.mapping===js)){if(u===void 0)u=new Xe(new An(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:Ai(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,I,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u);if(Pi.copy(M.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1)Pi.y*=-1,Pi.z*=-1;if(u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(Pi)),u.material.toneMapped=tt.getTransfer(P.colorSpace)!==pt,l!==P||f!==P.version||m!==e.toneMapping)u.material.needsUpdate=!0,l=P,f=P.version,m=e.toneMapping;u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)}else if(P&&P.isTexture){if(h===void 0)h=new Xe(new mn(2,2),new Rn({name:"BackgroundMaterial",uniforms:Ai(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h);if(h.material.uniforms.t2D.value=P,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=tt.getTransfer(P.colorSpace)!==pt,P.matrixAutoUpdate===!0)P.updateMatrix();if(h.material.uniforms.uvTransform.value.copy(P.matrix),l!==P||f!==P.version||m!==e.toneMapping)h.material.needsUpdate=!0,l=P,f=P.version,m=e.toneMapping;h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)}}function d(x,M){x.getRGB(Xa,Pl(e)),i.buffers.color.setClear(Xa.r,Xa.g,Xa.b,M,a)}function E(){if(u!==void 0)u.geometry.dispose(),u.material.dispose(),u=void 0;if(h!==void 0)h.geometry.dispose(),h.material.dispose(),h=void 0}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),c=M,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(o,c)},render:_,addToRenderList:p,dispose:E}}function Vm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(S,C,H,U,B){let V=!1,z=l(U,H,C);if(r!==z)r=z,h(r.object);if(V=m(S,U,H,B),V)g(S,U,H,B);if(B!==null)t.update(B,e.ELEMENT_ARRAY_BUFFER);if(V||a){if(a=!1,M(S,C,H,U),B!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer)}}function c(){return e.createVertexArray()}function h(S){return e.bindVertexArray(S)}function u(S){return e.deleteVertexArray(S)}function l(S,C,H){let U=H.wireframe===!0,B=i[S.id];if(B===void 0)B={},i[S.id]=B;let V=B[C.id];if(V===void 0)V={},B[C.id]=V;let z=V[U];if(z===void 0)z=f(c()),V[U]=z;return z}function f(S){let C=[],H=[],U=[];for(let B=0;B<n;B++)C[B]=0,H[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:U,object:S,attributes:{},index:null}}function m(S,C,H,U){let B=r.attributes,V=C.attributes,z=0,q=H.getAttributes();for(let k in q)if(q[k].location>=0){let he=B[k],Ie=V[k];if(Ie===void 0){if(k==="instanceMatrix"&&S.instanceMatrix)Ie=S.instanceMatrix;if(k==="instanceColor"&&S.instanceColor)Ie=S.instanceColor}if(he===void 0)return!0;if(he.attribute!==Ie)return!0;if(Ie&&he.data!==Ie.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==U)return!0;return!1}function g(S,C,H,U){let B={},V=C.attributes,z=0,q=H.getAttributes();for(let k in q)if(q[k].location>=0){let he=V[k];if(he===void 0){if(k==="instanceMatrix"&&S.instanceMatrix)he=S.instanceMatrix;if(k==="instanceColor"&&S.instanceColor)he=S.instanceColor}let Ie={};if(Ie.attribute=he,he&&he.data)Ie.data=he.data;B[k]=Ie,z++}r.attributes=B,r.attributesNum=z,r.index=U}function _(){let S=r.newAttributes;for(let C=0,H=S.length;C<H;C++)S[C]=0}function p(S){d(S,0)}function d(S,C){let H=r.newAttributes,U=r.enabledAttributes,B=r.attributeDivisors;if(H[S]=1,U[S]===0)e.enableVertexAttribArray(S),U[S]=1;if(B[S]!==C)e.vertexAttribDivisor(S,C),B[S]=C}function E(){let S=r.newAttributes,C=r.enabledAttributes;for(let H=0,U=C.length;H<U;H++)if(C[H]!==S[H])e.disableVertexAttribArray(H),C[H]=0}function x(S,C,H,U,B,V,z){if(z===!0)e.vertexAttribIPointer(S,C,H,B,V);else e.vertexAttribPointer(S,C,H,U,B,V)}function M(S,C,H,U){_();let B=U.attributes,V=H.getAttributes(),z=C.defaultAttributeValues;for(let q in V){let k=V[q];if(k.location>=0){let de=B[q];if(de===void 0){if(q==="instanceMatrix"&&S.instanceMatrix)de=S.instanceMatrix;if(q==="instanceColor"&&S.instanceColor)de=S.instanceColor}if(de!==void 0){let he=de.normalized,Ie=de.itemSize,De=t.get(de);if(De===void 0)continue;let{buffer:et,type:Ge,bytesPerElement:J}=De,pe=Ge===e.INT||Ge===e.UNSIGNED_INT||de.gpuType===Ho;if(de.isInterleavedBufferAttribute){let ce=de.data,ve=ce.stride,Ce=de.offset;if(ce.isInstancedInterleavedBuffer){for(let Q=0;Q<k.locationSize;Q++)d(k.location+Q,ce.meshPerAttribute);if(S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=ce.meshPerAttribute*ce.count}else for(let Q=0;Q<k.locationSize;Q++)p(k.location+Q);e.bindBuffer(e.ARRAY_BUFFER,et);for(let Q=0;Q<k.locationSize;Q++)x(k.location+Q,Ie/k.locationSize,Ge,he,ve*J,(Ce+Ie/k.locationSize*Q)*J,pe)}else{if(de.isInstancedBufferAttribute){for(let ce=0;ce<k.locationSize;ce++)d(k.location+ce,de.meshPerAttribute);if(S.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=de.meshPerAttribute*de.count}else for(let ce=0;ce<k.locationSize;ce++)p(k.location+ce);e.bindBuffer(e.ARRAY_BUFFER,et);for(let ce=0;ce<k.locationSize;ce++)x(k.location+ce,Ie/k.locationSize,Ge,he,Ie*J,Ie/k.locationSize*ce*J,pe)}}else if(z!==void 0){let he=z[q];if(he!==void 0)switch(he.length){case 2:e.vertexAttrib2fv(k.location,he);break;case 3:e.vertexAttrib3fv(k.location,he);break;case 4:e.vertexAttrib4fv(k.location,he);break;default:e.vertexAttrib1fv(k.location,he)}}}}E()}function P(){D();for(let S in i){let C=i[S];for(let H in C){let U=C[H];for(let B in U)u(U[B].object),delete U[B];delete C[H]}delete i[S]}}function T(S){if(i[S.id]===void 0)return;let C=i[S.id];for(let H in C){let U=C[H];for(let B in U)u(U[B].object),delete U[B];delete C[H]}delete i[S.id]}function I(S){for(let C in i){let H=i[C];if(H[S.id]===void 0)continue;let U=H[S.id];for(let B in U)u(U[B].object),delete U[B];delete H[S.id]}}function D(){if(b(),a=!0,r===s)return;r=s,h(r.object)}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:p,disableUnusedAttributes:E}}function Xm(e,t,n){let i;function s(h){i=h}function r(h,u){e.drawArrays(i,h,u),n.update(u,i,1)}function a(h,u,l){if(l===0)return;e.drawArraysInstanced(i,h,u,l),n.update(u,i,l)}function o(h,u,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,l);let m=0;for(let g=0;g<l;g++)m+=u[g];n.update(m,i,1)}function c(h,u,l,f){if(l===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<h.length;g++)a(h[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(i,h,0,u,0,f,0,l);let g=0;for(let _=0;_<l;_++)g+=u[_]*f[_];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function qm(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){if(I!==En&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(I){let D=I===nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(I!==ii&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==si&&!D)return!1;return!0}function c(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}if(I==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let h=n.precision!==void 0?n.precision:"highp",u=c(h);if(u!==h)console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u;let l=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),d=e.getParameter(e.MAX_VERTEX_ATTRIBS),E=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:l,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:M,vertexTextures:P,maxSamples:T}}function Ym(e){let t=this,n=null,i=0,s=!1,r=!1,a=new On,o=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){let m=l.length!==0||f||i!==0||s;return s=f,i=l.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,f){n=u(l,f,0)},this.setState=function(l,f,m){let{clippingPlanes:g,clipIntersection:_,clipShadows:p}=l,d=e.get(l);if(!s||g===null||g.length===0||r&&!p)if(r)u(null);else h();else{let E=r?0:i,x=E*4,M=d.clippingState||null;c.value=M,M=u(g,f,x,m);for(let P=0;P!==x;++P)M[P]=n[P];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){if(c.value!==n)c.value=n,c.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function u(l,f,m,g){let _=l!==null?l.length:0,p=null;if(_!==0){if(p=c.value,g!==!0||p===null){let d=m+_*4,E=f.matrixWorldInverse;if(o.getNormalMatrix(E),p===null||p.length<d)p=new Float32Array(d);for(let x=0,M=m;x!==_;++x,M+=4)a.copy(l[x]).applyMatrix4(E,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function Zm(e){let t=new WeakMap;function n(a,o){if(o===ma)a.mapping=ds;else if(o===ga)a.mapping=Ei;return a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ma||o===ga)if(t.has(a)){let c=t.get(a).texture;return n(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new Ul(c.height);return h.fromEquirectangularTexture(e,a),t.set(a,h),a.addEventListener("dispose",s),n(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);if(c!==void 0)t.delete(o),c.dispose()}function r(){t=new WeakMap}return{get:i,dispose:r}}var bs=4,Eu=[0.125,0.215,0.35,0.446,0.526,0.582],Di=20,nc=new Va,Tu=new Ye,ic=null,sc=0,rc=0,ac=!1,Ui=(1+Math.sqrt(5))/2,Ms=1/Ui,wu=[new R(-Ui,Ms,0),new R(Ui,Ms,0),new R(-Ms,0,Ui),new R(Ms,0,Ui),new R(0,Ui,-Ms),new R(0,Ui,Ms),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],$m=new R;class mr{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=$m}=s;ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let o=this._allocateTargets();if(o.depthBuffer=!0,this._sceneToCubeUV(e,n,i,o,a),t>0)this._blur(o,0,0,t);return this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Cu(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ic,sc,rc),this._renderer.xr.enabled=ac,e.scissorTest=!1,qa(e,0,0,e.width,e.height)}_fromTexture(e,t){if(e.mapping===ds||e.mapping===Ei)this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),ac=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:nr,format:En,colorSpace:sr,depthBuffer:!1},i=Au(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=Au(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jm(s)),this._blurMaterial=Km(s,e,t)}return i}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,nc)}_sceneToCubeUV(e,t,n,i,s){let o=new kt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,{autoClear:l,toneMapping:f}=u;if(u.getClearColor(Tu),u.toneMapping=zn,u.autoClear=!1,u.state.buffers.depth.getReversed())u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null);let g=new Et({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),_=new Xe(new An,g),p=!1,d=e.background;if(d){if(d.isColor)g.color.copy(d),e.background=null,p=!0}else g.color.copy(Tu),p=!0;for(let E=0;E<6;E++){let x=E%3;if(x===0)o.up.set(0,c[E],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x+h[E],s.y,s.z);else if(x===1)o.up.set(0,0,c[E]),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y+h[E],s.z);else o.up.set(0,c[E],0),o.position.set(s.x,s.y,s.z),o.lookAt(s.x,s.y,s.z+h[E]);let M=this._cubeSize;if(qa(i,x*M,E>2?M:0,M,M),u.setRenderTarget(i),p)u.render(_,o);u.render(e,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=l,e.background=d}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ds||e.mapping===Ei;if(i){if(this._cubemapMaterial===null)this._cubemapMaterial=Cu();this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=Ru();let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Xe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let o=this._cubeSize;qa(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(r,nc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=wu[(i-s-1)%wu.length];this._blur(e,s-1,s,r,a)}t.autoClear=n}_blur(e,t,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,r,a){let o=this._renderer,c=this._blurMaterial;if(r!=="latitudinal"&&r!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Xe(this._lodPlanes[i],c),l=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Di-1),g=s/m,_=isFinite(s)?1+Math.floor(h*g):Di;if(_>Di)console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Di}`);let p=[],d=0;for(let T=0;T<Di;++T){let I=T/g,D=Math.exp(-I*I/2);if(p.push(D),T===0)d+=D;else if(T<_)d+=2*D}for(let T=0;T<p.length;T++)p[T]=p[T]/d;if(l.envMap.value=e.texture,l.samples.value=_,l.weights.value=p,l.latitudinal.value=r==="latitudinal",a)l.poleAxis.value=a;let{_lodMax:E}=this;l.dTheta.value=m,l.mipInt.value=E-n;let x=this._sizeLods[i],M=3*x*(i>E-bs?i-E+bs:0),P=4*(this._cubeSize-x);qa(t,M,P,3*x,2*x),o.setRenderTarget(t),o.render(u,nc)}}function Jm(e){let t=[],n=[],i=[],s=e,r=e-bs+1+Eu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let c=1/o;if(a>e-bs)c=Eu[a-e+bs-1];else if(a===0)c=0;i.push(c);let h=1/(o-2),u=-h,l=1+h,f=[u,u,l,u,l,l,u,u,l,l,u,l],m=6,g=6,_=3,p=2,d=1,E=new Float32Array(_*g*m),x=new Float32Array(p*g*m),M=new Float32Array(d*g*m);for(let T=0;T<m;T++){let I=T%3*2/3-1,D=T>2?0:-1,b=[I,D,0,I+0.6666666666666666,D,0,I+0.6666666666666666,D+1,0,I,D,0,I+0.6666666666666666,D+1,0,I,D+1,0];E.set(b,_*g*T),x.set(f,p*g*T);let S=[T,T,T,T,T,T];M.set(S,d*g*T)}let P=new Ct;if(P.setAttribute("position",new qt(E,_)),P.setAttribute("uv",new qt(x,p)),P.setAttribute("faceIndex",new qt(M,d)),t.push(P),s>bs)s--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function Au(e,t,n){let i=new Hn(e,t,n);return i.texture.mapping=js,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function qa(e,t,n,i,s){e.viewport.set(t,n,i,s),e.scissor.set(t,n,i,s)}function Km(e,t,n){let i=new Float32Array(Di),s=new R(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:Di,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Ru(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Cu(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function cc(){return`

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
	`}function Qm(e){let t=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let c=o.mapping,h=c===ma||c===ga,u=c===ds||c===Ei;if(h||u){let l=t.get(o),f=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f){if(n===null)n=new mr(e);return l=h?n.fromEquirectangular(o,l):n.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),l.texture}else if(l!==void 0)return l.texture;else{let m=o.image;if(h&&m&&m.height>0||u&&m&&s(m)){if(n===null)n=new mr(e);return l=h?n.fromEquirectangular(o):n.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,t.set(o,l),o.addEventListener("dispose",r),l.texture}else return null}}}return o}function s(o){let c=0,h=6;for(let u=0;u<h;u++)if(o[u]!==void 0)c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);if(h!==void 0)t.delete(c),h.dispose()}function a(){if(t=new WeakMap,n!==null)n.dispose(),n=null}return{get:i,dispose:a}}function jm(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=e.getExtension(i)}return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)cs("THREE.WebGLRenderer: "+i+" extension not supported.");return s}}}function eg(e,t,n,i){let s={},r=new WeakMap;function a(l){let f=l.target;if(f.index!==null)t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);if(m)t.remove(m),r.delete(f);if(i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0)delete f._maxInstanceCount;n.memory.geometries--}function o(l,f){if(s[f.id]===!0)return f;return f.addEventListener("dispose",a),s[f.id]=!0,n.memory.geometries++,f}function c(l){let f=l.attributes;for(let m in f)t.update(f[m],e.ARRAY_BUFFER)}function h(l){let f=[],m=l.index,g=l.attributes.position,_=0;if(m!==null){let E=m.array;_=m.version;for(let x=0,M=E.length;x<M;x+=3){let P=E[x+0],T=E[x+1],I=E[x+2];f.push(P,T,T,I,I,P)}}else if(g!==void 0){let E=g.array;_=g.version;for(let x=0,M=E.length/3-1;x<M;x+=3){let P=x+0,T=x+1,I=x+2;f.push(P,T,T,I,I,P)}}else return;let p=new((wl(f))?Aa:wa)(f,1);p.version=_;let d=r.get(l);if(d)t.remove(d);r.set(l,p)}function u(l){let f=r.get(l);if(f){let m=l.index;if(m!==null){if(f.version<m.version)h(l)}}else h(l);return r.get(l)}return{get:o,update:c,getWireframeAttribute:u}}function tg(e,t,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,m){e.drawElements(i,m,r,f*a),n.update(m,i,1)}function h(f,m,g){if(g===0)return;e.drawElementsInstanced(i,m,r,f*a,g),n.update(m,i,g)}function u(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];n.update(p,i,1)}function l(f,m,g,_){if(g===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)h(f[d]/a,m[d],_[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,_,0,g);let d=0;for(let E=0;E<g;E++)d+=m[E]*_[E];n.update(d,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=l}function ng(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function ig(e,t,n){let i=new WeakMap,s=new ct;function r(a,o,c){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==l){let b=function(){I.dispose(),i.delete(o),o.removeEventListener("dispose",b)};if(f!==void 0)f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],x=0;if(m===!0)x=1;if(g===!0)x=2;if(_===!0)x=3;let M=o.attributes.position.count*x,P=1;if(M>t.maxTextureSize)P=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize;let T=new Float32Array(M*P*4*l),I=new Ea(T,M,P,l);I.type=si,I.needsUpdate=!0;let D=x*4;for(let S=0;S<l;S++){let C=p[S],H=d[S],U=E[S],B=M*P*4*S;for(let V=0;V<C.count;V++){let z=V*D;if(m===!0)s.fromBufferAttribute(C,V),T[B+z+0]=s.x,T[B+z+1]=s.y,T[B+z+2]=s.z,T[B+z+3]=0;if(g===!0)s.fromBufferAttribute(H,V),T[B+z+4]=s.x,T[B+z+5]=s.y,T[B+z+6]=s.z,T[B+z+7]=0;if(_===!0)s.fromBufferAttribute(U,V),T[B+z+8]=s.x,T[B+z+9]=s.y,T[B+z+10]=s.z,T[B+z+11]=U.itemSize===4?s.w:1}}f={count:l,texture:I,size:new le(M,P)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];let g=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(e,"morphTargetBaseInfluence",g),c.getUniforms().setValue(e,"morphTargetInfluences",h)}c.getUniforms().setValue(e,"morphTargetsTexture",f.texture,n),c.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:r}}function sg(e,t,n,i){let s=new WeakMap;function r(c){let h=i.render.frame,u=c.geometry,l=t.get(c,u);if(s.get(l)!==h)t.update(l),s.set(l,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",o)===!1)c.addEventListener("dispose",o);if(s.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);s.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(s.get(f)!==h)f.update(),s.set(f,h)}return l}function a(){s=new WeakMap}function o(c){let h=c.target;if(h.removeEventListener("dispose",o),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:r,dispose:a}}var Zu=new Ft,Iu=new La(1,1),$u=new Ea,Ju=new Cl,Ku=new Ca,Pu=[],Lu=[],Uu=new Float32Array(16),Du=new Float32Array(9),Nu=new Float32Array(4);function Es(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Pu[s];if(r===void 0)r=new Float32Array(s),Pu[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Lt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Ut(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Za(e,t){let n=Lu[t];if(n===void 0)n=new Int32Array(t),Lu[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function rg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function ag(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Lt(n,t))return;e.uniform2fv(this.addr,t),Ut(n,t)}}function og(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Lt(n,t))return;e.uniform3fv(this.addr,t),Ut(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Lt(n,t))return;e.uniform4fv(this.addr,t),Ut(n,t)}}function cg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ut(n,t)}else{if(Lt(n,i))return;Nu.set(i),e.uniformMatrix2fv(this.addr,!1,Nu),Ut(n,i)}}function hg(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ut(n,t)}else{if(Lt(n,i))return;Du.set(i),e.uniformMatrix3fv(this.addr,!1,Du),Ut(n,i)}}function ug(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Lt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ut(n,t)}else{if(Lt(n,i))return;Uu.set(i),e.uniformMatrix4fv(this.addr,!1,Uu),Ut(n,i)}}function fg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function dg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Lt(n,t))return;e.uniform2iv(this.addr,t),Ut(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Lt(n,t))return;e.uniform3iv(this.addr,t),Ut(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Lt(n,t))return;e.uniform4iv(this.addr,t),Ut(n,t)}}function gg(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function _g(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Lt(n,t))return;e.uniform2uiv(this.addr,t),Ut(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Lt(n,t))return;e.uniform3uiv(this.addr,t),Ut(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Lt(n,t))return;e.uniform4uiv(this.addr,t),Ut(n,t)}}function vg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)Iu.compareFunction=Ml,r=Iu;else r=Zu;n.setTexture2D(t||r,s)}function Sg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Ju,s)}function Mg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTextureCube(t||Ku,s)}function bg(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||$u,s)}function Eg(e){switch(e){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return lg;case 35674:return cg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return fg;case 35667:case 35671:return dg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return _g;case 36295:return xg;case 36296:return yg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return bg}}function Tg(e,t){e.uniform1fv(this.addr,t)}function wg(e,t){let n=Es(t,this.size,2);e.uniform2fv(this.addr,n)}function Ag(e,t){let n=Es(t,this.size,3);e.uniform3fv(this.addr,n)}function Rg(e,t){let n=Es(t,this.size,4);e.uniform4fv(this.addr,n)}function Cg(e,t){let n=Es(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ig(e,t){let n=Es(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Pg(e,t){let n=Es(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Lg(e,t){e.uniform1iv(this.addr,t)}function Ug(e,t){e.uniform2iv(this.addr,t)}function Dg(e,t){e.uniform3iv(this.addr,t)}function Ng(e,t){e.uniform4iv(this.addr,t)}function Fg(e,t){e.uniform1uiv(this.addr,t)}function Og(e,t){e.uniform2uiv(this.addr,t)}function Bg(e,t){e.uniform3uiv(this.addr,t)}function zg(e,t){e.uniform4uiv(this.addr,t)}function kg(e,t,n){let i=this.cache,s=t.length,r=Za(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Ut(i,r);for(let a=0;a!==s;++a)n.setTexture2D(t[a]||Zu,r[a])}function Hg(e,t,n){let i=this.cache,s=t.length,r=Za(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Ut(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Ju,r[a])}function Gg(e,t,n){let i=this.cache,s=t.length,r=Za(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Ut(i,r);for(let a=0;a!==s;++a)n.setTextureCube(t[a]||Ku,r[a])}function Wg(e,t,n){let i=this.cache,s=t.length,r=Za(n,s);if(!Lt(i,r))e.uniform1iv(this.addr,r),Ut(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||$u,r[a])}function Vg(e){switch(e){case 5126:return Tg;case 35664:return wg;case 35665:return Ag;case 35666:return Rg;case 35674:return Cg;case 35675:return Ig;case 35676:return Pg;case 5124:case 35670:return Lg;case 35667:case 35671:return Ug;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return Fg;case 36294:return Og;case 36295:return Bg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Wg}}class Qu{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Eg(t.type)}}class ju{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vg(t.type)}}class ef{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var oc=/(\w+)(\])?(\[|\.)?/g;function Fu(e,t){e.seq.push(t),e.map[t.id]=t}function Xg(e,t,n){let i=e.name,s=i.length;oc.lastIndex=0;while(!0){let r=oc.exec(i),a=oc.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c)o=o|0;if(h===void 0||h==="["&&a+2===s){Fu(n,h===void 0?new Qu(o,e,t):new ju(o,e,t));break}else{let l=n.map[o];if(l===void 0)l=new ef(o),Fu(n,l);n=l}}}class pr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(t,i),r=e.getUniformLocation(t,s.name);Xg(s,r,this)}}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Ou(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var qg=37297,Yg=0;function Zg(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Bu=new He;function $g(e){tt._getMatrix(Bu,tt.workingColorSpace,e);let t=`mat3( ${Bu.elements.map((n)=>n.toFixed(4))} )`;switch(tt.getTransfer(e)){case Sl:return[t,"LinearTransferOETF"];case pt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function zu(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Zg(e.getShaderSource(t),o)}else return r}function Jg(e,t){let n=$g(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Kg(e,t){let n;switch(t){case Oh:n="Linear";break;case Bh:n="Reinhard";break;case zh:n="Cineon";break;case pa:n="ACESFilmic";break;case Hh:n="AgX";break;case Gh:n="Neutral";break;case kh:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Ya=new R;function Qg(){tt.getLuminanceCoefficients(Ya);let e=Ya.x.toFixed(4),t=Ya.y.toFixed(4),n=Ya.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function jg(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function e_(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function t_(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function dr(e){return e!==""}function ku(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hu(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var n_=/^[ \t]*#include +<([\w\d./]+)>/gm;function lc(e){return e.replace(n_,s_)}var i_=new Map;function s_(e,t){let n=Ze[t];if(n===void 0){let i=i_.get(t);if(i!==void 0)n=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw Error("Can not resolve #include <"+t+">")}return lc(n)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(e){return e.replace(r_,a_)}function a_(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wu(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}function o_(e){let t="SHADOWMAP_TYPE_BASIC";if(e.shadowMapType===Oo)t="SHADOWMAP_TYPE_PCF";else if(e.shadowMapType===dh)t="SHADOWMAP_TYPE_PCF_SOFT";else if(e.shadowMapType===Mn)t="SHADOWMAP_TYPE_VSM";return t}function l_(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case ds:case Ei:t="ENVMAP_TYPE_CUBE";break;case js:t="ENVMAP_TYPE_CUBE_UV";break}return t}function c_(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case Ei:t="ENVMAP_MODE_REFRACTION";break}return t}function h_(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Dh:t="ENVMAP_BLENDING_MULTIPLY";break;case Nh:t="ENVMAP_BLENDING_MIX";break;case Fh:t="ENVMAP_BLENDING_ADD";break}return t}function u_(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function f_(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,c=o_(n),h=l_(n),u=c_(n),l=h_(n),f=u_(n),m=jg(n),g=e_(r),_=s.createProgram(),p,d,E=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(dr).join(`
`),p.length>0)p+=`
`;if(d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(dr).join(`
`),d.length>0)d+=`
`}else p=[Wu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),d=[Wu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==zn?"#define TONE_MAPPING":"",n.toneMapping!==zn?Ze.tonemapping_pars_fragment:"",n.toneMapping!==zn?Kg("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Jg("linearToOutputTexel",n.outputColorSpace),Qg(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(dr).join(`
`);if(a=lc(a),a=ku(a,n),a=Hu(a,n),o=lc(o),o=ku(o,n),o=Hu(o,n),a=Gu(a),o=Gu(o),n.isRawShaderMaterial!==!0)E=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",n.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d;let x=E+p+a,M=E+d+o,P=Ou(s,s.VERTEX_SHADER,x),T=Ou(s,s.FRAGMENT_SHADER,M);if(s.attachShader(_,P),s.attachShader(_,T),n.index0AttributeName!==void 0)s.bindAttribLocation(_,0,n.index0AttributeName);else if(n.morphTargets===!0)s.bindAttribLocation(_,0,"position");s.linkProgram(_);function I(C){if(e.debug.checkShaderErrors){let H=s.getProgramInfoLog(_)||"",U=s.getShaderInfoLog(P)||"",B=s.getShaderInfoLog(T)||"",V=H.trim(),z=U.trim(),q=B.trim(),k=!0,de=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,_,P,T);else{let he=zu(s,P,"vertex"),Ie=zu(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+he+`
`+Ie)}else if(V!=="")console.warn("THREE.WebGLProgram: Program Info Log:",V);else if(z===""||q==="")de=!1;if(de)C.diagnostics={runnable:k,programLog:V,vertexShader:{log:z,prefix:p},fragmentShader:{log:q,prefix:d}}}s.deleteShader(P),s.deleteShader(T),D=new pr(s,_),b=t_(s,_)}let D;this.getUniforms=function(){if(D===void 0)I(this);return D};let b;this.getAttributes=function(){if(b===void 0)I(this);return b};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(S===!1)S=s.getProgramParameter(_,qg);return S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Yg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=T,this}var d_=0;class tf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let{vertexShader:t,fragmentShader:n}=e,i=this._getShaderStage(t),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);if(r.has(i)===!1)r.add(i),i.usedTimes++;if(r.has(s)===!1)r.add(s),s.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new nf(e),t.set(e,n);return n}}class nf{constructor(e){this.id=d_++,this.code=e,this.usedTimes=0}}function p_(e,t,n,i,s,r,a){let o=new Ta,c=new tf,h=new Set,u=[],{logarithmicDepthBuffer:l,vertexTextures:f,precision:m}=s,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){if(h.add(b),b===0)return"uv";return`uv${b}`}function p(b,S,C,H,U){let B=H.fog,V=U.geometry,z=b.isMeshStandardMaterial?H.environment:null,q=(b.isMeshStandardMaterial?n:t).get(b.envMap||z),k=!!q&&q.mapping===js?q.image.height:null,de=g[b.type];if(b.precision!==null){if(m=s.getMaxPrecision(b.precision),m!==b.precision)console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead.")}let he=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ie=he!==void 0?he.length:0,De=0;if(V.morphAttributes.position!==void 0)De=1;if(V.morphAttributes.normal!==void 0)De=2;if(V.morphAttributes.color!==void 0)De=3;let et,Ge,J,pe;if(de){let ht=Cn[de];et=ht.vertexShader,Ge=ht.fragmentShader}else et=b.vertexShader,Ge=b.fragmentShader,c.update(b),J=c.getVertexShaderID(b),pe=c.getFragmentShaderID(b);let ce=e.getRenderTarget(),ve=e.state.buffers.depth.getReversed(),Ce=U.isInstancedMesh===!0,Q=U.isBatchedMesh===!0,Pe=!!b.map,A=!!b.matcap,X=!!q,Z=!!b.aoMap,K=!!b.lightMap,j=!!b.bumpMap,fe=!!b.normalMap,ae=!!b.displacementMap,ie=!!b.emissiveMap,We=!!b.metalnessMap,Ve=!!b.roughnessMap,qe=b.anisotropy>0,w=b.clearcoat>0,y=b.dispersion>0,N=b.iridescence>0,ee=b.sheen>0,ne=b.transmission>0,Y=qe&&!!b.anisotropyMap,Me=w&&!!b.clearcoatMap,ue=w&&!!b.clearcoatNormalMap,Te=w&&!!b.clearcoatRoughnessMap,Oe=N&&!!b.iridescenceMap,oe=N&&!!b.iridescenceThicknessMap,ye=ee&&!!b.sheenColorMap,Le=ee&&!!b.sheenRoughnessMap,Ue=!!b.specularMap,Se=!!b.specularColorMap,$e=!!b.specularIntensityMap,L=ne&&!!b.transmissionMap,_e=ne&&!!b.thicknessMap,me=!!b.gradientMap,Ee=!!b.alphaMap,se=b.alphaTest>0,te=!!b.alphaHash,Ae=!!b.extensions,ke=zn;if(b.toneMapped){if(ce===null||ce.isXRRenderTarget===!0)ke=e.toneMapping}let ft={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:et,fragmentShader:Ge,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:pe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Q,batchingColor:Q&&U._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&U.instanceColor!==null,instancingMorph:Ce&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?e.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:sr,alphaToCoverage:!!b.alphaToCoverage,map:Pe,matcap:A,envMap:X,envMapMode:X&&q.mapping,envMapCubeUVHeight:k,aoMap:Z,lightMap:K,bumpMap:j,normalMap:fe,displacementMap:f&&ae,emissiveMap:ie,normalMapObjectSpace:fe&&b.normalMapType===nu,normalMapTangentSpace:fe&&b.normalMapType===tu,metalnessMap:We,roughnessMap:Ve,anisotropy:qe,anisotropyMap:Y,clearcoat:w,clearcoatMap:Me,clearcoatNormalMap:ue,clearcoatRoughnessMap:Te,dispersion:y,iridescence:N,iridescenceMap:Oe,iridescenceThicknessMap:oe,sheen:ee,sheenColorMap:ye,sheenRoughnessMap:Le,specularMap:Ue,specularColorMap:Se,specularIntensityMap:$e,transmission:ne,transmissionMap:L,thicknessMap:_e,gradientMap:me,opaque:b.transparent===!1&&b.blending===Ks&&b.alphaToCoverage===!1,alphaMap:Ee,alphaTest:se,alphaHash:te,combine:b.combine,mapUv:Pe&&_(b.map.channel),aoMapUv:Z&&_(b.aoMap.channel),lightMapUv:K&&_(b.lightMap.channel),bumpMapUv:j&&_(b.bumpMap.channel),normalMapUv:fe&&_(b.normalMap.channel),displacementMapUv:ae&&_(b.displacementMap.channel),emissiveMapUv:ie&&_(b.emissiveMap.channel),metalnessMapUv:We&&_(b.metalnessMap.channel),roughnessMapUv:Ve&&_(b.roughnessMap.channel),anisotropyMapUv:Y&&_(b.anisotropyMap.channel),clearcoatMapUv:Me&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ue&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Le&&_(b.sheenRoughnessMap.channel),specularMapUv:Ue&&_(b.specularMap.channel),specularColorMapUv:Se&&_(b.specularColorMap.channel),specularIntensityMapUv:$e&&_(b.specularIntensityMap.channel),transmissionMapUv:L&&_(b.transmissionMap.channel),thicknessMapUv:_e&&_(b.thicknessMap.channel),alphaMapUv:Ee&&_(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(fe||qe),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Pe||Ee),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:l,reversedDepthBuffer:ve,skinning:U.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Ie,morphTextureStride:De,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:ke,decodeVideoTexture:Pe&&b.map.isVideoTexture===!0&&tt.getTransfer(b.map.colorSpace)===pt,decodeVideoTextureEmissive:ie&&b.emissiveMap.isVideoTexture===!0&&tt.getTransfer(b.emissiveMap.colorSpace)===pt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===bn,flipSided:b.side===Vt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ae&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ae&&b.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ft.vertexUv1s=h.has(1),ft.vertexUv2s=h.has(2),ft.vertexUv3s=h.has(3),h.clear(),ft}function d(b){let S=[];if(b.shaderID)S.push(b.shaderID);else S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let C in b.defines)S.push(C),S.push(b.defines[C]);if(b.isRawShaderMaterial===!1)E(S,b),x(S,b),S.push(e.outputColorSpace);return S.push(b.customProgramCacheKey),S.join()}function E(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){if(o.disableAll(),S.supportsVertexTextures)o.enable(0);if(S.instancing)o.enable(1);if(S.instancingColor)o.enable(2);if(S.instancingMorph)o.enable(3);if(S.matcap)o.enable(4);if(S.envMap)o.enable(5);if(S.normalMapObjectSpace)o.enable(6);if(S.normalMapTangentSpace)o.enable(7);if(S.clearcoat)o.enable(8);if(S.iridescence)o.enable(9);if(S.alphaTest)o.enable(10);if(S.vertexColors)o.enable(11);if(S.vertexAlphas)o.enable(12);if(S.vertexUv1s)o.enable(13);if(S.vertexUv2s)o.enable(14);if(S.vertexUv3s)o.enable(15);if(S.vertexTangents)o.enable(16);if(S.anisotropy)o.enable(17);if(S.alphaHash)o.enable(18);if(S.batching)o.enable(19);if(S.dispersion)o.enable(20);if(S.batchingColor)o.enable(21);if(S.gradientMap)o.enable(22);if(b.push(o.mask),o.disableAll(),S.fog)o.enable(0);if(S.useFog)o.enable(1);if(S.flatShading)o.enable(2);if(S.logarithmicDepthBuffer)o.enable(3);if(S.reversedDepthBuffer)o.enable(4);if(S.skinning)o.enable(5);if(S.morphTargets)o.enable(6);if(S.morphNormals)o.enable(7);if(S.morphColors)o.enable(8);if(S.premultipliedAlpha)o.enable(9);if(S.shadowMapEnabled)o.enable(10);if(S.doubleSided)o.enable(11);if(S.flipSided)o.enable(12);if(S.useDepthPacking)o.enable(13);if(S.dithering)o.enable(14);if(S.transmission)o.enable(15);if(S.sheen)o.enable(16);if(S.opaque)o.enable(17);if(S.pointsUvs)o.enable(18);if(S.decodeVideoTexture)o.enable(19);if(S.decodeVideoTextureEmissive)o.enable(20);if(S.alphaToCoverage)o.enable(21);b.push(o.mask)}function M(b){let S=g[b.type],C;if(S){let H=Cn[S];C=du.clone(H.uniforms)}else C=b.uniforms;return C}function P(b,S){let C;for(let H=0,U=u.length;H<U;H++){let B=u[H];if(B.cacheKey===S){C=B,++C.usedTimes;break}}if(C===void 0)C=new f_(e,S,b,r),u.push(C);return C}function T(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function I(b){c.remove(b)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:P,releaseProgram:T,releaseShaderCache:I,programs:u,dispose:D}}function m_(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,c){e.get(a)[o]=c}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function g_(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Vu(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Xu(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(l,f,m,g,_,p){let d=e[t];if(d===void 0)d={id:l.id,object:l,geometry:f,material:m,groupOrder:g,renderOrder:l.renderOrder,z:_,group:p},e[t]=d;else d.id=l.id,d.object=l,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=l.renderOrder,d.z=_,d.group=p;return t++,d}function o(l,f,m,g,_,p){let d=a(l,f,m,g,_,p);if(m.transmission>0)i.push(d);else if(m.transparent===!0)s.push(d);else n.push(d)}function c(l,f,m,g,_,p){let d=a(l,f,m,g,_,p);if(m.transmission>0)i.unshift(d);else if(m.transparent===!0)s.unshift(d);else n.unshift(d)}function h(l,f){if(n.length>1)n.sort(l||g_);if(i.length>1)i.sort(f||Vu);if(s.length>1)s.sort(f||Vu)}function u(){for(let l=t,f=e.length;l<f;l++){let m=e[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function __(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Xu,e.set(i,[a]);else if(s>=r.length)a=new Xu,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function x_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new R,color:new Ye};break;case"SpotLight":n={position:new R,direction:new R,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new R,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new R,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":n={color:new Ye,position:new R,halfWidth:new R,halfHeight:new R};break}return e[t.id]=n,n}}}function y_(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var v_=0;function S_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function M_(e){let t=new x_,n=y_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new R);let s=new R,r=new rt,a=new rt;function o(h){let u=0,l=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,g=0,_=0,p=0,d=0,E=0,x=0,M=0,P=0,T=0,I=0;h.sort(S_);for(let b=0,S=h.length;b<S;b++){let C=h[b],{color:H,intensity:U,distance:B}=C,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=H.r*U,l+=H.g*U,f+=H.b*U;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],U);I++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,k=n.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.directionalShadow[m]=k,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=C.shadow.matrix,E++}i.directional[m]=z,m++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(H).multiplyScalar(U),z.distance=B,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[_]=z;let q=C.shadow;if(C.map){if(i.spotLightMap[P]=C.map,P++,q.updateMatrices(C),C.castShadow)T++}if(i.spotLightMatrix[_]=q.matrix,C.castShadow){let k=n.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,i.spotShadow[_]=k,i.spotShadowMap[_]=V,M++}_++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(H).multiplyScalar(U),z.halfWidth.set(C.width*0.5,0,0),z.halfHeight.set(0,C.height*0.5,0),i.rectArea[p]=z,p++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let q=C.shadow,k=n.get(C);k.shadowIntensity=q.intensity,k.shadowBias=q.bias,k.shadowNormalBias=q.normalBias,k.shadowRadius=q.radius,k.shadowMapSize=q.mapSize,k.shadowCameraNear=q.camera.near,k.shadowCameraFar=q.camera.far,i.pointShadow[g]=k,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=C.shadow.matrix,x++}i.point[g]=z,g++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(U),z.groundColor.copy(C.groundColor).multiplyScalar(U),i.hemi[d]=z,d++}}if(p>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2;else i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2;i.ambient[0]=u,i.ambient[1]=l,i.ambient[2]=f;let D=i.hash;if(D.directionalLength!==m||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==p||D.hemiLength!==d||D.numDirectionalShadows!==E||D.numPointShadows!==x||D.numSpotShadows!==M||D.numSpotMaps!==P||D.numLightProbes!==I)i.directional.length=m,i.spot.length=_,i.rectArea.length=p,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=M+P-T,i.spotLightMap.length=P,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=I,D.directionalLength=m,D.pointLength=g,D.spotLength=_,D.rectAreaLength=p,D.hemiLength=d,D.numDirectionalShadows=E,D.numPointShadows=x,D.numSpotShadows=M,D.numSpotMaps=P,D.numLightProbes=I,i.version=v_++}function c(h,u){let l=0,f=0,m=0,g=0,_=0,p=u.matrixWorldInverse;for(let d=0,E=h.length;d<E;d++){let x=h[d];if(x.isDirectionalLight){let M=i.directional[l];M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),l++}else if(x.isSpotLight){let M=i.spot[m];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(x.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(x.width*0.5,0,0),M.halfHeight.set(0,x.height*0.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(x.matrixWorld),M.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let M=i.hemi[_];M.direction.setFromMatrixPosition(x.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:o,setupView:c,state:i}}function qu(e){let t=new M_(e),n=[],i=[];function s(u){h.camera=u,n.length=0,i.length=0}function r(u){n.push(u)}function a(u){i.push(u)}function o(){t.setup(n)}function c(u){t.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function b_(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new qu(e),t.set(s,[o]);else if(r>=a.length)o=new qu(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var E_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T_=`uniform sampler2D shadow_pass;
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
}`;function w_(e,t,n){let i=new lr,s=new le,r=new le,a=new ct,o=new kl({depthPacking:eu}),c=new Hl,h={},u=n.maxTextureSize,l={[us]:Vt,[Vt]:us,[bn]:bn},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:E_,fragmentShader:T_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new qt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new Xe(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oo;let d=this.type;this.render=function(T,I,D){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(T.length===0)return;let b=e.getRenderTarget(),S=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),H=e.state;if(H.setBlending(ti),H.buffers.depth.getReversed()===!0)H.buffers.color.setClear(0,0,0,0);else H.buffers.color.setClear(1,1,1,1);H.buffers.depth.setTest(!0),H.setScissorTest(!1);let U=d!==Mn&&this.type===Mn,B=d===Mn&&this.type!==Mn;for(let V=0,z=T.length;V<z;V++){let q=T[V],k=q.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let de=k.getFrameExtents();if(s.multiply(de),r.copy(k.mapSize),s.x>u||s.y>u){if(s.x>u)r.x=Math.floor(u/de.x),s.x=r.x*de.x,k.mapSize.x=r.x;if(s.y>u)r.y=Math.floor(u/de.y),s.y=r.y*de.y,k.mapSize.y=r.y}if(k.map===null||U===!0||B===!0){let Ie=this.type!==Mn?{minFilter:ni,magFilter:ni}:{};if(k.map!==null)k.map.dispose();k.map=new Hn(s.x,s.y,Ie),k.map.texture.name=q.name+".shadowMap",k.camera.updateProjectionMatrix()}e.setRenderTarget(k.map),e.clear();let he=k.getViewportCount();for(let Ie=0;Ie<he;Ie++){let De=k.getViewport(Ie);a.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),H.viewport(a),k.updateMatrices(q,Ie),i=k.getFrustum(),M(I,D,k.camera,q,this.type)}if(k.isPointLightShadow!==!0&&this.type===Mn)E(k,D);k.needsUpdate=!1}d=this.type,p.needsUpdate=!1,e.setRenderTarget(b,S,C)};function E(T,I){let D=t.update(_);if(f.defines.VSM_SAMPLES!==T.blurSamples)f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new Hn(s.x,s.y);f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(I,null,D,f,_,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(I,null,D,m,_,null)}function x(T,I,D,b){let S=null,C=D.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)S=C;else if(S=D.isPointLight===!0?c:o,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let H=S.uuid,U=I.uuid,B=h[H];if(B===void 0)B={},h[H]=B;let V=B[U];if(V===void 0)V=S.clone(),B[U]=V,I.addEventListener("dispose",P);S=V}if(S.visible=I.visible,S.wireframe=I.wireframe,b===Mn)S.side=I.shadowSide!==null?I.shadowSide:I.side;else S.side=I.shadowSide!==null?I.shadowSide:l[I.side];if(S.alphaMap=I.alphaMap,S.alphaTest=I.alphaToCoverage===!0?0.5:I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let H=e.properties.get(S);H.light=D}return S}function M(T,I,D,b,S){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&S===Mn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,T.matrixWorld);let U=t.update(T),B=T.material;if(Array.isArray(B)){let V=U.groups;for(let z=0,q=V.length;z<q;z++){let k=V[z],de=B[k.materialIndex];if(de&&de.visible){let he=x(T,de,b,S);T.onBeforeShadow(e,T,I,D,U,he,k),e.renderBufferDirect(D,null,U,he,T,k),T.onAfterShadow(e,T,I,D,U,he,k)}}}else if(B.visible){let V=x(T,B,b,S);T.onBeforeShadow(e,T,I,D,U,V,null),e.renderBufferDirect(D,null,U,V,T,null),T.onAfterShadow(e,T,I,D,U,V,null)}}}let H=T.children;for(let U=0,B=H.length;U<B;U++)M(H[U],I,D,b,S)}function P(T){T.target.removeEventListener("dispose",P);for(let D in h){let b=h[D],S=T.target.uuid;if(S in b)b[S].dispose(),delete b[S]}}}var A_={[oa]:la,[ca]:fa,[ha]:da,[Qs]:ua,[la]:oa,[fa]:ca,[da]:ha,[ua]:Qs};function R_(e,t){function n(){let L=!1,_e=new ct,me=null,Ee=new ct(0,0,0,0);return{setMask:function(se){if(me!==se&&!L)e.colorMask(se,se,se,se),me=se},setLocked:function(se){L=se},setClear:function(se,te,Ae,ke,ft){if(ft===!0)se*=ke,te*=ke,Ae*=ke;if(_e.set(se,te,Ae,ke),Ee.equals(_e)===!1)e.clearColor(se,te,Ae,ke),Ee.copy(_e)},reset:function(){L=!1,me=null,Ee.set(-1,0,0,0)}}}function i(){let L=!1,_e=!1,me=null,Ee=null,se=null;return{setReversed:function(te){if(_e!==te){let Ae=t.get("EXT_clip_control");if(te)Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.ZERO_TO_ONE_EXT);else Ae.clipControlEXT(Ae.LOWER_LEFT_EXT,Ae.NEGATIVE_ONE_TO_ONE_EXT);_e=te;let ke=se;se=null,this.setClear(ke)}},getReversed:function(){return _e},setTest:function(te){if(te)ce(e.DEPTH_TEST);else ve(e.DEPTH_TEST)},setMask:function(te){if(me!==te&&!L)e.depthMask(te),me=te},setFunc:function(te){if(_e)te=A_[te];if(Ee!==te){switch(te){case oa:e.depthFunc(e.NEVER);break;case la:e.depthFunc(e.ALWAYS);break;case ca:e.depthFunc(e.LESS);break;case Qs:e.depthFunc(e.LEQUAL);break;case ha:e.depthFunc(e.EQUAL);break;case ua:e.depthFunc(e.GEQUAL);break;case fa:e.depthFunc(e.GREATER);break;case da:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ee=te}},setLocked:function(te){L=te},setClear:function(te){if(se!==te){if(_e)te=1-te;e.clearDepth(te),se=te}},reset:function(){L=!1,me=null,Ee=null,se=null,_e=!1}}}function s(){let L=!1,_e=null,me=null,Ee=null,se=null,te=null,Ae=null,ke=null,ft=null;return{setTest:function(ht){if(!L)if(ht)ce(e.STENCIL_TEST);else ve(e.STENCIL_TEST)},setMask:function(ht){if(_e!==ht&&!L)e.stencilMask(ht),_e=ht},setFunc:function(ht,xn,yn){if(me!==ht||Ee!==xn||se!==yn)e.stencilFunc(ht,xn,yn),me=ht,Ee=xn,se=yn},setOp:function(ht,xn,yn){if(te!==ht||Ae!==xn||ke!==yn)e.stencilOp(ht,xn,yn),te=ht,Ae=xn,ke=yn},setLocked:function(ht){L=ht},setClear:function(ht){if(ft!==ht)e.clearStencil(ht),ft=ht},reset:function(){L=!1,_e=null,me=null,Ee=null,se=null,te=null,Ae=null,ke=null,ft=null}}}let r=new n,a=new i,o=new s,c=new WeakMap,h=new WeakMap,u={},l={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,E=null,x=null,M=null,P=null,T=null,I=new Ye(0,0,0),D=0,b=!1,S=null,C=null,H=null,U=null,B=null,V=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,k=e.getParameter(e.VERSION);if(k.indexOf("WebGL")!==-1)q=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=q>=1;else if(k.indexOf("OpenGL ES")!==-1)q=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=q>=2;let de=null,he={},Ie=e.getParameter(e.SCISSOR_BOX),De=e.getParameter(e.VIEWPORT),et=new ct().fromArray(Ie),Ge=new ct().fromArray(De);function J(L,_e,me,Ee){let se=new Uint8Array(4),te=e.createTexture();e.bindTexture(L,te),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ae=0;Ae<me;Ae++)if(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)e.texImage3D(_e,0,e.RGBA,1,1,Ee,0,e.RGBA,e.UNSIGNED_BYTE,se);else e.texImage2D(_e+Ae,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,se);return te}let pe={};pe[e.TEXTURE_2D]=J(e.TEXTURE_2D,e.TEXTURE_2D,1),pe[e.TEXTURE_CUBE_MAP]=J(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[e.TEXTURE_2D_ARRAY]=J(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),pe[e.TEXTURE_3D]=J(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(e.DEPTH_TEST),a.setFunc(Qs),j(!1),fe(Fo),ce(e.CULL_FACE),Z(ti);function ce(L){if(u[L]!==!0)e.enable(L),u[L]=!0}function ve(L){if(u[L]!==!1)e.disable(L),u[L]=!1}function Ce(L,_e){if(l[L]!==_e){if(e.bindFramebuffer(L,_e),l[L]=_e,L===e.DRAW_FRAMEBUFFER)l[e.FRAMEBUFFER]=_e;if(L===e.FRAMEBUFFER)l[e.DRAW_FRAMEBUFFER]=_e;return!0}return!1}function Q(L,_e){let me=m,Ee=!1;if(L){if(me=f.get(_e),me===void 0)me=[],f.set(_e,me);let se=L.textures;if(me.length!==se.length||me[0]!==e.COLOR_ATTACHMENT0){for(let te=0,Ae=se.length;te<Ae;te++)me[te]=e.COLOR_ATTACHMENT0+te;me.length=se.length,Ee=!0}}else if(me[0]!==e.BACK)me[0]=e.BACK,Ee=!0;if(Ee)e.drawBuffers(me)}function Pe(L){if(g!==L)return e.useProgram(L),g=L,!0;return!1}let A={[fs]:e.FUNC_ADD,[mh]:e.FUNC_SUBTRACT,[gh]:e.FUNC_REVERSE_SUBTRACT};A[_h]=e.MIN,A[xh]=e.MAX;let X={[yh]:e.ZERO,[vh]:e.ONE,[Sh]:e.SRC_COLOR,[bh]:e.SRC_ALPHA,[Ch]:e.SRC_ALPHA_SATURATE,[Ah]:e.DST_COLOR,[Th]:e.DST_ALPHA,[Mh]:e.ONE_MINUS_SRC_COLOR,[Eh]:e.ONE_MINUS_SRC_ALPHA,[Rh]:e.ONE_MINUS_DST_COLOR,[wh]:e.ONE_MINUS_DST_ALPHA,[Ih]:e.CONSTANT_COLOR,[Ph]:e.ONE_MINUS_CONSTANT_COLOR,[Lh]:e.CONSTANT_ALPHA,[Uh]:e.ONE_MINUS_CONSTANT_ALPHA};function Z(L,_e,me,Ee,se,te,Ae,ke,ft,ht){if(L===ti){if(_===!0)ve(e.BLEND),_=!1;return}if(_===!1)ce(e.BLEND),_=!0;if(L!==ph){if(L!==p||ht!==b){if(d!==fs||M!==fs)e.blendEquation(e.FUNC_ADD),d=fs,M=fs;if(ht)switch(L){case Ks:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Bo:e.blendFunc(e.ONE,e.ONE);break;case zo:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ko:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Ks:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Bo:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case zo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ko:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}E=null,x=null,P=null,T=null,I.set(0,0,0),D=0,p=L,b=ht}return}if(se=se||_e,te=te||me,Ae=Ae||Ee,_e!==d||se!==M)e.blendEquationSeparate(A[_e],A[se]),d=_e,M=se;if(me!==E||Ee!==x||te!==P||Ae!==T)e.blendFuncSeparate(X[me],X[Ee],X[te],X[Ae]),E=me,x=Ee,P=te,T=Ae;if(ke.equals(I)===!1||ft!==D)e.blendColor(ke.r,ke.g,ke.b,ft),I.copy(ke),D=ft;p=L,b=!1}function K(L,_e){L.side===bn?ve(e.CULL_FACE):ce(e.CULL_FACE);let me=L.side===Vt;if(_e)me=!me;j(me),L.blending===Ks&&L.transparent===!1?Z(ti):Z(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Ee=L.stencilWrite;if(o.setTest(Ee),Ee)o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);ie(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):ve(e.SAMPLE_ALPHA_TO_COVERAGE)}function j(L){if(S!==L){if(L)e.frontFace(e.CW);else e.frontFace(e.CCW);S=L}}function fe(L){if(L!==uh){if(ce(e.CULL_FACE),L!==C)if(L===Fo)e.cullFace(e.BACK);else if(L===fh)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else ve(e.CULL_FACE);C=L}function ae(L){if(L!==H){if(z)e.lineWidth(L);H=L}}function ie(L,_e,me){if(L){if(ce(e.POLYGON_OFFSET_FILL),U!==_e||B!==me)e.polygonOffset(_e,me),U=_e,B=me}else ve(e.POLYGON_OFFSET_FILL)}function We(L){if(L)ce(e.SCISSOR_TEST);else ve(e.SCISSOR_TEST)}function Ve(L){if(L===void 0)L=e.TEXTURE0+V-1;if(de!==L)e.activeTexture(L),de=L}function qe(L,_e,me){if(me===void 0)if(de===null)me=e.TEXTURE0+V-1;else me=de;let Ee=he[me];if(Ee===void 0)Ee={type:void 0,texture:void 0},he[me]=Ee;if(Ee.type!==L||Ee.texture!==_e){if(de!==me)e.activeTexture(me),de=me;e.bindTexture(L,_e||pe[L]),Ee.type=L,Ee.texture=_e}}function w(){let L=he[de];if(L!==void 0&&L.type!==void 0)e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function y(){try{e.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function N(){try{e.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ee(){try{e.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ne(){try{e.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{e.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ue(){try{e.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{e.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Oe(){try{e.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function oe(){try{e.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ye(L){if(et.equals(L)===!1)e.scissor(L.x,L.y,L.z,L.w),et.copy(L)}function Le(L){if(Ge.equals(L)===!1)e.viewport(L.x,L.y,L.z,L.w),Ge.copy(L)}function Ue(L,_e){let me=h.get(_e);if(me===void 0)me=new WeakMap,h.set(_e,me);let Ee=me.get(L);if(Ee===void 0)Ee=e.getUniformBlockIndex(_e,L.name),me.set(L,Ee)}function Se(L,_e){let Ee=h.get(_e).get(L);if(c.get(_e)!==Ee)e.uniformBlockBinding(_e,Ee,L.__bindingPointIndex),c.set(_e,Ee)}function $e(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},de=null,he={},l={},f=new WeakMap,m=[],g=null,_=!1,p=null,d=null,E=null,x=null,M=null,P=null,T=null,I=new Ye(0,0,0),D=0,b=!1,S=null,C=null,H=null,U=null,B=null,et.set(0,0,e.canvas.width,e.canvas.height),Ge.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:ve,bindFramebuffer:Ce,drawBuffers:Q,useProgram:Pe,setBlending:Z,setMaterial:K,setFlipSided:j,setCullFace:fe,setLineWidth:ae,setPolygonOffset:ie,setScissorTest:We,activeTexture:Ve,bindTexture:qe,unbindTexture:w,compressedTexImage2D:y,compressedTexImage3D:N,texImage2D:Oe,texImage3D:oe,updateUBOMapping:Ue,uniformBlockBinding:Se,texStorage2D:ue,texStorage3D:Te,texSubImage2D:ee,texSubImage3D:ne,compressedTexSubImage2D:Y,compressedTexSubImage3D:Me,scissor:ye,viewport:Le,reset:$e}}function C_(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new le,u=new WeakMap,l,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(w){}function g(w,y){return m?new OffscreenCanvas(w,y):qs("canvas")}function _(w,y,N){let ee=1,ne=qe(w);if(ne.width>N||ne.height>N)ee=N/Math.max(ne.width,ne.height);if(ee<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Y=Math.floor(ee*ne.width),Me=Math.floor(ee*ne.height);if(l===void 0)l=g(Y,Me);let ue=y?g(Y,Me):l;return ue.width=Y,ue.height=Me,ue.getContext("2d").drawImage(w,0,0,Y,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Y+"x"+Me+")."),ue}else{if("data"in w)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+").");return w}return w}function p(w){return w.generateMipmaps}function d(w){e.generateMipmap(w)}function E(w){if(w.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(w.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function x(w,y,N,ee,ne=!1){if(w!==null){if(e[w]!==void 0)return e[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=y;if(y===e.RED){if(N===e.FLOAT)Y=e.R32F;if(N===e.HALF_FLOAT)Y=e.R16F;if(N===e.UNSIGNED_BYTE)Y=e.R8}if(y===e.RED_INTEGER){if(N===e.UNSIGNED_BYTE)Y=e.R8UI;if(N===e.UNSIGNED_SHORT)Y=e.R16UI;if(N===e.UNSIGNED_INT)Y=e.R32UI;if(N===e.BYTE)Y=e.R8I;if(N===e.SHORT)Y=e.R16I;if(N===e.INT)Y=e.R32I}if(y===e.RG){if(N===e.FLOAT)Y=e.RG32F;if(N===e.HALF_FLOAT)Y=e.RG16F;if(N===e.UNSIGNED_BYTE)Y=e.RG8}if(y===e.RG_INTEGER){if(N===e.UNSIGNED_BYTE)Y=e.RG8UI;if(N===e.UNSIGNED_SHORT)Y=e.RG16UI;if(N===e.UNSIGNED_INT)Y=e.RG32UI;if(N===e.BYTE)Y=e.RG8I;if(N===e.SHORT)Y=e.RG16I;if(N===e.INT)Y=e.RG32I}if(y===e.RGB_INTEGER){if(N===e.UNSIGNED_BYTE)Y=e.RGB8UI;if(N===e.UNSIGNED_SHORT)Y=e.RGB16UI;if(N===e.UNSIGNED_INT)Y=e.RGB32UI;if(N===e.BYTE)Y=e.RGB8I;if(N===e.SHORT)Y=e.RGB16I;if(N===e.INT)Y=e.RGB32I}if(y===e.RGBA_INTEGER){if(N===e.UNSIGNED_BYTE)Y=e.RGBA8UI;if(N===e.UNSIGNED_SHORT)Y=e.RGBA16UI;if(N===e.UNSIGNED_INT)Y=e.RGBA32UI;if(N===e.BYTE)Y=e.RGBA8I;if(N===e.SHORT)Y=e.RGBA16I;if(N===e.INT)Y=e.RGBA32I}if(y===e.RGB){if(N===e.UNSIGNED_INT_5_9_9_9_REV)Y=e.RGB9_E5;if(N===e.UNSIGNED_INT_10F_11F_11F_REV)Y=e.R11F_G11F_B10F}if(y===e.RGBA){let Me=ne?Sl:tt.getTransfer(ee);if(N===e.FLOAT)Y=e.RGBA32F;if(N===e.HALF_FLOAT)Y=e.RGBA16F;if(N===e.UNSIGNED_BYTE)Y=Me===pt?e.SRGB8_ALPHA8:e.RGBA8;if(N===e.UNSIGNED_SHORT_4_4_4_4)Y=e.RGBA4;if(N===e.UNSIGNED_SHORT_5_5_5_1)Y=e.RGB5_A1}if(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)t.get("EXT_color_buffer_float");return Y}function M(w,y){let N;if(w){if(y===null||y===ms||y===gs)N=e.DEPTH24_STENCIL8;else if(y===si)N=e.DEPTH32F_STENCIL8;else if(y===tr)N=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(y===null||y===ms||y===gs)N=e.DEPTH_COMPONENT24;else if(y===si)N=e.DEPTH_COMPONENT32F;else if(y===tr)N=e.DEPTH_COMPONENT16;return N}function P(w,y){if(p(w)===!0||w.isFramebufferTexture&&w.minFilter!==ni&&w.minFilter!==kn)return Math.log2(Math.max(y.width,y.height))+1;else if(w.mipmaps!==void 0&&w.mipmaps.length>0)return w.mipmaps.length;else if(w.isCompressedTexture&&Array.isArray(w.image))return y.mipmaps.length;else return 1}function T(w){let y=w.target;if(y.removeEventListener("dispose",T),D(y),y.isVideoTexture)u.delete(y)}function I(w){let y=w.target;y.removeEventListener("dispose",I),S(y)}function D(w){let y=i.get(w);if(y.__webglInit===void 0)return;let N=w.source,ee=f.get(N);if(ee){let ne=ee[y.__cacheKey];if(ne.usedTimes--,ne.usedTimes===0)b(w);if(Object.keys(ee).length===0)f.delete(N)}i.remove(w)}function b(w){let y=i.get(w);e.deleteTexture(y.__webglTexture);let N=w.source,ee=f.get(N);delete ee[y.__cacheKey],a.memory.textures--}function S(w){let y=i.get(w);if(w.depthTexture)w.depthTexture.dispose(),i.remove(w.depthTexture);if(w.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let ne=0;ne<y.__webglFramebuffer[ee].length;ne++)e.deleteFramebuffer(y.__webglFramebuffer[ee][ne]);else e.deleteFramebuffer(y.__webglFramebuffer[ee]);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)e.deleteFramebuffer(y.__webglFramebuffer[ee]);else e.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer)e.deleteRenderbuffer(y.__webglDepthbuffer);if(y.__webglMultisampledFramebuffer)e.deleteFramebuffer(y.__webglMultisampledFramebuffer);if(y.__webglColorRenderbuffer){for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)if(y.__webglColorRenderbuffer[ee])e.deleteRenderbuffer(y.__webglColorRenderbuffer[ee])}if(y.__webglDepthRenderbuffer)e.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let N=w.textures;for(let ee=0,ne=N.length;ee<ne;ee++){let Y=i.get(N[ee]);if(Y.__webglTexture)e.deleteTexture(Y.__webglTexture),a.memory.textures--;i.remove(N[ee])}i.remove(w)}let C=0;function H(){C=0}function U(){let w=C;if(w>=s.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures);return C+=1,w}function B(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function V(w,y){let N=i.get(w);if(w.isVideoTexture)We(w);if(w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&N.__version!==w.version){let ee=w.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{pe(N,w,y);return}}else if(w.isExternalTexture)N.__webglTexture=w.sourceTexture?w.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,N.__webglTexture,e.TEXTURE0+y)}function z(w,y){let N=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){pe(N,w,y);return}n.bindTexture(e.TEXTURE_2D_ARRAY,N.__webglTexture,e.TEXTURE0+y)}function q(w,y){let N=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){pe(N,w,y);return}n.bindTexture(e.TEXTURE_3D,N.__webglTexture,e.TEXTURE0+y)}function k(w,y){let N=i.get(w);if(w.version>0&&N.__version!==w.version){ce(N,w,y);return}n.bindTexture(e.TEXTURE_CUBE_MAP,N.__webglTexture,e.TEXTURE0+y)}let de={[_a]:e.REPEAT,[Wh]:e.CLAMP_TO_EDGE,[Vh]:e.MIRRORED_REPEAT},he={[ni]:e.NEAREST,[Xh]:e.NEAREST_MIPMAP_NEAREST,[er]:e.NEAREST_MIPMAP_LINEAR,[kn]:e.LINEAR,[xa]:e.LINEAR_MIPMAP_NEAREST,[ps]:e.LINEAR_MIPMAP_LINEAR},Ie={[iu]:e.NEVER,[cu]:e.ALWAYS,[su]:e.LESS,[Ml]:e.LEQUAL,[ru]:e.EQUAL,[lu]:e.GEQUAL,[au]:e.GREATER,[ou]:e.NOTEQUAL};function De(w,y){if(y.type===si&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===kn||y.magFilter===xa||y.magFilter===er||y.magFilter===ps||y.minFilter===kn||y.minFilter===xa||y.minFilter===er||y.minFilter===ps))console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(e.texParameteri(w,e.TEXTURE_WRAP_S,de[y.wrapS]),e.texParameteri(w,e.TEXTURE_WRAP_T,de[y.wrapT]),w===e.TEXTURE_3D||w===e.TEXTURE_2D_ARRAY)e.texParameteri(w,e.TEXTURE_WRAP_R,de[y.wrapR]);if(e.texParameteri(w,e.TEXTURE_MAG_FILTER,he[y.magFilter]),e.texParameteri(w,e.TEXTURE_MIN_FILTER,he[y.minFilter]),y.compareFunction)e.texParameteri(w,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(w,e.TEXTURE_COMPARE_FUNC,Ie[y.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ni)return;if(y.minFilter!==er&&y.minFilter!==ps)return;if(y.type===si&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");e.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function et(w,y){let N=!1;if(w.__webglInit===void 0)w.__webglInit=!0,y.addEventListener("dispose",T);let ee=y.source,ne=f.get(ee);if(ne===void 0)ne={},f.set(ee,ne);let Y=B(y);if(Y!==w.__cacheKey){if(ne[Y]===void 0)ne[Y]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,N=!0;ne[Y].usedTimes++;let Me=ne[w.__cacheKey];if(Me!==void 0){if(ne[w.__cacheKey].usedTimes--,Me.usedTimes===0)b(y)}w.__cacheKey=Y,w.__webglTexture=ne[Y].texture}return N}function Ge(w,y,N){return Math.floor(Math.floor(w/N)/y)}function J(w,y,N,ee){let Y=w.updateRanges;if(Y.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,y.width,y.height,N,ee,y.data);else{Y.sort((oe,ye)=>oe.start-ye.start);let Me=0;for(let oe=1;oe<Y.length;oe++){let ye=Y[Me],Le=Y[oe],Ue=ye.start+ye.count,Se=Ge(Le.start,y.width,4),$e=Ge(ye.start,y.width,4);if(Le.start<=Ue+1&&Se===$e&&Ge(Le.start+Le.count-1,y.width,4)===Se)ye.count=Math.max(ye.count,Le.start+Le.count-ye.start);else++Me,Y[Me]=Le}Y.length=Me+1;let ue=e.getParameter(e.UNPACK_ROW_LENGTH),Te=e.getParameter(e.UNPACK_SKIP_PIXELS),Oe=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,y.width);for(let oe=0,ye=Y.length;oe<ye;oe++){let Le=Y[oe],Ue=Math.floor(Le.start/4),Se=Math.ceil(Le.count/4),$e=Ue%y.width,L=Math.floor(Ue/y.width),_e=Se,me=1;e.pixelStorei(e.UNPACK_SKIP_PIXELS,$e),e.pixelStorei(e.UNPACK_SKIP_ROWS,L),n.texSubImage2D(e.TEXTURE_2D,0,$e,L,_e,1,N,ee,y.data)}w.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ue),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Te),e.pixelStorei(e.UNPACK_SKIP_ROWS,Oe)}}function pe(w,y,N){let ee=e.TEXTURE_2D;if(y.isDataArrayTexture||y.isCompressedArrayTexture)ee=e.TEXTURE_2D_ARRAY;if(y.isData3DTexture)ee=e.TEXTURE_3D;let ne=et(w,y),Y=y.source;n.bindTexture(ee,w.__webglTexture,e.TEXTURE0+N);let Me=i.get(Y);if(Y.version!==Me.__version||ne===!0){n.activeTexture(e.TEXTURE0+N);let ue=tt.getPrimaries(tt.workingColorSpace),Te=y.colorSpace===Ti?null:tt.getPrimaries(y.colorSpace),Oe=y.colorSpace===Ti||ue===Te?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let oe=_(y.image,!1,s.maxTextureSize);oe=Ve(y,oe);let ye=r.convert(y.format,y.colorSpace),Le=r.convert(y.type),Ue=x(y.internalFormat,ye,Le,y.colorSpace,y.isVideoTexture);De(ee,y);let Se,$e=y.mipmaps,L=y.isVideoTexture!==!0,_e=Me.__version===void 0||ne===!0,me=Y.dataReady,Ee=P(y,oe);if(y.isDepthTexture){if(Ue=M(y.format===ir,y.type),_e)if(L)n.texStorage2D(e.TEXTURE_2D,1,Ue,oe.width,oe.height);else n.texImage2D(e.TEXTURE_2D,0,Ue,oe.width,oe.height,0,ye,Le,null)}else if(y.isDataTexture)if($e.length>0){if(L&&_e)n.texStorage2D(e.TEXTURE_2D,Ee,Ue,$e[0].width,$e[0].height);for(let se=0,te=$e.length;se<te;se++)if(Se=$e[se],L){if(me)n.texSubImage2D(e.TEXTURE_2D,se,0,0,Se.width,Se.height,ye,Le,Se.data)}else n.texImage2D(e.TEXTURE_2D,se,Ue,Se.width,Se.height,0,ye,Le,Se.data);y.generateMipmaps=!1}else if(L){if(_e)n.texStorage2D(e.TEXTURE_2D,Ee,Ue,oe.width,oe.height);if(me)J(y,oe,ye,Le)}else n.texImage2D(e.TEXTURE_2D,0,Ue,oe.width,oe.height,0,ye,Le,oe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){if(L&&_e)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,Ue,$e[0].width,$e[0].height,oe.depth);for(let se=0,te=$e.length;se<te;se++)if(Se=$e[se],y.format!==En)if(ye!==null)if(L){if(me)if(y.layerUpdates.size>0){let Ae=tc(Se.width,Se.height,y.format,y.type);for(let ke of y.layerUpdates){let ft=Se.data.subarray(ke*Ae/Se.data.BYTES_PER_ELEMENT,(ke+1)*Ae/Se.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,ke,Se.width,Se.height,1,ye,ft)}y.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,Se.width,Se.height,oe.depth,ye,Se.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,se,Ue,Se.width,Se.height,oe.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(L){if(me)n.texSubImage3D(e.TEXTURE_2D_ARRAY,se,0,0,0,Se.width,Se.height,oe.depth,ye,Le,Se.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,se,Ue,Se.width,Se.height,oe.depth,0,ye,Le,Se.data)}else{if(L&&_e)n.texStorage2D(e.TEXTURE_2D,Ee,Ue,$e[0].width,$e[0].height);for(let se=0,te=$e.length;se<te;se++)if(Se=$e[se],y.format!==En)if(ye!==null)if(L){if(me)n.compressedTexSubImage2D(e.TEXTURE_2D,se,0,0,Se.width,Se.height,ye,Se.data)}else n.compressedTexImage2D(e.TEXTURE_2D,se,Ue,Se.width,Se.height,0,Se.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(L){if(me)n.texSubImage2D(e.TEXTURE_2D,se,0,0,Se.width,Se.height,ye,Le,Se.data)}else n.texImage2D(e.TEXTURE_2D,se,Ue,Se.width,Se.height,0,ye,Le,Se.data)}else if(y.isDataArrayTexture)if(L){if(_e)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ee,Ue,oe.width,oe.height,oe.depth);if(me)if(y.layerUpdates.size>0){let se=tc(oe.width,oe.height,y.format,y.type);for(let te of y.layerUpdates){let Ae=oe.data.subarray(te*se/oe.data.BYTES_PER_ELEMENT,(te+1)*se/oe.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,te,oe.width,oe.height,1,ye,Le,Ae)}y.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ye,Le,oe.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ue,oe.width,oe.height,oe.depth,0,ye,Le,oe.data);else if(y.isData3DTexture)if(L){if(_e)n.texStorage3D(e.TEXTURE_3D,Ee,Ue,oe.width,oe.height,oe.depth);if(me)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ye,Le,oe.data)}else n.texImage3D(e.TEXTURE_3D,0,Ue,oe.width,oe.height,oe.depth,0,ye,Le,oe.data);else if(y.isFramebufferTexture){if(_e)if(L)n.texStorage2D(e.TEXTURE_2D,Ee,Ue,oe.width,oe.height);else{let se=oe.width,te=oe.height;for(let Ae=0;Ae<Ee;Ae++)n.texImage2D(e.TEXTURE_2D,Ae,Ue,se,te,0,ye,Le,null),se>>=1,te>>=1}}else if($e.length>0){if(L&&_e){let se=qe($e[0]);n.texStorage2D(e.TEXTURE_2D,Ee,Ue,se.width,se.height)}for(let se=0,te=$e.length;se<te;se++)if(Se=$e[se],L){if(me)n.texSubImage2D(e.TEXTURE_2D,se,0,0,ye,Le,Se)}else n.texImage2D(e.TEXTURE_2D,se,Ue,ye,Le,Se);y.generateMipmaps=!1}else if(L){if(_e){let se=qe(oe);n.texStorage2D(e.TEXTURE_2D,Ee,Ue,se.width,se.height)}if(me)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ye,Le,oe)}else n.texImage2D(e.TEXTURE_2D,0,Ue,ye,Le,oe);if(p(y))d(ee);if(Me.__version=Y.version,y.onUpdate)y.onUpdate(y)}w.__version=y.version}function ce(w,y,N){if(y.image.length!==6)return;let ee=et(w,y),ne=y.source;n.bindTexture(e.TEXTURE_CUBE_MAP,w.__webglTexture,e.TEXTURE0+N);let Y=i.get(ne);if(ne.version!==Y.__version||ee===!0){n.activeTexture(e.TEXTURE0+N);let Me=tt.getPrimaries(tt.workingColorSpace),ue=y.colorSpace===Ti?null:tt.getPrimaries(y.colorSpace),Te=y.colorSpace===Ti||Me===ue?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Oe=y.isCompressedTexture||y.image[0].isCompressedTexture,oe=y.image[0]&&y.image[0].isDataTexture,ye=[];for(let te=0;te<6;te++){if(!Oe&&!oe)ye[te]=_(y.image[te],!0,s.maxCubemapSize);else ye[te]=oe?y.image[te].image:y.image[te];ye[te]=Ve(y,ye[te])}let Le=ye[0],Ue=r.convert(y.format,y.colorSpace),Se=r.convert(y.type),$e=x(y.internalFormat,Ue,Se,y.colorSpace),L=y.isVideoTexture!==!0,_e=Y.__version===void 0||ee===!0,me=ne.dataReady,Ee=P(y,Le);De(e.TEXTURE_CUBE_MAP,y);let se;if(Oe){if(L&&_e)n.texStorage2D(e.TEXTURE_CUBE_MAP,Ee,$e,Le.width,Le.height);for(let te=0;te<6;te++){se=ye[te].mipmaps;for(let Ae=0;Ae<se.length;Ae++){let ke=se[Ae];if(y.format!==En)if(Ue!==null)if(L){if(me)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,0,0,ke.width,ke.height,Ue,ke.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,$e,ke.width,ke.height,0,ke.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(L){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,0,0,ke.width,ke.height,Ue,Se,ke.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae,$e,ke.width,ke.height,0,Ue,Se,ke.data)}}}else{if(se=y.mipmaps,L&&_e){if(se.length>0)Ee++;let te=qe(ye[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ee,$e,te.width,te.height)}for(let te=0;te<6;te++)if(oe){if(L){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ye[te].width,ye[te].height,Ue,Se,ye[te].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,$e,ye[te].width,ye[te].height,0,Ue,Se,ye[te].data);for(let Ae=0;Ae<se.length;Ae++){let ft=se[Ae].image[te].image;if(L){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,0,0,ft.width,ft.height,Ue,Se,ft.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,$e,ft.width,ft.height,0,Ue,Se,ft.data)}}else{if(L){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ue,Se,ye[te])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,$e,Ue,Se,ye[te]);for(let Ae=0;Ae<se.length;Ae++){let ke=se[Ae];if(L){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,0,0,Ue,Se,ke.image[te])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+te,Ae+1,$e,Ue,Se,ke.image[te])}}}if(p(y))d(e.TEXTURE_CUBE_MAP);if(Y.__version=ne.version,y.onUpdate)y.onUpdate(y)}w.__version=y.version}function ve(w,y,N,ee,ne,Y){let Me=r.convert(N.format,N.colorSpace),ue=r.convert(N.type),Te=x(N.internalFormat,Me,ue,N.colorSpace),Oe=i.get(y),oe=i.get(N);if(oe.__renderTarget=y,!Oe.__hasExternalTextures){let ye=Math.max(1,y.width>>Y),Le=Math.max(1,y.height>>Y);if(ne===e.TEXTURE_3D||ne===e.TEXTURE_2D_ARRAY)n.texImage3D(ne,Y,Te,ye,Le,y.depth,0,Me,ue,null);else n.texImage2D(ne,Y,Te,ye,Le,0,Me,ue,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,w),ie(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,ne,oe.__webglTexture,0,ae(y));else if(ne===e.TEXTURE_2D||ne>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,ee,ne,oe.__webglTexture,Y);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(w,y,N){if(e.bindRenderbuffer(e.RENDERBUFFER,w),y.depthBuffer){let ee=y.depthTexture,ne=ee&&ee.isDepthTexture?ee.type:null,Y=M(y.stencilBuffer,ne),Me=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=ae(y);if(ie(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue,Y,y.width,y.height);else if(N)e.renderbufferStorageMultisample(e.RENDERBUFFER,ue,Y,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,Y,y.width,y.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Me,e.RENDERBUFFER,w)}else{let ee=y.textures;for(let ne=0;ne<ee.length;ne++){let Y=ee[ne],Me=r.convert(Y.format,Y.colorSpace),ue=r.convert(Y.type),Te=x(Y.internalFormat,Me,ue,Y.colorSpace),Oe=ae(y);if(N&&ie(y)===!1)e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe,Te,y.width,y.height);else if(ie(y))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe,Te,y.width,y.height);else e.renderbufferStorage(e.RENDERBUFFER,Te,y.width,y.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Q(w,y){if(y&&y.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(y.depthTexture);if(ee.__renderTarget=y,!ee.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0;V(y.depthTexture,0);let ne=ee.__webglTexture,Y=ae(y);if(y.depthTexture.format===ya)if(ie(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ne,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ne,0);else if(y.depthTexture.format===ir)if(ie(y))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ne,0,Y);else e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ne,0);else throw Error("Unknown depthTexture format")}function Pe(w){let y=i.get(w),N=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let ee=w.depthTexture;if(y.__depthDisposeCallback)y.__depthDisposeCallback();if(ee){let ne=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ee.removeEventListener("dispose",ne)};ee.addEventListener("dispose",ne),y.__depthDisposeCallback=ne}y.__boundDepthTexture=ee}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw Error("target.depthTexture not supported in Cube render targets");let ee=w.texture.mipmaps;if(ee&&ee.length>0)Q(y.__webglFramebuffer[0],w);else Q(y.__webglFramebuffer,w)}else if(N){y.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[ee]),y.__webglDepthbuffer[ee]===void 0)y.__webglDepthbuffer[ee]=e.createRenderbuffer(),Ce(y.__webglDepthbuffer[ee],w,!1);else{let ne=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[ee];e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,Y)}}else{let ee=w.texture.mipmaps;if(ee&&ee.length>0)n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,y.__webglFramebuffer);if(y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=e.createRenderbuffer(),Ce(y.__webglDepthbuffer,w,!1);else{let ne=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,Y),e.framebufferRenderbuffer(e.FRAMEBUFFER,ne,e.RENDERBUFFER,Y)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function A(w,y,N){let ee=i.get(w);if(y!==void 0)ve(ee.__webglFramebuffer,w,w.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(N!==void 0)Pe(w)}function X(w){let y=w.texture,N=i.get(w),ee=i.get(y);w.addEventListener("dispose",I);let ne=w.textures,Y=w.isWebGLCubeRenderTarget===!0,Me=ne.length>1;if(!Me){if(ee.__webglTexture===void 0)ee.__webglTexture=e.createTexture();ee.__version=y.version,a.memory.textures++}if(Y){N.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[ue]=[];for(let Te=0;Te<y.mipmaps.length;Te++)N.__webglFramebuffer[ue][Te]=e.createFramebuffer()}else N.__webglFramebuffer[ue]=e.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let ue=0;ue<y.mipmaps.length;ue++)N.__webglFramebuffer[ue]=e.createFramebuffer()}else N.__webglFramebuffer=e.createFramebuffer();if(Me)for(let ue=0,Te=ne.length;ue<Te;ue++){let Oe=i.get(ne[ue]);if(Oe.__webglTexture===void 0)Oe.__webglTexture=e.createTexture(),a.memory.textures++}if(w.samples>0&&ie(w)===!1){N.__webglMultisampledFramebuffer=e.createFramebuffer(),N.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ue=0;ue<ne.length;ue++){let Te=ne[ue];N.__webglColorRenderbuffer[ue]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,N.__webglColorRenderbuffer[ue]);let Oe=r.convert(Te.format,Te.colorSpace),oe=r.convert(Te.type),ye=x(Te.internalFormat,Oe,oe,Te.colorSpace,w.isXRRenderTarget===!0),Le=ae(w);e.renderbufferStorageMultisample(e.RENDERBUFFER,Le,ye,w.width,w.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ue,e.RENDERBUFFER,N.__webglColorRenderbuffer[ue])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),w.depthBuffer)N.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(N.__webglDepthRenderbuffer,w,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Y){n.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),De(e.TEXTURE_CUBE_MAP,y);for(let ue=0;ue<6;ue++)if(y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)ve(N.__webglFramebuffer[ue][Te],w,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te);else ve(N.__webglFramebuffer[ue],w,y,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);if(p(y))d(e.TEXTURE_CUBE_MAP);n.unbindTexture()}else if(Me){for(let ue=0,Te=ne.length;ue<Te;ue++){let Oe=ne[ue],oe=i.get(Oe),ye=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)ye=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ye,oe.__webglTexture),De(ye,Oe),ve(N.__webglFramebuffer,w,Oe,e.COLOR_ATTACHMENT0+ue,ye,0),p(Oe))d(ye)}n.unbindTexture()}else{let ue=e.TEXTURE_2D;if(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)ue=w.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(ue,ee.__webglTexture),De(ue,y),y.mipmaps&&y.mipmaps.length>0)for(let Te=0;Te<y.mipmaps.length;Te++)ve(N.__webglFramebuffer[Te],w,y,e.COLOR_ATTACHMENT0,ue,Te);else ve(N.__webglFramebuffer,w,y,e.COLOR_ATTACHMENT0,ue,0);if(p(y))d(ue);n.unbindTexture()}if(w.depthBuffer)Pe(w)}function Z(w){let y=w.textures;for(let N=0,ee=y.length;N<ee;N++){let ne=y[N];if(p(ne)){let Y=E(w),Me=i.get(ne).__webglTexture;n.bindTexture(Y,Me),d(Y),n.unbindTexture()}}}let K=[],j=[];function fe(w){if(w.samples>0){if(ie(w)===!1){let{textures:y,width:N,height:ee}=w,ne=e.COLOR_BUFFER_BIT,Y=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Me=i.get(w),ue=y.length>1;if(ue)for(let Oe=0;Oe<y.length;Oe++)n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let Te=w.texture.mipmaps;if(Te&&Te.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let Oe=0;Oe<y.length;Oe++){if(w.resolveDepthBuffer){if(w.depthBuffer)ne|=e.DEPTH_BUFFER_BIT;if(w.stencilBuffer&&w.resolveStencilBuffer)ne|=e.STENCIL_BUFFER_BIT}if(ue){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Me.__webglColorRenderbuffer[Oe]);let oe=i.get(y[Oe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,oe,0)}if(e.blitFramebuffer(0,0,N,ee,0,0,N,ee,ne,e.NEAREST),c===!0){if(K.length=0,j.length=0,K.push(e.COLOR_ATTACHMENT0+Oe),w.depthBuffer&&w.resolveDepthBuffer===!1)K.push(Y),j.push(Y),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,j);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,K)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ue)for(let Oe=0;Oe<y.length;Oe++){n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.RENDERBUFFER,Me.__webglColorRenderbuffer[Oe]);let oe=i.get(y[Oe]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Oe,e.TEXTURE_2D,oe,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){let y=w.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[y])}}}function ae(w){return Math.min(s.maxSamples,w.samples)}function ie(w){let y=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function We(w){let y=a.render.frame;if(u.get(w)!==y)u.set(w,y),w.update()}function Ve(w,y){let{colorSpace:N,format:ee,type:ne}=w;if(w.isCompressedTexture===!0||w.isVideoTexture===!0)return y;if(N!==sr&&N!==Ti)if(tt.getTransfer(N)===pt){if(ee!==En||ne!==ii)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",N);return y}function qe(w){if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement)h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height;else if(typeof VideoFrame<"u"&&w instanceof VideoFrame)h.width=w.displayWidth,h.height=w.displayHeight;else h.width=w.width,h.height=w.height;return h}this.allocateTextureUnit=U,this.resetTextureUnits=H,this.setTexture2D=V,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=k,this.rebindTextures=A,this.setupRenderTarget=X,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=ie}function I_(e,t){function n(i,s=Ti){let r,a=tt.getTransfer(s);if(i===ii)return e.UNSIGNED_BYTE;if(i===Go)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Wo)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Zh)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===$h)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===qh)return e.BYTE;if(i===Yh)return e.SHORT;if(i===tr)return e.UNSIGNED_SHORT;if(i===Ho)return e.INT;if(i===ms)return e.UNSIGNED_INT;if(i===si)return e.FLOAT;if(i===nr)return e.HALF_FLOAT;if(i===Jh)return e.ALPHA;if(i===Kh)return e.RGB;if(i===En)return e.RGBA;if(i===ya)return e.DEPTH_COMPONENT;if(i===ir)return e.DEPTH_STENCIL;if(i===Qh)return e.RED;if(i===Vo)return e.RED_INTEGER;if(i===jh)return e.RG;if(i===Xo)return e.RG_INTEGER;if(i===qo)return e.RGBA_INTEGER;if(i===va||i===Sa||i===Ma||i===ba)if(a===pt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Sa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ma)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yo||i===Zo||i===$o||i===Jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===Qo||i===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ko||i===Qo)return a===pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===jo)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===el||i===tl||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===fl||i===dl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===el)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===il)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===al)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ol)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ll)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ul)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dl)return a===pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pl||i===ml||i===gl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===pl)return a===pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_l||i===xl||i===yl||i===vl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_l)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===gs)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`;class sf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ua(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new Rn({vertexShader:P_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new mn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rf extends ri{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,c=null,h=null,u=null,l=null,f=null,m=null,g=typeof XRWebGLBinding<"u",_=new sf,p={},d=t.getContextAttributes(),E=null,x=null,M=[],P=[],T=new le,I=null,D=new kt;D.viewport=new ct;let b=new kt;b.viewport=new ct;let S=[D,b],C=new Ql,H=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let pe=M[J];if(pe===void 0)pe=new ar,M[J]=pe;return pe.getTargetRaySpace()},this.getControllerGrip=function(J){let pe=M[J];if(pe===void 0)pe=new ar,M[J]=pe;return pe.getGripSpace()},this.getHand=function(J){let pe=M[J];if(pe===void 0)pe=new ar,M[J]=pe;return pe.getHandSpace()};function B(J){let pe=P.indexOf(J.inputSource);if(pe===-1)return;let ce=M[pe];if(ce!==void 0)ce.update(J.inputSource,J.frame,c||r),ce.dispatchEvent({type:J.type,data:J.inputSource})}function V(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",z);for(let J=0;J<M.length;J++){let pe=P[J];if(pe===null)continue;P[J]=null,M[J].disconnect(pe)}H=null,U=null,_.reset();for(let J in p)delete p[J];e.setRenderTarget(E),f=null,l=null,u=null,i=null,x=null,Ge.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){if(s=J,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){if(a=J,n.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return l!==null?l:f},this.getBinding=function(){if(u===null&&g)u=new XRWebGLBinding(i,t);return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(E=e.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",V),i.addEventListener("inputsourceschange",z),d.xrCompatible!==!0)await t.makeXRCompatible();if(I=e.getPixelRatio(),e.getSize(T),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ce={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,ce),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Hn(f.framebufferWidth,f.framebufferHeight,{format:En,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ce=null,ve=null,Ce=null;if(d.depth)Ce=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=d.stencil?ir:ya,ve=d.stencil?gs:ms;let Q={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:s};u=this.getBinding(),l=u.createProjectionLayer(Q),i.updateRenderState({layers:[l]}),e.setPixelRatio(1),e.setSize(l.textureWidth,l.textureHeight,!1),x=new Hn(l.textureWidth,l.textureHeight,{format:En,type:ii,depthTexture:new La(l.textureWidth,l.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1,resolveStencilBuffer:l.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(o),c=null,r=await i.requestReferenceSpace(a),Ge.setContext(i),Ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(J){for(let pe=0;pe<J.removed.length;pe++){let ce=J.removed[pe],ve=P.indexOf(ce);if(ve>=0)P[ve]=null,M[ve].disconnect(ce)}for(let pe=0;pe<J.added.length;pe++){let ce=J.added[pe],ve=P.indexOf(ce);if(ve===-1){for(let Q=0;Q<M.length;Q++)if(Q>=P.length){P.push(ce),ve=Q;break}else if(P[Q]===null){P[Q]=ce,ve=Q;break}if(ve===-1)break}let Ce=M[ve];if(Ce)Ce.connect(ce)}}let q=new R,k=new R;function de(J,pe,ce){q.setFromMatrixPosition(pe.matrixWorld),k.setFromMatrixPosition(ce.matrixWorld);let ve=q.distanceTo(k),Ce=pe.projectionMatrix.elements,Q=ce.projectionMatrix.elements,Pe=Ce[14]/(Ce[10]-1),A=Ce[14]/(Ce[10]+1),X=(Ce[9]+1)/Ce[5],Z=(Ce[9]-1)/Ce[5],K=(Ce[8]-1)/Ce[0],j=(Q[8]+1)/Q[0],fe=Pe*K,ae=Pe*j,ie=ve/(-K+j),We=ie*-K;if(pe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(We),J.translateZ(ie),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ce[10]===-1)J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let Ve=Pe+ie,qe=A+ie,w=fe-We,y=ae+(ve-We),N=X*A/qe*Ve,ee=Z*A/qe*Ve;J.projectionMatrix.makePerspective(w,y,N,ee,Ve,qe),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function he(J,pe){if(pe===null)J.matrixWorld.copy(J.matrix);else J.matrixWorld.multiplyMatrices(pe.matrixWorld,J.matrix);J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let{near:pe,far:ce}=J;if(_.texture!==null){if(_.depthNear>0)pe=_.depthNear;if(_.depthFar>0)ce=_.depthFar}if(C.near=b.near=D.near=pe,C.far=b.far=D.far=ce,H!==C.near||U!==C.far)i.updateRenderState({depthNear:C.near,depthFar:C.far}),H=C.near,U=C.far;C.layers.mask=J.layers.mask|6,D.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;let ve=J.parent,Ce=C.cameras;he(C,ve);for(let Q=0;Q<Ce.length;Q++)he(Ce[Q],ve);if(Ce.length===2)de(C,D,b);else C.projectionMatrix.copy(D.projectionMatrix);Ie(J,C,ve)};function Ie(J,pe,ce){if(ce===null)J.matrix.copy(pe.matrixWorld);else J.matrix.copy(ce.matrixWorld),J.matrix.invert(),J.matrix.multiply(pe.matrixWorld);if(J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(pe.projectionMatrix),J.projectionMatrixInverse.copy(pe.projectionMatrixInverse),J.isPerspectiveCamera)J.fov=ls*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1}this.getCamera=function(){return C},this.getFoveation=function(){if(l===null&&f===null)return;return o},this.setFoveation=function(J){if(o=J,l!==null)l.fixedFoveation=J;if(f!==null&&f.fixedFoveation!==void 0)f.fixedFoveation=J},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(C)},this.getCameraTexture=function(J){return p[J]};let De=null;function et(J,pe){if(h=pe.getViewerPose(c||r),m=pe,h!==null){let ce=h.views;if(f!==null)e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x);let ve=!1;if(ce.length!==C.cameras.length)C.cameras.length=0,ve=!0;for(let A=0;A<ce.length;A++){let X=ce[A],Z=null;if(f!==null)Z=f.getViewport(X);else{let j=u.getViewSubImage(l,X);if(Z=j.viewport,A===0)e.setRenderTargetTextures(x,j.colorTexture,j.depthStencilTexture),e.setRenderTarget(x)}let K=S[A];if(K===void 0)K=new kt,K.layers.enable(A),K.viewport=new ct,S[A]=K;if(K.matrix.fromArray(X.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(X.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Z.x,Z.y,Z.width,Z.height),A===0)C.matrix.copy(K.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale);if(ve===!0)C.cameras.push(K)}let Ce=i.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let A=u.getDepthInformation(ce[0]);if(A&&A.isValid&&A.texture)_.init(A,i.renderState)}if(Ce&&Ce.includes("camera-access")&&g){e.state.unbindTexture(),u=n.getBinding();for(let A=0;A<ce.length;A++){let X=ce[A].camera;if(X){let Z=p[X];if(!Z)Z=new Ua,p[X]=Z;let K=u.getCameraImage(X);Z.sourceTexture=K}}}}for(let ce=0;ce<M.length;ce++){let ve=P[ce],Ce=M[ce];if(ve!==null&&Ce!==void 0)Ce.update(ve,pe,c||r)}if(De)De(J,pe);if(pe.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:pe});m=null}let Ge=new Yu;Ge.setAnimationLoop(et),this.setAnimationLoop=function(J){De=J},this.dispose=function(){}}}var Li=new Yt,U_=new rt;function D_(e,t){function n(p,d){if(p.matrixAutoUpdate===!0)p.updateMatrix();d.value.copy(p.matrix)}function i(p,d){if(d.color.getRGB(p.fogColor.value,Pl(e)),d.isFog)p.fogNear.value=d.near,p.fogFar.value=d.far;else if(d.isFogExp2)p.fogDensity.value=d.density}function s(p,d,E,x,M){if(d.isMeshBasicMaterial)r(p,d);else if(d.isMeshLambertMaterial)r(p,d);else if(d.isMeshToonMaterial)r(p,d),l(p,d);else if(d.isMeshPhongMaterial)r(p,d),u(p,d);else if(d.isMeshStandardMaterial){if(r(p,d),f(p,d),d.isMeshPhysicalMaterial)m(p,d,M)}else if(d.isMeshMatcapMaterial)r(p,d),g(p,d);else if(d.isMeshDepthMaterial)r(p,d);else if(d.isMeshDistanceMaterial)r(p,d),_(p,d);else if(d.isMeshNormalMaterial)r(p,d);else if(d.isLineBasicMaterial){if(a(p,d),d.isLineDashedMaterial)o(p,d)}else if(d.isPointsMaterial)c(p,d,E,x);else if(d.isSpriteMaterial)h(p,d);else if(d.isShadowMaterial)p.color.value.copy(d.color),p.opacity.value=d.opacity;else if(d.isShaderMaterial)d.uniformsNeedUpdate=!1}function r(p,d){if(p.opacity.value=d.opacity,d.color)p.diffuse.value.copy(d.color);if(d.emissive)p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity);if(d.map)p.map.value=d.map,n(d.map,p.mapTransform);if(d.alphaMap)p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform);if(d.bumpMap){if(p.bumpMap.value=d.bumpMap,n(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Vt)p.bumpScale.value*=-1}if(d.normalMap){if(p.normalMap.value=d.normalMap,n(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Vt)p.normalScale.value.negate()}if(d.displacementMap)p.displacementMap.value=d.displacementMap,n(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias;if(d.emissiveMap)p.emissiveMap.value=d.emissiveMap,n(d.emissiveMap,p.emissiveMapTransform);if(d.specularMap)p.specularMap.value=d.specularMap,n(d.specularMap,p.specularMapTransform);if(d.alphaTest>0)p.alphaTest.value=d.alphaTest;let E=t.get(d),{envMap:x,envMapRotation:M}=E;if(x){if(p.envMap.value=x,Li.copy(M),Li.x*=-1,Li.y*=-1,Li.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1)Li.y*=-1,Li.z*=-1;p.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(Li)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio}if(d.lightMap)p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,n(d.lightMap,p.lightMapTransform);if(d.aoMap)p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,n(d.aoMap,p.aoMapTransform)}function a(p,d){if(p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map)p.map.value=d.map,n(d.map,p.mapTransform)}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,E,x){if(p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*E,p.scale.value=x*0.5,d.map)p.map.value=d.map,n(d.map,p.uvTransform);if(d.alphaMap)p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform);if(d.alphaTest>0)p.alphaTest.value=d.alphaTest}function h(p,d){if(p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map)p.map.value=d.map,n(d.map,p.mapTransform);if(d.alphaMap)p.alphaMap.value=d.alphaMap,n(d.alphaMap,p.alphaMapTransform);if(d.alphaTest>0)p.alphaTest.value=d.alphaTest}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,0.0001)}function l(p,d){if(d.gradientMap)p.gradientMap.value=d.gradientMap}function f(p,d){if(p.metalness.value=d.metalness,d.metalnessMap)p.metalnessMap.value=d.metalnessMap,n(d.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=d.roughness,d.roughnessMap)p.roughnessMap.value=d.roughnessMap,n(d.roughnessMap,p.roughnessMapTransform);if(d.envMap)p.envMapIntensity.value=d.envMapIntensity}function m(p,d,E){if(p.ior.value=d.ior,d.sheen>0){if(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap)p.sheenColorMap.value=d.sheenColorMap,n(d.sheenColorMap,p.sheenColorMapTransform);if(d.sheenRoughnessMap)p.sheenRoughnessMap.value=d.sheenRoughnessMap,n(d.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(d.clearcoat>0){if(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap)p.clearcoatMap.value=d.clearcoatMap,n(d.clearcoatMap,p.clearcoatMapTransform);if(d.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,n(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(d.clearcoatNormalMap){if(p.clearcoatNormalMap.value=d.clearcoatNormalMap,n(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Vt)p.clearcoatNormalScale.value.negate()}}if(d.dispersion>0)p.dispersion.value=d.dispersion;if(d.iridescence>0){if(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap)p.iridescenceMap.value=d.iridescenceMap,n(d.iridescenceMap,p.iridescenceMapTransform);if(d.iridescenceThicknessMap)p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,n(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(d.transmission>0){if(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=E.texture,p.transmissionSamplerSize.value.set(E.width,E.height),d.transmissionMap)p.transmissionMap.value=d.transmissionMap,n(d.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=d.thickness,d.thicknessMap)p.thicknessMap.value=d.thicknessMap,n(d.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)}if(d.anisotropy>0){if(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap)p.anisotropyMap.value=d.anisotropyMap,n(d.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap)p.specularColorMap.value=d.specularColorMap,n(d.specularColorMap,p.specularColorMapTransform);if(d.specularIntensityMap)p.specularIntensityMap.value=d.specularIntensityMap,n(d.specularIntensityMap,p.specularIntensityMapTransform)}function g(p,d){if(d.matcap)p.matcap.value=d.matcap}function _(p,d){let E=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(E.matrixWorld),p.nearDistance.value=E.shadow.camera.near,p.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function N_(e,t,n,i){let s={},r={},a=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,x){let M=x.program;i.uniformBlockBinding(E,M)}function h(E,x){let M=s[E.id];if(M===void 0)g(E),M=u(E),s[E.id]=M,E.addEventListener("dispose",p);let P=x.program;i.updateUBOMapping(E,P);let T=t.render.frame;if(r[E.id]!==T)f(E),r[E.id]=T}function u(E){let x=l();E.__bindingPointIndex=x;let M=e.createBuffer(),{__size:P,usage:T}=E;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,P,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,x,M),M}function l(){for(let E=0;E<o;E++)if(a.indexOf(E)===-1)return a.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let x=s[E.id],{uniforms:M,__cache:P}=E;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let T=0,I=M.length;T<I;T++){let D=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,S=D.length;b<S;b++){let C=D[b];if(m(C,T,b,P)===!0){let H=C.__offset,U=Array.isArray(C.value)?C.value:[C.value],B=0;for(let V=0;V<U.length;V++){let z=U[V],q=_(z);if(typeof z==="number"||typeof z==="boolean")C.__data[0]=z,e.bufferSubData(e.UNIFORM_BUFFER,H+B,C.__data);else if(z.isMatrix3)C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0;else z.toArray(C.__data,B),B+=q.storage/Float32Array.BYTES_PER_ELEMENT}e.bufferSubData(e.UNIFORM_BUFFER,H,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function m(E,x,M,P){let T=E.value,I=x+"_"+M;if(P[I]===void 0){if(typeof T==="number"||typeof T==="boolean")P[I]=T;else P[I]=T.clone();return!0}else{let D=P[I];if(typeof T==="number"||typeof T==="boolean"){if(D!==T)return P[I]=T,!0}else if(D.equals(T)===!1)return D.copy(T),!0}return!1}function g(E){let x=E.uniforms,M=0,P=16;for(let I=0,D=x.length;I<D;I++){let b=Array.isArray(x[I])?x[I]:[x[I]];for(let S=0,C=b.length;S<C;S++){let H=b[S],U=Array.isArray(H.value)?H.value:[H.value];for(let B=0,V=U.length;B<V;B++){let z=U[B],q=_(z),k=M%P,de=k%q.boundary,he=k+de;if(M+=de,he!==0&&P-he<q.storage)M+=P-he;H.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=M,M+=q.storage}}}let T=M%P;if(T>0)M+=P-T;return E.__size=M,E.__cache={},this}function _(E){let x={boundary:0,storage:0};if(typeof E==="number"||typeof E==="boolean")x.boundary=4,x.storage=4;else if(E.isVector2)x.boundary=8,x.storage=8;else if(E.isVector3||E.isColor)x.boundary=16,x.storage=12;else if(E.isVector4)x.boundary=16,x.storage=16;else if(E.isMatrix3)x.boundary=48,x.storage=48;else if(E.isMatrix4)x.boundary=64,x.storage=64;else if(E.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E);return x}function p(E){let x=E.target;x.removeEventListener("dispose",p);let M=a.indexOf(x.__bindingPointIndex);a.splice(M,1),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function d(){for(let E in s)e.deleteBuffer(s[E]);a=[],s={},r={}}return{bind:c,update:h,dispose:d}}class hc{constructor(e={}){let{canvas:t=hu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:l=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let m=new Uint32Array(4),g=new Int32Array(4),_=null,p=null,d=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,M=!1;this._outputColorSpace=Tn;let P=0,T=0,I=null,D=-1,b=null,S=new ct,C=new ct,H=null,U=new Ye(0),B=0,{width:V,height:z}=t,q=1,k=null,de=null,he=new ct(0,0,V,z),Ie=new ct(0,0,V,z),De=!1,et=new lr,Ge=!1,J=!1,pe=new rt,ce=new R,ve=new ct,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function Pe(){return I===null?q:1}let A=n;function X(v,F){return t.getContext(v,F)}try{let v={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${hh}`);if(t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),A===null){if(A=X("webgl2",v),A===null)if(X("webgl2"))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}}catch(v){throw console.error("THREE.WebGLRenderer: "+v.message),v}let Z,K,j,fe,ae,ie,We,Ve,qe,w,y,N,ee,ne,Y,Me,ue,Te,Oe,oe,ye,Le,Ue,Se;function $e(){if(Z=new jm(A),Z.init(),Le=new I_(A,Z),K=new qm(A,Z,e,Le),j=new R_(A,Z),K.reversedDepthBuffer&&l)j.buffers.depth.setReversed(!0);fe=new ng(A),ae=new m_,ie=new C_(A,Z,j,ae,K,Le,fe),We=new Zm(x),Ve=new Qm(x),qe=new l0(A),Ue=new Vm(A,qe),w=new eg(A,qe,fe,Ue),y=new sg(A,w,qe,fe),Oe=new ig(A,K,ie),Me=new Ym(ae),N=new p_(x,We,Ve,Z,K,Ue,Me),ee=new D_(x,ae),ne=new __,Y=new b_(Z),Te=new Wm(x,We,Ve,j,y,f,o),ue=new w_(x,y,K),Se=new N_(A,fe,K,j),oe=new Xm(A,Z,fe),ye=new tg(A,Z,fe),fe.programs=N.programs,x.capabilities=K,x.extensions=Z,x.properties=ae,x.renderLists=ne,x.shadowMap=ue,x.state=j,x.info=fe}$e();let L=new rf(x,A);this.xr=L,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let v=Z.get("WEBGL_lose_context");if(v)v.loseContext()},this.forceContextRestore=function(){let v=Z.get("WEBGL_lose_context");if(v)v.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(v){if(v===void 0)return;q=v,this.setSize(V,z,!1)},this.getSize=function(v){return v.set(V,z)},this.setSize=function(v,F,G=!0){if(L.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(V=v,z=F,t.width=Math.floor(v*q),t.height=Math.floor(F*q),G===!0)t.style.width=v+"px",t.style.height=F+"px";this.setViewport(0,0,v,F)},this.getDrawingBufferSize=function(v){return v.set(V*q,z*q).floor()},this.setDrawingBufferSize=function(v,F,G){V=v,z=F,q=G,t.width=Math.floor(v*G),t.height=Math.floor(F*G),this.setViewport(0,0,v,F)},this.getCurrentViewport=function(v){return v.copy(S)},this.getViewport=function(v){return v.copy(he)},this.setViewport=function(v,F,G,W){if(v.isVector4)he.set(v.x,v.y,v.z,v.w);else he.set(v,F,G,W);j.viewport(S.copy(he).multiplyScalar(q).round())},this.getScissor=function(v){return v.copy(Ie)},this.setScissor=function(v,F,G,W){if(v.isVector4)Ie.set(v.x,v.y,v.z,v.w);else Ie.set(v,F,G,W);j.scissor(C.copy(Ie).multiplyScalar(q).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(v){j.setScissorTest(De=v)},this.setOpaqueSort=function(v){k=v},this.setTransparentSort=function(v){de=v},this.getClearColor=function(v){return v.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(v=!0,F=!0,G=!0){let W=0;if(v){let O=!1;if(I!==null){let re=I.texture.format;O=re===qo||re===Xo||re===Vo}if(O){let re=I.texture.type,xe=re===ii||re===ms||re===tr||re===gs||re===Go||re===Wo,we=Te.getClearColor(),be=Te.getClearAlpha(),{r:Be,g:ze,b:Ne}=we;if(xe)m[0]=Be,m[1]=ze,m[2]=Ne,m[3]=be,A.clearBufferuiv(A.COLOR,0,m);else g[0]=Be,g[1]=ze,g[2]=Ne,g[3]=be,A.clearBufferiv(A.COLOR,0,g)}else W|=A.COLOR_BUFFER_BIT}if(F)W|=A.DEPTH_BUFFER_BIT;if(G)W|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);A.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Te.dispose(),ne.dispose(),Y.dispose(),ae.dispose(),We.dispose(),Ve.dispose(),y.dispose(),Ue.dispose(),Se.dispose(),N.dispose(),L.dispose(),L.removeEventListener("sessionstart",xn),L.removeEventListener("sessionend",yn),_i.stop()};function _e(v){v.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let v=fe.autoReset,F=ue.enabled,G=ue.autoUpdate,W=ue.needsUpdate,O=ue.type;$e(),fe.autoReset=v,ue.enabled=F,ue.autoUpdate=G,ue.needsUpdate=W,ue.type=O}function Ee(v){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function se(v){let F=v.target;F.removeEventListener("dispose",se),te(F)}function te(v){Ae(v),ae.remove(v)}function Ae(v){let F=ae.get(v).programs;if(F!==void 0){if(F.forEach(function(G){N.releaseProgram(G)}),v.isShaderMaterial)N.releaseShaderCache(v)}}this.renderBufferDirect=function(v,F,G,W,O,re){if(F===null)F=Ce;let xe=O.isMesh&&O.matrixWorld.determinant()<0,we=Nf(v,F,G,W,O);j.setMaterial(W,xe);let be=G.index,Be=1;if(W.wireframe===!0){if(be=w.getWireframeAttribute(G),be===void 0)return;Be=2}let ze=G.drawRange,Ne=G.attributes.position,Qe=ze.start*Be,ut=(ze.start+ze.count)*Be;if(re!==null)Qe=Math.max(Qe,re.start*Be),ut=Math.min(ut,(re.start+re.count)*Be);if(be!==null)Qe=Math.max(Qe,0),ut=Math.min(ut,be.count);else if(Ne!==void 0&&Ne!==null)Qe=Math.max(Qe,0),ut=Math.min(ut,Ne.count);let bt=ut-Qe;if(bt<0||bt===1/0)return;Ue.setup(O,W,we,G,be);let gt,dt=oe;if(be!==null)gt=qe.get(be),dt=ye,dt.setIndex(gt);if(O.isMesh)if(W.wireframe===!0)j.setLineWidth(W.wireframeLinewidth*Pe()),dt.setMode(A.LINES);else dt.setMode(A.TRIANGLES);else if(O.isLine){let Fe=W.linewidth;if(Fe===void 0)Fe=1;if(j.setLineWidth(Fe*Pe()),O.isLineSegments)dt.setMode(A.LINES);else if(O.isLineLoop)dt.setMode(A.LINE_LOOP);else dt.setMode(A.LINE_STRIP)}else if(O.isPoints)dt.setMode(A.POINTS);else if(O.isSprite)dt.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)cs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(!Z.get("WEBGL_multi_draw")){let{_multiDrawStarts:Fe,_multiDrawCounts:xt,_multiDrawCount:it}=O,$t=be?qe.get(be).bytesPerElement:1,Wi=ae.get(W).currentProgram.getUniforms();for(let Jt=0;Jt<it;Jt++)Wi.setValue(A,"_gl_DrawID",Jt),dt.render(Fe[Jt]/$t,xt[Jt])}else dt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else if(O.isInstancedMesh)dt.renderInstances(Qe,bt,O.count);else if(G.isInstancedBufferGeometry){let Fe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,xt=Math.min(G.instanceCount,Fe);dt.renderInstances(Qe,bt,xt)}else dt.render(Qe,bt)};function ke(v,F,G){if(v.transparent===!0&&v.side===bn&&v.forceSinglePass===!1)v.side=Vt,v.needsUpdate=!0,Ur(v,F,G),v.side=us,v.needsUpdate=!0,Ur(v,F,G),v.side=bn;else Ur(v,F,G)}this.compile=function(v,F,G=null){if(G===null)G=v;if(p=Y.get(G),p.init(F),E.push(p),G.traverseVisible(function(O){if(O.isLight&&O.layers.test(F.layers)){if(p.pushLight(O),O.castShadow)p.pushShadow(O)}}),v!==G)v.traverseVisible(function(O){if(O.isLight&&O.layers.test(F.layers)){if(p.pushLight(O),O.castShadow)p.pushShadow(O)}});p.setupLights();let W=new Set;return v.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let re=O.material;if(re)if(Array.isArray(re))for(let xe=0;xe<re.length;xe++){let we=re[xe];ke(we,G,O),W.add(we)}else ke(re,G,O),W.add(re)}),p=E.pop(),W},this.compileAsync=function(v,F,G=null){let W=this.compile(v,F,G);return new Promise((O)=>{function re(){if(W.forEach(function(xe){if(ae.get(xe).currentProgram.isReady())W.delete(xe)}),W.size===0){O(v);return}setTimeout(re,10)}if(Z.get("KHR_parallel_shader_compile")!==null)re();else setTimeout(re,10)})};let ft=null;function ht(v){if(ft)ft(v)}function xn(){_i.stop()}function yn(){_i.start()}let _i=new Yu;if(_i.setAnimationLoop(ht),typeof self<"u")_i.setContext(self);this.setAnimationLoop=function(v){ft=v,L.setAnimationLoop(v),v===null?_i.stop():_i.start()},L.addEventListener("sessionstart",xn),L.addEventListener("sessionend",yn),this.render=function(v,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(v.matrixWorldAutoUpdate===!0)v.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(L.enabled===!0&&L.isPresenting===!0){if(L.cameraAutoUpdate===!0)L.updateCamera(F);F=L.getCamera()}if(v.isScene===!0)v.onBeforeRender(x,v,F,I);if(p=Y.get(v,E.length),p.init(F),E.push(p),pe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),et.setFromProjectionMatrix(pe,El,F.reversedDepth),J=this.localClippingEnabled,Ge=Me.init(this.clippingPlanes,J),_=ne.get(v,d.length),_.init(),d.push(_),L.enabled===!0&&L.isPresenting===!0){let re=x.xr.getDepthSensingMesh();if(re!==null)so(re,F,-1/0,x.sortObjects)}if(so(v,F,0,x.sortObjects),_.finish(),x.sortObjects===!0)_.sort(k,de);if(Q=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1,Q)Te.addToRenderList(_,v);if(this.info.render.frame++,Ge===!0)Me.beginShadows();let G=p.state.shadowsArray;if(ue.render(G,v,F),Ge===!0)Me.endShadows();if(this.info.autoReset===!0)this.info.reset();let W=_.opaque,O=_.transmissive;if(p.setupLights(),F.isArrayCamera){let re=F.cameras;if(O.length>0)for(let xe=0,we=re.length;xe<we;xe++){let be=re[xe];Pc(W,O,v,be)}if(Q)Te.render(v);for(let xe=0,we=re.length;xe<we;xe++){let be=re[xe];Ic(_,v,be,be.viewport)}}else{if(O.length>0)Pc(W,O,v,F);if(Q)Te.render(v);Ic(_,v,F)}if(I!==null&&T===0)ie.updateMultisampleRenderTarget(I),ie.updateRenderTargetMipmap(I);if(v.isScene===!0)v.onAfterRender(x,v,F);if(Ue.resetDefaultState(),D=-1,b=null,E.pop(),E.length>0){if(p=E[E.length-1],Ge===!0)Me.setGlobalState(x.clippingPlanes,p.state.camera)}else p=null;if(d.pop(),d.length>0)_=d[d.length-1];else _=null};function so(v,F,G,W){if(v.visible===!1)return;if(v.layers.test(F.layers)){if(v.isGroup)G=v.renderOrder;else if(v.isLOD){if(v.autoUpdate===!0)v.update(F)}else if(v.isLight){if(p.pushLight(v),v.castShadow)p.pushShadow(v)}else if(v.isSprite){if(!v.frustumCulled||et.intersectsSprite(v)){if(W)ve.setFromMatrixPosition(v.matrixWorld).applyMatrix4(pe);let xe=y.update(v),we=v.material;if(we.visible)_.push(v,xe,we,G,ve.z,null)}}else if(v.isMesh||v.isLine||v.isPoints){if(!v.frustumCulled||et.intersectsObject(v)){let xe=y.update(v),we=v.material;if(W){if(v.boundingSphere!==void 0){if(v.boundingSphere===null)v.computeBoundingSphere();ve.copy(v.boundingSphere.center)}else{if(xe.boundingSphere===null)xe.computeBoundingSphere();ve.copy(xe.boundingSphere.center)}ve.applyMatrix4(v.matrixWorld).applyMatrix4(pe)}if(Array.isArray(we)){let be=xe.groups;for(let Be=0,ze=be.length;Be<ze;Be++){let Ne=be[Be],Qe=we[Ne.materialIndex];if(Qe&&Qe.visible)_.push(v,xe,Qe,G,ve.z,Ne)}}else if(we.visible)_.push(v,xe,we,G,ve.z,null)}}}let re=v.children;for(let xe=0,we=re.length;xe<we;xe++)so(re[xe],F,G,W)}function Ic(v,F,G,W){let{opaque:O,transmissive:re,transparent:xe}=v;if(p.setupLightsView(G),Ge===!0)Me.setGlobalState(x.clippingPlanes,G);if(W)j.viewport(S.copy(W));if(O.length>0)Lr(O,F,G);if(re.length>0)Lr(re,F,G);if(xe.length>0)Lr(xe,F,G);j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function Pc(v,F,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(p.state.transmissionRenderTarget[W.id]===void 0)p.state.transmissionRenderTarget[W.id]=new Hn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?nr:ii,minFilter:ps,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace});let re=p.state.transmissionRenderTarget[W.id],xe=W.viewport||S;re.setSize(xe.z*x.transmissionResolutionScale,xe.w*x.transmissionResolutionScale);let we=x.getRenderTarget(),be=x.getActiveCubeFace(),Be=x.getActiveMipmapLevel();if(x.setRenderTarget(re),x.getClearColor(U),B=x.getClearAlpha(),B<1)x.setClearColor(16777215,0.5);if(x.clear(),Q)Te.render(G);let ze=x.toneMapping;x.toneMapping=zn;let Ne=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(p.setupLightsView(W),Ge===!0)Me.setGlobalState(x.clippingPlanes,W);if(Lr(v,G,W),ie.updateMultisampleRenderTarget(re),ie.updateRenderTargetMipmap(re),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ut=0,bt=F.length;ut<bt;ut++){let gt=F[ut],{object:dt,geometry:Fe,material:xt,group:it}=gt;if(xt.side===bn&&dt.layers.test(W.layers)){let $t=xt.side;xt.side=Vt,xt.needsUpdate=!0,Lc(dt,G,W,Fe,xt,it),xt.side=$t,xt.needsUpdate=!0,Qe=!0}}if(Qe===!0)ie.updateMultisampleRenderTarget(re),ie.updateRenderTargetMipmap(re)}if(x.setRenderTarget(we,be,Be),x.setClearColor(U,B),Ne!==void 0)W.viewport=Ne;x.toneMapping=ze}function Lr(v,F,G){let W=F.isScene===!0?F.overrideMaterial:null;for(let O=0,re=v.length;O<re;O++){let xe=v[O],{object:we,geometry:be,group:Be,material:ze}=xe;if(ze.allowOverride===!0&&W!==null)ze=W;if(we.layers.test(G.layers))Lc(we,F,G,be,ze,Be)}}function Lc(v,F,G,W,O,re){if(v.onBeforeRender(x,F,G,W,O,re),v.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),O.onBeforeRender(x,F,G,W,v,re),O.transparent===!0&&O.side===bn&&O.forceSinglePass===!1)O.side=Vt,O.needsUpdate=!0,x.renderBufferDirect(G,F,W,O,v,re),O.side=us,O.needsUpdate=!0,x.renderBufferDirect(G,F,W,O,v,re),O.side=bn;else x.renderBufferDirect(G,F,W,O,v,re);v.onAfterRender(x,F,G,W,O,re)}function Ur(v,F,G){if(F.isScene!==!0)F=Ce;let W=ae.get(v),O=p.state.lights,re=p.state.shadowsArray,xe=O.state.version,we=N.getParameters(v,O.state,re,F,G),be=N.getProgramCacheKey(we),Be=W.programs;if(W.environment=v.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(v.isMeshStandardMaterial?Ve:We).get(v.envMap||W.environment),W.envMapRotation=W.environment!==null&&v.envMap===null?F.environmentRotation:v.envMapRotation,Be===void 0)v.addEventListener("dispose",se),Be=new Map,W.programs=Be;let ze=Be.get(be);if(ze!==void 0){if(W.currentProgram===ze&&W.lightsStateVersion===xe)return Dc(v,we),ze}else we.uniforms=N.getUniforms(v),v.onBeforeCompile(we,x),ze=N.acquireProgram(we,be),Be.set(be,ze),W.uniforms=we.uniforms;let Ne=W.uniforms;if(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)Ne.clippingPlanes=Me.uniform;if(Dc(v,we),W.needsLights=Of(v),W.lightsStateVersion=xe,W.needsLights)Ne.ambientLightColor.value=O.state.ambient,Ne.lightProbe.value=O.state.probe,Ne.directionalLights.value=O.state.directional,Ne.directionalLightShadows.value=O.state.directionalShadow,Ne.spotLights.value=O.state.spot,Ne.spotLightShadows.value=O.state.spotShadow,Ne.rectAreaLights.value=O.state.rectArea,Ne.ltc_1.value=O.state.rectAreaLTC1,Ne.ltc_2.value=O.state.rectAreaLTC2,Ne.pointLights.value=O.state.point,Ne.pointLightShadows.value=O.state.pointShadow,Ne.hemisphereLights.value=O.state.hemi,Ne.directionalShadowMap.value=O.state.directionalShadowMap,Ne.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ne.spotShadowMap.value=O.state.spotShadowMap,Ne.spotLightMatrix.value=O.state.spotLightMatrix,Ne.spotLightMap.value=O.state.spotLightMap,Ne.pointShadowMap.value=O.state.pointShadowMap,Ne.pointShadowMatrix.value=O.state.pointShadowMatrix;return W.currentProgram=ze,W.uniformsList=null,ze}function Uc(v){if(v.uniformsList===null){let F=v.currentProgram.getUniforms();v.uniformsList=pr.seqWithValue(F.seq,v.uniforms)}return v.uniformsList}function Dc(v,F){let G=ae.get(v);G.outputColorSpace=F.outputColorSpace,G.batching=F.batching,G.batchingColor=F.batchingColor,G.instancing=F.instancing,G.instancingColor=F.instancingColor,G.instancingMorph=F.instancingMorph,G.skinning=F.skinning,G.morphTargets=F.morphTargets,G.morphNormals=F.morphNormals,G.morphColors=F.morphColors,G.morphTargetsCount=F.morphTargetsCount,G.numClippingPlanes=F.numClippingPlanes,G.numIntersection=F.numClipIntersection,G.vertexAlphas=F.vertexAlphas,G.vertexTangents=F.vertexTangents,G.toneMapping=F.toneMapping}function Nf(v,F,G,W,O){if(F.isScene!==!0)F=Ce;ie.resetTextureUnits();let re=F.fog,xe=W.isMeshStandardMaterial?F.environment:null,we=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:sr,be=(W.isMeshStandardMaterial?Ve:We).get(W.envMap||xe),Be=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ze=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ne=!!G.morphAttributes.position,Qe=!!G.morphAttributes.normal,ut=!!G.morphAttributes.color,bt=zn;if(W.toneMapped){if(I===null||I.isXRRenderTarget===!0)bt=x.toneMapping}let gt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,dt=gt!==void 0?gt.length:0,Fe=ae.get(W),xt=p.state.lights;if(Ge===!0){if(J===!0||v!==b){let Gt=v===b&&W.id===D;Me.setState(W,v,Gt)}}let it=!1;if(W.version===Fe.__version){if(Fe.needsLights&&Fe.lightsStateVersion!==xt.state.version)it=!0;else if(Fe.outputColorSpace!==we)it=!0;else if(O.isBatchedMesh&&Fe.batching===!1)it=!0;else if(!O.isBatchedMesh&&Fe.batching===!0)it=!0;else if(O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null)it=!0;else if(O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null)it=!0;else if(O.isInstancedMesh&&Fe.instancing===!1)it=!0;else if(!O.isInstancedMesh&&Fe.instancing===!0)it=!0;else if(O.isSkinnedMesh&&Fe.skinning===!1)it=!0;else if(!O.isSkinnedMesh&&Fe.skinning===!0)it=!0;else if(O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null)it=!0;else if(O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null)it=!0;else if(O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null)it=!0;else if(O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null)it=!0;else if(Fe.envMap!==be)it=!0;else if(W.fog===!0&&Fe.fog!==re)it=!0;else if(Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Me.numPlanes||Fe.numIntersection!==Me.numIntersection))it=!0;else if(Fe.vertexAlphas!==Be)it=!0;else if(Fe.vertexTangents!==ze)it=!0;else if(Fe.morphTargets!==Ne)it=!0;else if(Fe.morphNormals!==Qe)it=!0;else if(Fe.morphColors!==ut)it=!0;else if(Fe.toneMapping!==bt)it=!0;else if(Fe.morphTargetsCount!==dt)it=!0}else it=!0,Fe.__version=W.version;let $t=Fe.currentProgram;if(it===!0)$t=Ur(W,F,O);let Wi=!1,Jt=!1,Is=!1,yt=$t.getUniforms(),tn=Fe.uniforms;if(j.useProgram($t.program))Wi=!0,Jt=!0,Is=!0;if(W.id!==D)D=W.id,Jt=!0;if(Wi||b!==v){if(j.buffers.depth.getReversed()&&v.reversedDepth!==!0)v._reversedDepth=!0,v.updateProjectionMatrix();yt.setValue(A,"projectionMatrix",v.projectionMatrix),yt.setValue(A,"viewMatrix",v.matrixWorldInverse);let Xt=yt.map.cameraPosition;if(Xt!==void 0)Xt.setValue(A,ce.setFromMatrixPosition(v.matrixWorld));if(K.logarithmicDepthBuffer)yt.setValue(A,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)yt.setValue(A,"isOrthographic",v.isOrthographicCamera===!0);if(b!==v)b=v,Jt=!0,Is=!0}if(O.isSkinnedMesh){yt.setOptional(A,O,"bindMatrix"),yt.setOptional(A,O,"bindMatrixInverse");let Gt=O.skeleton;if(Gt){if(Gt.boneTexture===null)Gt.computeBoneTexture();yt.setValue(A,"boneTexture",Gt.boneTexture,ie)}}if(O.isBatchedMesh){if(yt.setOptional(A,O,"batchingTexture"),yt.setValue(A,"batchingTexture",O._matricesTexture,ie),yt.setOptional(A,O,"batchingIdTexture"),yt.setValue(A,"batchingIdTexture",O._indirectTexture,ie),yt.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null)yt.setValue(A,"batchingColorTexture",O._colorsTexture,ie)}let nn=G.morphAttributes;if(nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)Oe.update(O,G,$t);if(Jt||Fe.receiveShadow!==O.receiveShadow)Fe.receiveShadow=O.receiveShadow,yt.setValue(A,"receiveShadow",O.receiveShadow);if(W.isMeshGouraudMaterial&&W.envMap!==null)tn.envMap.value=be,tn.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1;if(W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null)tn.envMapIntensity.value=F.environmentIntensity;if(Jt){if(yt.setValue(A,"toneMappingExposure",x.toneMappingExposure),Fe.needsLights)Ff(tn,Is);if(re&&W.fog===!0)ee.refreshFogUniforms(tn,re);ee.refreshMaterialUniforms(tn,W,q,z,p.state.transmissionRenderTarget[v.id]),pr.upload(A,Uc(Fe),tn,ie)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)pr.upload(A,Uc(Fe),tn,ie),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)yt.setValue(A,"center",O.center);if(yt.setValue(A,"modelViewMatrix",O.modelViewMatrix),yt.setValue(A,"normalMatrix",O.normalMatrix),yt.setValue(A,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Gt=W.uniformsGroups;for(let Xt=0,ro=Gt.length;Xt<ro;Xt++){let xi=Gt[Xt];Se.update(xi,$t),Se.bind(xi,$t)}}return $t}function Ff(v,F){v.ambientLightColor.needsUpdate=F,v.lightProbe.needsUpdate=F,v.directionalLights.needsUpdate=F,v.directionalLightShadows.needsUpdate=F,v.pointLights.needsUpdate=F,v.pointLightShadows.needsUpdate=F,v.spotLights.needsUpdate=F,v.spotLightShadows.needsUpdate=F,v.rectAreaLights.needsUpdate=F,v.hemisphereLights.needsUpdate=F}function Of(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(v,F,G){let W=ae.get(v);if(W.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;ae.get(v.texture).__webglTexture=F,ae.get(v.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:G,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,F){let G=ae.get(v);G.__webglFramebuffer=F,G.__useDefaultFramebuffer=F===void 0};let Bf=A.createFramebuffer();this.setRenderTarget=function(v,F=0,G=0){I=v,P=F,T=G;let W=!0,O=null,re=!1,xe=!1;if(v){let be=ae.get(v);if(be.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(A.FRAMEBUFFER,null),W=!1;else if(be.__webglFramebuffer===void 0)ie.setupRenderTarget(v);else if(be.__hasExternalTextures)ie.rebindTextures(v,ae.get(v.texture).__webglTexture,ae.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ne=v.depthTexture;if(be.__boundDepthTexture!==Ne){if(Ne!==null&&ae.has(Ne)&&(v.width!==Ne.image.width||v.height!==Ne.image.height))throw Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ie.setupDepthRenderbuffer(v)}}let Be=v.texture;if(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)xe=!0;let ze=ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget){if(Array.isArray(ze[F]))O=ze[F][G];else O=ze[F];re=!0}else if(v.samples>0&&ie.useMultisampledRTT(v)===!1)O=ae.get(v).__webglMultisampledFramebuffer;else if(Array.isArray(ze))O=ze[G];else O=ze;S.copy(v.viewport),C.copy(v.scissor),H=v.scissorTest}else S.copy(he).multiplyScalar(q).floor(),C.copy(Ie).multiplyScalar(q).floor(),H=De;if(G!==0)O=Bf;if(j.bindFramebuffer(A.FRAMEBUFFER,O)&&W)j.drawBuffers(v,O);if(j.viewport(S),j.scissor(C),j.setScissorTest(H),re){let be=ae.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,be.__webglTexture,G)}else if(xe){let be=F;for(let Be=0;Be<v.textures.length;Be++){let ze=ae.get(v.textures[Be]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Be,ze.__webglTexture,G,be)}}else if(v!==null&&G!==0){let be=ae.get(v.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,be.__webglTexture,G)}D=-1},this.readRenderTargetPixels=function(v,F,G,W,O,re,xe,we=0){if(!(v&&v.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xe!==void 0)be=be[xe];if(be){j.bindFramebuffer(A.FRAMEBUFFER,be);try{let Be=v.textures[we],{format:ze,type:Ne}=Be;if(!K.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=v.width-W&&(G>=0&&G<=v.height-O)){if(v.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+we);A.readPixels(F,G,W,O,Le.convert(ze),Le.convert(Ne),re)}}finally{let Be=I!==null?ae.get(I).__webglFramebuffer:null;j.bindFramebuffer(A.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(v,F,G,W,O,re,xe,we=0){if(!(v&&v.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=ae.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&xe!==void 0)be=be[xe];if(be)if(F>=0&&F<=v.width-W&&(G>=0&&G<=v.height-O)){j.bindFramebuffer(A.FRAMEBUFFER,be);let Be=v.textures[we],{format:ze,type:Ne}=Be;if(!K.textureFormatReadable(ze))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ne))throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=A.createBuffer();if(A.bindBuffer(A.PIXEL_PACK_BUFFER,Qe),A.bufferData(A.PIXEL_PACK_BUFFER,re.byteLength,A.STREAM_READ),v.textures.length>1)A.readBuffer(A.COLOR_ATTACHMENT0+we);A.readPixels(F,G,W,O,Le.convert(ze),Le.convert(Ne),0);let ut=I!==null?ae.get(I).__webglFramebuffer:null;j.bindFramebuffer(A.FRAMEBUFFER,ut);let bt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await uu(A,bt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Qe),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,re),A.deleteBuffer(Qe),A.deleteSync(bt),re}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,F=null,G=0){let W=Math.pow(2,-G),O=Math.floor(v.image.width*W),re=Math.floor(v.image.height*W),xe=F!==null?F.x:0,we=F!==null?F.y:0;ie.setTexture2D(v,0),A.copyTexSubImage2D(A.TEXTURE_2D,G,0,0,xe,we,O,re),j.unbindTexture()};let zf=A.createFramebuffer(),kf=A.createFramebuffer();if(this.copyTextureToTexture=function(v,F,G=null,W=null,O=0,re=null){if(re===null)if(O!==0)cs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=O,O=0;else re=0;let xe,we,be,Be,ze,Ne,Qe,ut,bt,gt=v.isCompressedTexture?v.mipmaps[re]:v.image;if(G!==null)xe=G.max.x-G.min.x,we=G.max.y-G.min.y,be=G.isBox3?G.max.z-G.min.z:1,Be=G.min.x,ze=G.min.y,Ne=G.isBox3?G.min.z:0;else{let nn=Math.pow(2,-O);if(xe=Math.floor(gt.width*nn),we=Math.floor(gt.height*nn),v.isDataArrayTexture)be=gt.depth;else if(v.isData3DTexture)be=Math.floor(gt.depth*nn);else be=1;Be=0,ze=0,Ne=0}if(W!==null)Qe=W.x,ut=W.y,bt=W.z;else Qe=0,ut=0,bt=0;let dt=Le.convert(F.format),Fe=Le.convert(F.type),xt;if(F.isData3DTexture)ie.setTexture3D(F,0),xt=A.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)ie.setTexture2DArray(F,0),xt=A.TEXTURE_2D_ARRAY;else ie.setTexture2D(F,0),xt=A.TEXTURE_2D;A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);let it=A.getParameter(A.UNPACK_ROW_LENGTH),$t=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Wi=A.getParameter(A.UNPACK_SKIP_PIXELS),Jt=A.getParameter(A.UNPACK_SKIP_ROWS),Is=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,gt.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,gt.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Be),A.pixelStorei(A.UNPACK_SKIP_ROWS,ze),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ne);let yt=v.isDataArrayTexture||v.isData3DTexture,tn=F.isDataArrayTexture||F.isData3DTexture;if(v.isDepthTexture){let nn=ae.get(v),Gt=ae.get(F),Xt=ae.get(nn.__renderTarget),ro=ae.get(Gt.__renderTarget);j.bindFramebuffer(A.READ_FRAMEBUFFER,Xt.__webglFramebuffer),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,ro.__webglFramebuffer);for(let xi=0;xi<be;xi++){if(yt)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ae.get(v).__webglTexture,O,Ne+xi),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,ae.get(F).__webglTexture,re,bt+xi);A.blitFramebuffer(Be,ze,xe,we,Qe,ut,xe,we,A.DEPTH_BUFFER_BIT,A.NEAREST)}j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(O!==0||v.isRenderTargetTexture||ae.has(v)){let nn=ae.get(v),Gt=ae.get(F);j.bindFramebuffer(A.READ_FRAMEBUFFER,zf),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,kf);for(let Xt=0;Xt<be;Xt++){if(yt)A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,nn.__webglTexture,O,Ne+Xt);else A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,nn.__webglTexture,O);if(tn)A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Gt.__webglTexture,re,bt+Xt);else A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Gt.__webglTexture,re);if(O!==0)A.blitFramebuffer(Be,ze,xe,we,Qe,ut,xe,we,A.COLOR_BUFFER_BIT,A.NEAREST);else if(tn)A.copyTexSubImage3D(xt,re,Qe,ut,bt+Xt,Be,ze,xe,we);else A.copyTexSubImage2D(xt,re,Qe,ut,Be,ze,xe,we)}j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(tn)if(v.isDataTexture||v.isData3DTexture)A.texSubImage3D(xt,re,Qe,ut,bt,xe,we,be,dt,Fe,gt.data);else if(F.isCompressedArrayTexture)A.compressedTexSubImage3D(xt,re,Qe,ut,bt,xe,we,be,dt,gt.data);else A.texSubImage3D(xt,re,Qe,ut,bt,xe,we,be,dt,Fe,gt);else if(v.isDataTexture)A.texSubImage2D(A.TEXTURE_2D,re,Qe,ut,xe,we,dt,Fe,gt.data);else if(v.isCompressedTexture)A.compressedTexSubImage2D(A.TEXTURE_2D,re,Qe,ut,gt.width,gt.height,dt,gt.data);else A.texSubImage2D(A.TEXTURE_2D,re,Qe,ut,xe,we,dt,Fe,gt);if(A.pixelStorei(A.UNPACK_ROW_LENGTH,it),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,$t),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Wi),A.pixelStorei(A.UNPACK_SKIP_ROWS,Jt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Is),re===0&&F.generateMipmaps)A.generateMipmap(xt);j.unbindTexture()},this.initRenderTarget=function(v){if(ae.get(v).__webglFramebuffer===void 0)ie.setupRenderTarget(v)},this.initTexture=function(v){if(v.isCubeTexture)ie.setTextureCube(v,0);else if(v.isData3DTexture)ie.setTexture3D(v,0);else if(v.isDataArrayTexture||v.isCompressedArrayTexture)ie.setTexture2DArray(v,0);else ie.setTexture2D(v,0);j.unbindTexture()},this.resetState=function(){P=0,T=0,I=null,j.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return El}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}class uc extends _s{constructor(){super();let e=new An;e.deleteAttribute("uv");let t=new ci({side:Vt}),n=new ci,i=new Wa(16777215,900,28,2);i.position.set(0.418,16.199,0.3),this.add(i);let s=new Xe(e,t);s.position.set(-0.757,13.219,0.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new Pa(e,n,6),a=new wt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-0.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),r.setMatrixAt(0,a.matrix),a.position.set(-5.607,-0.754,-0.758),a.rotation.set(0,0.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),r.setMatrixAt(1,a.matrix),a.position.set(6.167,0.857,7.803),a.rotation.set(0,0.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),r.setMatrixAt(2,a.matrix),a.position.set(-2.017,0.018,6.124),a.rotation.set(0,0.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),r.setMatrixAt(3,a.matrix),a.position.set(2.291,-0.756,-2.621),a.rotation.set(0,-0.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),r.setMatrixAt(4,a.matrix),a.position.set(-2.193,-0.369,-5.547),a.rotation.set(0,0.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),r.setMatrixAt(5,a.matrix),this.add(r);let o=new Xe(e,Ts(50));o.position.set(-16.116,14.37,8.208),o.scale.set(0.1,2.428,2.739),this.add(o);let c=new Xe(e,Ts(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(0.1,2.425,2.751),this.add(c);let h=new Xe(e,Ts(17));h.position.set(14.904,12.198,-1.832),h.scale.set(0.15,4.265,6.331),this.add(h);let u=new Xe(e,Ts(43));u.position.set(-0.462,8.89,14.52),u.scale.set(4.38,5.441,0.088),this.add(u);let l=new Xe(e,Ts(20));l.position.set(3.235,11.486,-12.541),l.scale.set(2.5,2,0.1),this.add(l);let f=new Xe(e,Ts(100));f.position.set(0,20,0),f.scale.set(1,0.1,1),this.add(f)}dispose(){let e=new Set;this.traverse((t)=>{if(t.isMesh)e.add(t.geometry),e.add(t.material)});for(let t of e)t.dispose()}}function Ts(e){return new ka({color:0,emissive:16777215,emissiveIntensity:e})}var gr=new R;function on(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;gr.copy(t),gr[i]=0,gr.normalize();let h=0.5*a/(a+o),u=1-gr.angleTo(e)/c;if(Math.sign(gr[n])===1)return u*h;else return o/(a+o)+h+h*(1-u)}class Ja extends An{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new R,c=new R,h=new R(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,l=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,g=new R,_=0.5/r;for(let p=0,d=0;p<u.length;p+=3,d+=2)switch(o.fromArray(u,p),c.copy(o),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[p+0]=h.x*Math.sign(o.x)+c.x*s,u[p+1]=h.y*Math.sign(o.y)+c.y*s,u[p+2]=h.z*Math.sign(o.z)+c.z*s,l[p+0]=c.x,l[p+1]=c.y,l[p+2]=c.z,Math.floor(p/m)){case 0:g.set(1,0,0),f[d+0]=on(g,c,"z","y",s,n),f[d+1]=1-on(g,c,"y","z",s,t);break;case 1:g.set(-1,0,0),f[d+0]=1-on(g,c,"z","y",s,n),f[d+1]=1-on(g,c,"y","z",s,t);break;case 2:g.set(0,1,0),f[d+0]=1-on(g,c,"x","z",s,e),f[d+1]=on(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),f[d+0]=1-on(g,c,"x","z",s,e),f[d+1]=1-on(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),f[d+0]=1-on(g,c,"x","y",s,e),f[d+1]=1-on(g,c,"y","x",s,t);break;case 5:g.set(0,0,-1),f[d+0]=on(g,c,"x","y",s,e),f[d+1]=1-on(g,c,"y","x",s,t);break}}static fromJSON(e){return new Ja(e.width,e.height,e.depth,e.segments,e.radius)}}var st=(e,t=0,n=0.4)=>new ci({color:e,metalness:t,roughness:n});function Re(e,t,n,i,s){return t.position.set(n,i,s),e.add(t),t}function je(e,t,n=0.03){let i=new Xe(new Ja(...e,4,n),t);return i.castShadow=!0,i.receiveShadow=!0,i}function Ni(e,t,n){let i=-e/2,s=-t/2,r=new ys;return r.moveTo(i+n,s),r.lineTo(i+e-n,s),r.quadraticCurveTo(i+e,s,i+e,s+n),r.lineTo(i+e,s+t-n),r.quadraticCurveTo(i+e,s+t,i+e-n,s+t),r.lineTo(i+n,s+t),r.quadraticCurveTo(i,s+t,i,s+t-n),r.lineTo(i,s+n),r.quadraticCurveTo(i,s,i+n,s),r}function en(e,t,n=0.05){let i=new hr(Ni(...e,n),24),s=i.attributes.position,r=i.attributes.uv;for(let a=0;a<r.count;a++)r.setXY(a,(s.getX(a)+e[0]/2)/e[0],(s.getY(a)+e[1]/2)/e[1]);return new Xe(i,t)}function In(e,t,n,i=0.015){let s=new li(Ni(e[0],e[1],n),{depth:e[2],bevelSize:i,bevelThickness:i,bevelSegments:4,curveSegments:24});s.translate(0,0,-e[2]/2);let r=new Xe(s,t);return r.castShadow=!0,r.receiveShadow=!0,r}function af(){let e=new Tt,t=Ni(0.46,0.17,0.075);t.holes.push(new ei(Ni(0.4,0.115,0.05).getPoints(32)));let n=new li(t,{depth:0.22,bevelEnabled:!1});n.translate(0,0,-0.22);let i=new Xe(n,st("#c4c9cd",0.92,0.22));e.add(i),Re(e,je([0.3,0.032,0.16],st("#1c2125",0.1,0.5),0.01),0,0,-0.11);for(let s=0;s<12;s++)Re(e,je([0.011,0.006,0.08],st("#c9a45b",0.85,0.25),0.002),-0.12+s*0.021,0.02,-0.11);return e}function F_(e,t){let n=document.createElement("canvas");n.width=e,n.height=t;let i=n.getContext("2d");i.imageSmoothingEnabled=!1;let s=new ai(n);return s.colorSpace=Tn,s.magFilter=ni,s.minFilter=kn,s.generateMipmaps=!1,{canvas:n,ctx:i,texture:s}}function fc(e,t,n){let i=document.createElement("canvas");i.width=e,i.height=t;let s=i.getContext("2d");n(s,e,t);let r=new ai(i);return r.colorSpace=Tn,r.anisotropy=8,r}function of(){let e=new Tt,t=new Tt;e.add(t);let n=st("#27292e",0.08,0.48),i=st("#181a1d",0.08,0.46),s=st("#101114",0.05,0.55),r=st("#1490f2",0.06,0.32),a=st("#eceef1",0.04,0.42),o=st("#c0c5ca",0.88,0.24),c=st("#c9a45b",0.85,0.26);Re(t,In([4.76,2.36,0.62],n,0.28,0.02),0,0,0.37),Re(t,In([3.64,2.36,0.64],n,0.28,0.02),-0.56,0,-0.34),Re(t,In([1.42,2.36,0.44],n,0.285,0.015),1.67,0,-0.24),Re(t,In([4.72,2.32,0.03],s,0.26,0.003),0,0,0.02),Re(t,en([2.68,1.58],i,0.09),-0.7,0,0.696),Re(t,en([2.55,1.46],s,0.05),-0.7,0,0.698);let h=F_(240,135),u=new Et({map:h.texture,toneMapped:!1}),l=en([2.49,1.4],u,0.025);l.position.set(-0.7,0,0.702),t.add(l);let f=new za({color:"#ffffff",transparent:!0,opacity:0.025,roughness:0.12,metalness:0.05,clearcoat:0.8,depthWrite:!1});Re(t,en([2.53,1.44],f,0.04),-0.7,0,0.704),Re(t,je([0.33,1.16,0.04],i,0.16),1.48,0,0.695);let m=new Tt;m.position.set(1.48,0,0.745),t.add(m),Re(m,je([0.27,1.1,0.12],r,0.13),0,0,0);let g=new Et({color:"#5cc4ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),_=Re(t,je([0.36,1.2,0.02],g,0.17),1.48,0,0.71);Re(t,je([0.84,0.08,0.7],i,0.04),-0.05,1.18,0.02);let p=new Tt;p.position.set(-0.05,1.21,0.02),t.add(p),Re(p,je([0.7,0.08,0.56],n,0.035),0,0,0);let d=new Et({color:"#38b6ff",transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),E=Re(t,je([0.82,0.02,0.68],d,0.04),-0.05,1.255,0.02);Re(t,je([0.28,0.05,0.09],s,0.02),-0.78,1.19,0.02),Re(t,je([0.28,0.05,0.09],s,0.02),0.72,1.19,0.02);let x=fc(128,96,(U)=>{U.fillStyle="#25272b",U.font='800 56px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',U.textAlign="center",U.textBaseline="middle",U.fillText("M5",64,48)}),M=new Xe(new mn(0.46,0.34),new Et({map:x,transparent:!0,toneMapped:!1}));M.rotation.x=-Math.PI/2,M.rotation.z=Math.PI/2,Re(t,M,1.72,1.204,0.22);let P=fc(512,112,(U)=>{U.fillStyle="#24262b",U.fillRect(0,0,512,112),U.fillStyle="#f2f4f7",U.font='500 72px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',U.textBaseline="middle",U.fillText("STICK",30,58),U.fillStyle="#0e8df0",U.beginPath(),U.moveTo(318,0),U.lineTo(512,0),U.lineTo(512,112),U.lineTo(286,112),U.closePath(),U.fill(),U.fillStyle="#ffffff",U.font='800 74px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',U.fillText("S3",345,58)}),T=new Xe(new mn(2.38,0.52),new Et({map:P,toneMapped:!1}));T.rotation.x=Math.PI/2,Re(t,T,-0.05,-1.204,0.26),Re(t,je([0.52,0.08,0.64],i,0.04),1.48,-1.18,0.04),Re(t,je([0.4,0.08,0.5],n,0.03),1.48,-1.205,0.04),Re(t,je([0.28,0.05,0.09],s,0.02),0.92,-1.19,0.02);let I=new Et({color:"#45eb7c",toneMapped:!1});Re(t,je([0.18,0.04,0.05],I,0.01),0.92,-1.202,0.02),Re(t,je([0.28,0.05,0.09],s,0.02),-0.82,-1.19,0.02);let D=af();D.rotation.y=Math.PI/2,D.rotation.x=Math.PI/2,Re(t,D,2.405,0,0.28),Re(t,je([0.26,0.96,0.44],a,0.03),2.28,0,-0.22),Re(t,je([0.16,0.8,0.3],i,0.015),2.34,0,-0.22);for(let U=0;U<4;U++)Re(t,je([0.18,0.05,0.05],c,0.005),2.32,-0.27+U*0.18,-0.22);for(let U=-1;U<=1;U++)Re(t,je([0.06,0.11,0.28],s,0.03),-2.38,U*0.22,0.2);Re(t,je([0.06,0.3,0.16],st("#b9c0c8",0.2,0.2),0.02),-2.38,-0.64,0.14),Re(t,je([0.06,0.3,0.18],st("#120a0d",0.2,0.15),0.02),-2.38,0.64,0.14),Re(t,je([0.18,1.8,0.44],st("#181a1e",0.05,0.45),0.02),-2.3,0,-0.34);for(let U=0;U<2;U++)for(let B=0;B<8;B++)Re(t,je([0.06,0.11,0.11],st("#090a0c"),0.005),-2.37,-0.75+B*0.214,-0.44+U*0.2);let b=fc(512,320,(U)=>{U.fillStyle="#f3f4f6",U.fillRect(0,0,512,320),U.fillStyle="#128df0",U.fillRect(18,18,130,44),U.fillStyle="#ffffff",U.font='700 22px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',U.fillText("M5STICK S3",28,47),U.fillStyle="#1d1d1f",U.font='700 24px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif',U.fillText("ESP32-S3-PICO-1-N8R8",164,48),U.fillStyle="#555b62",U.font="500 17px monospace",U.fillText("HAT2: G0..G8 G43 G44  |  PORT.A: G9 G10",22,102),U.fillText("KEY1: G11  KEY2: G12  BMI270  ES8311",22,136),U.fillStyle="#ef6b1a",U.fillRect(22,170,90,26),U.fillStyle="#16a34a",U.fillRect(126,170,90,26),U.fillStyle="#128df0",U.fillRect(230,170,90,26),U.fillStyle="#333",U.font="700 22px sans-serif",U.fillText("FC   CE   M5 STACK   250mAh",22,260)}),S=new Xe(new mn(3.25,2.04),new Et({map:b,toneMapped:!1}));S.rotation.y=Math.PI,Re(t,S,-0.56,0,-0.682);for(let U of[-0.9,0.9]){let B=new Xe(new oi(0.11,0.11,0.04,20),c);B.rotation.x=Math.PI/2,Re(t,B,1.56,U,-0.47);let V=new Xe(new oi(0.09,0.09,0.04,20),o);V.rotation.x=Math.PI/2,Re(t,V,2.12,U,-0.47)}let C={title:[-0.7,0.72,0.71],waveform:[-0.7,-0.72,0.71],progress:[-0.7,-0.74,0.71],primaryButton:[1.66,0,0.76],sideButton:[-0.05,1.26,0.02],chassis:[-0.4,1.22,0.25]};function H({pressPrimary:U=0,pressSide:B=0,primaryLeft:V=!1,ledPulse:z=1}){m.position.z=0.745-U*0.045,g.opacity=U*0.85,_.scale.setScalar(1+U*0.08),p.position.y=1.21-B*0.04,d.opacity=B*0.9,E.scale.setScalar(1+B*0.12),l.rotation.z=V?Math.PI:0,I.color.setRGB(0.24+0.12*z,0.88+0.12*z,0.45+0.1*z)}return{root:e,group:t,screen:h,screenMesh:l,anchors:C,update:H}}var O_={scenes:[{id:"ble-usb",duration:11.2,intro:{title:"蓝牙控制 · USB 麦克风",desc:"电脑无线串流至 StickS3，再用 USB 线将纯净麦克风音频送入手机录音"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.2,text:"电脑经蓝牙控制向 StickS3 实时串流音频"},{from:4.2,to:5.4,text:"用 USB 线将 StickS3 接入手机"},{from:5.4,to:11.2,text:"点击开始录音，手机实时录下纯净 USB 麦克风音频"}],tooltips:{ble:"蓝牙控制",usbMic:"USB 麦克风"}},{id:"usb-usb",duration:11.2,intro:{title:"USB 控制 · USB 麦克风",desc:"单根 USB 线直连本机，左侧窗口推流、右侧窗口同步录下本机 USB 麦克风"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:3.1,text:"单根 USB 线直连电脑与 StickS3"},{from:3.1,to:5.9,text:"点击「推流」，音频经 USB 送入 StickS3"},{from:5.9,to:11.2,text:"点击「录音」，同一根 USB 线同步回传纯净麦克风输入"}],tooltips:{usbCtrl:"USB 控制",usbMic:"USB 麦克风"}},{id:"usb-bt",duration:11.2,intro:{title:"USB 控制 · 蓝牙麦克风",desc:"电脑 USB 向 ESP32-S31 推流，手机以蓝牙麦克风无线接入录音"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.2,text:"USB 线直连电脑与 ESP32-S31 并开始串流"},{from:4.2,to:5.6,text:"手机以蓝牙麦克风无线连接 ESP32-S31"},{from:5.6,to:11.2,text:"点击开始录音，手机通过蓝牙麦克风实时收音"}],tooltips:{usbCtrl:"USB 控制",btMic:"蓝牙麦克风"}},{id:"multi-device",duration:11.5,intro:{title:"向多个设备同时推流",desc:"同一份音频经蓝牙与 USB 同时推向多块开发板，多台手机同步收音"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:3.6,text:"电脑同时连接蓝牙控制 StickS3 与 USB 控制 ESP32-S31"},{from:3.6,to:5.6,text:"发起一次推流，两块硬件同步接收实时音频"},{from:5.6,to:11.5,text:"两台手机点击录音，同步录下纯净麦克风输入"}],tooltips:{ble:"蓝牙控制",usbCtrl:"USB 控制",usbMic:"USB 麦克风",btMic:"蓝牙麦克风"}},{id:"offline",duration:15.6,intro:{title:"离线推流 · 摇一摇试听",desc:"先下载音频至硬件，拔线直连手机独立推流，轻摇即可扬声器试听"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:5,text:"第一步：通过电脑将音频下载至硬件"},{from:5,to:7.7,text:"第二步：断开电脑直连手机，点击开始离线推流录音"},{from:7.7,to:9.4,text:"推流中长按侧边键进入机身设置"},{from:9.4,to:12.1,text:"打开「扬声器」与「摇一摇」后关闭设置"},{from:12.1,to:15.6,text:"轻摇一下设备，通过扬声器试听正在推流的声音"}],tooltips:{download:"下载至硬件",usbMic:"USB 麦克风",sideBtn:"长按侧边键",screenMenu:"开启扬声器与摇一摇",preview:"摇一摇试听"}},{id:"hid",duration:18.5,intro:{title:"HID 控制",desc:"麦克风硬件与 App 的静音、接听来电功能联动。"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:3.3,text:"本例用 USB 连接 StickS3 和电脑"},{from:3.3,to:5.6,text:"App 收到来电，StickS3 同步显示来电提示"},{from:5.6,to:7.2,text:"按 StickS3 主键，App 接听来电"},{from:7.2,to:8.8,text:"App 进入通话，StickS3 显示通话状态"},{from:8.8,to:10.1,text:"短按 StickS3 侧键，App 将麦克风静音"},{from:10.1,to:12.5,text:"App 回传静音状态，两端都显示麦克风已静音"},{from:12.5,to:16.3,text:"在 App 中取消静音，StickS3 的麦克风指示同步恢复"},{from:16.3,to:18.5,text:"App 结束通话，StickS3 清除通话标志"}]},{id:"agent",duration:11.2,intro:{title:"AI Agent 托管",desc:"把需求交给 AI Agent，自动调用 CLI 扫描设备、连接并完成串流"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.4,text:"向 AI Agent 描述需求，自动调用 CLI 扫描并连接设备"},{from:4.4,to:6.7,text:"AI Agent 自动发起蓝牙串流，音频送入 StickS3"},{from:6.7,to:11.2,text:"手机点击录音，全程免手动录下纯净麦克风输入"}],tooltips:{agent:"AI Agent",ble:"蓝牙控制",usbMic:"USB 麦克风"}}],ui:{incomingCall:"来电",inCall:"通话中",hostTitle:"MicBridge",hostStreamBle:"蓝牙控制 · 16kHz 串流中",hostStreamUsb:"USB 控制 · 48kHz 串流中",hostStreamMulti:"2 台设备同步推流中",multiChip1:"StickS3 · 蓝牙",multiChip2:"ESP32-S31 · USB",hostIdle:"等待连接设备",hostDownload:"下载至硬件 · 48kHz Opus",windowStream:"推流",windowStreamIdle:"等待开始",windowStreamLive:"USB 串流中",windowRecord:"录音",windowRecordIdle:"等待开始录音",windowRecordLive:"USB 麦克风录音中",phoneTitle:"语音备忘录",phoneLiveUsb:"USB 麦克风录音中",phoneLiveBt:"蓝牙麦克风录音中",phoneReadyUsb:"USB 麦克风已接入",phoneReadyBt:"蓝牙麦克风已连接",phoneIdle:"等待接入麦克风",trackTitle:"测试音频_48k.wav",toastSpeakerOn:"扬声器已开启",agentHeader:"Claude Code · micbridge-cli",agentPrompt:"连上 StickS3，串流 sample.wav",agentStep1:"1. 扫描并蓝牙连接 StickS3",agentStep2:"2. 发起 16kHz Opus 串流",agentStep3:"3. 串流正常 · USB 麦克风就绪"}},B_={scenes:[{id:"ble-usb",duration:11.2,intro:{title:"Bluetooth Control · USB Mic",desc:"Stream wirelessly from your computer to StickS3, then feed clean USB mic audio into your phone"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.2,text:"Computer streams audio wirelessly to StickS3 over Bluetooth"},{from:4.2,to:5.4,text:"Plug StickS3 into the phone with a USB-C cable"},{from:5.4,to:11.2,text:"Tap Record to capture clean USB mic audio right away"}],tooltips:{ble:"Bluetooth Control",usbMic:"USB Mic"}},{id:"usb-usb",duration:11.2,intro:{title:"USB Control · USB Mic",desc:"One USB cable connects StickS3 to your computer for simultaneous streaming and local recording"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:3.1,text:"Connect the computer and StickS3 with one USB cable"},{from:3.1,to:5.9,text:"Click Stream to send audio over USB into StickS3"},{from:5.9,to:11.2,text:"Click Record to capture the return USB mic on the same cable"}],tooltips:{usbCtrl:"USB Control",usbMic:"USB Mic"}},{id:"usb-bt",duration:11.2,intro:{title:"USB Control · Bluetooth Mic",desc:"Stream over USB into ESP32-S31 and feed audio wirelessly into your phone as a Bluetooth mic"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.2,text:"Connect ESP32-S31 via USB and start streaming audio"},{from:4.2,to:5.6,text:"Link the phone to ESP32-S31 as a Bluetooth mic"},{from:5.6,to:11.2,text:"Tap Record to capture clean audio over Bluetooth mic"}],tooltips:{usbCtrl:"USB Control",btMic:"Bluetooth Mic"}},{id:"multi-device",duration:11.5,intro:{title:"Multi-Device Simultaneous Stream",desc:"Stream one audio source over Bluetooth and USB to multiple boards and phones at the same time"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:3.6,text:"Connect StickS3 via Bluetooth and ESP32-S31 via USB together"},{from:3.6,to:5.6,text:"Start one stream — both hardware boards receive audio in sync"},{from:5.6,to:11.5,text:"Tap Record on both phones to capture clean mic input simultaneously"}],tooltips:{ble:"Bluetooth Control",usbCtrl:"USB Control",usbMic:"USB Mic",btMic:"Bluetooth Mic"}},{id:"offline",duration:15.6,intro:{title:"Offline Stream · Shake Preview",desc:"Download tracks to hardware, unplug from PC to stream directly to phone, and shake to preview"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:5,text:"Step 1: Download audio tracks to hardware from PC"},{from:5,to:7.7,text:"Step 2: Unplug PC, plug into phone, and tap Record"},{from:7.7,to:9.4,text:"Hold the side button while streaming to open settings"},{from:9.4,to:12.1,text:"Enable Speaker & Shake, then close settings"},{from:12.1,to:15.6,text:"Give a quick shake to preview audio on the speaker"}],tooltips:{download:"Download to Hardware",usbMic:"USB Mic",sideBtn:"Hold Side Button",screenMenu:"Enable Speaker & Shake",preview:"Shake to Preview"}},{id:"hid",duration:18.5,intro:{title:"HID Control",desc:"Microphone hardware and the app work together to control mute and answer incoming calls."},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:3.3,text:"This example connects StickS3 to the computer over USB"},{from:3.3,to:5.6,text:"An incoming call in the app also rings on StickS3"},{from:5.6,to:7.2,text:"Press the front button on StickS3 to tell the app to answer"},{from:7.2,to:8.8,text:"The app answers and sends the call status to StickS3"},{from:8.8,to:10.1,text:"Press the side button on StickS3 to mute the microphone in the app"},{from:10.1,to:12.5,text:"The app confirms mute. Both screens show a crossed-out microphone."},{from:12.5,to:16.3,text:"Unmute in the app. The mic indicator on StickS3 turns green again."},{from:16.3,to:18.5,text:"The app ends the call and StickS3 clears its call indicator"}]},{id:"agent",duration:11.2,intro:{title:"AI Agent Automation",desc:"Describe your task once and let your AI Agent drive micbridge CLI end to end"},subtitles:[{from:0,to:1.9,text:""},{from:1.9,to:4.4,text:"Ask your AI Agent — it runs CLI to connect StickS3"},{from:4.4,to:6.7,text:"The Agent starts Bluetooth streaming into StickS3"},{from:6.7,to:11.2,text:"Tap Record on the phone for hands-free clean capture"}],tooltips:{agent:"AI Agent",ble:"Bluetooth Control",usbMic:"USB Mic"}}],ui:{incomingCall:"Incoming call",inCall:"In call",hostTitle:"MicBridge",hostStreamBle:"Bluetooth · 16kHz Streaming",hostStreamUsb:"USB · 48kHz Streaming",hostStreamMulti:"Streaming to 2 devices",multiChip1:"StickS3 · BLE",multiChip2:"ESP32-S31 · USB",hostIdle:"Ready to connect",hostDownload:"Download to Hardware · Opus",windowStream:"Stream",windowStreamIdle:"Ready",windowStreamLive:"Streaming via USB",windowRecord:"Record",windowRecordIdle:"Ready to record",windowRecordLive:"Recording · USB Mic",phoneTitle:"Voice Memos",phoneLiveUsb:"Recording · USB Mic",phoneLiveBt:"Recording · BT Mic",phoneReadyUsb:"USB Mic Connected",phoneReadyBt:"Bluetooth Mic Ready",phoneIdle:"Waiting for mic",trackTitle:"sample-48k.wav",toastSpeakerOn:"扬声器已开启",agentHeader:"Claude Code · micbridge-cli",agentPrompt:"Connect StickS3 & stream sample.wav",agentStep1:"1. Scan & connect StickS3 (BLE)",agentStep2:"2. Stream 16kHz Opus audio",agentStep3:"3. Live · USB mic active"}};function z_(){return(new URLSearchParams(location.search).get("lang")||navigator.language||"zh").toLowerCase().startsWith("zh")?"zh":"en"}var k_=z_(),_t=k_==="zh"?O_:B_;function ws(e,t,n,i,s,r=s?"#ff3131":"#5adf5a"){if(e.save(),e.translate(t,n),e.scale(i,i),!s)e.rotate(-Math.PI/4);e.fillStyle=r,e.beginPath(),e.moveTo(-23,4),e.bezierCurveTo(-23,-14,23,-14,23,4),e.quadraticCurveTo(23,9,12,6),e.lineTo(10,0),e.quadraticCurveTo(0,-4,-10,0),e.lineTo(-12,6),e.quadraticCurveTo(-23,10,-23,4),e.fill(),e.restore()}function dc(e,t,n,i,s,r,a){if(e.save(),e.translate(t,n),e.scale(i,i),e.fillStyle=e.strokeStyle=r,e.lineWidth=4,e.lineCap="round",e.beginPath(),e.roundRect(-7,-18,14,24,7),e.fill(),e.beginPath(),e.arc(0,-3,13,0,Math.PI),e.moveTo(0,10),e.lineTo(0,17),e.moveTo(-6,17),e.lineTo(6,17),e.stroke(),s)e.beginPath(),e.moveTo(-15,-16),e.lineTo(15,15),e.strokeStyle=a,e.lineWidth=8,e.stroke(),e.strokeStyle=r,e.lineWidth=4,e.stroke();e.restore()}function Ka(e,t,n,i,s){e.beginPath(),e.fillStyle=s,e.arc(t,n,i,0,2*Math.PI),e.fill()}function lf(e,t,n,i){let{hostRing:s,hostOffHook:r,hostMuted:a}=t,o=384,c=s||r?150:240;e.save();let h=e.createLinearGradient(0,0,768,480);if(h.addColorStop(0,r?"#163f44":"#243e67"),h.addColorStop(1,"#101a2d"),e.fillStyle=h,e.fillRect(0,0,768,480),s)for(let u of[0,0.5]){let l=(n/1.5+u)%1;e.beginPath(),e.strokeStyle="rgba(164, 204, 255,"+(1-l)*0.75+")",e.lineWidth=5,e.arc(384,c,72+l*48,0,2*Math.PI),e.stroke()}if(Ka(e,384,c,67,r?"#3f8988":"#4a73aa"),e.save(),e.clip(),Ka(e,384,c-14,23,"#e8f2fc"),e.beginPath(),e.ellipse(384,c+59,49,39,0,0,2*Math.PI),e.fill(),e.restore(),s||r){if(e.textAlign="center",e.fillStyle="#fff",e.font='600 48px -apple-system,"PingFang SC",sans-serif',e.fillText(s?i.incomingCall:i.inCall,384,279),r)e.fillStyle="#c1ddd9",e.font="30px ui-monospace,Menlo,monospace",e.fillText("00:"+String(t.secondsInCall).padStart(2,"0"),384,322);let u=307,l=461,f=397,m=s?"#168459":a?"#a33349":"#335968";if(Ka(e,u,f,43,m),s)ws(e,u,f,1.13,!1,"#fff");else if(dc(e,u,f,1.23,a,"#fff",m),t.unmuteTap>0)e.beginPath(),e.arc(u,f,45+t.unmuteTap*20,0,2*Math.PI),e.lineWidth=5,e.strokeStyle="rgba(255,255,255,"+(1-t.unmuteTap)+")",e.stroke(),e.fillStyle="#fff",e.strokeStyle="#152234",e.lineWidth=3,e.beginPath(),e.moveTo(u+15,f+8),e.lineTo(u+21,f+42),e.lineTo(u+29,f+33),e.lineTo(u+41,f+29),e.closePath(),e.fill(),e.stroke();Ka(e,l,f,43,"#c54154"),ws(e,l,f,1.13,!0,"#fff")}e.restore()}function As(e,t){let n=document.createElement("canvas");n.width=e,n.height=t;let i=n.getContext("2d"),s=new ai(n);return s.colorSpace=Tn,s.anisotropy=8,{canvas:n,ctx:i,texture:s}}function at(e,t,n,i,s,r){e.beginPath(),e.roundRect(t,n,i,s,r)}function It(e,t,n){return e+(t-e)*n}function Rs(e){let t=[],n=new Set;return e.traverse((i)=>{if(!i.isMesh&&!i.isSprite)return;let s=Array.isArray(i.material)?i.material:[i.material];for(let r of s){if(!r||n.has(r))continue;n.add(r),t.push({mat:r,baseTransparent:Boolean(r.transparent),baseOpacity:r.opacity??1,baseDepthWrite:r.depthWrite??!0})}}),t}function mc(e,t,n){let i=Math.max(0,Math.min(1,n));if(e.visible=i>0.015,!e.visible)return;let s=i>=0.992;for(let r of t)if(s){if(r.mat.transparent!==r.baseTransparent)r.mat.transparent=r.baseTransparent,r.mat.needsUpdate=!0;r.mat.depthWrite=r.baseDepthWrite,r.mat.opacity=r.baseOpacity}else{if(!r.mat.transparent)r.mat.transparent=!0,r.mat.needsUpdate=!0;r.mat.depthWrite=!1,r.mat.opacity=r.baseOpacity*i}}function _r(e){let t=e.anchor;t.updateWorldMatrix(!0,!1);let n=t.matrixWorld,i=e.pos.clone().applyMatrix4(n),s=new He().getNormalMatrix(n),r=e.exit.clone().applyMatrix3(s).normalize(),a=e.thin.clone().applyMatrix3(s).normalize(),o=new R;n.decompose(new R,new wn,o);let c=(e.plugScale??0.8)*Math.max(0.5,(o.x+o.y+o.z)/3);return{pos:i,exit:r,thin:a,scale:c}}function pc(e,t=["#007aff00","#007aff77","#38bdf8ff","#e0f2feff"]){let n=document.createElement("canvas");n.width=256,n.height=16;let i=n.getContext("2d"),s=i.createLinearGradient(0,0,256,0);s.addColorStop(0,t[0]),s.addColorStop(0.22,t[0]),s.addColorStop(0.5,t[1]),s.addColorStop(0.66,t[2]),s.addColorStop(0.73,t[3]),s.addColorStop(0.8,t[0]),s.addColorStop(1,t[0]),i.fillStyle=s,i.fillRect(0,0,256,16);let r=new ai(n);return r.colorSpace=Tn,r.wrapS=_a,r.repeat.x=e,new Et({map:r,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1})}function cf(){let e=new Tt,t=Ni(0.22,0.074,0.032);t.holes.push(new ei(Ni(0.18,0.042,0.018).getPoints(20)));let n=new Xe(new li(t,{depth:0.16,bevelEnabled:!1}),st("#d0d6dd",0.94,0.2));return n.rotation.x=-Math.PI/2,e.add(n),Re(e,je([0.3,0.32,0.165],st("#262d36",0.12,0.42),0.042),0,-0.16,0),Re(e,new Xe(new oi(0.072,0.052,0.22,20),st("#2f3742",0.08,0.45)),0,-0.41,0),e}function hf(e,t,n){let i=t.clone().negate().normalize(),s=n.clone().addScaledVector(i,-n.dot(i));if(s.lengthSq()<0.00001)s.set(0,0,1);s.normalize();let r=new R().crossVectors(i,s).normalize();s.crossVectors(r,i).normalize();let a=new rt().makeBasis(r,i,s);e.quaternion.setFromRotationMatrix(a)}function xr({forwardColors:e=["#007aff00","#007aff77","#38bdf8ff","#e0f2feff"],returnColors:t=null,repeat:n=2.6,sag:i=0.4,mode:s="horizontal"}){let r=new Tt,a=cf(),o=cf();r.add(a,o);let c=st("#2a313b",0.16,0.42),h=new Xe(new Ct,c);r.add(h);let u=Rs(r),l=new Xe(new Ct,pc(n,e));r.add(l);let f=t?new Xe(new Ct,pc(n,t)):null;if(f)r.add(f);let m=null,g="";function _(d){if(!m)return new R;return m.getPoint(Math.max(0,Math.min(1,d)))}function p({portA:d,portB:E,insertionA:x=1,insertionB:M=1,opacity:P=1,flowOpacity:T=0,returnFlowOpacity:I=0,compact:D=!1,time:b=0}){let S=Math.max(0,Math.min(1,P));if(S<=0.015||!d||!E){r.visible=!1;return}r.visible=!0,mc(r,u,S);let C=Math.max(0,Math.min(1,x)),H=Math.max(0,Math.min(1,M)),U=(1-C)*0.56,B=(1-H)*0.56,V=d.pos.clone().addScaledVector(d.exit,U),z=E.pos.clone().addScaledVector(E.exit,B);a.position.copy(V),a.scale.setScalar(d.scale),hf(a,d.exit,d.thin),o.position.copy(z),o.scale.setScalar(E.scale),hf(o,E.exit,E.thin);let q=V.clone().addScaledVector(d.exit,0.5*d.scale),k=z.clone().addScaledVector(E.exit,0.5*E.scale),de=D?Math.min(i,0.12):i,he=[q.x,q.y,q.z,d.exit.x,d.exit.y,d.exit.z,k.x,k.y,k.z,E.exit.x,E.exit.y,E.exit.z,D?1:0].map((De)=>Math.round(De*200)).join(",");if(he!==g){g=he;let De=q.distanceTo(k),et,Ge;if(s==="toBottom"){let A=Math.max(0.8,Math.abs(k.x-q.x)),X=Math.max(0.8,Math.abs(q.y-k.y));if(D)et=Math.max(0.45,Math.min(0.85,A*0.28)),Ge=Math.max(0.42,Math.min(0.68,X*0.45));else et=Math.max(0.45,Math.min(0.95,A*0.26)),Ge=Math.max(1.25,Math.min(2.25,X*0.88))}else et=Math.max(0.55,Math.min(1.9,De*0.36)),Ge=Math.max(0.55,Math.min(1.9,De*0.36));let J=q.clone().addScaledVector(d.exit,et),pe=k.clone().addScaledVector(E.exit,Ge),ce=new xs(q,J,pe,k),ve=72,Ce=[];for(let A=0;A<=ve;A++){let X=A/ve,Z=ce.getPoint(X),K=Math.sin(Math.PI*X);Z.y-=de*K*K,Ce.push(Z)}let Q=new Ri(Ce);m=Q,h.geometry.dispose(),h.geometry=new Vn(Q,84,0.044,14,!1);let Pe=Ce.map((A)=>new R(A.x,A.y+(f?0.022:0),A.z+0.052));if(l.geometry.dispose(),l.geometry=new Vn(new Ri(Pe),84,0.021,10,!1),f){let A=Ce.map((X)=>new R(X.x,X.y-0.025,X.z+0.052));f.geometry.dispose(),f.geometry=new Vn(new Ri(A),84,0.021,10,!1)}}let Ie=Math.max(0,Math.min(1,T))*S;if(l.visible=Ie>0.015,l.visible)l.material.opacity=Ie,l.material.map.offset.x=-b*0.85;if(f){let De=Math.max(0,Math.min(1,I))*S;if(f.visible=De>0.015,f.visible)f.material.opacity=De,f.material.map.offset.x=b*0.85}}return{group:r,samplePoint:_,update:p}}function gc({color:e="#06b6d4",flowColors:t}){let n=new Tt,i=new Et({color:e,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),s=new Xe(new Ct,i),r=pc(2,t||["#06b6d400","#06b6d488","#38bdf8ff","#e0f2feff"]),a=new Xe(new Ct,r);n.add(s,a);let o=As(128,128),c=o.ctx;c.strokeStyle=e,c.lineWidth=10,c.lineJoin="round",c.lineCap="round",c.beginPath(),c.moveTo(40,40),c.lineTo(88,88),c.lineTo(64,112),c.lineTo(64,16),c.lineTo(88,40),c.lineTo(40,88),c.stroke(),o.texture.needsUpdate=!0;let h=new Ia(new or({map:o.texture,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}));h.scale.set(0.36,0.36,1),n.add(h);let u="",l=new R;function f({start:m,end:g,archHeight:_=1.45,drawProgress:p=1,opacity:d=1,flowOpacity:E=0,time:x=0}){let M=Math.max(0,Math.min(1,d)),P=Math.max(0,Math.min(1,p));if(M<=0.015||P<=0.015||!m||!g){n.visible=!1;return}n.visible=!0;let T=[m.x,m.y,m.z,g.x,g.y,g.z,_].map((U)=>Math.round(U*100)).join(",");if(T!==u){u=T;let U=new R(It(m.x,g.x,0.28),Math.max(m.y,g.y)+_,It(m.z,g.z,0.28)+0.18),B=new R(It(m.x,g.x,0.72),Math.max(m.y,g.y)+_,It(m.z,g.z,0.72)+0.18),V=new xs(m.clone(),U,B,g.clone());l.copy(V.getPoint(0.5)),h.position.set(l.x,l.y+0.34,l.z),s.geometry.dispose(),s.geometry=new Vn(V,84,0.014,10,!1),a.geometry.dispose(),a.geometry=new Vn(V,84,0.032,10,!1)}let I=s.geometry.index?s.geometry.index.count:0,D=60,b=Math.floor(I/D*P)*D;s.geometry.setDrawRange(0,b),a.geometry.setDrawRange(0,b),i.opacity=0.36*M;let S=Math.max(0,Math.min(1,(P-0.35)/0.45))*M;h.material.opacity=S;let C=0.28+0.08*S;h.scale.set(C,C,1);let H=Math.max(0,Math.min(1,E))*M;if(a.visible=H>0.015&&P>0.2,a.visible)r.opacity=H,r.map.offset.x=-x*0.78}return{group:n,getApex:()=>l.clone(),update:f}}function uf(){let e=As(420,220),t=new Et({map:e.texture,transparent:!0,depthWrite:!1,toneMapped:!1}),n=new Xe(new mn(3.1,1.62),t);function i(s,r){if(n.visible=r>0.015,!n.visible)return;let{ctx:a,texture:o}=e;a.clearRect(0,0,420,220),a.save(),a.globalAlpha=r;let c=[{y:110,amp:24,freq:0.065,speed:9,width:4.5,color:"#007aff",alpha:0.92},{y:110,amp:15,freq:0.082,speed:7.4,width:3.2,color:"#06b6d4",alpha:0.78},{y:110,amp:9,freq:0.11,speed:11.2,width:2.2,color:"#6366f1",alpha:0.65}];for(let h of c){a.save(),a.globalAlpha=r*h.alpha,a.strokeStyle=h.color,a.lineWidth=h.width,a.lineCap="round",a.beginPath();for(let u=148;u<=404;u+=4){let l=(u-148)/256,f=Math.sin(l*Math.PI),m=h.y+Math.sin(u*h.freq+s*h.speed)*h.amp*f;if(u===148)a.moveTo(u,m);else a.lineTo(u,m)}a.stroke(),a.restore()}a.save(),a.fillStyle="rgba(255, 255, 255, 0.92)",a.shadowColor="rgba(0, 122, 255, 0.22)",a.shadowBlur=18,a.beginPath(),a.arc(82,110,46,0,Math.PI*2),a.fill(),a.restore(),a.strokeStyle="rgba(0, 122, 255, 0.35)",a.lineWidth=2.5,a.beginPath(),a.arc(82,110,46,0,Math.PI*2),a.stroke(),a.save(),a.translate(60,88),a.scale(1.8333333333333333,1.8333333333333333),a.strokeStyle="#007aff",a.lineWidth=2.1,a.lineCap="round",a.lineJoin="round",a.stroke(new Path2D("M6 10a7 7 0 1 1 13 3.6a10 10 0 0 1 -2 2a8 8 0 0 0 -2 3a4.5 4.5 0 0 1 -6.8 1.4")),a.stroke(new Path2D("M10 10a3 3 0 1 1 5 2.2")),a.restore(),a.restore(),o.needsUpdate=!0}return{mesh:n,update:i}}function ff(){let e=new Tt,t=st("#dde3ec",0.9,0.26),n=st("#10141c",0.14,0.34),i=In([4.3,2.85,0.14],t,0.14,0.008);i.rotation.x=-Math.PI/2,Re(e,i,0,-1.28,0.45),Re(e,je([3.45,0.015,1.32],n,0.03),0,-1.202,0.05),Re(e,je([1.48,0.012,0.78],st("#c0c8d4",0.65,0.3),0.03),0,-1.202,1.15),Re(e,je([0.024,0.062,0.19],st("#181d25",0.2,0.45),0.014),2.152,-1.28,0.35);let s=new Tt;s.position.set(0,-1.21,-0.94),s.rotation.x=-0.11,e.add(s),Re(s,In([4.24,2.76,0.06],t,0.12,0.006),0,1.38,0),Re(s,en([4.08,2.62],n,0.08),0,1.38,0.038);let r=As(768,480),a=new Et({map:r.texture,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=en([3.92,2.45],a,0.055);o.position.set(0,1.38,0.072),s.add(o);let c=Rs(e),h={anchor:e,pos:new R(2.158,-1.28,0.35),exit:new R(1,0,0),thin:new R(0,1,0),plugScale:0.64};return{root:e,lid:s,screen:r,usbPort:h,fadeEntries:c}}function _c(){let e=new Tt,t=st("#ccd3de",0.92,0.22),n=st("#0c0f16",0.15,0.18);Re(e,In([1.82,3.68,0.2],t,0.3,0.012),0,0,0),Re(e,en([1.72,3.56],n,0.25),0,0,0.105);let i=As(380,780),s=new Et({map:i.texture,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),r=en([1.62,3.44],s,0.21);r.position.set(0,0,0.132),e.add(r),Re(e,en([0.48,0.13],new Et({color:"#050608"}),0.06),0,1.5,0.145),Re(e,je([0.24,0.028,0.08],st("#181d25",0.2,0.45),0.012),0,-1.845,0);let a=Rs(e),o={anchor:e,pos:new R(0,-1.854,0),exit:new R(0,-1,0),thin:new R(0,0,1),plugScale:0.72};return{root:e,screen:i,usbPort:o,fadeEntries:a}}function df(){let e=new Tt,t=st("#141e29",0.16,0.44),n=st("#d4dbe4",0.92,0.22),i=st("#d8b062",0.84,0.24);Re(e,In([3.5,1.84,0.13],t,0.13,0.01),0,0,0);for(let l of[-0.77,0.77])for(let f=0;f<15;f++)Re(e,je([0.075,0.075,0.18],i,0.008),-1.4+f*0.2,l,0.08);Re(e,je([1.18,1.06,0.17],n,0.03),-0.88,0,0.135);let s=As(256,220),r=s.ctx;r.fillStyle="#dde3ec",r.fillRect(0,0,256,220),r.fillStyle="#1e293b",r.font="700 32px -apple-system,sans-serif",r.fillText("ESP32-S31",36,104),r.font='600 22px -apple-system,"PingFang SC",sans-serif',r.fillStyle="#007aff",r.fillText("USB + BT Mic",52,146),s.texture.needsUpdate=!0,Re(e,en([1.08,0.96],new Et({map:s.texture,toneMapped:!1}),0.02),-0.88,0,0.235),Re(e,je([1.56,1.04,0.13],st("#0b0e15",0.1,0.35),0.04),0.7,0,0.115);let a=As(280,170);Re(e,en([1.44,0.92],new Et({map:a.texture,toneMapped:!1,polygonOffset:!0,polygonOffsetFactor:-2}),0.02),0.7,0,0.195),Re(e,je([0.24,0.36,0.15],n,0.025),-1.65,0,0.08),Re(e,je([0.04,0.26,0.08],st("#181d25",0.2,0.45),0.015),-1.76,0,0.08);let o=new Et({color:"#38bdf8"}),c=new Xe(new ur(0.068,16,16),o);c.position.set(-0.14,0.48,0.11),e.add(c);let h=Rs(e),u={anchor:e,pos:new R(-1.775,0,0.08),exit:new R(-1,0,0),thin:new R(0,0,1),plugScale:0.78};return{root:e,screen:a,ledMat:o,usbPort:u,fadeEntries:h}}function hi(e,{mode:t,call:n,activeBlend:i=0,recordBlend:s=0,streamTap:r=0,recordTap:a=0,progress:o=0,time:c=0,subtitle:h,ui:u}){let{ctx:l,texture:f}=e,m=768,g=480,_=Math.max(0,Math.min(1,i)),p=Math.max(0,Math.min(1,s));if(t==="hid")lf(l,n,c,u);else if(t==="agent"){let d=l.createLinearGradient(0,0,768,480);d.addColorStop(0,"#0f1320"),d.addColorStop(1,"#181e32"),l.fillStyle=d,l.fillRect(0,0,768,480),l.fillStyle="rgba(255,255,255,0.06)",l.fillRect(0,0,768,48);for(let[B,V]of["#ff5f56","#ffbd2e","#27c93f"].entries())l.fillStyle=V,l.beginPath(),l.arc(28+B*20,24,6.5,0,Math.PI*2),l.fill();l.fillStyle="#e2e8f0",l.font='600 20px -apple-system,"PingFang SC",sans-serif',l.fillText(u.agentHeader,104,31);let E=Math.sin(c*7.5)*6,x=Math.sin(c*2.2)>0.94,M=148,P=224+E,T=16,I=l.createRadialGradient(M,P,12,M,P,115);I.addColorStop(0,"rgba(217, 119, 87, 0.34)"),I.addColorStop(1,"rgba(217, 119, 87, 0)"),l.fillStyle=I,l.beginPath(),l.arc(M,P,115,0,Math.PI*2),l.fill(),l.fillStyle="#da7756",at(l,M-4.5*T,P-2.5*T,9*T,5*T,8),l.fill();let D=Math.round(Math.sin(c*10)*4);at(l,M-5.6*T,P-0.8*T+D,1.3*T,2.2*T,4),l.fill(),at(l,M+4.3*T,P-0.8*T-D,1.3*T,2.2*T,4),l.fill();let b=Math.round(Math.sin(c*9)*3);for(let[B,V]of[-3.6,-1.6,0.8,2.8].entries()){let z=B%2===0?b:-b;at(l,M+V*T,P+2.3*T+z,0.95*T,1.7*T,3),l.fill()}l.fillStyle="#0f1320";let S=x?4:1.15*T,C=x?P-0.4*T:P-1*T;l.fillRect(M-2.4*T,C,0.9*T,S),l.fillRect(M+1.5*T,C,0.9*T,S);let H=0.7+0.3*Math.sin(c*6);l.save(),l.translate(M+4.5*T,P-3.6*T),l.scale(H,H),l.fillStyle="#fbbf24",l.beginPath(),l.moveTo(0,-16),l.lineTo(4,-4),l.lineTo(16,0),l.lineTo(4,4),l.lineTo(0,16),l.lineTo(-4,4),l.lineTo(-16,0),l.lineTo(-4,-4),l.closePath(),l.fill(),l.restore(),l.fillStyle="#f8fafc",l.font='700 20px -apple-system,"PingFang SC",sans-serif',l.textAlign="center",l.fillText("AI Agent",M,344),l.fillStyle="#38bdf8",l.font="600 16px ui-monospace,Menlo,monospace",l.fillText("micbridge-cli",M,372),l.textAlign="start",l.fillStyle="rgba(218, 119, 86, 0.20)",at(l,294,78,444,74,18),l.fill(),l.strokeStyle="rgba(218, 119, 86, 0.50)",l.lineWidth=1.8,l.stroke(),l.fillStyle="#fff7ed",l.font='600 21px -apple-system,"PingFang SC",sans-serif',l.fillText(u.agentPrompt,316,123),[{at:0.24,doneAt:0.46,text:u.agentStep1},{at:0.44,doneAt:0.66,text:u.agentStep2},{at:0.64,doneAt:0.74,text:u.agentStep3}].forEach((B,V)=>{let z=180+V*82,q=o>=B.at,k=o>=B.doneAt;l.fillStyle=k?"rgba(16, 185, 129, 0.16)":q?"rgba(56, 189, 248, 0.14)":"rgba(255,255,255,0.04)",at(l,294,z,444,62,16),l.fill(),l.strokeStyle=k?"rgba(52, 211, 153, 0.42)":q?"rgba(56, 189, 248, 0.35)":"rgba(255,255,255,0.08)",l.lineWidth=1.4,l.stroke(),l.fillStyle=k?"#34d399":q?"#38bdf8":"#64748b",l.font='700 20px -apple-system,"PingFang SC",sans-serif',l.fillText(k?"✓":q?"●":"○",316,z+38),l.fillStyle=q?"#f8fafc":"#64748b",l.font='600 19px -apple-system,"PingFang SC",sans-serif',l.fillText(B.text,348,z+38)})}else if(t==="dual-usb"){let d=l.createLinearGradient(0,0,768,480);d.addColorStop(0,"#eaf2ff"),d.addColorStop(1,"#dde8fd"),l.fillStyle=d,l.fillRect(0,0,768,480),l.fillStyle="rgba(255,255,255,0.75)",l.fillRect(0,0,768,34),l.fillStyle="#0f172a",l.font='700 15px -apple-system,"PingFang SC",sans-serif',l.fillText("MicBridge",22,22),l.save(),l.fillStyle="#ffffff",l.shadowColor="rgba(15, 23, 42, 0.10)",l.shadowBlur=18,l.shadowOffsetY=6,at(l,24,54,348,398,22),l.fill(),l.restore(),l.strokeStyle=_>0.2?`rgba(0, 122, 255, ${0.15+0.4*_})`:"rgba(148, 163, 184, 0.25)",l.lineWidth=2,at(l,24,54,348,398,22),l.stroke();for(let[D,b]of["#ff5f56","#ffbd2e","#27c93f"].entries())l.fillStyle=b,l.beginPath(),l.arc(48+D*18,78,5.5,0,Math.PI*2),l.fill();l.fillStyle="#0f172a",l.font='800 32px -apple-system,"PingFang SC",sans-serif',l.fillText(u.windowStream,48,134),l.fillStyle=_>0.3?`rgba(0, 122, 255, ${0.12*_})`:"rgba(148, 163, 184, 0.14)",at(l,48,152,210,34,17),l.fill(),l.fillStyle=_>0.3?"#007aff":"#64748b",l.font='600 16px -apple-system,"PingFang SC",sans-serif',l.fillText(_>0.3?`● ${u.windowStreamLive}`:`○ ${u.windowStreamIdle}`,64,175);for(let D=0;D<20;D++){let b=0.2+0.74*Math.abs(Math.sin(D*0.48+c*5.2)),C=It(0.06,b,_)*136;l.fillStyle=_>0.15?`rgba(0, 122, 255, ${It(0.35,1,_)})`:"#cbd5e1",at(l,50+D*15,290-C/2,9,Math.max(8,C),4.5),l.fill()}let E=1-0.12*Math.sin(r*Math.PI);if(l.save(),l.translate(198,404),l.scale(E,E),l.fillStyle=_>0.35?"#007aff":"#e2e8f0",at(l,-64,-22,128,44,22),l.fill(),l.fillStyle=_>0.35?"#ffffff":"#334155",l.font='700 17px -apple-system,"PingFang SC",sans-serif',l.textAlign="center",l.fillText(_>0.35?`❚❚ ${u.windowStream}`:`▶ ${u.windowStream}`,0,6),l.textAlign="start",l.restore(),r>0.01&&r<0.99)l.save(),l.strokeStyle=`rgba(0, 122, 255, ${(1-r)*0.85})`,l.lineWidth=4,l.beginPath(),l.arc(198,404,18+r*40,0,Math.PI*2),l.stroke(),l.fillStyle=`rgba(0, 122, 255, ${(1-r)*0.35})`,l.beginPath(),l.arc(198,404,14,0,Math.PI*2),l.fill(),l.restore();l.save(),l.fillStyle="#0f172a",l.shadowColor="rgba(15, 23, 42, 0.18)",l.shadowBlur=18,l.shadowOffsetY=6,at(l,396,54,348,398,22),l.fill(),l.restore(),l.strokeStyle=p>0.2?`rgba(52, 211, 153, ${0.18+0.48*p})`:"rgba(255, 255, 255, 0.10)",l.lineWidth=2,at(l,396,54,348,398,22),l.stroke();for(let[D,b]of["#ff5f56","#ffbd2e","#27c93f"].entries())l.fillStyle=b,l.beginPath(),l.arc(420+D*18,78,5.5,0,Math.PI*2),l.fill();l.fillStyle="#f8fafc",l.font='800 32px -apple-system,"PingFang SC",sans-serif',l.fillText(u.windowRecord,420,134),l.fillStyle=p>0.3?`rgba(16, 185, 129, ${0.22*p})`:"rgba(255, 255, 255, 0.08)",at(l,420,152,240,34,17),l.fill(),l.fillStyle=p>0.3?"#34d399":"#94a3b8",l.font='600 16px -apple-system,"PingFang SC",sans-serif',l.fillText(p>0.3?`● ${u.windowRecordLive}`:`○ ${u.windowRecordIdle}`,436,175);for(let D=0;D<20;D++){let b=0.2+0.74*Math.abs(Math.sin(D*0.5-c*5.2)),C=It(0.06,b,p)*136;l.fillStyle=p>0.15?`rgba(52, 211, 153, ${It(0.35,1,p)})`:"#334155",at(l,422+D*15,290-C/2,9,Math.max(8,C),4.5),l.fill()}let x=570,M=404,P=1-0.14*Math.sin(a*Math.PI);l.save(),l.translate(x,M),l.scale(P,P),l.strokeStyle="rgba(255, 255, 255, 0.88)",l.lineWidth=3.5,l.beginPath(),l.arc(0,0,26,0,Math.PI*2),l.stroke();let T=It(40,20,p),I=It(20,5,p);if(l.fillStyle="#ff453a",at(l,-T/2,-T/2,T,T,I),l.fill(),l.restore(),a>0.01&&a<0.99)l.save(),l.strokeStyle=`rgba(255, 255, 255, ${(1-a)*0.92})`,l.lineWidth=4,l.beginPath(),l.arc(x,M,20+a*44,0,Math.PI*2),l.stroke(),l.fillStyle=`rgba(255, 255, 255, ${(1-a)*0.35})`,l.beginPath(),l.arc(x,M,14,0,Math.PI*2),l.fill(),l.restore()}else{let d=l.createLinearGradient(0,0,768,480);if(d.addColorStop(0,"#f3f7ff"),d.addColorStop(1,"#e7effe"),l.fillStyle=d,l.fillRect(0,0,768,480),l.fillStyle="rgba(255,255,255,0.92)",at(l,28,24,712,56,28),l.fill(),l.fillStyle="#007aff",at(l,46,37,30,30,9),l.fill(),l.fillStyle="#0f172a",l.font='700 22px -apple-system,"PingFang SC",sans-serif',l.fillText(u.hostTitle,88,60),l.fillStyle=_>0.3?"#007aff":"#64748b",l.font='600 18px -apple-system,"PingFang SC",sans-serif',l.fillText(h||(_>0.3?u.hostStreamBle:u.hostIdle),240,60),t==="download"){l.fillStyle="#ffffff",at(l,28,102,712,346,28),l.fill(),l.fillStyle="#0f172a",l.font='700 24px -apple-system,"PingFang SC",sans-serif',l.fillText(u.hostDownload,58,166),l.fillStyle="#e2e8f0",at(l,58,214,652,30,15),l.fill();let E=l.createLinearGradient(58,0,710,0);E.addColorStop(0,"#007aff"),E.addColorStop(1,"#06b6d4"),l.fillStyle=E,at(l,58,214,Math.max(30,652*Math.min(1,o)),30,15),l.fill(),l.fillStyle="#007aff",l.font="700 44px -apple-system,sans-serif",l.fillText(`${Math.round(Math.min(1,o)*100)}%`,58,326)}else if(t==="multi"){l.fillStyle="#ffffff",at(l,28,102,712,346,28),l.fill();let E=[{x:54,text:`● ${u.multiChip1}`,bg:"rgba(6, 182, 212, 0.14)",fg:"#0284c7"},{x:318,text:`● ${u.multiChip2}`,bg:"rgba(99, 102, 241, 0.14)",fg:"#4f46e5"}];for(let x of E)l.fillStyle=x.bg,at(l,x.x,126,246,42,21),l.fill(),l.fillStyle=x.fg,l.font='700 18px -apple-system,"PingFang SC",sans-serif',l.fillText(x.text,x.x+20,154);for(let x=0;x<40;x++){let M=0.22+0.72*Math.abs(Math.sin(x*0.42+c*4.8)*Math.cos(x*0.16-c*2.1)),T=It(0.06,M,_)*168;l.fillStyle=_>0.15?`rgba(0, 122, 255, ${It(0.35,1,_)})`:"#cbd5e1",at(l,58+x*16.4,316-T/2,9.5,Math.max(8,T),4.5),l.fill()}}else{l.fillStyle="#ffffff",at(l,28,102,712,346,28),l.fill(),l.fillStyle="#334155",l.font='600 22px -apple-system,"PingFang SC",sans-serif',l.fillText(u.trackTitle,58,154);for(let E=0;E<40;E++){let x=0.22+0.72*Math.abs(Math.sin(E*0.42+c*4.8)*Math.cos(E*0.16-c*2.1)),P=It(0.06,x,_)*175;l.fillStyle=_>0.15?`rgba(0, 122, 255, ${It(0.35,1,_)})`:"#cbd5e1",at(l,58+E*16.4,294-P/2,9.5,Math.max(8,P),4.5),l.fill()}}}f.needsUpdate=!0}function Fi(e,{activeBlend:t=0,micConnected:n=!1,tapPulse:i=0,bluetoothMic:s=!1,time:r,ui:a}){let{ctx:o,texture:c}=e,h=380,u=780,l=Math.max(0,Math.min(1,t)),f=Math.max(0,Math.min(1,i));o.fillStyle="#0c0f16",o.fillRect(0,0,380,780),o.fillStyle="#ffffff",o.font='700 26px -apple-system,"PingFang SC",sans-serif',o.fillText(a.phoneTitle,30,124);let m=l>0.3?s?"#818cf8":"#34d399":n?"#38bdf8":"#94a3b8";o.fillStyle=l>0.3?s?`rgba(99,102,241,${0.22*l})`:`rgba(16,185,129,${0.2*l})`:n?"rgba(56, 189, 248, 0.16)":"rgba(255,255,255,0.08)",at(o,28,152,324,48,24),o.fill(),o.fillStyle=m,o.font='600 19px -apple-system,"PingFang SC",sans-serif';let g=l>0.3?`● ${s?a.phoneLiveBt:a.phoneLiveUsb}`:n?`● ${s?a.phoneReadyBt:a.phoneReadyUsb}`:`○ ${a.phoneIdle}`;o.fillText(g,48,183),o.fillStyle="rgba(255,255,255,0.05)",at(o,24,234,332,344,28),o.fill();for(let M=0;M<28;M++){let P=0.22+0.72*Math.abs(Math.sin(M*0.55-r*5.6)),I=It(0.05,P,l)*230;o.fillStyle=l>0.15?`rgba(255, 69, 58, ${It(0.35,1,l)})`:"#334155",at(o,44+M*10.6,406-I/2,5.5,Math.max(8,I),2.5),o.fill()}let _=190,p=672,d=1-0.14*Math.sin(f*Math.PI);o.save(),o.translate(_,p),o.scale(d,d),o.strokeStyle="rgba(255, 255, 255, 0.90)",o.lineWidth=5,o.beginPath(),o.arc(0,0,42,0,Math.PI*2),o.stroke();let E=It(66,32,l),x=It(33,8,l);if(o.fillStyle="#ff453a",at(o,-E/2,-E/2,E,E,x),o.fill(),o.restore(),f>0.01&&f<0.99)o.save(),o.strokeStyle=`rgba(255, 255, 255, ${(1-f)*0.95})`,o.lineWidth=5,o.beginPath(),o.arc(_,p,32+f*66,0,Math.PI*2),o.stroke(),o.fillStyle=`rgba(255, 255, 255, ${(1-f)*0.42})`,o.beginPath(),o.arc(_,p,22,0,Math.PI*2),o.fill(),o.restore();c.needsUpdate=!0}function xc(e,{usbConnected:t,btConnected:n,streamBlend:i=0,time:s}){let{ctx:r,texture:a}=e,o=280,c=170,h=Math.max(0,Math.min(1,i));r.fillStyle="#050810",r.fillRect(0,0,280,170),r.fillStyle=t?"#38bdf8":"#64748b",r.font='700 21px -apple-system,"PingFang SC",sans-serif',r.fillText(t?"USB ●":"USB ○",20,38),r.fillStyle=n?"#818cf8":"#64748b",r.fillText(n?"BT Mic ●":"BT Mic ○",120,38);for(let u=0;u<18;u++){let l=0.22+0.75*Math.abs(Math.sin(u*0.58-s*6.4)),m=It(0.06,l,h)*76;r.fillStyle=h>0.15?`rgba(56, 189, 248, ${It(0.3,1,h)})`:"#1e293b",r.fillRect(20+u*13.5,146-m,8,Math.max(5,m))}a.needsUpdate=!0}var yc={" ":[8,"00000000000000000000000000000000"],"!":[8,"00000000080808080808080008080000"],'"':[8,"00002222222200000000000000000000"],"#":[8,"000000001212127e24247e4848480000"],$:[8,"00000000083e4948380e09493e080000"],"%":[8,"00000000314a4a340808162929460000"],"&":[8,"000000001c2222141829454246390000"],"'":[8,"00000808080800000000000000000000"],"(":[8,"00000004080810101010101008080400"],")":[8,"00000020101008080808080810102000"],"*":[8,"00000000000008492a1c2a4908000000"],"+":[8,"0000000000000808087f080808000000"],",":[8,"00000000000000000000000018080810"],"-":[8,"0000000000000000003c000000000000"],".":[8,"00000000000000000000000018180000"],"/":[8,"00000000020204080810102040400000"],"0":[8,"00000000182442464a52624224180000"],"1":[8,"000000000818280808080808083e0000"],"2":[8,"000000003c4242020c102040407e0000"],"3":[8,"000000003c4242021c020242423c0000"],"4":[8,"00000000040c142444447e0404040000"],"5":[8,"000000007e4040407c020202423c0000"],"6":[8,"000000001c2040407c424242423c0000"],"7":[8,"000000007e0202040404080808080000"],"8":[8,"000000003c4242423c424242423c0000"],"9":[8,"000000003c4242423e02020204380000"],":":[8,"00000000000018180000001818000000"],";":[8,"00000000000018180000001808081000"],"<":[8,"00000000000204081020100804020000"],"=":[8,"000000000000007e0000007e00000000"],">":[8,"00000000004020100804081020400000"],"?":[8,"000000003c4242020408080008080000"],"@":[8,"000000001c224a565252524e201e0000"],A:[8,"0000000018242442427e424242420000"],B:[8,"000000007c4242427c424242427c0000"],C:[8,"000000003c42424040404042423c0000"],D:[8,"00000000784442424242424244780000"],E:[8,"000000007e4040407c404040407e0000"],F:[8,"000000007e4040407c40404040400000"],G:[8,"000000003c424240404e4242463a0000"],H:[8,"00000000424242427e42424242420000"],I:[8,"000000003e08080808080808083e0000"],J:[8,"000000001f0404040404044444380000"],K:[8,"00000000424448506060504844420000"],L:[8,"000000004040404040404040407e0000"],M:[8,"00000000424266665a5a424242420000"],N:[8,"0000000042626252524a4a4646420000"],O:[8,"000000003c42424242424242423c0000"],P:[8,"000000007c4242427c40404040400000"],Q:[8,"000000003c4242424242425a663c0300"],R:[8,"000000007c4242427c48444442420000"],S:[8,"000000003c424240300c0242423c0000"],T:[8,"000000007f0808080808080808080000"],U:[8,"000000004242424242424242423c0000"],V:[8,"00000000414141222222141408080000"],W:[8,"00000000424242425a5a666642420000"],X:[8,"00000000424224241818242442420000"],Y:[8,"00000000414122221408080808080000"],Z:[8,"000000007e02020408102040407e0000"],"[":[8,"0000000e080808080808080808080e00"],"\\":[8,"00000000404020101008080402020000"],"]":[8,"00000070101010101010101010107000"],"^":[8,"00001824420000000000000000000000"],_:[8,"00000000000000000000000000007f00"],"`":[8,"00201008000000000000000000000000"],a:[8,"0000000000003c42023e4242463a0000"],b:[8,"0000004040405c6242424242625c0000"],c:[8,"0000000000003c4240404040423c0000"],d:[8,"0000000202023a4642424242463a0000"],e:[8,"0000000000003c42427e4040423c0000"],f:[8,"0000000c1010107c1010101010100000"],g:[8,"0000000000023a44444438203c42423c"],h:[8,"0000004040405c624242424242420000"],i:[8,"000000080800180808080808083e0000"],j:[8,"0000000404000c040404040404044830"],k:[8,"00000040404044485060504844420000"],l:[8,"000000180808080808080808083e0000"],m:[8,"00000000000076494949494949490000"],n:[8,"0000000000005c624242424242420000"],o:[8,"0000000000003c4242424242423c0000"],p:[8,"0000000000005c6242424242625c4040"],q:[8,"0000000000003a4642424242463a0202"],r:[8,"0000000000005c624240404040400000"],s:[8,"0000000000003c4240300c02423c0000"],t:[8,"000000001010107c10101010100c0000"],u:[8,"000000000000424242424242463a0000"],v:[8,"00000000000042424224242418180000"],w:[8,"00000000000041494949494949360000"],x:[8,"00000000000042422418182442420000"],y:[8,"0000000000004242424242261a02023c"],z:[8,"0000000000007e0204081020407e0000"],"{":[8,"0000000c10100808102010080810100c"],"|":[8,"00000808080808080808080808080808"],"}":[8,"00000030080810100804081010080830"],"~":[8,"00000031494600000000000000000000"],"←":[8,"0000000000000010207f201000000000"],"→":[8,"000000000000000804fe040800000000"],"一":[16,"0000000000000000000000000000fffe00000000000000000000000000000000"],"下":[16,"0000fffe02000200020002000240022002100208020802000200020002000200"],"不":[16,"00007ffc00800080010001000340052009101108210441048100010001000100"],"中":[16,"01000100010001003ff8210821082108210821083ff821080100010001000100"],"主":[16,"0200010000007ffc01000100010001003ff801000100010001000100fffe0000"],"于":[16,"00003ff80100010001000100fffe010001000100010001000100010005000200"],"产":[16,"020001007ffc00000820042004403ffe20002000200020002000400040008000"],"件":[16,"082008200920112011fc322032205420902017fe102010201020102010201020"],"会":[16,"010001000280044008203018cfe6000000007ffc02000400082010103ff81008"],"低":[16,"0808083c0be0122012203220322053fe9220121012101212120a128a13261212"],"体":[16,"084008400840104017fc304030e050e091501150124815f41842104010401040"],"余":[16,"0100010002800440082010102fe8c10601003ff8010011101108210445040200"],"侧":[16,"100417c414442454255465546554a55425542554255421042284224424142808"],"停":[16,"1080104017fc200023f8620863f8a0002ffe280223f820402040204021402080"],"储":[16,"1020102018fa2424242861fe6020bc4024fc25442644247c25442644247c2044"],"克":[16,"01000100fffe010001003ff82008200820083ff804400440084010422042c03e"],"关":[16,"10100810082000003ff8010001000100fffe010002800280044008203018c006"],"出":[16,"0100010021082108210821083ff801080100010041044104410441047ffc0004"],"分":[16,"00400440042008201010200840049fe204200420042008200820102021404080"],"切":[16,"1000100011fc104410441e44f044104410441244144418841084010402280410"],"列":[16,"00047f84080408241f2411242124212452248a24042404240804100420144008"],"剩":[16,"070278020802ff822a122a92eb122a926a92a9921c122a1249028882080a0804"],"动":[16,"004000407c40004001fc0044fe4420442044208448844484fd04450402280410"],"助":[16,"00207c204420442044fc7c24442444247c244424442444444e44f08401280210"],"单":[16,"1010082004403ff8210821083ff8210821083ff801000100fffe010001000100"],"占":[16,"01000100010001fe01000100010001003ff8200820082008200820083ff82008"],"压":[16,"00003ffe200020802080208020802ffc2080208020902088208840805ffe8000"],"发":[16,"01001110110822003ffc0200040007f80a080908111010a0204040a003181c06"],"可":[16,"00007ffe001000101f10111011101110111011101f1011100010001000500020"],"号":[16,"00001ff01010101010101ff00000fffe080010001ff000100010001000a00040"],"同":[16,"00003ffc200420042ff42004200427e424242424242427e42424200420142008"],"向":[16,"0200040008007ffc4004400447c4444444444444444447c44444400440144008"],"启":[16,"010000801ffc1004100410041ffc10001000100017fc24042404440487fc0404"],"品":[16,"00001ff010101010101010101ff0000000007c7c44444444444444447c7c4444"],"器":[16,"00003e7c224422443e7c01200110fffe02800c603018c0063e7c224422443e7c"],"噪":[16,"03f80208f20893f8900097bc94a494a497bc9040fffe91600250044818460040"],"回":[16,"00003ffc2004200427e42424242424242424242427e4200420043ffc20040000"],"固":[16,"00007ffc410441045ff4410441044fe44824482448244fe4482440047ffc4004"],"场":[16,"200023f0202020402080f90023fc21242124212422243a44e444488401280210"],"型":[16,"00047f84122412241224ffa4122422042214410881003ff801000100fffe0000"],"境":[16,"2080204023f82110f8a027fe200023f8220823f822083bf8e120412202220c1e"],"声":[16,"01000100fffe01007ffc00003ff8210821083ff8200020002000400040008000"],"复":[16,"100010001ffc20005ff090101ff010101ff004000ff01820644003801c70e00e"],"外":[16,"10401040104010403e40226042504248a4441444084008401040204040408040"],"多":[16,"0200020007f008203840048003400c8071f802080c103220014001800e007000"],"存":[16,"04000400fffe0800080013f810103020504097fe104010401040104011401080"],"定":[16,"020001007ffe4002800400003ff801000100110011f811001100290047fe8000"],"室":[16,"020001007ffe400280043ff8040008201ff0011001003ff801000100fffe0000"],"容":[16,"020001007ffe4002882411102288044008203018dff61010101010101ff01010"],"小":[16,"0100010001000100010011101108110421042102410281020100010005000200"],"屏":[16,"00003ff8200820083ff8241022202ff8222022203ffc22204220442084200820"],"已":[16,"00003ff0001000100010201020103ff02000200020002004200420041ffc0000"],"布":[16,"020002000200fffe0400090011003ff851089108110811081128111001000100"],"帮":[16,"0800087cff4808507e480844ff54104820404100bff821082108212821100100"],"序":[16,"010000803ffe200023f8201020a020402ffe2042204420404040404081400080"],"度":[16,"010000803ffe222022203ffc2220222023e020002ff02410422041c08630380e"],"开":[16,"00007ffc08200820082008200820fffe08200820082008201020102020204020"],"录":[16,"00003ff0001000101ff000100010fffe010021081190056009203118c5060200"],"形":[16,"00007f8412041208121012221202ffc412081210122212022204220842108260"],"快":[16,"10401040104013f8184854485048504897fe104010a010a01110111012081406"],"总":[16,"10100820044000001ff01010101010101ff01010010008844892481287f00000"],"恢":[16,"10401040104013fe188054905090511291521154129012281428104410841102"],"慢":[16,"23f8220823f83208abf8a000a7fca4a424a427fc200023f8211020e023182c06"],"或":[16,"004800440040fffe004000403e442244224422283e2800120732784a20860302"],"户":[16,"0200010001001ff810081008100810081ff81008100010001000200020004000"],"扬":[16,"100011f810101020fc40108011fe149218923092d11211221222144250942108"],"抗":[16,"10801040104013fcfc00100011f0151019103110d110111211121212520e2400"],"拾":[16,"1020102010501088fd04120211fc1400180031fcd10411041104110451fc2104"],"按":[16,"10401020102013fefa02144410401bfe3088d088110810d01020105050882304"],"换":[16,"1080108010f81108fa1015fc112419243124d12417fe10501050108851042602"],"摇":[16,"1008103c13c01004fa44112811fc1a203020d3fe102011241124112451fc2004"],"播":[16,"207827c022482150fbfc215022482c0633f8e248224823f822482248a3f84208"],"放":[16,"204010400040fe8020fe21083e88248824882450245024204450548889040202"],"方":[16,"020001000100fffe04000400040007f004100410041008100810101020a04040"],"时":[16,"000800087c08440845fe440844087c0844884448444844087c08440800280010"],"暂":[16,"100cfef0208048807efe08880e88f9084a081ff8101010101ff0101010101ff0"],"有":[16,"02000200fffe040004000ff0081018102ff0481088100ff00810081008500820"],"本":[16,"01000100010001007ffc0380054005400920111021084fe48102010001000100"],"机":[16,"100011f011101110fd10111031103910551055109110111211121212120e1400"],"样":[16,"1104108410881000fbfe1020302039fc5420502093fe10201020102010201020"],"步":[16,"0100010011f8110011001100fffe0100010011081110212040c003001c00e000"],"永":[16,"0200010000801f00010401087d9005a005400940092011102108c10605000200"],"没":[16,"000021f01110111081104210540e180013f82208e108211020a0204021b00e0e"],"波":[16,"00202020102013fe822242244a200bfc12841288e24822502220245024880906"],"测":[16,"000427c414441454855445544554155415542554e55421042284224424140808"],"滚":[16,"0080204017fc111082484484412013f010102088e15023202510294821860100"],"熄":[16,"1020104011fc150459fc510451fc910411fc1040102028a4268a428a44788000"],"片":[16,"004010401040104010401ffc1000100010001fe0102010201020202020204020"],"版":[16,"0808481c49e0490049007dfc41444144794449284928491049104a284a448c82"],"率":[16,"020001007ffc020044442f88111022484fe400200100fffe0100010001000100"],"环":[16,"00000000fdfe10101010102010207c6810a41122122210201c20e02040200020"],"现":[16,"000001fcfd0411041124112411247d2411241154105010901c90e1124212040e"],"用":[16,"00003ff82108210821083ff82108210821083ff8210821082108410841288010"],"电":[16,"0100010001003ff82108210821083ff82108210821083ff8210a0102010200fe"],"确":[16,"00400040fc7c1084110822fe3c92649264fea492249224fe3c922512210a0204"],"离":[16,"02000100fffe00001450139014501ff001007ffc420444444fe4442440144008"],"移":[16,"08201c20f07c10841148fc30102030483990543e544291a41018101010601180"],"空":[16,"020001007ffe400288241010200800001ff0010001000100010001007ffc0000"],"立":[16,"02000100010000007ffc000000101010082008200440044004800000fffe0000"],"等":[16,"20403f7e4890850801003ff801000100fffe000000207ffc0820042004a00040"],"线":[16,"105010482040245c45e0f840105e23e04044fc48403000221c52e08a43060002"],"缩":[16,"2040202027fe44025100f1fe221026204a7cf2444244027c3244c244027c0244"],"翻":[16,"0e00f1dc92445444ff5438cc544482447c4c54d455647c44544454447d544488"],"自":[16,"0100020004001ff01010101010101ff0101010101ff01010101010101ff01010"],"芯":[16,"08200820fffe0820082002000100008004082404240244028410041003f00000"],"街":[16,"1100110027dc4100810017c0203e6108a10827c82108210821c82e0824282010"],"表":[16,"010001007ffc010001003ff801000100fffe0500088818502820c9180a060c00"],"认":[16,"004020401040104000400040f040104010a010a010a015101910120804040802"],"议":[16,"008020481248120802080110f110111010a010a01040144018a0111002080c06"],"试":[16,"002820241024102007fe0020f02017e0112011101110151019ca170a02060002"],"话":[16,"0008203c11e01020002003fef0201020102011fc110411041504190411fc0104"],"轨":[16,"208020802080fc8043f050909090fc90109010901c90f09251121112120e1400"],"输":[16,"204020a02110fa0825f6400053c49254fa5413d41a54f25453d41244125412c8"],"返":[16,"0008203c13c01200020003fcf204128812501220125014881504280047fe0000"],"选":[16,"00402240124013f804400040f7fc11201120112012241224141c280047fe0000"],"通":[16,"000047f8201021a0004007fce444244427fc2444244427fc2444245454088ffe"],"速":[16,"0040204017fc104003f80248f24813f810e01150124814441040280047fe0000"],"道":[16,"02082110100017fc008003f8f20813f8120813f8120813f81208280047fe0000"],"采":[16,"001000f83f00020011100910082001007ffc03800540092011102108c1060100"],"量":[16,"00001ff010101ff01010fffe00001ff011101ff011101ff001001ff001007ffc"],"钟":[16,"102010203c20202041fcbd2411241124fd2411fc112410201420182010200020"],"锁":[16,"102011243ca420a84020bdfc11041124fd241124112411241450188811040202"],"键":[16,"201020103b7c211441fe7a14a27c2710f97c251025fe22102a10350028fe0000"],"长":[16,"0800081008200840088009000800fffe0a0009000880084009200a180c060800"],"闭":[16,"200017fc0004408440845ff44084418442844484488450844284410440144008"],"间":[16,"200013fc1004400447c444444444444447c444444444444447c4400440144008"],"音":[16,"020001003ff8000008200440fffe00001ff0101010101ff0101010101ff01010"],"页":[16,"00007ffc020004001ff010101110111011101110111012900240042018106008"],"频":[16,"100011fe50205c4051fc5104ff2401241124552455245544845008883104c202"],"风":[16,"00003ff02010201028502450229022902110211022902292244a484a40068002"],"首":[16,"10100820fffe020004003ff8200820083ff8200820083ff8200820083ff82008"],"高":[16,"02000100fffe00000fe0082008200fe000007ffc40044fe4482448244fe4400c"],"麦":[16,"010001007ffc010001003ff801000100fffe08001ff02820444003801c70e00e"]};var Mt=240,fi=135,yf=16,H_=8,Qa=18,G_=16,bc=fi-Qa,vc=fi-yf+1,Sc=2500,pf=40,W_=4*H_,mt={BG:[0,0,0],TEXT:[255,255,255],SECONDARY:[181,182,181],WAVE:[58,223,189],PROGRESS:[82,198,255],PROGRESS_TRACK:[41,49,49],PANEL:[8,8,8],MENU_HIGHLIGHT:[33,36,33],MENU_ON:[90,223,90],MENU_OFF:[255,49,49]},V_=[32,48,40,292,162,100,40,48,40,100,162,292,40,48,32],X_=[32,112,248,32,39,39,551,1825,546,548,296,240,32,112,112],q_=[[48,112,244,2034,2033,2033,2033,2034,244,112,48,0],[272,274,914,919,279,314,314,274,274,274,0,0],[240,240,240,240,756,756,516,264,240,96,96,240],[0,634,645,1205,1189,2212,2196,1157,1205,645,634,0],[30,18,1938,18,1938,18,1974,54,0,0,0,0],[0,2046,1026,1058,1090,1138,1026,2046,96,240,0,0]],Y_=[0,2040,1300,1298,1522,1026,1530,1290,1290,1290,2046,0],mf=["扬声器同步输出","扬声器音量","麦克风输出音量","摇一摇开关扬声器","音频列表","自动熄屏"],Z_=["低","中","高"],$_=["100%","25%","50%","75%"],gf=new Map;function vf(e){let t=gf.get(e);if(t)return t;let n=yc[e]??yc[" "],i=n[0],s=n[1],r=new Uint8Array(s.length/2);for(let a=0;a<r.length;a++)r[a]=parseInt(s.slice(a*2,a*2+2),16);return t={width:i,bytes:r},gf.set(e,t),t}function vr(e,t,n,i){if(t<0||t>=Mt||n<0||n>=fi)return;let s=(n*Mt+t)*4;e[s]=i[0],e[s+1]=i[1],e[s+2]=i[2],e[s+3]=255}function ui(e,t,n,i,s,r){let a=Math.min(Mt,t+i),o=Math.min(fi,n+s);for(let c=Math.max(0,n);c<o;c++)for(let h=Math.max(0,t);h<a;h++){let u=(c*Mt+h)*4;e[u]=r[0],e[u+1]=r[1],e[u+2]=r[2],e[u+3]=255}}function yr(e){let t=0;for(let n of e)t+=vf(n).width;return t}function Ec(e,t,n,i,s,r,a){let o=n;for(let c of t){let{width:h,bytes:u}=vf(c);if(n>=a)break;if(n+h>r){let l=h>>3;for(let f=0;f<yf;f++){let m=i+f;if(m<0||m>=fi)continue;for(let g=0;g<h;g++)if(u[f*l+(g>>3)]&128>>(g&7)){let p=n+g;if(p>=r&&p<a)vr(e,p,m,s)}}}n+=h}return n-o}function gn(e,t,n,i,s){return Ec(e,t,n,i,s,0,Mt)}function J_(e,t,n,i,s,r,a){let o=yr(t),c=o+W_,h=0;if(o>s-i){let u=Sc+(c-1)*pf,l=Math.max(0,Math.floor(a))%u;if(l>=Sc)h=1+Math.floor((l-Sc)/pf)}if(Ec(e,t,i-h,n,r,i,s),h)Ec(e,t,i+(c-h),n,r,i,s)}function K_(e,t){let n=t?V_:X_;for(let i=0;i<n.length;i++)for(let s=1;s<=11;s++)if(n[i]&1<<11-s)vr(e,s,i+2,mt.SECONDARY)}function Q_(e,t){let n=e*0.14+t*3.7,i=0.45+0.55*Math.max(0,Math.sin(n*0.23+Math.cos(n*0.09)*1.4)),s=0.35+0.65*Math.abs(Math.sin(n*0.91+t)*Math.cos(n*0.37-t*0.5)),r=0.72+0.28*Math.sin(e*1.93+t*5.1),a=Math.min(0.95,Math.max(0.08,i*s*r)),o=0.85+0.15*Math.sin(e*2.7+t);return{high:Math.round(a*32767),low:-Math.round(a*o*32767)}}function _f(e,t,n,i){let s=Math.floor((n+i)/2),r=Math.floor((i-n)/2),a=28,o=Math.max(0,t.waveformAge??0),c=Math.min(Mt,Math.floor(o*28)+(t.waveformPrefilled?Mt:0)),h=Math.floor(o*28),u=(t.trackIndex??0)+1;for(let l=0;l<Mt;l++){let f=Mt-1-l;if(f>=c)continue;let m=Q_(h-f+1000,u),g=s-Math.floor((m.high*r+16384)/32768),_=s+Math.floor((-m.low*r+16384)/32768);for(let p=g;p<=_;p++)vr(e,l,p,mt.WAVE)}}function Mc(e){let t=Math.max(0,Math.floor(e));return`${String(Math.floor(t/60)).padStart(2,"0")}:${String(t%60).padStart(2,"0")}`}function xf(e,t,n,i,s){for(let r=0;r<12;r++){let a=t[r];for(let o=0;o<12;o++)if(a&1<<11-o)vr(e,n+o,i+r,s)}}function j_(e,t){ui(e,0,0,Mt,fi,mt.PANEL);let n=18,i=20;for(let s=0;s<mf.length;s++){let r=s*n,a=s===t.selected,o=a?mt.TEXT:mt.SECONDARY;if(a)ui(e,0,r,Mt,n,mt.MENU_HIGHLIGHT);xf(e,q_[s],4,r+3,o);let c=gn(e,mf[s],i,r+1,o);if(s===3||s===5)xf(e,Y_,i+c+4,r+3,o);let h=null;if(s===0)h=t.speaker?"开":"关";if(s===1)h=Z_[t.volume??1];if(s===2)h=$_[t.micVolume??0];if(s===3)h=t.shakeEnabled?"开":"关";if(h!==null){let u=h==="开"?mt.MENU_ON:h==="关"?mt.MENU_OFF:o;gn(e,h,Mt-yr(h)-4,r+1,u)}}}function ex(e,t){let i=bc-24,s=yr(t),r=Math.floor((Mt-s)/2);ui(e,r-6,i,s+12,24,mt.MENU_HIGHLIGHT),gn(e,t,r,i+4,mt.TEXT)}function Oi(e,t){let{ctx:n,texture:i}=e,s=n.createImageData(Mt,fi),r=s.data;for(let a=3;a<r.length;a+=4)r[a]=255;if(t.mode==="hid"&&t.call.stickRing){if(Math.floor(t.time*2)%2===0)ui(r,0,0,Mt,2,mt.SECONDARY);ui(r,26,33,68,68,mt.MENU_ON),ui(r,28,35,64,64,mt.BG)}else if(t.mode==="stream"||t.mode==="hid"){if(t.streaming)_f(r,t,Qa,bc-1);K_(r,Boolean(t.bluetooth)),gn(r,t.formatLabel||"48kHz 2ch PCM16",G_,1,mt.SECONDARY);let a=Mc(t.loadedSeconds??0);gn(r,`${a} loaded`,0,vc,mt.SECONDARY)}else if(typeof t.downloadProgress==="number"&&t.downloadProgress<1){gn(r,t.trackTitle||"sample.wav",1,14,mt.TEXT),gn(r,t.formatLabel||"48kHz 2ch Opus",1,36,mt.SECONDARY);let a=74;ui(r,12,a,Mt-24,12,mt.PROGRESS_TRACK),ui(r,12,a,Math.floor((Mt-24)*t.downloadProgress),12,mt.PROGRESS);let o=`${Math.round(t.downloadProgress*100)}%`;gn(r,o,Math.floor((Mt-yr(o))/2),96,mt.TEXT)}else{_f(r,t,2*Qa,bc-1),J_(r,t.trackTitle||"sample.wav",1,0,Mt,mt.TEXT,t.titleElapsedMs??0),gn(r,t.formatLabel||"48kHz 2ch PCM16",0,Qa+1,mt.SECONDARY),gn(r,Mc(t.playedSeconds??0),0,vc,mt.SECONDARY);let a=Mc(t.totalSeconds??45);gn(r,a,Mt-yr(a),vc,mt.SECONDARY);let o=Math.min(Mt,Math.floor((t.playedSeconds??0)*Mt/Math.max(1,t.totalSeconds??45)));for(let c=0;c<Mt;c++)vr(r,c,fi-1,c<o?mt.PROGRESS:mt.PROGRESS_TRACK);if(t.menu?.page==="root")j_(r,t.menu);else if(t.toast)ex(r,t.toast)}if(n.putImageData(s,0,0),t.mode==="hid")if(t.call.stickRing)ws(n,60,67,1,!1),ws(n,180,67,1,!0);else{if(t.call.stickOffHook)ws(n,195,30,0.45,!1);dc(n,224,30,0.54,t.call.stickMuted,t.call.stickMuted?"#ff3131":"#5adf5a","#000")}i.needsUpdate=!0}var ln=_t.scenes;function Zt(e,t=0,n=1){return Math.max(t,Math.min(n,e))}function nt(e){let t=Zt(e);return t*t*(3-2*t)}function cn(e){return 1-(1-Zt(e))**3}function Tc(e){let t=Zt(e);return t<0.5?4*t*t*t:1-(-2*t+2)**3/2}function Sf(e){if(e<0||e>=2.05)return 0;if(e<0.25)return nt(e/0.25);if(e<=1.55)return 1;return 1-nt((e-1.55)/0.5)}function Mf(e,t){let n=ln[e]??ln[0];for(let i of n.subtitles)if(t>=i.from&&t<=i.to)return i.text;return n.subtitles[n.subtitles.length-1]?.text??""}function Ot(e,t,n,i){if(e<t||e>i)return 0;if(e<=n)return nt((e-t)/Math.max(0.001,n-t));return 1-nt((e-n)/Math.max(0.001,i-n))}function bf(e){let t=e>=3.3&&e<6.8,n=e>=6.8&&e<16.3;return{hostRing:t,hostOffHook:n,stickRing:e>=3.65&&e<7.2,stickOffHook:e>=7.2&&e<16.7,hostMuted:e>=9.7&&e<12.9,stickMuted:e>=10.1&&e<13.3,pressSide:Ot(e,8.85,9.05,9.25),unmuteTap:Xn(e,12.7,0.7),secondsInCall:n?Math.floor(e-6.8):0,pressPrimary:Ot(e,5.8,6.1,6.4),toHost:Math.max(Ot(e,6.4,6.6,6.8),Ot(e,9.25,9.5,9.7)),toStick:Math.max(Ot(e,3.3,3.5,3.7),Ot(e,6.8,7,7.2),Ot(e,9.7,9.9,10.1),Ot(e,12.9,13.1,13.3),Ot(e,16.3,16.5,16.7))}}function Xn(e,t,n=0.52){if(e<t||e>t+n)return 0;return Zt((e-t)/n)}function Ef(e){let t=e<4.95?nt((e-1.85)/0.3):1-nt((e-5.1)/0.35),n=e<4.95?cn((e-2)/0.55):1-nt((e-4.95)/0.35),i=Zt((e-2.55)/2.3),s=e<4.9?nt((e-2.55)/0.3):1-nt((e-4.85)/0.2),r=Tc((e-5.05)/0.8),a=Tc((e-5.2)/0.8),o=Tc((e-5.3)/0.8),c=nt((e-5.8)/0.3),h=cn((e-5.9)/0.55),u=e>=6.4,l=Xn(e,6.7,0.52),f=nt((e-6.8)/0.3),m=e>=6.8,g=e>=8.6&&e<11.8,_=0;if(e>=10.6)_=3;else if(e>=10.2)_=2;else if(e>=9.8)_=1;let p=e>=9.4,d=e>=11,E=Math.max(Ot(e,7.8,8.4,8.85),Ot(e,9.7,9.8,9.92),Ot(e,10.1,10.2,10.32),Ot(e,10.5,10.6,10.72),Ot(e,11.45,11.75,12.05)),x=Math.max(Ot(e,9.25,9.4,9.56),Ot(e,10.85,11,11.16)),M=e>=12.3&&e<=12.95,P=Ot(e,12.3,12.62,12.95),T=M?Math.sin((e-12.3)*20)*0.085*P:0,I=M?Math.sin((e-12.3)*20)*0.095*P:0,D=e>=12.65?nt((e-12.65)/0.45):0;return{downloadPlug:n,downloadCableOpacity:t,downloadProgress:i,downloadingFlow:s,hostExit:r,flipProgress:a,phoneEnter:o,phoneCableOpacity:c,phonePlug:h,phoneMicConnected:u,phoneRecordTap:l,recordingBlend:f,streaming:m,pressSide:E,pressPrimary:x,shakeAngle:T,shakeShiftX:I,speakerPreviewIntensity:D,screenState:{mode:"offline",trackIndex:0,downloadProgress:e<5.3?i:1,trackTitle:_t.ui.trackTitle,formatLabel:"48kHz 2ch Opus",playedSeconds:m?e-6.8+12:0,totalSeconds:45,titleElapsedMs:Math.max(0,(e-6.8)*1000),waveformPrefilled:!1,waveformAge:Math.max(0,e-6.8),toast:e>=12.75&&e<15.3?_t.ui.toastSpeakerOn:null,menu:{page:g?"root":"closed",selected:_,speaker:p,volume:1,micVolume:0,shakeEnabled:d}}}}var Pr=document.getElementById("webgl"),tx=document.getElementById("leaders"),nx=document.getElementById("tooltips"),di=document.getElementById("subtitle"),Sr=document.getElementById("intro"),ix=document.getElementById("intro-badge"),sx=document.getElementById("intro-title"),rx=document.getElementById("intro-desc"),Gi=new hc({canvas:Pr,antialias:!0,alpha:!0,powerPreference:"high-performance"});Gi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Gi.outputColorSpace=Tn;Gi.toneMapping=pa;Gi.toneMappingExposure=1.04;var _n=new _s,ax=new mr(Gi);_n.environment=ax.fromScene(new uc,0.04).texture;_n.environmentIntensity=0.95;var Hi=new kt(32,1.7777777777777777,0.1,100);Hi.position.set(0,0.25,14.3);_n.add(new Ga("#ffffff","#94a3b8",1.25));var Cf=new Ss("#ffffff",1.7);Cf.position.set(6,11,14);_n.add(Cf);var If=new Ss("#38bdf8",0.85);If.position.set(-10,5,-6);_n.add(If);var Pf=new Ss("#818cf8",0.6);Pf.position.set(10,-3,-8);_n.add(Pf);var hn=ff(),Dt=of(),ox=Rs(Dt.root),lx={anchor:Dt.group,pos:new R(2.408,0,0.28),exit:new R(1,0,0),thin:new R(0,0,1),plugScale:0.84},Rc=uf();Rc.mesh.position.set(-4.05,0,0.25);Dt.group.add(Rc.mesh);var ki=df(),Pn=_c(),wr=_c();_n.add(hn.root,Dt.root,ki.root,Pn.root,wr.root);var Ar=xr({mode:"horizontal",sag:0.34,repeat:2.6,forwardColors:["#007aff00","#007aff77","#38bdf8ff","#e0f2feff"],returnColors:["#10b98100","#10b98177","#34d399ff","#ecfdf5ff"]}),no=xr({mode:"horizontal",sag:0.28,repeat:2.4,forwardColors:["#007aff00","#007aff77","#38bdf8ff","#e0f2feff"]}),Rr=xr({mode:"toBottom",sag:0.48,repeat:2.6,forwardColors:["#007aff00","#007aff77","#38bdf8ff","#e0f2feff"]}),Ac=xr({mode:"toBottom",sag:0.48,repeat:2.6,forwardColors:["#10b98100","#10b98177","#34d399ff","#ecfdf5ff"]}),Cr=gc({color:"#06b6d4",flowColors:["#06b6d400","#06b6d488","#22d3eeff","#ecfeffff"]}),io=gc({color:"#6366f1",flowColors:["#6366f100","#6366f188","#818cf8ff","#eef2ffff"]});_n.add(Ar.group,no.group,Rr.group,Ac.group,Cr.group,io.group);function Ke(e,t,n,i,s,r,a,o,c=0){return{pos:new R(e,t,n),rot:new Yt(i,s,r),scale:a,alpha:o,flipZ:c}}function Mr(e,t,n,i){if(i){e.pos.copy(t.pos),e.rot.copy(t.rot),e.scale=t.scale,e.alpha=t.alpha,e.flipZ=t.flipZ??0;return}e.pos.lerp(t.pos,n),e.rot.x=At.lerp(e.rot.x,t.rot.x,n),e.rot.y=At.lerp(e.rot.y,t.rot.y,n),e.rot.z=At.lerp(e.rot.z,t.rot.z,n),e.scale=At.lerp(e.scale,t.scale,n),e.alpha=At.lerp(e.alpha,t.alpha,n),e.flipZ=At.lerp(e.flipZ,t.flipZ??0,n)}function br(e,t,n){let i=Zt(n.alpha),s=(1-i)*-0.32,r=n.scale*(0.9+0.1*i);e.position.set(n.pos.x,n.pos.y+s,n.pos.z),e.rotation.copy(n.rot),e.scale.setScalar(r),mc(e,t,i)}var Er=Ke(-4.55,0.55,0,0.08,0.2,0,1.08,1),qn=Ke(0.25,0.55,0.25,0.05,-0.04,0,0.84,1,0),ja=Ke(0.55,0.05,0.15,0.06,-0.04,0,1.02,0),Tr=Ke(4.85,0.55,0,0.05,-0.18,0,1.06,1),wc=Ke(5.05,-1.6,0,0.04,-0.18,0,0.78,0),Tf=new R(0,0.25,14.3),wf=new R(0,0.15,0.15),pi=new R(0,0.25,14.3),mi=new R(0,0.15,0.15),Yn={hostStick:0,hostEsp:0,stickPhoneBlue:0,stickPhoneGreen:0,ble:0,btMic:0},eo=new Map;function cx(e,t,n){let i=Pr.clientWidth||1,s=Pr.clientHeight||1,r=new Set,a=[],o=n?1:1-Math.exp(-t*10);for(let c of e){r.add(c.id);let h=eo.get(c.id);if(!h){let d=document.createElement("div");d.className="pin-tip",nx.appendChild(d),h={el:d,alpha:n?c.visible?1:0:0},eo.set(c.id,h)}let u=c.visible?1:0;if(h.alpha=At.lerp(h.alpha,u,o),h.alpha<0.01)h.alpha=0;h.el.textContent=c.text,h.el.style.setProperty("--dot",c.color||"#007aff"),h.el.style.opacity=h.alpha.toFixed(3);let l=c.world.clone();l.project(Hi);let f=(l.x*0.5+0.5)*i,m=(-l.y*0.5+0.5)*s,g=Zt(f+(c.dx||0),76,i-76),_=Zt(m+(c.dy||-36),24,s-52),p=(1-h.alpha)*6;if(h.el.style.left=`${g}px`,h.el.style.top=`${_+p}px`,h.alpha>0.02){let d=c.color||"#007aff",E=(0.55*h.alpha).toFixed(3),x=h.alpha.toFixed(3);a.push(`<line x1="${f.toFixed(1)}" y1="${m.toFixed(1)}" x2="${g.toFixed(1)}" y2="${(_+p).toFixed(1)}" stroke="${d}" stroke-opacity="${E}" stroke-width="1.5" stroke-dasharray="3 3" /><circle cx="${f.toFixed(1)}" cy="${m.toFixed(1)}" r="4" fill="${d}" fill-opacity="${x}" stroke="#ffffff" stroke-opacity="${x}" stroke-width="1.8" />`)}}for(let[c,h]of eo.entries())if(!r.has(c)){if(h.alpha=n?0:At.lerp(h.alpha,0,o),h.el.style.opacity=h.alpha.toFixed(3),h.alpha<=0.015)h.el.remove(),eo.delete(c)}tx.innerHTML=a.join("")}var Bi="",to="",zi=null;function hx(e,t){if(t){if(zi)clearTimeout(zi),zi=null;Bi=e,to=e,di.textContent=e,di.classList.toggle("fading",!e);return}if(e===to)return;if(to=e,!e){di.classList.add("fading"),Bi="";return}if(!Bi){Bi=e,di.textContent=e,di.classList.remove("fading");return}if(di.classList.add("fading"),zi)clearTimeout(zi);zi=setTimeout(()=>{if(Bi=to,di.textContent=Bi,Bi)di.classList.remove("fading");zi=null},180)}var Cc=new URLSearchParams(location.search),Pt=Zt(Number(Cc.get("scene")||0),0,ln.length-1),gi=Number(Cc.get("t")||0),Ir=Cc.get("autoplay")!=="0",Af=performance.now(),Rf=0;function Cs(e=!1){let t=performance.now();if(!e&&t-Rf<90)return;Rf=t;let n=ln[Pt];window.parent?.postMessage({type:"showcase-demo-state",sceneIndex:Pt,sceneId:n.id,elapsed:Number(gi.toFixed(2)),duration:n.duration,running:Ir},location.origin)}window.addEventListener("message",(e)=>{if(e.origin!==location.origin||e.source!==window.parent)return;let t=e.data;if(!t||typeof t!=="object")return;if(t.type==="play")Ir=!0,Cs(!0);else if(t.type==="pause")Ir=!1,Cs(!0);else if(t.type==="seek"&&typeof t.time==="number")gi=Zt(t.time,0,ln[Pt].duration),Cs(!0);else if(t.type==="setScene"&&typeof t.sceneIndex==="number"){if(Pt=Zt(Math.floor(t.sceneIndex),0,ln.length-1),gi=typeof t.time==="number"?Zt(t.time,0,ln[Pt].duration):0,t.autoplay!==void 0)Ir=Boolean(t.autoplay);Cs(!0)}});function Lf(){let e=Pr.clientWidth||window.innerWidth||960,t=Pr.clientHeight||window.innerHeight||540;Gi.setSize(e,t,!1),Hi.aspect=e/t,Hi.updateProjectionMatrix()}window.addEventListener("resize",Lf);Lf();function Uf(e,t=!1){let n=ln[Pt];if(Ir){if(gi+=e,gi>=n.duration)Pt=(Pt+1)%ln.length,gi=0,Cs(!0)}let i=ln[Pt],s=gi,r=t?1:1-Math.exp(-e*7.5),a=t?1:1-Math.exp(-e*6),o=t?1:1-Math.exp(-e*10),c=Sf(s);if(c>0.01){Sr.style.display="flex",Sr.style.opacity=c.toFixed(3);let Q=1+(1-c)*0.025;Sr.style.transform=`scale(${Q.toFixed(4)})`,ix.textContent=String(Pt+1).padStart(2,"0")+" / "+String(ln.length).padStart(2,"0"),sx.textContent=i.intro.title,rx.textContent=i.intro.desc}else Sr.style.display="none",Sr.style.opacity="0";let h=Ke(-4.55,0.55,0,0.08,0.2,0,1.08,0),u=Ke(0.25,0.55,0.25,0.05,-0.04,0,0.84,0,0),l=Ke(0.55,0.05,0.15,0.06,-0.04,0,1.02,0),f=Ke(4.85,0.55,0,0.05,-0.18,0,1.06,0),m=Ke(5.05,-1.6,-0.6,0.04,-0.18,0,0.78,0),g={hostStick:0,hostEsp:0,stickPhoneBlue:0,stickPhoneGreen:0,ble:0,btMic:0},_=1,p=0,d=0,E=1,x=0,M=1,P=0,T=1,I=0,D=1,b=0,S=1,C=0,H=0,U=0,B=0,V=0.25,z=[],q=s>=1.9;if(Pt===0){pi.set(0,0.22,14.3),mi.set(0,0.12,0.15),Object.assign(h,Ke(-4.55,0.55,0,0.08,0.2,0,1.08,1)),Object.assign(u,Ke(0.25,0.52,0.25,0.05,-0.04,0,0.84,1,0)),Object.assign(l,Ke(0.25,-0.6,-1.2,0.06,-0.04,0,0.88,0)),Object.assign(f,Ke(4.85,0.52,0,0.05,-0.18,0,1.06,1)),g.ble=1,D=1,b=1,g.stickPhoneBlue=nt((s-4.05)/0.3),M=cn((s-4.2)/0.55);let Q=s>=4.7,Pe=Xn(s,5.4,0.52),A=nt((s-5.5)/0.28);P=A,hi(hn.screen,{mode:"stream",activeBlend:1,time:s,subtitle:_t.ui.hostStreamBle,ui:_t.ui}),Fi(Pn.screen,{activeBlend:A,micConnected:Q,tapPulse:Pe,bluetoothMic:!1,time:s,ui:_t.ui}),V=0.5+0.5*Math.sin(s*5),Oi(Dt.screen,{mode:"stream",bluetooth:!0,formatLabel:"16kHz 1ch PCM16",streaming:!0,waveformPrefilled:!0,waveformAge:s+2,loadedSeconds:Math.floor(s)+4,trackIndex:0});let X=i.tooltips;z.push({id:"s0-ble",text:X.ble,color:"#06b6d4",getWorld:()=>Cr.getApex(),dx:0,dy:-48,visible:q},{id:"s0-usb",text:X.usbMic,color:"#007aff",getWorld:()=>Rr.samplePoint(0.5),dx:-12,dy:38,visible:q&&s>=4.75})}else if(Pt===1){pi.set(0,0.18,12.8),mi.set(0,0.05,0.15),Object.assign(h,Ke(-3.45,0.65,0,0.08,0.18,0,1.1,1)),Object.assign(u,Ke(3.45,-0.34,0.15,0.04,-0.1,0,0.96,1,Math.PI)),Object.assign(l,Ke(0.5,-0.8,-1.2,0.06,-0.04,0,0.88,0)),Object.assign(f,Ke(7.8,0.5,-0.8,0.05,-0.18,0,0.94,0)),g.hostStick=nt((s-1.85)/0.3),_=cn((s-2)/0.55);let Q=Xn(s,3.1,0.5),Pe=nt((s-3.2)/0.28);p=Pe;let A=Xn(s,5.9,0.52),X=nt((s-6)/0.28);d=X,hi(hn.screen,{mode:"dual-usb",activeBlend:Pe,recordBlend:X,streamTap:Q,recordTap:A,time:s,ui:_t.ui}),V=Pe>0.2?0.5+0.5*Math.sin(s*5):0.2,Oi(Dt.screen,{mode:"stream",bluetooth:!1,formatLabel:"48kHz 2ch PCM16",streaming:Pe>0.2,waveformAge:Math.max(0,s-3.2),loadedSeconds:Pe>0.2?Math.floor(s-3.2)+2:0,trackIndex:1});let Z=i.tooltips;z.push({id:"s1-ctrl",text:Z.usbCtrl,color:"#007aff",getWorld:()=>Ar.samplePoint(0.32),dx:-44,dy:42,visible:q&&s>=3.25},{id:"s1-mic",text:Z.usbMic,color:"#10b981",getWorld:()=>Ar.samplePoint(0.68),dx:44,dy:42,visible:q&&s>=6.05})}else if(Pt===2){pi.set(0,0.22,14.3),mi.set(0,0.12,0.15),Object.assign(h,Ke(-4.95,0.6,0,0.08,0.2,0,1.04,1)),Object.assign(u,Ke(0.25,-1,-1.2,0.05,-0.04,0,0.78,0,0)),Object.assign(l,Ke(0.6,-0.36,0.15,0.06,-0.04,0,1.04,1)),Object.assign(f,Ke(4.95,0.52,0,0.05,-0.18,0,1.06,1)),g.hostEsp=nt((s-1.85)/0.3),E=cn((s-2)/0.55);let Q=nt((s-2.6)/0.32);x=Q,g.btMic=nt((s-4.15)/0.3),S=cn((s-4.2)/0.65);let Pe=s>=4.8,A=Xn(s,5.6,0.52),X=nt((s-5.7)/0.28);C=X,hi(hn.screen,{mode:"stream",activeBlend:Q,time:s,subtitle:Q>0.3?_t.ui.hostStreamUsb:_t.ui.hostIdle,ui:_t.ui}),xc(ki.screen,{usbConnected:E>0.85,btConnected:Pe,streamBlend:Q,time:s}),Fi(Pn.screen,{activeBlend:X,micConnected:Pe,tapPulse:A,bluetoothMic:!0,time:s,ui:_t.ui});let Z=i.tooltips;z.push({id:"s2-usb",text:Z.usbCtrl,color:"#007aff",getWorld:()=>no.samplePoint(0.5),dx:0,dy:42,visible:q&&s>=2.6},{id:"s2-bt",text:Z.btMic,color:"#6366f1",getWorld:()=>io.getApex(),dx:0,dy:-48,visible:q&&s>=4.7})}else if(Pt===3){pi.set(0.15,0.2,16.8),mi.set(0.15,0.1,0.15),Object.assign(h,Ke(-5.05,0.25,0,0.07,0.2,0,1.04,1)),Object.assign(u,Ke(0.3,2.15,0.2,0.04,-0.04,0,0.72,1,0)),Object.assign(f,Ke(5.25,2.3,0,0.04,-0.18,0,0.72,1)),Object.assign(l,Ke(0.3,-1.85,0.15,0.05,-0.04,0,0.86,1)),Object.assign(m,Ke(5.25,-2.05,0,0.04,-0.18,0,0.72,1)),g.ble=nt((s-1.9)/0.3),D=cn((s-1.95)/0.65),g.hostEsp=nt((s-1.9)/0.3),E=cn((s-2)/0.55),g.stickPhoneBlue=1,M=1,g.btMic=nt((s-2.2)/0.3),S=cn((s-2.25)/0.65);let Q=nt((s-3.6)/0.32);b=Q,x=Q;let Pe=Xn(s,5.6,0.52),A=nt((s-5.7)/0.28);P=A,C=A,hi(hn.screen,{mode:"multi",activeBlend:Q,time:s,subtitle:Q>0.3?_t.ui.hostStreamMulti:_t.ui.hostIdle,ui:_t.ui}),V=Q>0.2?0.5+0.5*Math.sin(s*5):0.2,Oi(Dt.screen,{mode:"stream",bluetooth:!0,formatLabel:"16kHz 1ch Opus",streaming:Q>0.2,waveformAge:Math.max(0,s-3.6),loadedSeconds:Q>0.2?Math.floor(s-3.6)+2:0,trackIndex:0}),xc(ki.screen,{usbConnected:E>0.85,btConnected:s>=2.85,streamBlend:Q,time:s}),Fi(Pn.screen,{activeBlend:A,micConnected:!0,tapPulse:Pe,bluetoothMic:!1,time:s,ui:_t.ui}),Fi(wr.screen,{activeBlend:A,micConnected:s>=2.85,tapPulse:Pe,bluetoothMic:!0,time:s,ui:_t.ui});let X=i.tooltips;z.push({id:"s3m-ble",text:X.ble,color:"#06b6d4",getWorld:()=>Cr.getApex(),dx:0,dy:-46,visible:q&&s>=2.5},{id:"s3m-usbctrl",text:X.usbCtrl,color:"#007aff",getWorld:()=>no.samplePoint(0.5),dx:-6,dy:40,visible:q&&s>=2.6},{id:"s3m-usbmic",text:X.usbMic,color:"#007aff",getWorld:()=>Rr.samplePoint(0.4),dx:18,dy:-36,visible:q&&s>=5.75},{id:"s3m-btmic",text:X.btMic,color:"#6366f1",getWorld:()=>io.getApex(),dx:0,dy:-42,visible:q&&s>=5.75})}else if(Pt===4){let Q=Ef(s),Pe=nt((s-7.55)/0.85),A=nt((s-12.15)/0.55),X=At.lerp(0,1.55,Q.phoneEnter),Z=At.lerp(13,13.4,Q.phoneEnter);pi.set(At.lerp(X,-0.35-1.05*A,Pe),At.lerp(0.22,0.52,Pe),At.lerp(Z,8.8+1.5*A,Pe)),mi.set(At.lerp(X,-0.35-1.15*A,Pe),At.lerp(0.1,0.45,Pe),0.25);let K=1-Q.hostExit;Object.assign(h,Ke(-3.45-Q.hostExit*3.8,0.65,0,0.08,0.18,0,1.08,K));let j=At.lerp(3.25,-0.35,Q.flipProgress)+Q.shakeShiftX,fe=At.lerp(-0.32,0.45,Q.flipProgress),ae=At.lerp(Math.PI,0,Q.flipProgress);if(Object.assign(u,Ke(j,fe,0.25,0.05,-0.05,Q.shakeAngle,0.96,1,ae)),Object.assign(l,Ke(0.5,-0.8,-1.2,0.06,-0.04,0,0.88,0)),Object.assign(f,Ke(4.45+(1-Q.phoneEnter)*3.6,0.45,0,0.05,-0.18,0,1.06,Q.phoneEnter)),g.hostStick=Q.downloadCableOpacity,_=Q.downloadPlug,p=Q.downloadingFlow,d=0,g.stickPhoneGreen=Q.phoneCableOpacity,T=Q.phonePlug,I=Q.recordingBlend,U=Q.pressPrimary,B=Q.pressSide,V=Q.streaming?0.5+0.5*Math.sin(s*5):0.2,H=Q.speakerPreviewIntensity,K>0.02)hi(hn.screen,{mode:"download",activeBlend:1,progress:Q.downloadProgress,subtitle:_t.ui.hostDownload,time:s,ui:_t.ui});if(Q.phoneEnter>0.02)Fi(Pn.screen,{activeBlend:Q.recordingBlend,micConnected:Q.phoneMicConnected,tapPulse:Q.phoneRecordTap,bluetoothMic:!1,time:s,ui:_t.ui});Oi(Dt.screen,Q.screenState);let ie=i.tooltips;z.push({id:"s3-dl",text:ie.download,color:"#007aff",getWorld:()=>Ar.samplePoint(0.5),dx:0,dy:42,visible:q&&s<4.95},{id:"s3-usb",text:ie.usbMic,color:"#10b981",getWorld:()=>Ac.samplePoint(0.54),dx:0,dy:40,visible:q&&s>=6.4&&s<7.65},{id:"s3-side",text:ie.sideBtn,color:"#007aff",getWorld:()=>new R(...Dt.anchors.sideButton).applyMatrix4(Dt.group.matrixWorld),dx:44,dy:-36,visible:q&&s>=7.75&&s<9.25},{id:"s3-menu",text:ie.screenMenu,color:"#6366f1",getWorld:()=>new R(...Dt.anchors.title).applyMatrix4(Dt.group.matrixWorld),dx:-36,dy:-42,visible:q&&s>=9.25&&s<12.1},{id:"s3-ear",text:ie.preview,color:"#06b6d4",getWorld:()=>new R(-4.05,0.65,0.25).applyMatrix4(Dt.group.matrixWorld),dx:0,dy:-42,visible:q&&s>=12.7})}else if(i.id==="hid"){pi.set(0,0.18,12.8),mi.set(0,0.05,0.15),Object.assign(h,Ke(-3.45,0.65,0,0.08,0.18,0,1.1,1)),Object.assign(u,Ke(3.45,-0.34,0.15,0.04,-0.1,0,0.96,1,Math.PI)),g.hostStick=nt((s-1.85)/0.3),_=cn((s-2)/0.55);let Q=bf(s);p=Q.toStick,d=Q.toHost,U=Q.pressPrimary,B=Q.pressSide,hi(hn.screen,{mode:"hid",call:Q,ui:_t.ui,time:s}),Oi(Dt.screen,{mode:"hid",call:Q,time:s})}else{pi.set(0.15,0.22,14.1),mi.set(0.15,0.14,0.15),Object.assign(h,Ke(-4.15,0.5,0.1,0.06,0.16,0,1.18,1)),Object.assign(u,Ke(1.1,0.52,0.25,0.05,-0.06,0,0.84,1,0)),Object.assign(l,Ke(0.5,-0.8,-1.2,0.06,-0.04,0,0.88,0)),Object.assign(f,Ke(5.15,0.52,0,0.05,-0.2,0,1.04,1));let Q=Zt((s-1.8)/(i.duration-2.2));g.ble=nt((s-3.25)/0.3),D=cn((s-3.3)/0.65);let Pe=nt((s-4.45)/0.3);b=Pe,g.stickPhoneBlue=1,M=1;let A=Xn(s,6.65,0.52),X=nt((s-6.75)/0.28);P=X,hi(hn.screen,{mode:"agent",activeBlend:Pe,progress:Q,time:s,ui:_t.ui}),Fi(Pn.screen,{activeBlend:X,micConnected:!0,tapPulse:A,bluetoothMic:!1,time:s,ui:_t.ui}),V=Pe>0.2?0.5+0.5*Math.sin(s*5):0.25,Oi(Dt.screen,{mode:"stream",bluetooth:!0,formatLabel:"16kHz 1ch Opus",streaming:Pe>0.2,waveformAge:Math.max(0,s-4.45),loadedSeconds:Pe>0.2?Math.floor(s-4.45)+2:0,trackIndex:2});let Z=i.tooltips;z.push({id:"s4-agent",text:Z.agent,color:"#da7756",getWorld:()=>new R(-4.15,2.3,0.2),dx:0,dy:-26,visible:q&&s<4.5},{id:"s4-ble",text:Z.ble,color:"#06b6d4",getWorld:()=>Cr.getApex(),dx:0,dy:-48,visible:q&&s>=3.85},{id:"s4-usb",text:Z.usbMic,color:"#007aff",getWorld:()=>Rr.samplePoint(0.5),dx:-12,dy:38,visible:q&&s>=6.8})}Mr(Er,h,r,t),Mr(qn,u,r,t),Mr(ja,l,r,t),Mr(Tr,f,r,t),Mr(wc,m,r,t),br(hn.root,hn.fadeEntries,Er),br(Dt.root,ox,qn),br(ki.root,ki.fadeEntries,ja),br(Pn.root,Pn.fadeEntries,Tr),br(wr.root,wr.fadeEntries,wc),Dt.group.rotation.z=qn.flipZ;let k=Math.abs(qn.flipZ)>Math.PI*0.5;Dt.update({pressPrimary:U,pressSide:B,primaryLeft:k,ledPulse:V}),Rc.update(s,H*qn.alpha),Tf.lerp(pi,a),wf.lerp(mi,a),Hi.position.copy(Tf),Hi.lookAt(wf),_n.updateMatrixWorld(!0);let de=_r(hn.usbPort),he=_r(lx),Ie=_r(ki.usbPort),De=_r(Pn.usbPort);for(let Q of Object.keys(Yn))Yn[Q]=t?g[Q]:At.lerp(Yn[Q],g[Q],o);Ar.update({portA:de,portB:he,insertionA:_,insertionB:_,opacity:Yn.hostStick*Math.min(Er.alpha,qn.alpha),flowOpacity:p,returnFlowOpacity:d,time:s}),no.update({portA:de,portB:Ie,insertionA:E,insertionB:E,opacity:Yn.hostEsp*Math.min(Er.alpha,ja.alpha),flowOpacity:x,time:s}),Rr.update({portA:he,portB:De,insertionA:1,insertionB:M,opacity:Yn.stickPhoneBlue*Math.min(qn.alpha,Tr.alpha),flowOpacity:P,compact:Pt===3,time:s}),Ac.update({portA:he,portB:De,insertionA:T,insertionB:T,opacity:Yn.stickPhoneGreen*Math.min(qn.alpha,Tr.alpha),flowOpacity:I,time:s});let et=new R(1.85,1.15,0.1).applyMatrix4(hn.root.matrixWorld),Ge=new R(-0.75,1.05,0.15).applyMatrix4(Dt.root.matrixWorld);Cr.update({start:et,end:Ge,archHeight:1.25,drawProgress:D,opacity:Yn.ble*Math.min(Er.alpha,qn.alpha),flowOpacity:b,time:s});let J=new R(1.35,0.85,0.15).applyMatrix4(ki.root.matrixWorld),pe=Pt===3?wr:Pn,ce=Pt===3?wc:Tr,ve=new R(-0.75,1.05,0.1).applyMatrix4(pe.root.matrixWorld);io.update({start:J,end:ve,archHeight:Pt===3?0.65:1.25,drawProgress:S,opacity:Yn.btMic*Math.min(ja.alpha,ce.alpha),flowOpacity:C,time:s}),_n.updateMatrixWorld(!0),Gi.render(_n,Hi);let Ce=z.map((Q)=>({...Q,world:Q.getWorld()}));cx(Ce,e,t),hx(Mf(Pt,gi),t),Cs(!1)}Uf(0,!0);function Df(e){let t=Math.min((e-Af)/1000,0.05);Af=e,Uf(t,!1),requestAnimationFrame(Df)}requestAnimationFrame(Df);
